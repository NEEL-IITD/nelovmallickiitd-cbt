// ==============================================================================
// Clean-Room 3D YouTube Lectures Section (@nelovmallick-iitd)
// Click-to-play facade (ZERO iframes on initial load) · youtube-nocookie.com
// Falls back cleanly to 3D Channel Showcase when 0 verified videos exist
// ==============================================================================

import React, { useEffect, useState, useCallback } from 'react';
import { ExternalLink, Play, Radio, Tv, Layers } from 'lucide-react';
import {
  fetchHomepageYouTubeVideos,
  HomepageYouTubeVideo
} from '../../services/youtubeService';
import {
  getYouTubeEmbedUrl,
  getYouTubeThumbnailUrl,
  getYouTubeWatchUrl,
  YOUTUBE_CHANNEL_HANDLE_URL
} from '../../utils/youtube';
import { Tilt3DCard } from '../ui/Tilt3DCard';

function formatVideoDate(iso?: string): string {
  if (!iso) return '';
  try {
    const dt = new Date(iso);
    if (Number.isNaN(dt.getTime())) return '';
    return new Intl.DateTimeFormat('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    }).format(dt);
  } catch {
    return '';
  }
}

function sourceLabel(source: HomepageYouTubeVideo['source']): string {
  if (source === 'pinned') return 'Featured';
  if (source === 'rss') return 'Latest Upload';
  return 'Lecture Library';
}

export const YouTubeLecturesSection: React.FC = () => {
  const [videos, setVideos] = useState<HomepageYouTubeVideo[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [failedThumbs, setFailedThumbs] = useState<Record<string, boolean>>({});

  const loadVideos = useCallback(async (keepPlaying = false) => {
    try {
      const items = await fetchHomepageYouTubeVideos(6);
      setVideos(items);
      setActiveIdx((prev) => (prev < items.length ? prev : 0));
      if (!keepPlaying) {
        setIsPlaying(false);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadVideos(false);
    const onUpdated = () => {
      loadVideos(false);
    };
    window.addEventListener('nelov_featured_videos_updated', onUpdated);
    return () => {
      window.removeEventListener('nelov_featured_videos_updated', onUpdated);
    };
  }, [loadVideos]);

  const activeVideo = videos[activeIdx] || null;
  const playlistItems = videos.slice(0, 5);

  const handleSelectVideo = (idx: number) => {
    setActiveIdx(idx);
    setIsPlaying(false);
  };

  const handleThumbError = (videoId: string) => {
    setFailedThumbs((prev) => ({ ...prev, [videoId]: true }));
  };

  const activeThumbBroken = activeVideo ? Boolean(failedThumbs[activeVideo.videoId]) : false;

  return (
    <section
      id="youtube-lectures"
      data-testid="youtube-lectures-section"
      className="scroll-mt-24 py-16 sm:py-24 relative bg-white dark:bg-[#080B14] border-b border-slate-200/80 dark:border-white/5"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Channel Header Card */}
        <div style={{ perspective: '1200px' }}>
          <Tilt3DCard
            maxTilt={3}
            perspective={1200}
            className="rounded-3xl border border-slate-200/90 dark:border-[#F5C451]/25 bg-slate-50/90 dark:bg-[#0D1426]/85 backdrop-blur-xl p-6 sm:p-8 shadow-xl transition-[border-color,box-shadow] duration-200"
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
              <div className="flex items-start gap-4 min-w-0">
                <div
                  className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#DC2626] text-white flex items-center justify-center shrink-0 shadow-[0_8px_24px_-6px_rgba(220,38,38,0.6)]"
                  aria-hidden="true"
                >
                  <Play className="w-6 h-6 fill-white translate-x-0.5" />
                </div>
                <div className="space-y-1.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
                      Nelov Mallick (IIT Delhi) — YouTube
                    </h2>
                    <span className="px-2.5 py-0.5 rounded-full bg-red-50 dark:bg-red-950/60 border border-red-200 dark:border-red-500/35 text-red-700 dark:text-red-300 text-xs font-mono font-bold">
                      @nelovmallick-iitd
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-300 max-w-2xl leading-relaxed">
                    Free long-form JEE Chemistry lectures, live marathon streams, concept deep-dives, and mock paper discussions.
                  </p>
                </div>
              </div>

              <a
                href={YOUTUBE_CHANNEL_HANDLE_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="youtube-channel-cta"
                className="shrink-0 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-[#DC2626] hover:bg-red-700 text-white font-extrabold text-xs sm:text-sm shadow-lg transition-transform hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>Watch &amp; Subscribe on YouTube</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </Tilt3DCard>
        </div>

        {/* Loading Shimmer */}
        {loading ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" data-testid="youtube-loading-skeleton">
            <div className="lg:col-span-8 rounded-3xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0D1426]/85 p-5 space-y-4 animate-pulse">
              <div className="aspect-video w-full rounded-2xl bg-slate-200 dark:bg-white/10" />
              <div className="h-5 w-2/3 rounded bg-slate-200 dark:bg-white/10" />
              <div className="h-4 w-1/3 rounded bg-slate-200 dark:bg-white/10" />
            </div>
            <div className="lg:col-span-4 space-y-3">
              {[0, 1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="h-24 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0D1426]/85 animate-pulse"
                />
              ))}
            </div>
          </div>
        ) : videos.length > 0 && activeVideo ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left: 8-col Featured Privacy-Enhanced Facade / Player */}
            <div className="lg:col-span-8 min-w-0" style={{ perspective: '1200px' }}>
              <Tilt3DCard
                maxTilt={isPlaying ? 0 : 2.5}
                glare={!isPlaying}
                scale={isPlaying ? 1 : 1.006}
                perspective={1200}
                className="rounded-3xl border border-slate-200/90 dark:border-white/15 bg-white/95 dark:bg-[#0D1426]/90 backdrop-blur-xl p-4 sm:p-5 shadow-xl space-y-4 transition-[border-color,box-shadow] duration-200"
              >
                <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-[#080D1B] border border-slate-200/60 dark:border-white/10">
                  {isPlaying ? (
                    <iframe
                      data-testid="youtube-active-iframe"
                      src={getYouTubeEmbedUrl(activeVideo.videoId)}
                      title={activeVideo.title}
                      loading="lazy"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      referrerPolicy="strict-origin-when-cross-origin"
                      allowFullScreen
                      className="w-full h-full border-0"
                    />
                  ) : (
                    <div className="relative w-full h-full group">
                      {!activeThumbBroken ? (
                        <img
                          src={getYouTubeThumbnailUrl(activeVideo.videoId)}
                          alt={activeVideo.title}
                          loading="lazy"
                          onError={() => handleThumbError(activeVideo.videoId)}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-[#080D1B] via-[#121C36] to-[#281C08] flex flex-col items-center justify-center p-6 text-center">
                          <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#F5C451] font-bold">
                            Nelov Mallick · IIT Delhi
                          </span>
                          <p className="text-sm sm:text-base font-extrabold text-white mt-2 max-w-md line-clamp-2">
                            {activeVideo.title}
                          </p>
                        </div>
                      )}

                      {/* Dark readability scrim */}
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#060912]/90 via-[#060912]/30 to-[#060912]/55 pointer-events-none"
                      />

                      {/* Top Badges */}
                      <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
                        <span className="px-2.5 py-1 rounded-full bg-[#0D1426]/85 backdrop-blur-md border border-[#F5C451]/45 text-[#F5C451] text-[11px] font-extrabold uppercase tracking-wider">
                          {activeVideo.tag}
                        </span>
                        <span className="px-2.5 py-1 rounded-full bg-black/65 backdrop-blur-md border border-white/15 text-zinc-200 text-[10px] font-mono font-bold uppercase tracking-wider">
                          {sourceLabel(activeVideo.source)}
                        </span>
                      </div>

                      {/* Centered Glowing 3D Play Trigger */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <button
                          type="button"
                          data-testid="youtube-facade-play-btn"
                          aria-label={`Play video: ${activeVideo.title}`}
                          onClick={() => setIsPlaying(true)}
                          className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#DC2626] hover:bg-red-500 text-white flex items-center justify-center shadow-[0_0_38px_rgba(220,38,38,0.75)] ring-4 ring-[#F5C451]/50 transition-transform duration-200 hover:scale-110 active:scale-95 focus:outline-none focus-visible:ring-4 focus-visible:ring-white"
                        >
                          <Play className="w-7 h-7 sm:w-8 sm:h-8 fill-white translate-x-0.5" />
                        </button>
                      </div>

                      {/* Bottom Title Overlay */}
                      <div className="absolute bottom-3 left-3 right-3 pointer-events-none">
                        <p className="text-xs sm:text-sm font-bold text-white line-clamp-2 drop-shadow">
                          {activeVideo.title}
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Metadata Footer Below Player */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-red-50 dark:bg-red-950/60 border border-red-200 dark:border-red-500/35 text-red-700 dark:text-red-300 text-[11px] font-extrabold">
                        {activeVideo.tag}
                      </span>
                      {formatVideoDate(activeVideo.publishedAt) && (
                        <span className="text-[11px] font-mono font-semibold text-slate-500 dark:text-zinc-400">
                          {formatVideoDate(activeVideo.publishedAt)}
                        </span>
                      )}
                      <span className="text-[11px] font-mono text-slate-400 dark:text-zinc-500">
                        Privacy-Enhanced Embed
                      </span>
                    </div>
                    <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white leading-snug break-words">
                      {activeVideo.title}
                    </h3>
                  </div>

                  <a
                    href={getYouTubeWatchUrl(activeVideo.videoId)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 dark:border-white/15 bg-slate-50 dark:bg-white/5 hover:border-[#F5C451] text-slate-800 dark:text-zinc-100 text-xs font-extrabold transition-colors"
                  >
                    <span>Open on YouTube</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </Tilt3DCard>
            </div>

            {/* Right: 4-col Vertical Playlist Rail (up to 5 cards) */}
            <div className="lg:col-span-4 space-y-3 min-w-0" data-testid="youtube-playlist-rail">
              <div className="flex items-center justify-between px-1">
                <span className="text-xs font-mono font-extrabold uppercase tracking-wider text-slate-500 dark:text-[#F5C451]">
                  Up Next &amp; Pinned Sessions ({playlistItems.length})
                </span>
                <a
                  href={`${YOUTUBE_CHANNEL_HANDLE_URL}/playlists`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-red-600 dark:text-red-400 hover:underline"
                >
                  All Playlists →
                </a>
              </div>

              <div className="space-y-2.5">
                {playlistItems.map((vid, idx) => {
                  const isActive = idx === activeIdx;
                  const broken = Boolean(failedThumbs[vid.videoId]);
                  const dateText = formatVideoDate(vid.publishedAt);
                  return (
                    <button
                      key={vid.videoId}
                      type="button"
                      data-testid={`youtube-rail-item-${vid.videoId}`}
                      onClick={() => handleSelectVideo(idx)}
                      className={`w-full text-left rounded-2xl border p-2.5 flex items-center gap-3 transition-[border-color,box-shadow] duration-150 ${
                        isActive
                          ? 'border-[#F5C451] dark:border-[#F5C451] bg-amber-50/70 dark:bg-[#11192E] shadow-md ring-1 ring-[#F5C451]/40'
                          : 'border-slate-200/90 dark:border-white/10 bg-white dark:bg-[#0D1426]/85 hover:border-red-400/60 dark:hover:border-[#F5C451]/50'
                      }`}
                    >
                      <div className="relative w-28 aspect-video rounded-xl overflow-hidden bg-[#080D1B] shrink-0 border border-slate-200/60 dark:border-white/10">
                        {!broken ? (
                          <img
                            src={getYouTubeThumbnailUrl(vid.videoId)}
                            alt={vid.title}
                            loading="lazy"
                            onError={() => handleThumbError(vid.videoId)}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full bg-gradient-to-br from-[#0B1222] to-[#261A08] flex items-center justify-center text-[10px] font-mono font-bold text-[#F5C451]">
                            JEE
                          </div>
                        )}
                        <span className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-black/75 text-white text-[9px] font-mono font-bold">
                          #{idx + 1}
                        </span>
                      </div>

                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="px-2 py-0.5 rounded-full bg-red-50 dark:bg-red-950/60 text-red-700 dark:text-red-300 text-[10px] font-extrabold">
                            {vid.tag}
                          </span>
                          {isActive && (
                            <span className="px-2 py-0.5 rounded-full bg-amber-100 dark:bg-[#F5C451]/20 text-amber-800 dark:text-[#F5C451] text-[10px] font-extrabold">
                              {isPlaying ? 'Playing' : 'Selected'}
                            </span>
                          )}
                        </div>
                        <p className="text-xs font-extrabold text-slate-900 dark:text-white line-clamp-2 leading-snug">
                          {vid.title}
                        </p>
                        {dateText && (
                          <p className="text-[10px] font-mono text-slate-500 dark:text-zinc-400">
                            {dateText}
                          </p>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        ) : (
          /* Clean 0-video 3D Channel Showcase Fallback (ZERO broken iframes) */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch" data-testid="youtube-channel-fallback">
            <div className="lg:col-span-7" style={{ perspective: '1200px' }}>
              <Tilt3DCard
                maxTilt={3}
                perspective={1200}
                className="h-full rounded-3xl border border-slate-200/90 dark:border-[#F5C451]/30 bg-gradient-to-br from-slate-950 via-[#0E162B] to-[#23160A] text-white p-6 sm:p-8 flex flex-col justify-between gap-6 shadow-xl aspect-video"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="px-3 py-1 rounded-full bg-[#DC2626] text-white text-xs font-extrabold uppercase tracking-wider">
                    Official Channel · Free
                  </span>
                  <span className="text-xs font-mono text-[#F5C451] font-bold">
                    @nelovmallick-iitd
                  </span>
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl sm:text-3xl font-black tracking-tight text-white">
                    Stream Full JEE Lectures &amp; Marathons Directly on YouTube
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-300 max-w-xl">
                    Watch topic masterclasses, NCERT + JEE Advanced reaction mechanisms, and paper discussions mentored by Nelov Mallick (IIT Delhi).
                  </p>
                </div>
                <div>
                  <a
                    href={YOUTUBE_CHANNEL_HANDLE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#F5C451] hover:bg-amber-300 text-[#080B14] font-extrabold text-xs sm:text-sm shadow-lg"
                  >
                    <span>Open @nelovmallick-iitd</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </Tilt3DCard>
            </div>

            <div className="lg:col-span-5 grid grid-cols-1 gap-3.5">
              {[
                {
                  title: 'Live Marathon Streams ↗',
                  desc: 'Full multi-hour live JEE Chemistry sprints and paper-solving sessions.',
                  href: `${YOUTUBE_CHANNEL_HANDLE_URL}/streams`,
                  icon: <Radio className="w-5 h-5 text-[#DC2626]" />
                },
                {
                  title: 'All Video Lectures ↗',
                  desc: 'Complete library of free one-shots, NCERT line-by-line, and PYQ classes.',
                  href: `${YOUTUBE_CHANNEL_HANDLE_URL}/videos`,
                  icon: <Tv className="w-5 h-5 text-amber-600 dark:text-[#F5C451]" />
                },
                {
                  title: 'Topic Playlists ↗',
                  desc: 'Chapter-wise structured playlists synced with your prep roadmap.',
                  href: `${YOUTUBE_CHANNEL_HANDLE_URL}/playlists`,
                  icon: <Layers className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                }
              ].map((card) => (
                <a
                  key={card.title}
                  href={card.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-2xl border border-slate-200/90 dark:border-white/10 bg-slate-50/90 dark:bg-[#0D1426]/85 p-5 flex items-start gap-4 hover:border-[#DC2626] dark:hover:border-[#F5C451] transition-[border-color,box-shadow] shadow-sm"
                >
                  <div className="w-10 h-10 rounded-xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 flex items-center justify-center shrink-0">
                    {card.icon}
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-sm font-black text-slate-900 dark:text-white">{card.title}</h4>
                    <p className="text-xs text-slate-600 dark:text-zinc-400">{card.desc}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
