// ==============================================================================
// Shared Server-Side Auto-Submit Handler (Vercel Serverless + Local Node Server)
// Verifies caller Supabase JWT, loads canonical test JSON/JS + question_overrides,
// grades strictly on server using shared examGrader, and atomically finalizes
// test_attempts row ('submitted' + reason), preventing duplicate submissions.
// ==============================================================================

import fs from 'fs';
import path from 'path';
import vm from 'vm';
import crypto from 'crypto';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..', '..');

const SUPABASE_URL =
  process.env.VITE_SUPABASE_URL ||
  process.env.NEXT_PUBLIC_SUPABASE_URL ||
  'https://lyzmismtmtsvlqpzdruy.supabase.co';
const SUPABASE_ANON_KEY =
  process.env.VITE_SUPABASE_ANON_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  'sb_publishable_NqVe4faHT7ccXhQoj8r6ng_KT4hmaSy';
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || '';

const VALID_REASONS = new Set(['manual', 'timer_expired', 'tab_closed', 'abandoned_sync']);
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

let cachedGrader = null;
function getExamGrader() {
  if (cachedGrader) return cachedGrader;
  const graderPath = path.join(ROOT_DIR, 'public', 'data', 'examGrader.js');
  const code = fs.readFileSync(graderPath, 'utf8');
  const sandbox = { globalThis: {} };
  vm.runInNewContext(code, sandbox);
  cachedGrader = sandbox.globalThis.examGrader;
  return cachedGrader;
}

const paperCache = new Map();
function loadCanonicalPaper(canonInfo) {
  if (!canonInfo || !canonInfo.num || !canonInfo.kind) return null;
  const cacheKey = `${canonInfo.kind}:${canonInfo.num}`;
  if (paperCache.has(cacheKey)) return paperCache.get(cacheKey);

  const num = canonInfo.num;
  let loaded = null;

  if (canonInfo.kind === 'ptm') {
    const jsonCandidates = [
      path.join(ROOT_DIR, 'src', 'data', 'tests', 'jee-main-2027', `ptm-${num}.json`),
      path.join(ROOT_DIR, 'public', 'data', 'tests', 'jee-main-2027', `ptm-${num}.json`)
    ];
    for (const jp of jsonCandidates) {
      if (fs.existsSync(jp)) {
        try {
          loaded = JSON.parse(fs.readFileSync(jp, 'utf8'));
          break;
        } catch {}
      }
    }
    if (!loaded) {
      const jsPath = path.join(ROOT_DIR, 'public', 'data', 'jee-mains', `ptm${num}.js`);
      if (fs.existsSync(jsPath)) {
        try {
          const sandbox = { window: {} };
          vm.runInNewContext(fs.readFileSync(jsPath, 'utf8'), sandbox);
          loaded = sandbox.window[`ptm${num}Data`] || null;
        } catch {}
      }
    }
  } else if (canonInfo.kind === 'pta') {
    const jsPath = path.join(ROOT_DIR, 'public', 'data', 'jee-advanced', `pta${num}.js`);
    if (fs.existsSync(jsPath)) {
      try {
        const sandbox = { window: {} };
        vm.runInNewContext(fs.readFileSync(jsPath, 'utf8'), sandbox);
        loaded = sandbox.window[`pta${num}Data`] || null;
      } catch {}
    }
  }

  if (loaded) paperCache.set(cacheKey, loaded);
  return loaded;
}

async function readJsonBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string' && req.body.trim()) {
    return JSON.parse(req.body);
  }
  const chunks = [];
  for await (const chunk of req) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  }
  const raw = Buffer.concat(chunks).toString('utf8').trim();
  if (!raw) return {};
  return JSON.parse(raw);
}

function sendJson(res, statusCode, payload, extraHeaders = {}) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    ...extraHeaders
  });
  res.end(JSON.stringify(payload));
}

async function supabaseRest(restPath, { method = 'GET', token, body, prefer } = {}) {
  const apiKey = SUPABASE_SERVICE_ROLE_KEY || SUPABASE_ANON_KEY;
  const bearer = SUPABASE_SERVICE_ROLE_KEY || token;
  const headers = {
    apikey: apiKey,
    Authorization: `Bearer ${bearer}`,
    'Content-Type': 'application/json',
    Connection: 'close'
  };
  if (prefer) headers.Prefer = prefer;
  const url = `${SUPABASE_URL}/rest/v1/${restPath}`;

  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const resp = await fetch(url, {
        method,
        headers,
        body: body !== undefined ? JSON.stringify(body) : undefined
      });
      const text = await resp.text();
      let data = null;
      try {
        data = text ? JSON.parse(text) : null;
      } catch {
        data = { message: text };
      }
      return { ok: resp.ok, status: resp.status, data };
    } catch (err) {
      if (attempt === 0) {
        await new Promise((r) => setTimeout(r, 150));
        continue;
      }
      return {
        ok: false,
        status: 503,
        data: { message: err?.message || 'Upstream Supabase connection error' }
      };
    }
  }
  return { ok: false, status: 503, data: { message: 'Upstream Supabase request failed' } };
}

export async function handleAutoSubmitRequest(req, res, corsHeaders = {}) {
  try {
  if (req.method === 'OPTIONS') {
    res.writeHead(204, corsHeaders);
    return res.end();
  }
  if (req.method !== 'POST') {
    return sendJson(res, 405, { error: 'Method Not Allowed' }, corsHeaders);
  }

  // 1. Require valid authenticated Supabase user JWT
  const authHeader = String(req.headers?.authorization || '');
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
  if (!token) {
    return sendJson(res, 401, { error: 'Unauthorized: Missing session token' }, corsHeaders);
  }

  let authUser = null;
  for (let a = 0; a < 2; a++) {
    try {
      const userResp = await fetch(`${SUPABASE_URL}/auth/v1/user`, {
        headers: {
          apikey: SUPABASE_ANON_KEY,
          Authorization: `Bearer ${token}`,
          Connection: 'close'
        }
      });
      if (!userResp.ok) {
        return sendJson(res, 401, { error: 'Unauthorized: Session token invalid or expired' }, corsHeaders);
      }
      authUser = await userResp.json();
      break;
    } catch (err) {
      if (a === 0) {
        await new Promise((r) => setTimeout(r, 150));
        continue;
      }
      return sendJson(res, 401, { error: 'Unauthorized: Could not verify session' }, corsHeaders);
    }
  }

  if (!authUser?.id || !UUID_RE.test(authUser.id)) {
    return sendJson(res, 401, { error: 'Unauthorized: Invalid user identity' }, corsHeaders);
  }

  let body;
  try {
    body = await readJsonBody(req);
  } catch {
    return sendJson(res, 400, { error: 'Invalid JSON request payload' }, corsHeaders);
  }

  const grader = getExamGrader();
  const attemptIdRaw = body.attemptId ? String(body.attemptId).trim() : '';
  const attemptUuid = UUID_RE.test(attemptIdRaw) ? attemptIdRaw : '';

  // Infer testId from attempt row if client omitted it
  let rawTestId = body.testId ? String(body.testId).trim() : '';
  if (!rawTestId && attemptUuid) {
    const byIdRes = await supabaseRest(
      `test_attempts?id=eq.${encodeURIComponent(attemptUuid)}&select=*&limit=1`,
      { token }
    );
    const matched = Array.isArray(byIdRes.data) ? byIdRes.data[0] : null;
    if (matched) {
      if (matched.user_id !== authUser.id) {
        return sendJson(res, 403, { error: 'Forbidden: Attempt ownership mismatch' }, corsHeaders);
      }
      rawTestId = matched.test_id || '';
    }
  }

  if (!rawTestId) {
    return sendJson(res, 400, { error: 'Missing required field: testId' }, corsHeaders);
  }

  const canon = grader.canonicalizeTestKey(rawTestId, body.testCode);
  const canonTestId = canon.testId;
  const aliasId = canon.aliasId;

  // 2. Check existing attempt(s) for this (user, test_id)
  const existingRes = await supabaseRest(
    `test_attempts?user_id=eq.${encodeURIComponent(authUser.id)}&or=(test_id.eq.${encodeURIComponent(canonTestId)},test_id.eq.${encodeURIComponent(aliasId)})&select=*&order=submitted_at.desc.nullslast,updated_at.desc.nullslast&limit=10`,
    { token }
  );

  const existingRows = Array.isArray(existingRes.data) ? existingRes.data : [];
  if (attemptUuid) {
    // Explicit ownership verification if an attemptId was given
    const idCheck = await supabaseRest(
      `test_attempts?id=eq.${encodeURIComponent(attemptUuid)}&select=id,user_id&limit=1`,
      { token }
    );
    const idRow = Array.isArray(idCheck.data) ? idCheck.data[0] : null;
    if (idRow && idRow.user_id !== authUser.id) {
      return sendJson(res, 403, { error: 'Forbidden: Attempt ownership mismatch' }, corsHeaders);
    }
  }

  // Idempotent return if student already completed/submitted this test
  const alreadyDone = existingRows.find(
    (r) => r.status === 'completed' || r.status === 'submitted'
  );
  if (alreadyDone) {
    return sendJson(
      res,
      200,
      {
        ok: true,
        alreadySubmitted: true,
        attempt: alreadyDone,
        marks: Number(alreadyDone.obtained_marks || 0),
        maxMarks: Number(alreadyDone.total_marks || 300),
        submissionReason: alreadyDone.submission_reason || 'manual'
      },
      corsHeaders
    );
  }

  const existingInProgress =
    existingRows.find((r) => r.id === attemptUuid && r.status === 'in_progress') ||
    existingRows.find((r) => r.status === 'in_progress') ||
    null;

  // 3. Load canonical paper + live overrides and grade server-side
  const basePaper = loadCanonicalPaper(canon);
  let overridesList = [];
  try {
    const ovRes = await supabaseRest(
      `question_overrides?test_id=eq.${encodeURIComponent(canonTestId)}&select=*`,
      { token }
    );
    if (ovRes.ok && Array.isArray(ovRes.data)) {
      overridesList = ovRes.data;
    }
  } catch {}

  const gradedPaper = basePaper ? grader.mergeQuestionOverrides(basePaper, overridesList) : null;
  const incomingResponses =
    body.responses && typeof body.responses === 'object' ? body.responses : {};
  const incomingStatuses =
    body.statuses && typeof body.statuses === 'object' ? body.statuses : {};
  const incomingTimings =
    body.questionTimings && typeof body.questionTimings === 'object'
      ? body.questionTimings
      : {};

  // Clean response map preserving 0 / "0" / Option A
  const cleanResponses = {};
  Object.entries(incomingResponses).forEach(([k, v]) => {
    if (grader.isQuestionAttempted(v)) {
      cleanResponses[String(k)] = v;
    }
  });

  const cleanStatuses = {};
  Object.entries(incomingStatuses).forEach(([k, v]) => {
    if (v) cleanStatuses[String(k)] = v;
  });
  Object.keys(cleanResponses).forEach((k) => {
    if (cleanStatuses[k] === 'marked') cleanStatuses[k] = 'marked_answered';
    else if (!cleanStatuses[k]) cleanStatuses[k] = 'answered';
  });

  const evalResult = gradedPaper
    ? grader.gradeExam(gradedPaper, cleanResponses, incomingTimings, cleanStatuses)
    : {
        totalMarksScored: 0,
        totalMaxMarks: canon.kind === 'pta' ? 180 : 300,
        percentage: 0,
        accuracy: 0,
        attemptedCount: 0,
        correctCount: 0,
        partialCount: 0,
        incorrectCount: 0,
        unattemptedCount: 0,
        subjectStats: {},
        timeAnalysis: { totalTimeSpent: 0 }
      };

  const nowIso = new Date().toISOString();
  const reasonRaw = String(body.reason || 'tab_closed').trim();
  const submissionReason = VALID_REASONS.has(reasonRaw) ? reasonRaw : 'tab_closed';

  const durationSec = ((gradedPaper?.durationMinutes) || 180) * 60;
  let timeTakenSeconds = Number(body.timeTakenSeconds || 0);
  if (!timeTakenSeconds && body.timeLeft !== undefined && body.timeLeft !== null) {
    timeTakenSeconds = Math.max(1, durationSec - Math.max(0, Number(body.timeLeft) || 0));
  }
  if (!timeTakenSeconds && existingInProgress?.started_at) {
    const elapsed = Math.round((Date.now() - Date.parse(existingInProgress.started_at)) / 1000);
    if (!isNaN(elapsed) && elapsed > 0) timeTakenSeconds = Math.min(durationSec, elapsed);
  }
  timeTakenSeconds = Math.max(1, Math.round(timeTakenSeconds || 1));

  // Resolve student name cleanly
  let studentName =
    String(
      body.studentName ||
        authUser.user_metadata?.full_name ||
        authUser.user_metadata?.name ||
        ''
    ).trim();
  try {
    const profRes = await supabaseRest(
      `profiles?id=eq.${encodeURIComponent(authUser.id)}&select=full_name,email&limit=1`,
      { token }
    );
    const prof = Array.isArray(profRes.data) ? profRes.data[0] : null;
    if (prof?.full_name && String(prof.full_name).trim()) {
      studentName = String(prof.full_name).trim();
    } else if (!studentName) {
      const em = prof?.email || authUser.email || '';
      if (em && !em.endsWith('@phone.nelovportal.local')) {
        studentName = em.split('@')[0];
      }
    }
    if (!prof) {
      await supabaseRest('profiles?on_conflict=id', {
        method: 'POST',
        token,
        prefer: 'resolution=ignore-duplicates',
        body: {
          id: authUser.id,
          full_name: studentName || 'JEE Aspirant',
          email:
            authUser.email && !authUser.email.endsWith('@phone.nelovportal.local')
              ? authUser.email
              : null,
          updated_at: nowIso
        }
      });
    }
  } catch {}
  if (!studentName) studentName = 'JEE Aspirant';

  const mistakeTags = {
    question_statuses: cleanStatuses,
    marked_for_review: Object.keys(cleanStatuses).filter(
      (k) => cleanStatuses[k] === 'marked' || cleanStatuses[k] === 'marked_answered'
    ),
    marked_answered_ids: Object.keys(cleanStatuses).filter(
      (k) => cleanStatuses[k] === 'marked_answered'
    ),
    submission_trigger: submissionReason,
    submission_reason: submissionReason,
    graded_by_server: true
  };

  const targetId = existingInProgress?.id || attemptUuid || crypto.randomUUID();
  const writePayload = {
    id: targetId,
    user_id: authUser.id,
    test_id: canonTestId,
    exam_type: canon.examType,
    test_type: canon.testType,
    code: canon.code,
    status: 'submitted',
    submission_reason: submissionReason,
    student_name: studentName,
    obtained_marks: Number(evalResult.totalMarksScored || 0),
    total_marks: Number(evalResult.totalMaxMarks || 300),
    percentage: Number(evalResult.percentage || 0),
    accuracy: Number(evalResult.accuracy || 0),
    time_taken_seconds: timeTakenSeconds,
    subject_breakdown: evalResult.subjectStats || {},
    responses: cleanResponses,
    time_per_question: incomingTimings,
    question_timings: incomingTimings,
    mistake_tags: mistakeTags,
    submitted_at: nowIso,
    last_saved_at: nowIso,
    updated_at: nowIso
  };
  if (!existingInProgress) {
    writePayload.started_at = body.startedAt || nowIso;
    writePayload.expires_at = body.expiresAt || new Date(Date.now() + durationSec * 1000).toISOString();
  }

  async function persistAttempt(payloadObj) {
    if (existingInProgress) {
      const updateBody = { ...payloadObj };
      delete updateBody.id;
      delete updateBody.user_id;
      return supabaseRest(
        `test_attempts?id=eq.${encodeURIComponent(existingInProgress.id)}&user_id=eq.${encodeURIComponent(authUser.id)}&status=eq.in_progress`,
        {
          method: 'PATCH',
          token,
          prefer: 'return=representation',
          body: updateBody
        }
      );
    }
    return supabaseRest('test_attempts?on_conflict=id', {
      method: 'POST',
      token,
      prefer: 'resolution=merge-duplicates,return=representation',
      body: payloadObj
    });
  }

  let writeRes = await persistAttempt(writePayload);

  // Graceful compatibility fallback loop if DB schema migration has not been applied yet
  if (!writeRes.ok) {
    const compatPayload = { ...writePayload };
    for (let retryPass = 0; retryPass < 6 && !writeRes.ok; retryPass++) {
      const errMsg = String(writeRes.data?.message || writeRes.data?.details || '');
      let mutated = false;
      if (/chk_test_attempts_status/i.test(errMsg) || /check constraint/i.test(errMsg)) {
        if (compatPayload.status !== 'completed') {
          compatPayload.status = 'completed';
          mutated = true;
        }
      }
      if (/column|schema cache|PGRST204|42703/i.test(errMsg) || String(writeRes.data?.code || '') === 'PGRST204') {
        ['submission_reason', 'student_name', 'last_saved_at', 'started_at', 'expires_at'].forEach((col) => {
          if (col in compatPayload) {
            delete compatPayload[col];
            mutated = true;
          }
        });
        ['question_timings', 'test_type', 'updated_at', 'time_taken_seconds'].forEach((col) => {
          if (col in compatPayload && errMsg.includes(col)) {
            delete compatPayload[col];
            mutated = true;
          }
        });
      }
      if (!mutated) break;
      writeRes = await persistAttempt(compatPayload);
    }
  }

  if (!writeRes.ok) {
    return sendJson(
      res,
      500,
      {
        error: writeRes.data?.message || 'Failed to finalize attempt in Supabase',
        details: writeRes.data
      },
      corsHeaders
    );
  }

  const savedRow = Array.isArray(writeRes.data) ? writeRes.data[0] : writeRes.data;
  return sendJson(
    res,
    200,
    {
      ok: true,
      alreadySubmitted: false,
      attempt: savedRow || writePayload,
      attemptId: savedRow?.id || targetId,
      testId: canonTestId,
      marks: evalResult.totalMarksScored,
      maxMarks: evalResult.totalMaxMarks,
      percentage: evalResult.percentage,
      accuracy: evalResult.accuracy,
      submissionReason
    },
    corsHeaders
  );
  } catch (unhandledErr) {
    console.error('[auto-submit] Unhandled handler error:', unhandledErr);
    if (!res.headersSent) {
      return sendJson(
        res,
        500,
        { error: unhandledErr?.message || 'Internal server error during auto-submit' },
        corsHeaders
      );
    }
  }
}
