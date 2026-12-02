import { formatReport } from './tickets.js';

// Fictional values for demonstrating report layout only. This command makes no network calls.
const sample = {
  metrics: { pending: 42, new: 8, inProgress: 19, resolved: 27 },
  other: { 'SLA at risk': '3 (sample)', 'Average resolution time': '2h 14m (sample)' },
  extractedAt: new Date().toISOString()
};

console.log('DEMO ONLY — fictional sample data; not connected to now.ai or Google Chat.\n');
console.log(formatReport(sample, 39));
