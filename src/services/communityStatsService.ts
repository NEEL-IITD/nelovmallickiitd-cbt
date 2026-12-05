// ==============================================================================
// Clean-Room Homepage Community Stats Service
// Single batched RPC call: supabase.rpc('get_homepage_community_stats')
// Zero direct queries on public.test_attempts · Zero PII
// ==============================================================================

import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { getTestById } from '../data/testsIndex';
import { getSeriesForTestId, TestSeriesDefinition } from '../data/testSeriesConfig';

export interface TopStudentEntry {
  rank: number;
  display_name: string;
  initials: string;
  total_marks: number;
  tests_count: number;
  avg_accuracy_pct: number;
}

export interface MostAttemptedTestEntry {
  rank: number;
  test_id: string;
  attempts_count: number;
}

export interface HomepageCommunityStats {
  top_students: TopStudentEntry[];
  most_attempted_tests: MostAttemptedTestEntry[];
  updated_at: string | null;
}

export interface ResolvedCommunityTestMeta {
  testId: string;
  title: string;
  code: string;
  series: TestSeriesDefinition;
  scheduleHash: string;
}

const EMPTY_STATS: HomepageCommunityStats = {
  top_students: [],
  most_attempted_tests: [],
  updated_at: null
};

export function normalizeHomepageCommunityStats(raw: unknown): HomepageCommunityStats {
  if (!raw || typeof raw !== 'object') {
    return { ...EMPTY_STATS };
  }
  const obj = raw as Record<string, unknown>;

  const topStudentsRaw = Array.isArray(obj.top_students) ? obj.top_students : [];
  const top_students: TopStudentEntry[] = topStudentsRaw
    .slice(0, 5)
    .map((entry, idx) => {
      const r = (entry && typeof entry === 'object' ? entry : {}) as Record<string, unknown>;
      const rawName = String(r.display_name || 'Student').trim();
      const safeName = !rawName || rawName.includes('@') ? 'Student' : rawName;
      const rawInitials = String(r.initials || '').replace(/[^a-zA-Z0-9]/g, '').toUpperCase().slice(0, 2);
      const totalMarksNum = Number(r.total_marks);
      const testsCountNum = Number(r.tests_count);
      const accuracyNum = Number(r.avg_accuracy_pct);
      return {
        rank: Number(r.rank) > 0 ? Number(r.rank) : idx + 1,
        display_name: safeName,
        initials: rawInitials || 'ST',
        total_marks: Number.isFinite(totalMarksNum) ? Math.round(totalMarksNum) : 0,
        tests_count: Number.isFinite(testsCountNum) && testsCountNum >= 0 ? Math.round(testsCountNum) : 0,
        avg_accuracy_pct:
          Number.isFinite(accuracyNum) ? Math.min(100, Math.max(0, Math.round(accuracyNum))) : 0
      };
    });

  const testsRaw = Array.isArray(obj.most_attempted_tests) ? obj.most_attempted_tests : [];
  const most_attempted_tests: MostAttemptedTestEntry[] = testsRaw
    .slice(0, 5)
    .map((entry, idx) => {
      const r = (entry && typeof entry === 'object' ? entry : {}) as Record<string, unknown>;
      const attemptsNum = Number(r.attempts_count);
      return {
        rank: Number(r.rank) > 0 ? Number(r.rank) : idx + 1,
        test_id: String(r.test_id || '').trim(),
        attempts_count: Number.isFinite(attemptsNum) && attemptsNum >= 0 ? Math.round(attemptsNum) : 0
      };
    })
    .filter((t) => Boolean(t.test_id));

  const updatedAt = typeof obj.updated_at === 'string' && obj.updated_at.trim() ? obj.updated_at.trim() : null;

  return {
    top_students,
    most_attempted_tests,
    updated_at: updatedAt
  };
}

export function resolveCommunityTestMeta(testId: string): ResolvedCommunityTestMeta {
  const cleanId = String(testId || '').trim().toLowerCase();
  const meta = getTestById(cleanId);
  const series = getSeriesForTestId(meta?.id || cleanId);
  const code = meta?.code || cleanId.replace(/^jee-mains-/, '').replace(/-/g, ' ').toUpperCase();
  const title = meta?.subtitle ? `${code} — ${meta.subtitle}` : meta?.title || code;
  return {
    testId: meta?.id || cleanId,
    title,
    code,
    series,
    scheduleHash: `#/schedule?series=${series.slug}`
  };
}

export async function fetchHomepageCommunityStats(): Promise<HomepageCommunityStats> {
  if (!isSupabaseConfigured || !supabase) {
    return { ...EMPTY_STATS };
  }
  try {
    const { data, error } = await supabase.rpc('get_homepage_community_stats');
    if (error || !data) {
      return { ...EMPTY_STATS };
    }
    return normalizeHomepageCommunityStats(data);
  } catch {
    return { ...EMPTY_STATS };
  }
}
