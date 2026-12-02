export async function sendToGoogleChat(text) {
  const webhook = process.env.GOOGLE_CHAT_WEBHOOK_URL;
  if (!webhook) throw new Error('GOOGLE_CHAT_WEBHOOK_URL secret is required');
  const url = new URL(webhook);
  if (url.protocol !== 'https:') throw new Error('Google Chat webhook must use HTTPS');
  let response;
  try {
    response = await fetch(url, { method: 'POST', headers: { 'content-type': 'application/json; charset=UTF-8' }, body: JSON.stringify({ text }), signal: AbortSignal.timeout(15_000) });
  } catch {
    throw new Error('Google Chat delivery outcome is unknown; not retrying to avoid a duplicate. Check the target space.');
  }
  if (response.status === 429) {
    const seconds = Math.min(Number(response.headers.get('retry-after')) || 2, 10);
    await new Promise(resolve => setTimeout(resolve, seconds * 1000));
    response = await fetch(url, { method: 'POST', headers: { 'content-type': 'application/json; charset=UTF-8' }, body: JSON.stringify({ text }), signal: AbortSignal.timeout(15_000) });
  }
  if (!response.ok) throw new Error(`Google Chat rejected message (HTTP ${response.status})`);
  await response.text();
  return true;
}
