// ==============================================================================
// Clean-Room YouTube Video ID Extraction & Privacy-Enhanced URL Helpers
// Official youtube-nocookie.com embeds ONLY · Zero third-party brand leakage
// ==============================================================================

export const YOUTUBE_ID_REGEX = /^[A-Za-z0-9_-]{11}$/;
export const YOUTUBE_CHANNEL_ID_REGEX = /^UC[A-Za-z0-9_-]{22}$/;
export const YOUTUBE_CHANNEL_ID = 'UCVyHQJik6Gz4QZJBvviY7Hg';
export const YOUTUBE_CHANNEL_HANDLE_URL = 'https://youtube.com/@nelovmallick-iitd';

const ALLOWED_YOUTUBE_HOSTS = new Set([
  'youtube.com',
  'youtu.be',
  'youtube-nocookie.com',
  'music.youtube.com'
]);

/**
 * Extracts and validates an 11-character YouTube video ID from standard watch,
 * short youtu.be, live, shorts, embed, youtube-nocookie embed URLs, or raw IDs.
 */
export function extractYouTubeVideoId(input: string): string | null {
  const raw = String(input || '').trim();
  if (!raw) return null;

  if (YOUTUBE_ID_REGEX.test(raw)) {
    return raw;
  }

  let candidate = raw;
  if (!/^https?:\/\//i.test(candidate)) {
    if (/^(?:www\.|m\.)?(?:youtube\.com|youtu\.be|youtube-nocookie\.com|music\.youtube\.com)\//i.test(candidate)) {
      candidate = `https://${candidate}`;
    } else {
      return null;
    }
  }

  try {
    const parsed = new URL(candidate);
    const host = parsed.hostname.replace(/^(?:www\.|m\.)/i, '').toLowerCase();
    if (!ALLOWED_YOUTUBE_HOSTS.has(host)) {
      return null;
    }

    if (host === 'youtu.be') {
      const firstSeg = parsed.pathname.split('/').filter(Boolean)[0] || '';
      return YOUTUBE_ID_REGEX.test(firstSeg) ? firstSeg : null;
    }

    const vParam = (parsed.searchParams.get('v') || '').trim();
    if (YOUTUBE_ID_REGEX.test(vParam)) {
      return vParam;
    }

    const segments = parsed.pathname.split('/').filter(Boolean);
    if (segments.length >= 2 && /^(?:live|shorts|embed|v)$/i.test(segments[0])) {
      const idSeg = segments[1].trim();
      return YOUTUBE_ID_REGEX.test(idSeg) ? idSeg : null;
    }

    return null;
  } catch {
    return null;
  }
}

export function getYouTubeThumbnailUrl(id: string): string {
  const clean = extractYouTubeVideoId(id) || id;
  return `https://i.ytimg.com/vi/${clean}/hqdefault.jpg`;
}

export function getYouTubeEmbedUrl(id: string): string {
  const clean = extractYouTubeVideoId(id) || id;
  return `https://www.youtube-nocookie.com/embed/${clean}?rel=0&autoplay=1&modestbranding=1`;
}

export function getYouTubeWatchUrl(id: string): string {
  const clean = extractYouTubeVideoId(id) || id;
  return `https://www.youtube.com/watch?v=${clean}`;
}
