import { chromium } from 'playwright';

const required = ['SELECTOR_PENDING', 'SELECTOR_NEW', 'SELECTOR_IN_PROGRESS', 'SELECTOR_RESOLVED'];

function parseCount(raw, label) {
  const match = raw.trim().replaceAll(',', '').match(/\d+/);
  if (!match) throw new Error(`Could not read a numeric value for ${label}`);
  return Number(match[0]);
}

export async function extractDashboard() {
  const url = process.env.NOWAI_URL;
  if (!url) throw new Error('NOWAI_URL is required');
  if (process.env.NOWAI_AUTH_MODE !== 'storage-state') throw new Error('Unsupported auth mode; configure only administrator-approved authentication.');
  for (const name of required) if (!process.env[name]) throw new Error(`${name} must be configured from inspected dashboard markup`);
  let state;
  try { state = JSON.parse(process.env.NOWAI_STORAGE_STATE_JSON || ''); }
  catch { throw new Error('Approved NOWAI_STORAGE_STATE_JSON secret is missing or invalid'); }
  const otherSelectors = JSON.parse(process.env.SELECTOR_OTHER_METRICS_JSON || '{}');
  const browser = await chromium.launch({ headless: true });
  try {
    const context = await browser.newContext({ storageState: state });
    const page = await context.newPage();
    const response = await page.goto(url, { waitUntil: 'domcontentloaded' });
    if (!response || response.status() >= 400) throw new Error(`Dashboard unavailable (HTTP ${response?.status() ?? 'no response'})`);
    await page.waitForLoadState('networkidle', { timeout: 15_000 }).catch(() => {});
    if (/login|sign.?in|sso|oauth|auth/i.test(new URL(page.url()).pathname)) throw new Error('Authentication expired or redirected to an identity provider; refresh through the approved company process.');
    const metrics = {};
    for (const [key, envName] of Object.entries({ pending: 'SELECTOR_PENDING', new: 'SELECTOR_NEW', inProgress: 'SELECTOR_IN_PROGRESS', resolved: 'SELECTOR_RESOLVED' })) {
      const locator = page.locator(process.env[envName]);
      if (await locator.count() !== 1) throw new Error(`${envName} must match exactly one dashboard element`);
      metrics[key] = parseCount(await locator.innerText(), key);
    }
    const other = {};
    for (const [label, selector] of Object.entries(otherSelectors)) {
      const locator = page.locator(selector);
      if (await locator.count() !== 1) throw new Error(`Other metric selector for ${label} must match exactly one element`);
      other[label] = (await locator.innerText()).trim() || 'N/A';
    }
    return { metrics, other, extractedAt: new Date().toISOString() };
  } finally { await browser.close(); }
}
