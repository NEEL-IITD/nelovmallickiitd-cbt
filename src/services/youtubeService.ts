// ==============================================================================
// Clean-Room YouTube Lectures Data Service & Admin CRUD
// Merge priority (deduplicated by videoId, max 6 items):
//   1. Active public.featured_videos (sort_order ASC, created_at DESC)
//   2. Cached /api/youtube/latest channel RSS feed (@nelovmallick-iitd)
//   3. Verified lecturesIndex chapters fallback (Case 1 channel match confirmed)
// Graceful fallback on missing tables/network failures · Admin CRUD locked by RLS
// ==============================================================================

import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { allChapters } from '../data/lectures/lecturesIndex';
import { extractYouTubeVideoId } from '../utils/youtube';

export type HomepageVideoSource = 'pinned' | 'rss' | 'index';

export interface HomepageYouTubeVideo {
  videoId: string;
  title: string;
  tag: string;
  publishedAt?: string;
  source: HomepageVideoSource;
}

export interface FeaturedVideoRecord {
  id: string;
  video_id: string;
  title: string;
  tag: string;
  sort_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface UpsertFeaturedVideoInput {
  id?: string;
  videoInput: string;
  title: string;
  tag: string;
  sortOrder?: number;
  isActive?: boolean;
}

export const YOUTUBE_TAG_PRESETS = [
  'Live Marathon',
  'Chemistry',
  'Paper Discussion',
  'Strategy',
  'Lecture'
] as const;

const ADMIN_EMAIL = 'mallicknelov@gmail.com';
const FEATURED_SELECT_COLS = 'id, video_id, title, tag, sort_order, is_active, created_at, updated_at';

function normalizeTitle(raw: unknown): string {
  return String(raw || '').replace(/\s+/g, ' ').trim().slice(0, 160);
}

function normalizeTag(raw: unknown): string {
  const clean = String(raw || '').replace(/\s+/g, ' ').trim().slice(0, 40);
  return clean || 'Lecture';
}

function inferTagFromChapter(chapterName: string, title: string): string {
  const hay = `${chapterName} ${title}`.toLowerCase();
  if (/marathon|1600|mega/.test(hay)) return 'Live Marathon';
  if (/pyq|mock|cbt|solutions/.test(hay)) return 'Paper Discussion';
  if (/strategy|roadmap/.test(hay)) return 'Strategy';
  if (/chem|reaction|amine|aldehyde|ketone|acid|alcohol|phenol|ether|bond|kinetic|electro|thermo|ionic|isomer|goc|halo|hydrocarbon/.test(hay)) {
    return 'Chemistry';
  }
  return 'Lecture';
}

function normalizeFeaturedRow(row: Record<string, unknown>): FeaturedVideoRecord {
  const sortNum = Number(row.sort_order);
  return {
    id: String(row.id || ''),
    video_id: String(row.video_id || '').trim(),
    title: normalizeTitle(row.title) || 'JEE Lecture Session',
    tag: normalizeTag(row.tag),
    sort_order: Number.isFinite(sortNum) ? Math.trunc(sortNum) : 0,
    is_active: Boolean(row.is_active),
    created_at: String(row.created_at || ''),
    updated_at: String(row.updated_at || '')
  };
}

function buildIndexFallbackVideos(limit = 6): HomepageYouTubeVideo[] {
  const results: HomepageYouTubeVideo[] = [];
  const seenIds = new Set<string>();
  const seenTitles = new Set<string>();

  // Pass 1: take representative lead video from distinct verified chapters for variety
  for (const ch of allChapters || []) {
    if (results.length >= limit) break;
    const first = (ch.lectures || [])[0];
    if (!first) continue;
    const vid = extractYouTubeVideoId(first.videoId || '');
    if (!vid || seenIds.has(vid)) continue;
    const baseTitle = normalizeTitle(first.title) || normalizeTitle(ch.chapterName);
    seenIds.add(vid);
    seenTitles.add(baseTitle.toLowerCase());
    results.push({
      videoId: vid,
      title: baseTitle,
      tag: inferTagFromChapter(ch.chapterName || '', baseTitle),
      source: 'index'
    });
  }

  // Pass 2: top up if fewer than limit
  if (results.length < limit) {
    for (const ch of allChapters || []) {
      for (const lec of ch.lectures || []) {
        if (results.length >= limit) break;
        const vid = extractYouTubeVideoId(lec.videoId || '');
        if (!vid || seenIds.has(vid)) continue;
        seenIds.add(vid);
        const title = seenTitles.has(normalizeTitle(lec.title).toLowerCase())
          ? normalizeTitle(`${ch.chapterName} · ${lec.lectureNumber || ''} — ${lec.title}`)
          : normalizeTitle(lec.title);
        results.push({
          videoId: vid,
          title,
          tag: inferTagFromChapter(ch.chapterName || '', title),
          source: 'index'
        });
      }
      if (results.length >= limit) break;
    }
  }

  return results;
}

async function fetchActivePinnedVideos(): Promise<HomepageYouTubeVideo[]> {
  if (!isSupabaseConfigured || !supabase) return [];
  try {
    const { data, error } = await supabase
      .from('featured_videos')
      .select('video_id, title, tag, sort_order, created_at')
      .eq('is_active', true)
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: false })
      .limit(12);

    if (error || !Array.isArray(data)) return [];
    const list: HomepageYouTubeVideo[] = [];
    for (const row of data) {
      const vid = extractYouTubeVideoId(String((row as any).video_id || ''));
      if (!vid) continue;
      list.push({
        videoId: vid,
        title: normalizeTitle((row as any).title) || 'JEE Lecture Session',
        tag: normalizeTag((row as any).tag),
        publishedAt: typeof (row as any).created_at === 'string' ? (row as any).created_at : undefined,
        source: 'pinned'
      });
    }
    return list;
  } catch {
    return [];
  }
}

async function fetchRssVideos(): Promise<HomepageYouTubeVideo[]> {
  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timeout = controller ? setTimeout(() => controller.abort(), 5000) : null;

  try {
    const resp = await fetch('/api/youtube/latest', {
      method: 'GET',
      headers: { Accept: 'application/json' },
      ...(controller ? { signal: controller.signal } : {})
    });
    if (!resp.ok) return [];
    const ctype = resp.headers.get('content-type') || '';
    if (!ctype.includes('json')) return [];
    const json = await resp.json();
    if (!json || !Array.isArray(json.videos)) return [];
    const out: HomepageYouTubeVideo[] = [];
    for (const item of json.videos) {
      const vid = extractYouTubeVideoId(String(item?.videoId || ''));
      if (!vid) continue;
      out.push({
        videoId: vid,
        title: normalizeTitle(item?.title) || 'JEE Lecture Session',
        tag: normalizeTag(item?.tag),
        publishedAt: typeof item?.publishedAt === 'string' ? item.publishedAt : undefined,
        source: 'rss'
      });
    }
    return out;
  } catch {
    return [];
  } finally {
    if (timeout) clearTimeout(timeout);
  }
}

export async function fetchHomepageYouTubeVideos(maxItems = 6): Promise<HomepageYouTubeVideo[]> {
  const [pinnedRes, rssRes] = await Promise.allSettled([
    fetchActivePinnedVideos(),
    fetchRssVideos()
  ]);

  const pinned = pinnedRes.status === 'fulfilled' ? pinnedRes.value : [];
  const rss = rssRes.status === 'fulfilled' ? rssRes.value : [];
  const indexed = buildIndexFallbackVideos(maxItems);

  const merged: HomepageYouTubeVideo[] = [];
  const seen = new Set<string>();

  for (const item of [...pinned, ...rss, ...indexed]) {
    if (merged.length >= maxItems) break;
    if (!item.videoId || seen.has(item.videoId)) continue;
    seen.add(item.videoId);
    merged.push(item);
  }

  return merged;
}

async function assertAdminSession(): Promise<void> {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error('Cloud connection is unavailable.');
  }
  const { data } = await supabase.auth.getUser();
  const email = String(data?.user?.email || '').trim().toLowerCase();
  if (email !== ADMIN_EMAIL) {
    throw new Error('Unauthorized: Only mallicknelov@gmail.com can manage featured videos.');
  }
}

export async function listAllFeaturedVideos(): Promise<FeaturedVideoRecord[]> {
  if (!isSupabaseConfigured || !supabase) return [];
  await assertAdminSession();
  const { data, error } = await supabase
    .from('featured_videos')
    .select(FEATURED_SELECT_COLS)
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: false });

  if (error) {
    throw new Error(error.message || 'Failed to load featured YouTube videos.');
  }
  return (data || []).map((row) => normalizeFeaturedRow(row as Record<string, unknown>));
}

export async function upsertFeaturedVideo(input: UpsertFeaturedVideoInput): Promise<FeaturedVideoRecord> {
  await assertAdminSession();
  if (!supabase) throw new Error('Cloud connection is unavailable.');

  const videoId = extractYouTubeVideoId(input.videoInput);
  if (!videoId) {
    throw new Error('Enter a valid YouTube URL (watch?v=, youtu.be/, /live/, /shorts/) or 11-character Video ID.');
  }

  const title = normalizeTitle(input.title);
  if (title.length < 2 || title.length > 160) {
    throw new Error('Title must be between 2 and 160 characters.');
  }

  const tag = normalizeTag(input.tag);
  const sortOrderNum = Number(input.sortOrder ?? 0);
  const sort_order = Number.isFinite(sortOrderNum) ? Math.trunc(sortOrderNum) : 0;
  const is_active = input.isActive !== undefined ? Boolean(input.isActive) : true;
  const updated_at = new Date().toISOString();

  if (input.id) {
    const { data, error } = await supabase
      .from('featured_videos')
      .update({ video_id: videoId, title, tag, sort_order, is_active, updated_at })
      .eq('id', input.id)
      .select(FEATURED_SELECT_COLS)
      .single();

    if (error) {
      throw new Error(error.message || 'Failed to update featured video.');
    }
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('nelov_featured_videos_updated'));
    }
    return normalizeFeaturedRow(data as Record<string, unknown>);
  }

  const { data, error } = await supabase
    .from('featured_videos')
    .upsert(
      { video_id: videoId, title, tag, sort_order, is_active, updated_at },
      { onConflict: 'video_id' }
    )
    .select(FEATURED_SELECT_COLS)
    .single();

  if (error) {
    throw new Error(error.message || 'Failed to save featured video.');
  }
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('nelov_featured_videos_updated'));
  }
  return normalizeFeaturedRow(data as Record<string, unknown>);
}

export async function toggleFeaturedVideoActive(id: string, isActive: boolean): Promise<FeaturedVideoRecord> {
  await assertAdminSession();
  if (!supabase) throw new Error('Cloud connection is unavailable.');
  const { data, error } = await supabase
    .from('featured_videos')
    .update({ is_active: Boolean(isActive), updated_at: new Date().toISOString() })
    .eq('id', id)
    .select(FEATURED_SELECT_COLS)
    .single();

  if (error) {
    throw new Error(error.message || 'Failed to toggle featured video visibility.');
  }
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('nelov_featured_videos_updated'));
  }
  return normalizeFeaturedRow(data as Record<string, unknown>);
}

export async function deleteFeaturedVideo(id: string): Promise<boolean> {
  await assertAdminSession();
  if (!supabase) throw new Error('Cloud connection is unavailable.');
  const { error } = await supabase
    .from('featured_videos')
    .delete()
    .eq('id', id);

  if (error) {
    throw new Error(error.message || 'Failed to delete featured video.');
  }
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('nelov_featured_videos_updated'));
  }
  return true;
}
