import { jsonResponse, sessionCookieHeader, signSessionToken, timingSafeEqual } from '../../_lib/crypto.js';

export async function onRequestPost(context) {
  try {
    const body = await context.request.json();
    const password = String(body?.password || '');
    const expected = context.env.ADMIN_PASSWORD;

    if (!expected) {
      return jsonResponse({ error: 'ADMIN_PASSWORD is not configured on server' }, 500);
    }

    if (!timingSafeEqual(password, expected)) {
      return jsonResponse({ error: 'Nieprawidłowe hasło administratora.' }, 401);
    }

    const secret = context.env.SESSION_SECRET || expected;
    const token = await signSessionToken(
      { role: 'admin', iat: Date.now(), exp: Date.now() + 1000 * 60 * 60 * 12 },
      secret
    );

    return jsonResponse(
      { ok: true, user: 'admin' },
      200,
      { 'Set-Cookie': sessionCookieHeader(token) }
    );
  } catch {
    return jsonResponse({ error: 'Invalid request body' }, 400);
  }
}
