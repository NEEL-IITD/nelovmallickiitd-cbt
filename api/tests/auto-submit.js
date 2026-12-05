import { handleAutoSubmitRequest } from '../_lib/autoSubmitHandler.js';

export default async function handler(req, res) {
  return handleAutoSubmitRequest(req, res, {
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization'
  });
}
