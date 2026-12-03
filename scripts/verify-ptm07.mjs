import fs from 'fs';
import path from 'path';
import vm from 'vm';
import { createRequire } from 'module';

const ROOT = process.cwd();

const LOCKED_OFFICIAL_KEY = {
  1: 'A', 2: 'C', 3: 'C', 4: 'B', 5: 'C', 6: 'C', 7: 'B', 8: 'C', 9: 'A', 10: 'D',
  11: 'C', 12: 'B', 13: 'B', 14: 'B', 15: 'A', 16: 'A', 17: 'C', 18: 'D', 19: 'B', 20: 'A',
  21: '50', 22: '8', 23: '4', 24: '7', 25: '2',
  26: 'A', 27: 'A', 28: 'B', 29: 'C', 30: 'B', 31: 'A', 32: 'A', 33: 'B', 34: 'C', 35: 'A',
  36: 'B', 37: 'B', 38: 'C', 39: 'C', 40: 'C', 41: 'C', 42: 'C', 43: 'D', 44: 'C', 45: 'A',
  46: '4', 47: '6', 48: '5', 49: '6', 50: '2',
  51: 'B', 52: 'C', 53: 'B', 54: 'D', 55: 'A', 56: 'B', 57: 'C', 58: 'C', 59: 'A', 60: 'A',
  61: 'C', 62: 'B', 63: 'B', 64: 'B', 65: 'D', 66: 'C', 67: 'D', 68: 'A', 69: 'C', 70: 'D',
  71: '99', 72: '3', 73: '9', 74: '7', 75: '243',
};

const FORBIDDEN_PATTERNS = [
  /\bcompetishun\b/i,
  /\bnarayana\b/i,
  /\bchaitanya\b/i,
  /\bfiitjee\b/i,
  /\baakash\b/i,
  /\bphysics\s*wallah\b/i,
  /\bvedantu\b/i,
  /\bunacademy\b/i,
  /\ballen\b/i,
  /t\.me\//i,
  /\bapex\b/i,
];

function assert(cond, msg) {
  if (!cond) {
    throw new Error(msg);
  }
}

function extractMathSegments(str) {
  const segments = [];
  if (!str) return segments;
  let s = String(str);
  // Display $$...$$ first
  s = s.replace(/\$\$([\s\S]*?)\$\$/g, (_, inner) => {
    segments.push({ displayMode: true, expr: inner });
    return ' ';
  });
  // Inline $...$
  s.replace(/\$([^$\n]+?)\$/g, (_, inner) => {
    segments.push({ displayMode: false, expr: inner });
    return ' ';
  });
  // Check unmatched single $
  const stripped = s.replace(/\$([^$\n]+?)\$/g, ' ');
  if (stripped.includes('$')) {
    throw new Error(`Unmatched '$' delimiter in text: ${str.slice(0, 120)}`);
  }
  return segments;
}

async function loadKatex() {
  const scratchKatex = path.resolve(
    'C:\\Users\\dasri\\.gemini\\antigravity\\brain\\891ec41f-d0f8-46a7-adac-6aa0cddea39e\\scratch\\katex.min.js'
  );
  let code;
  if (fs.existsSync(scratchKatex)) {
    code = fs.readFileSync(scratchKatex, 'utf8');
  } else {
    const res = await fetch('https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.js');
    if (!res.ok) throw new Error(`Failed to fetch KaTeX 0.16.9: HTTP ${res.status}`);
    code = await res.text();
    fs.writeFileSync(scratchKatex, code, 'utf8');
  }
  const mod = { exports: {} };
  const ctx = { module: mod, exports: mod.exports };
  vm.runInNewContext(code, ctx);
  return mod.exports && typeof mod.exports.renderToString === 'function' ? mod.exports : ctx.katex;
}

async function main() {
  const errors = [];
  const pubJsonPath = path.join(ROOT, 'public/data/tests/jee-main-2027/ptm-07.json');
  const srcJsonPath = path.join(ROOT, 'src/data/tests/jee-main-2027/ptm-07.json');
  const pubJsPath = path.join(ROOT, 'public/data/jee-mains/ptm07.js');
  const srcTsPath = path.join(ROOT, 'src/data/jee-mains/ptm07.ts');

  for (const p of [pubJsonPath, srcJsonPath, pubJsPath, srcTsPath]) {
    assert(fs.existsSync(p), `Missing required file: ${p}`);
  }

  const pubJsonText = fs.readFileSync(pubJsonPath, 'utf8');
  const srcJsonText = fs.readFileSync(srcJsonPath, 'utf8');
  assert(pubJsonText === srcJsonText, 'public and src ptm-07.json files drifted!');

  const paper = JSON.parse(pubJsonText);
  assert(paper.id === 'jee-mains-ptm-07', `Unexpected paper.id: ${paper.id}`);
  assert(paper.totalQuestions === 75, `Expected totalQuestions=75, got ${paper.totalQuestions}`);
  assert(Array.isArray(paper.questions) && paper.questions.length === 75, `Expected 75 questions, got ${paper.questions?.length}`);

  // Validate window object JS script compiles cleanly
  const jsCode = fs.readFileSync(pubJsPath, 'utf8');
  const winCtx = { window: {} };
  vm.runInNewContext(jsCode, winCtx);
  assert(winCtx.window.ptm07Data?.questions?.length === 75, 'window.ptm07Data failed to expose 75 questions');

  // Counts check
  const counts = { Physics: { mcq: 0, num: 0 }, Chemistry: { mcq: 0, num: 0 }, Mathematics: { mcq: 0, num: 0 } };
  const referencedImages = new Set();
  const katex = await loadKatex();
  let katexSegmentsCount = 0;

  for (const q of paper.questions) {
    assert(q.subject in counts, `Q${q.id}: invalid subject ${q.subject}`);
    if (q.type === 'numerical') {
      counts[q.subject].num += 1;
      assert(q.marking.positive === 4 && q.marking.negative === 1, `Q${q.id}: bad marking`);
    } else if (q.type === 'single_correct' || q.type === 'matching_list') {
      counts[q.subject].mcq += 1;
      assert(Array.isArray(q.options) && q.options.length === 4, `Q${q.id}: expected 4 options`);
      if (q.type === 'matching_list') {
        assert(q.matchingList?.listI?.length >= 4 && q.matchingList?.listII?.length >= 4, `Q${q.id}: incomplete matchingList`);
      }
    } else {
      errors.push(`Q${q.id}: unsupported type ${q.type}`);
    }

    const expectedKey = LOCKED_OFFICIAL_KEY[q.id];
    assert(expectedKey !== undefined, `Missing official key for Q${q.id}`);
    if (String(q.answer) !== String(expectedKey)) {
      errors.push(`Q${q.id}: answer mismatch — got "${q.answer}", expected "${expectedKey}"`);
    }
    if (!q.solution || q.solution.trim().length < 25) {
      errors.push(`Q${q.id}: solution missing or too short`);
    }
    if (!q.explanation || q.explanation.trim().length < 25) {
      errors.push(`Q${q.id}: explanation missing or too short`);
    }

    const textBlobs = [q.question, q.solution, q.explanation];
    if (q.options) q.options.forEach(o => textBlobs.push(o.text));
    if (q.matchingList) {
      q.matchingList.listI.forEach(i => textBlobs.push(i.text));
      q.matchingList.listII.forEach(i => textBlobs.push(i.text));
    }

    for (const blob of textBlobs) {
      if (!blob) continue;
      for (const rx of FORBIDDEN_PATTERNS) {
        if (rx.test(blob)) {
          errors.push(`Q${q.id}: forbidden string matched ${rx} in "${blob.slice(0, 80)}"`);
        }
      }
      try {
        const segs = extractMathSegments(blob);
        for (const seg of segs) {
          katex.renderToString(seg.expr, { displayMode: seg.displayMode, throwOnError: true, strict: false });
          katexSegmentsCount += 1;
        }
      } catch (e) {
        errors.push(`Q${q.id} KaTeX error: ${e.message}`);
      }
    }

    const imgs = [
      ...(q.images || []),
      ...(q.solutionImages || []),
      ...(q.options || []).map(o => o.image).filter(Boolean),
    ];
    for (const imgRel of imgs) {
      assert(imgRel.startsWith('/images/ptm-07/'), `Q${q.id}: unexpected image path ${imgRel}`);
      const fullImgPath = path.join(ROOT, 'public', imgRel.slice(1));
      if (!fs.existsSync(fullImgPath)) {
        errors.push(`Q${q.id}: missing image file ${fullImgPath}`);
        continue;
      }
      const buf = fs.readFileSync(fullImgPath);
      if (buf.length < 2000 || buf.subarray(0, 8).toString('hex') !== '89504e470d0a1a0a') {
        errors.push(`Q${q.id}: invalid or tiny PNG at ${imgRel} (${buf.length} bytes)`);
      }
      referencedImages.add(path.basename(fullImgPath));
    }
  }

  for (const subj of ['Physics', 'Chemistry', 'Mathematics']) {
    assert(counts[subj].mcq === 20, `${subj}: expected 20 MCQs, got ${counts[subj].mcq}`);
    assert(counts[subj].num === 5, `${subj}: expected 5 numericals, got ${counts[subj].num}`);
  }

  // Check for orphan PNGs in public/images/ptm-07
  const diskImages = fs.readdirSync(path.join(ROOT, 'public/images/ptm-07')).filter(f => f.endsWith('.png'));
  const unreferenced = diskImages.filter(f => !referencedImages.has(f));
  if (unreferenced.length > 0) {
    errors.push(`Unreferenced PNGs on disk in public/images/ptm-07: ${unreferenced.join(', ')}`);
  }

  // Check brand safety in testsIndex & scheduleData PTM 07 entries
  for (const checkFile of [
    'public/data/scheduleData.js',
    'src/data/scheduleData.ts',
    'public/data/testsIndex.js',
    'src/data/testsIndex.ts',
    'supabase/migrations/2026_setup_ptm07_live.sql',
  ]) {
    const content = fs.readFileSync(path.join(ROOT, checkFile), 'utf8');
    for (const rx of FORBIDDEN_PATTERNS) {
      if (rx.test(content)) {
        errors.push(`Brand safety check failed in ${checkFile}: matched ${rx}`);
      }
    }
  }

  if (errors.length > 0) {
    console.error('FAILED PTM 07 VERIFICATION WITH ERRORS:');
    for (const err of errors) console.error(' -', err);
    process.exit(1);
  }

  console.log('✓ Verified PTM 07 counts: 75/75 (25/25/25; 20 MCQ + 5 Numerical per subject)');
  console.log('✓ Verified 75/75 official keys verbatim');
  console.log('✓ Verified 75/75 complete solutions & explanations (>=25 chars each)');
  console.log(`✓ Verified ${katexSegmentsCount} KaTeX math segments rendered with 0 syntax errors`);
  console.log(`✓ Verified ${referencedImages.size}/${diskImages.length} PNG diagrams exist on disk (>2KB, valid PNG, 0 orphans)`);
  console.log('✓ Verified 0 third-party coaching names or watermarks');
}

main().catch((err) => {
  console.error('FATAL:', err);
  process.exit(1);
});
