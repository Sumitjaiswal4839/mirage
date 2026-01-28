import { config } from 'dotenv';
config();

import '@/ai/flows/analyze-logs-for-suspicious-activity.ts';
import '@/ai/flows/summarize-vulnerability-scan-reports.ts';
import '@/ai/flows/provide-root-cause-analysis-for-vulnerabilities.ts';