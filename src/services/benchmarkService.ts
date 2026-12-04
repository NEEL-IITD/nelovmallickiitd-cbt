// ==============================================================================
// Question-Level Crowd Benchmarks Service
// Single batched RPC fetch per test load — zero PII, zero N+1 queries
// ==============================================================================

import { supabase, isSupabaseConfigured } from '../lib/supabase';

export interface QuestionBenchmarkMetrics {
  attempted_count: number;
  correct_count: number;
  correct_pct: number;
  attempt_accuracy_pct: number;
  avg_time_sec: number;
  correct_avg_time_sec: number;
}

export interface TestQuestionBenchmarksResponse {
  total_students: number;
  questions: Record<string, QuestionBenchmarkMetrics>;
}

const MEMORY_CACHE: Record<string, { data: TestQuestionBenchmarksResponse; ts: number }> = {};

export function buildAnswerKeyPayloadForBenchmarks(questions: any[] = []): Record<string, any> {
  const keyMap: Record<string, any> = {};
  (questions || []).forEach((q) => {
    if (!q || (q.id === undefined && q.qNo === undefined)) return;
    const qKey = String(q.id ?? q.qNo).trim();
    keyMap[qKey] = {
      type: q.type || 'single_correct',
      answer: q.answer ?? '',
      accepted: Array.isArray(q.acceptedAnswers) ? q.acceptedAnswers : [],
      isBonus: Boolean(q.isBonus),
      bonusMode: q.bonusMode === 'all' ? 'all' : 'attempted',
    };
  });
  return keyMap;
}

export async function fetchTestQuestionBenchmarks(
  testId: string,
  questions: any[] = [],
  forceRefresh = false
): Promise<TestQuestionBenchmarksResponse | null> {
  if (!testId) return null;
  const cacheKey = testId.toLowerCase().trim();
  if (!forceRefresh && MEMORY_CACHE[cacheKey] && Date.now() - MEMORY_CACHE[cacheKey].ts < 120000) {
    return MEMORY_CACHE[cacheKey].data;
  }

  if (!isSupabaseConfigured || !supabase) {
    return null;
  }

  try {
    const answerKey = buildAnswerKeyPayloadForBenchmarks(questions);
    const { data, error } = await supabase.rpc('get_test_question_benchmarks', {
      p_test_id: testId,
      p_answer_key: answerKey,
    });

    if (error || !data || typeof data !== 'object') {
      return null;
    }

    const parsed: TestQuestionBenchmarksResponse = {
      total_students: Number((data as any).total_students ?? 0),
      questions: (data as any).questions && typeof (data as any).questions === 'object' ? (data as any).questions : {},
    };

    MEMORY_CACHE[cacheKey] = { data: parsed, ts: Date.now() };
    return parsed;
  } catch {
    return null;
  }
}
