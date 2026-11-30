import { clearCookieHeader, jsonResponse } from '../../_lib/crypto.js';

export async function onRequestPost() {
  return jsonResponse({ ok: true }, 200, { 'Set-Cookie': clearCookieHeader() });
}
