import { jsonResponse } from '../../_lib/crypto.js';
import { getStoreConfig } from '../../_lib/store.js';

export async function onRequestGet(context) {
  const config = await getStoreConfig(context.env);
  const products = config.products.filter(p => p.published !== false);
  const promos = config.promos
    .filter(p => p.active !== false)
    .map(p => ({
      code: p.code,
      percent: p.percent,
      label: `${p.code} (-${p.percent}%)`
    }));

  return jsonResponse(
    {
      settings: config.settings,
      products,
      promos
    },
    200,
    { 'Cache-Control': 'no-store' }
  );
}
