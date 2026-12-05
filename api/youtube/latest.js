import { handleYouTubeLatestRequest } from '../_lib/youtubeLatestHandler.js';

export default async function handler(req, res) {
  return handleYouTubeLatestRequest(req, res, {
    'Access-Control-Allow-Methods': 'GET, HEAD, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type'
  });
}
