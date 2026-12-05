// ==============================================================================
// Clean-Room Cached YouTube Channel RSS Handler (Vercel + Local Node Server)
// Validates channelId strictly (/^UC[A-Za-z0-9_-]{22}$/) to prevent SSRF.
// Case 1 verified default: UCVyHQJik6Gz4QZJBvviY7Hg (@nelovmallick-iitd).
// Never throws HTTP 500 — returns { videos: [], source: 'fallback' } on errors.
// ==============================================================================

const CHANNEL_ID_RE = /^UC[A-Za-z0-9_-]{22}$/;
const VIDEO_ID_RE = /^[A-Za-z0-9_-]{11}$/;
const VERIFIED_DEFAULT_CHANNEL_ID = 'UCVyHQJik6Gz4QZJBvviY7Hg';
const CACHE_TTL_MS = 3600 * 1000;

let feedCache = new Map();

export function decodeXmlEntities(text) {
  if (!text) return '';
  return String(text)
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&#(\d+);/g, (_, dec) => {
      const code = Number(dec);
      return Number.isFinite(code) && code > 0 ? String.fromCodePoint(code) : '';
    })
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => {
      const code = parseInt(hex, 16);
      return Number.isFinite(code) && code > 0 ? String.fromCodePoint(code) : '';
    })
    .replace(/\s+/g, ' ')
    .trim();
}

export function inferLectureTag(title) {
  const lower = String(title || '').toLowerCase();
  if (/marathon|live|mega/.test(lower)) return 'Live Marathon';
  if (/pyq|paper|solution|mock|shift|mains|adv/.test(lower) && !/reaction|one shot/.test(lower)) {
    return 'Paper Discussion';
  }
  if (/strategy|roadmap|plan|percentile/.test(lower)) return 'Strategy';
  if (/reaction|amine|aldehyde|ketone|acid|alcohol|phenol|ether|goc|isomer|bonding|kinetic|electro|thermo|halo|hydrocarbon|chem/.test(lower)) {
    return 'Chemistry';
  }
  return 'Lecture';
}

export function parseYouTubeAtomFeed(xmlText, limit = 6) {
  const entries = [];
  if (!xmlText || typeof xmlText !== 'string') return entries;

  const entryMatches = xmlText.match(/<entry>[\s\S]*?<\/entry>/gi) || [];
  const seen = new Set();

  for (const rawEntry of entryMatches) {
    if (entries.length >= limit) break;
    const vidMatch = rawEntry.match(/<yt:videoId>\s*([^<]+?)\s*<\/yt:videoId>/i);
    const titleMatch = rawEntry.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    const pubMatch = rawEntry.match(/<published>\s*([^<]+?)\s*<\/published>/i);

    const videoId = vidMatch ? vidMatch[1].trim() : '';
    if (!VIDEO_ID_RE.test(videoId) || seen.has(videoId)) continue;
    seen.add(videoId);

    const title = decodeXmlEntities(titleMatch ? titleMatch[1] : '') || 'JEE Lecture Session';
    const publishedAt = pubMatch ? pubMatch[1].trim() : undefined;

    entries.push({
      videoId,
      title: title.slice(0, 160),
      tag: inferLectureTag(title),
      publishedAt,
      source: 'rss'
    });
  }

  return entries;
}

export async function getLatestYouTubeVideosPayload() {
  const envChannel = typeof process !== 'undefined' && process.env
    ? (process.env.YOUTUBE_CHANNEL_ID || '').trim()
    : '';
  const candidateChannelId = envChannel || VERIFIED_DEFAULT_CHANNEL_ID;

  if (!CHANNEL_ID_RE.test(candidateChannelId)) {
    return { videos: [], source: 'none' };
  }

  const cached = feedCache.get(candidateChannelId);
  if (cached && Date.now() - cached.fetchedAt < CACHE_TTL_MS) {
    return cached.payload;
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 5000);

  try {
    const feedUrl = `https://www.youtube.com/feeds/videos.xml?channel_id=${encodeURIComponent(candidateChannelId)}`;
    const response = await fetch(feedUrl, {
      method: 'GET',
      headers: {
        Accept: 'application/atom+xml, application/xml, text/xml;q=0.9',
        'User-Agent': 'NelovMallickIITD-Portal/1.0'
      },
      signal: controller.signal
    });

    if (!response.ok) {
      return { videos: [], source: 'fallback' };
    }

    const xml = await response.text();
    const videos = parseYouTubeAtomFeed(xml, 6);
    const payload = { videos, source: videos.length > 0 ? 'rss' : 'fallback' };

    if (videos.length > 0) {
      feedCache.set(candidateChannelId, { fetchedAt: Date.now(), payload });
    }
    return payload;
  } catch {
    return { videos: [], source: 'fallback' };
  } finally {
    clearTimeout(timeoutId);
  }
}

export async function handleYouTubeLatestRequest(req, res, baseHeaders = {}) {
  const headers = {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    'X-Content-Type-Options': 'nosniff',
    ...baseHeaders
  };

  if (req.method === 'OPTIONS') {
    res.writeHead(204, headers);
    return res.end();
  }

  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { ...headers, 'Cache-Control': 'no-store' });
    return res.end(JSON.stringify({ error: 'Method Not Allowed', videos: [], source: 'fallback' }));
  }

  const payload = await getLatestYouTubeVideosPayload();
  res.writeHead(200, headers);
  if (req.method === 'HEAD') {
    return res.end();
  }
  return res.end(JSON.stringify(payload));
}
