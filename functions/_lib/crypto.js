// Web Crypto helpers for Cloudflare Pages Functions (HMAC-SHA256 session cookies)

const enc = new TextEncoder();

export function timingSafeEqual(a, b) {
  const bufA = enc.encode(String(a || ''));
  const bufB = enc.encode(String(b || ''));
  if (bufA.length !== bufB.length) return false;
  let diff = 0;
  for (let i = 0; i < bufA.length; i++) {
    diff |= bufA[i] ^ bufB[i];
  }
  return diff === 0;
}

async function importHmacKey(secret) {
  return crypto.subtle.importKey(
    'raw',
    enc.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign', 'verify']
  );
}

function toBase64Url(bytes) {
  let bin = '';
  const arr = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  for (let i = 0; i < arr.length; i++) bin += String.fromCharCode(arr[i]);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function fromBase64Url(str) {
  const b64 = str.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((str.length + 3) % 4);
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes;
}

export async function signSessionToken(payloadObj, secret) {
  const payload = toBase64Url(enc.encode(JSON.stringify(payloadObj)));
  const key = await importHmacKey(secret);
  const sig = await crypto.subtle.sign('HMAC', key, enc.encode(payload));
  return `${payload}.${toBase64Url(sig)}`;
}

export async function verifySessionToken(token, secret) {
  if (!token || typeof token !== 'string' || !token.includes('.')) return null;
  const [payload, sigB64] = token.split('.');
  if (!payload || !sigB64) return null;
  try {
    const key = await importHmacKey(secret);
    const ok = await crypto.subtle.verify('HMAC', key, fromBase64Url(sigB64), enc.encode(payload));
    if (!ok) return null;
    const data = JSON.parse(new TextDecoder().decode(fromBase64Url(payload)));
    if (!data.exp || Date.now() > data.exp) return null;
    return data;
  } catch {
    return null;
  }
}

export function getCookie(request, name) {
  const header = request.headers.get('Cookie') || '';
  const parts = header.split(';');
  for (const part of parts) {
    const idx = part.indexOf('=');
    if (idx === -1) continue;
    const k = part.slice(0, idx).trim();
    if (k === name) return decodeURIComponent(part.slice(idx + 1).trim());
  }
  return null;
}

export function sessionCookieHeader(token, maxAgeSec = 60 * 60 * 12) {
  return `foggy_admin_session=${encodeURIComponent(token)}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${maxAgeSec}`;
}

export function clearCookieHeader() {
  return 'foggy_admin_session=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0';
}

export async function sha256Hex(str) {
  const hash = await crypto.subtle.digest('SHA-256', enc.encode(str));
  return Array.from(new Uint8Array(hash))
    .map(b => b.toString(16).padStart(2, '0'))
    .join('');
}

export function jsonResponse(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...extraHeaders
    }
  });
}

export async function requireAdmin(context) {
  const secret = context.env.SESSION_SECRET || context.env.ADMIN_PASSWORD || 'foggy-dev-fallback-secret';
  const token = getCookie(context.request, 'foggy_admin_session');
  const session = await verifySessionToken(token, secret);
  if (!session || session.role !== 'admin') {
    return { ok: false, response: jsonResponse({ error: 'Unauthorized' }, 401) };
  }
  return { ok: true, session };
}
