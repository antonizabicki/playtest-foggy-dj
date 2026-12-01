import { jsonResponse, requireAdmin } from '../../_lib/crypto.js';
import { getStoreConfig, saveStoreConfig } from '../../_lib/store.js';

export async function onRequestGet(context) {
  const auth = await requireAdmin(context);
  if (!auth.ok) return auth.response;

  const config = await getStoreConfig(context.env);
  return jsonResponse({ config, kvBound: Boolean(context.env.FOGGY_KV) });
}

export async function onRequestPut(context) {
  const auth = await requireAdmin(context);
  if (!auth.ok) return auth.response;

  try {
    const body = await context.request.json();
    const current = await getStoreConfig(context.env);
    const merged = {
      settings: body?.settings ? { ...current.settings, ...body.settings } : current.settings,
      products: Array.isArray(body?.products) ? body.products : current.products,
      promos: Array.isArray(body?.promos) ? body.promos : current.promos
    };
    const saved = await saveStoreConfig(context.env, merged);
    return jsonResponse({ ok: true, config: saved, kvBound: Boolean(context.env.FOGGY_KV) });
  } catch (err) {
    return jsonResponse({ error: err?.message || 'Nie udało się zapisać konfiguracji sklepu.' }, 400);
  }
}
