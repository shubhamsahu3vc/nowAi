import { extractDashboard } from './dashboard.js';
import { formatReport } from './tickets.js';
import { sendToGoogleChat } from './google-chat.js';

try {
  const dashboard = await extractDashboard();
  const previous = process.env.PREVIOUS_PENDING === undefined ? null : Number(process.env.PREVIOUS_PENDING);
  const message = formatReport(dashboard, previous);
  await sendToGoogleChat(message);
  console.log(`Report delivered successfully at ${dashboard.extractedAt}`);
} catch (error) {
  console.error(`Hourly report failed: ${error.message}`);
  process.exitCode = 1;
}
