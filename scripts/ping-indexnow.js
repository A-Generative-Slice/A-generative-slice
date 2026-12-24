/**
 * Submits all public sitemap URLs to IndexNow (Bing, ChatGPT Search, Yandex, Seznam).
 * Run manually with `npm run indexnow` or automatically after GitHub Pages deploys.
 */
import { ROUTES, SITE, canonicalUrl } from './routes-manifest.js';

const INDEXNOW_KEY = process.env.BING_INDEXNOW_KEY || 'c9b62d207d1449889ba8885f20500176';
const HOST = new URL(SITE).host;
const KEY_LOCATION = `${SITE}/${INDEXNOW_KEY}.txt`;

const urlList = ROUTES.filter((r) => r.sitemap !== false).map((r) => canonicalUrl(r.path));

const payload = {
  host: HOST,
  key: INDEXNOW_KEY,
  keyLocation: KEY_LOCATION,
  urlList
};

console.log(`[indexnow] Submitting ${urlList.length} URLs for ${HOST} (keyLocation: ${KEY_LOCATION})...`);

try {
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload)
  });

  const text = await res.text().catch(() => '');
  if (res.ok || res.status === 202) {
    console.log(`[indexnow] Accepted (HTTP ${res.status}). Bing & IndexNow partners queued ${urlList.length} URLs.`);
  } else {
    console.warn(`[indexnow] Endpoint returned HTTP ${res.status}: ${text || res.statusText}`);
    process.exitCode = 1;
  }
} catch (err) {
  console.error('[indexnow] Network error:', err instanceof Error ? err.message : err);
  process.exitCode = 1;
}
