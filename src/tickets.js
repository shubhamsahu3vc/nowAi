export function comparePending(current, previous) {
  if (!Number.isInteger(previous)) return { previous: 'N/A', difference: 'N/A', status: 'N/A' };
  const difference = current - previous;
  return { previous, difference: difference > 0 ? `+${difference}` : String(difference), status: difference > 0 ? 'Increased' : difference < 0 ? 'Decreased' : 'Unchanged' };
}

export function formatReport(data, previousPending) {
  const date = new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'medium' }).format(new Date(data.extractedAt));
  const time = new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', timeStyle: 'medium', hour12: true }).format(new Date(data.extractedAt));
  const comparison = comparePending(data.metrics.pending, previousPending);
  const others = Object.entries(data.other).map(([name, value]) => `${name}: ${value}`).join('\n') || 'No other metrics configured';
  return `📊 FLIPKART HOURLY OPERATIONS REPORT\n\n📅 Date: ${date}\n🕒 Time: ${time} IST\n\n━━━━━━━━━━━━━━━━\n\n🎫 TICKET SUMMARY\n\n🔴 Pending Tickets: ${data.metrics.pending}\n🟡 New Tickets: ${data.metrics.new}\n🔵 In Progress: ${data.metrics.inProgress}\n🟢 Resolved Tickets: ${data.metrics.resolved}\n\n━━━━━━━━━━━━━━━━\n\n📈 OTHER METRICS\n\n${others}\n\n━━━━━━━━━━━━━━━━\n\n📊 HOURLY COMPARISON\n\nPrevious Pending: ${comparison.previous}\nCurrent Pending: ${data.metrics.pending}\nDifference: ${comparison.difference}\n\nStatus: ${comparison.status}\n\n━━━━━━━━━━━━━━━━\n\nAutomated Flipkart Operations Report`;
}
