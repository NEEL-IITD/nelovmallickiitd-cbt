// ==============================================================================
// Clean-Room Admin "YouTube Videos" Manager (mallicknelov@gmail.com ONLY)
// Manages public.featured_videos pinned homepage videos with live URL parsing,
// thumbnail preview, tag presets, sort ordering, active/hidden toggle, & delete.
// ==============================================================================

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  deleteFeaturedVideo,
  FeaturedVideoRecord,
  listAllFeaturedVideos,
  toggleFeaturedVideoActive,
  upsertFeaturedVideo,
  YOUTUBE_TAG_PRESETS
} from '../../services/youtubeService';
import { extractYouTubeVideoId, getYouTubeThumbnailUrl, getYouTubeWatchUrl } from '../../utils/youtube';

export const YouTubeVideosManager: React.FC = () => {
  const [videos, setVideos] = useState<FeaturedVideoRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [videoInput, setVideoInput] = useState('');
  const [titleInput, setTitleInput] = useState('');
  const [tagInput, setTagInput] = useState('Lecture');
  const [sortOrderInput, setSortOrderInput] = useState<string>('0');
  const [isActiveInput, setIsActiveInput] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [busyRowId, setBusyRowId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [orderDrafts, setOrderDrafts] = useState<Record<string, string>>({});
  const [toast, setToast] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const loadRows = useCallback(async () => {
    setLoading(true);
    try {
      const rows = await listAllFeaturedVideos();
      setVideos(rows);
      const nextDrafts: Record<string, string> = {};
      rows.forEach((r) => {
        nextDrafts[r.id] = String(r.sort_order ?? 0);
      });
      setOrderDrafts(nextDrafts);
    } catch (err: any) {
      setToast({ type: 'error', text: err?.message || 'Failed to load featured videos.' });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadRows();
  }, [loadRows]);

  const parsedVideoId = useMemo(() => extractYouTubeVideoId(videoInput), [videoInput]);
  const hasInputText = videoInput.trim().length > 0;
  const urlValidationError =
    hasInputText && !parsedVideoId
      ? 'Invalid YouTube link or ID. Supported: youtube.com/watch?v=..., youtu.be/..., /live/..., /shorts/..., or 11-char ID.'
      : null;

  const resetForm = () => {
    setEditingId(null);
    setVideoInput('');
    setTitleInput('');
    setTagInput('Lecture');
    setSortOrderInput('0');
    setIsActiveInput(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setToast(null);

    if (!parsedVideoId) {
      setToast({ type: 'error', text: 'Paste a valid YouTube URL or 11-character Video ID first.' });
      return;
    }
    const cleanTitle = titleInput.trim();
    if (cleanTitle.length < 2 || cleanTitle.length > 160) {
      setToast({ type: 'error', text: 'Title must be between 2 and 160 characters.' });
      return;
    }

    setSubmitting(true);
    try {
      const saved = await upsertFeaturedVideo({
        id: editingId || undefined,
        videoInput,
        title: cleanTitle,
        tag: tagInput.trim() || 'Lecture',
        sortOrder: Number.parseInt(sortOrderInput || '0', 10) || 0,
        isActive: isActiveInput
      });
      setToast({
        type: 'success',
        text: editingId ? `Updated "${saved.title}" (${saved.video_id}).` : `Pinned "${saved.title}" (${saved.video_id}) to homepage.`
      });
      resetForm();
      await loadRows();
    } catch (err: any) {
      setToast({ type: 'error', text: err?.message || 'Failed to save video.' });
    } finally {
      setSubmitting(false);
    }
  };

  const handleStartEdit = (row: FeaturedVideoRecord) => {
    setEditingId(row.id);
    setVideoInput(row.video_id);
    setTitleInput(row.title);
    setTagInput(row.tag);
    setSortOrderInput(String(row.sort_order ?? 0));
    setIsActiveInput(row.is_active);
    setToast(null);
  };

  const handleSaveSortOrder = async (row: FeaturedVideoRecord) => {
    if (busyRowId) return;
    const nextOrder = Number.parseInt(orderDrafts[row.id] ?? String(row.sort_order), 10);
    if (!Number.isFinite(nextOrder)) {
      setToast({ type: 'error', text: 'Sort order must be an integer.' });
      return;
    }
    setBusyRowId(row.id);
    setToast(null);
    try {
      await upsertFeaturedVideo({
        id: row.id,
        videoInput: row.video_id,
        title: row.title,
        tag: row.tag,
        sortOrder: nextOrder,
        isActive: row.is_active
      });
      setToast({ type: 'success', text: `Updated sort order for ${row.video_id} to ${nextOrder}.` });
      await loadRows();
    } catch (err: any) {
      setToast({ type: 'error', text: err?.message || 'Failed to update sort order.' });
    } finally {
      setBusyRowId(null);
    }
  };

  const handleToggleActive = async (row: FeaturedVideoRecord) => {
    if (busyRowId) return;
    setBusyRowId(row.id);
    setToast(null);
    try {
      const updated = await toggleFeaturedVideoActive(row.id, !row.is_active);
      setVideos((prev) => prev.map((v) => (v.id === row.id ? updated : v)));
      setToast({
        type: 'success',
        text: `${updated.video_id} is now ${updated.is_active ? 'Active on homepage' : 'Hidden draft'}.`
      });
    } catch (err: any) {
      setToast({ type: 'error', text: err?.message || 'Failed to toggle active state.' });
    } finally {
      setBusyRowId(null);
    }
  };

  const handleDelete = async (id: string) => {
    if (busyRowId) return;
    setBusyRowId(id);
    setToast(null);
    try {
      await deleteFeaturedVideo(id);
      setVideos((prev) => prev.filter((v) => v.id !== id));
      setConfirmDeleteId(null);
      if (editingId === id) resetForm();
      setToast({ type: 'success', text: 'Removed video from featured list.' });
    } catch (err: any) {
      setToast({ type: 'error', text: err?.message || 'Failed to delete featured video.' });
    } finally {
      setBusyRowId(null);
    }
  };

  return (
    <div className="space-y-6" data-testid="admin-youtube-videos-panel">
      {/* Header Summary */}
      <div className="p-5 rounded-3xl bg-white dark:bg-[#121318] border border-slate-200/80 dark:border-zinc-800/80 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="font-extrabold text-base text-slate-900 dark:text-zinc-100">
            Featured YouTube Videos Manager (public.featured_videos)
          </h3>
          <p className="text-xs text-slate-500 dark:text-zinc-400 mt-0.5">
            Pin @nelovmallick-iitd lectures above the automatic channel RSS feed. Locked strictly to mallicknelov@gmail.com.
          </p>
        </div>
        <div className="text-xs font-bold text-slate-500 dark:text-zinc-400">
          Total: <span className="text-slate-900 dark:text-white">{videos.length}</span> · Active:{' '}
          <span className="text-emerald-600 dark:text-emerald-400">{videos.filter((v) => v.is_active).length}</span>
        </div>
      </div>

      {toast && (
        <div
          data-testid="admin-video-toast"
          className={`p-3.5 rounded-2xl border text-xs font-bold ${
            toast.type === 'success'
              ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300'
              : 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-300'
          }`}
        >
          {toast.text}
        </div>
      )}

      {/* Add / Edit Form */}
      <form
        onSubmit={handleSubmit}
        className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-[#121318] border border-slate-200/80 dark:border-zinc-800/80 shadow-sm space-y-5"
      >
        <div className="flex items-center justify-between gap-3">
          <h4 className="font-black text-sm text-slate-900 dark:text-white">
            {editingId ? 'Edit Pinned YouTube Video' : 'Add / Pin New YouTube Video'}
          </h4>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="px-3 py-1 rounded-xl text-xs font-bold border border-slate-200 dark:border-zinc-700 text-slate-600 dark:text-zinc-300 hover:bg-slate-50 dark:hover:bg-zinc-800"
            >
              Cancel Edit
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-8 space-y-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-700 dark:text-zinc-300">
                YouTube URL or 11-Character Video ID *
              </label>
              <input
                type="text"
                data-testid="admin-video-url-input"
                value={videoInput}
                onChange={(e) => setVideoInput(e.target.value)}
                placeholder="https://www.youtube.com/watch?v=... or https://youtu.be/... or /live/..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-900 text-slate-900 dark:text-white text-xs font-mono focus:outline-none focus:ring-2 focus:ring-indigo-500"
                required
              />
              {parsedVideoId && (
                <p className="text-[11px] font-mono font-bold text-emerald-600 dark:text-emerald-400" data-testid="admin-video-extracted-id">
                  Extracted Video ID: {parsedVideoId}
                </p>
              )}
              {urlValidationError && (
                <p className="text-[11px] font-bold text-rose-600 dark:text-rose-400" data-testid="admin-video-url-error">
                  {urlValidationError}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="block text-xs font-bold text-slate-700 dark:text-zinc-300">
                  Video Title (2–160 chars) *
                </label>
                <span className="text-[10px] font-mono text-slate-400">{titleInput.trim().length}/160</span>
              </div>
              <input
                type="text"
                data-testid="admin-video-title-input"
                value={titleInput}
                onChange={(e) => setTitleInput(e.target.value)}
                maxLength={160}
                placeholder="e.g., GOC Complete One-Shot | JEE Main & Advanced 2027"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-900 text-slate-900 dark:text-white text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500"
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-700 dark:text-zinc-300">
                  Tag / Category (1–40 chars)
                </label>
                <input
                  type="text"
                  data-testid="admin-video-tag-input"
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  maxLength={40}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-900 text-slate-900 dark:text-white text-xs font-semibold"
                />
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {YOUTUBE_TAG_PRESETS.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setTagInput(preset)}
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold border transition-colors ${
                        tagInput === preset
                          ? 'bg-red-600 text-white border-red-600'
                          : 'border-slate-200 dark:border-zinc-700 text-slate-600 dark:text-zinc-300 hover:border-red-400'
                      }`}
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700 dark:text-zinc-300">
                    Sort Order (lower appears first)
                  </label>
                  <input
                    type="number"
                    data-testid="admin-video-order-input"
                    value={sortOrderInput}
                    onChange={(e) => setSortOrderInput(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-900 text-slate-900 dark:text-white text-xs font-mono"
                  />
                </div>
                <label className="inline-flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-zinc-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isActiveInput}
                    onChange={(e) => setIsActiveInput(e.target.checked)}
                    className="rounded border-slate-300"
                  />
                  <span>Active on Homepage</span>
                </label>
              </div>
            </div>

            <div>
              <button
                type="submit"
                data-testid="admin-video-submit-btn"
                disabled={submitting || !parsedVideoId || titleInput.trim().length < 2}
                className="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white font-extrabold text-xs shadow-sm transition-colors"
              >
                {submitting ? 'Saving...' : editingId ? 'Save Video Changes' : 'Pin Video to Homepage'}
              </button>
            </div>
          </div>

          {/* Live Thumbnail Preview */}
          <div className="lg:col-span-4">
            <div className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-900/70 p-3 space-y-2">
              <p className="text-[11px] font-mono uppercase tracking-wider font-bold text-slate-500 dark:text-zinc-400">
                Live Thumbnail Preview
              </p>
              <div className="aspect-video w-full rounded-xl overflow-hidden bg-slate-950 border border-slate-200/50 dark:border-zinc-800 flex items-center justify-center">
                {parsedVideoId ? (
                  <img
                    src={getYouTubeThumbnailUrl(parsedVideoId)}
                    alt="Thumbnail preview"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-[11px] font-mono text-zinc-500 px-4 text-center">
                    Paste a valid YouTube link to preview thumbnail
                  </span>
                )}
              </div>
              {parsedVideoId && (
                <a
                  href={getYouTubeWatchUrl(parsedVideoId)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-[11px] font-bold text-indigo-600 dark:text-amber-400 hover:underline"
                >
                  Verify on YouTube ↗
                </a>
              )}
            </div>
          </div>
        </div>
      </form>

      {/* Manage List */}
      <div className="space-y-3">
        {loading ? (
          <div className="p-8 rounded-3xl bg-white dark:bg-[#121318] border border-slate-200/80 dark:border-zinc-800/80 text-center text-xs text-slate-400 animate-pulse">
            Loading featured YouTube videos...
          </div>
        ) : videos.length === 0 ? (
          <div className="p-8 rounded-3xl bg-white dark:bg-[#121318] border border-slate-200/80 dark:border-zinc-800/80 text-center text-xs text-slate-500 dark:text-zinc-400">
            No pinned videos yet. The homepage automatically displays recent uploads from @nelovmallick-iitd RSS + verified lecture index.
          </div>
        ) : (
          videos.map((row) => (
            <div
              key={row.id}
              data-testid={`admin-video-row-${row.video_id}`}
              className={`p-4 rounded-2xl bg-white dark:bg-[#121318] border shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                row.is_active
                  ? 'border-slate-200/80 dark:border-zinc-800/80'
                  : 'border-amber-300/70 dark:border-amber-700/60 bg-amber-50/30 dark:bg-amber-950/15'
              }`}
            >
              <div className="flex items-start gap-3.5 min-w-0">
                <img
                  src={getYouTubeThumbnailUrl(row.video_id)}
                  alt={row.title}
                  loading="lazy"
                  className="w-28 aspect-video rounded-xl object-cover bg-slate-950 shrink-0 border border-slate-200/60 dark:border-zinc-800"
                />
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="px-2 py-0.5 rounded-full bg-red-50 dark:bg-red-950/60 text-red-700 dark:text-red-300 text-[10px] font-extrabold">
                      {row.tag}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-zinc-800 text-slate-600 dark:text-zinc-300 text-[10px] font-mono font-bold">
                      {row.video_id}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                        row.is_active
                          ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                          : 'bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300'
                      }`}
                    >
                      {row.is_active ? 'Active' : 'Hidden'}
                    </span>
                  </div>
                  <p className="font-extrabold text-xs sm:text-sm text-slate-900 dark:text-white line-clamp-2">
                    {row.title}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <div className="flex items-center gap-1">
                  <input
                    type="number"
                    aria-label={`Sort order for ${row.video_id}`}
                    value={orderDrafts[row.id] ?? String(row.sort_order)}
                    onChange={(e) => setOrderDrafts((prev) => ({ ...prev, [row.id]: e.target.value }))}
                    className="w-16 px-2 py-1 rounded-lg border border-slate-200 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-900 text-xs font-mono"
                  />
                  <button
                    type="button"
                    disabled={busyRowId === row.id}
                    onClick={() => handleSaveSortOrder(row)}
                    className="px-2.5 py-1 rounded-lg text-[11px] font-bold border border-slate-200 dark:border-zinc-700 hover:bg-slate-50 dark:hover:bg-zinc-800 text-slate-700 dark:text-zinc-200"
                  >
                    Order
                  </button>
                </div>

                <button
                  type="button"
                  disabled={busyRowId === row.id}
                  data-testid={`admin-video-toggle-${row.video_id}`}
                  onClick={() => handleToggleActive(row)}
                  className="px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-100 dark:bg-zinc-800 hover:bg-slate-200 dark:hover:bg-zinc-700 text-slate-700 dark:text-zinc-200"
                >
                  {row.is_active ? 'Hide' : 'Activate'}
                </button>

                <button
                  type="button"
                  disabled={busyRowId === row.id}
                  onClick={() => handleStartEdit(row)}
                  className="px-3 py-1.5 rounded-xl text-xs font-bold border border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-50 dark:hover:bg-indigo-950/50"
                >
                  Edit
                </button>

                {confirmDeleteId === row.id ? (
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      disabled={busyRowId === row.id}
                      data-testid={`admin-video-confirm-delete-${row.video_id}`}
                      onClick={() => handleDelete(row.id)}
                      className="px-2.5 py-1.5 rounded-xl text-xs font-bold bg-rose-600 text-white hover:bg-rose-700"
                    >
                      Confirm
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(null)}
                      className="px-2 py-1.5 rounded-xl text-xs font-bold border border-slate-200 dark:border-zinc-700 text-slate-500"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    disabled={busyRowId === row.id}
                    data-testid={`admin-video-delete-${row.video_id}`}
                    onClick={() => setConfirmDeleteId(row.id)}
                    className="px-3 py-1.5 rounded-xl text-xs font-bold bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 hover:bg-rose-100"
                  >
                    Delete
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
