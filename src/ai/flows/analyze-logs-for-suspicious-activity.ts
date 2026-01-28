'use server';

/**
 * @fileOverview A log analysis AI agent.
 *
 * - analyzeLogs - A function that analyzes logs for suspicious activity.
 * - AnalyzeLogsInput - The input type for the analyzeLogs function.
 * - AnalyzeLogsOutput - The return type for the analyzeLogs function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeLogsInputSchema = z.object({
  logs: z
    .string()
    .describe('The logs to analyze.  Should be plain text, or a base64 encoded string.'),
});
export type AnalyzeLogsInput = z.infer<typeof AnalyzeLogsInputSchema>;

const AnalyzeLogsOutputSchema = z.object({
  summary: z.string().describe('A summary of the suspicious activity found in the logs.'),
  threatLevel: z.enum(['LOW', 'MEDIUM', 'HIGH']).describe('The threat level of the suspicious activity.'),
  details: z.string().describe('Detailed information about the suspicious activity.'),
});
export type AnalyzeLogsOutput = z.infer<typeof AnalyzeLogsOutputSchema>;

export async function analyzeLogs(input: AnalyzeLogsInput): Promise<AnalyzeLogsOutput> {
  return analyzeLogsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeLogsPrompt',
  input: {schema: AnalyzeLogsInputSchema},
  output: {schema: AnalyzeLogsOutputSchema},
  prompt: `You are a security expert specializing in analyzing logs for suspicious activity.

You will analyze the logs provided and identify any potential security threats.

Logs:
{{logs}}

Respond in JSON format with a summary, threatLevel (LOW, MEDIUM, or HIGH), and details about the suspicious activity.
The threatLevel should be set appropriately based on the severity of the detected activity.
If no suspicious activity is found, the summary should indicate that no threats were detected and the threatLevel should be LOW.
`,
});

const analyzeLogsFlow = ai.defineFlow(
  {
    name: 'analyzeLogsFlow',
    inputSchema: AnalyzeLogsInputSchema,
    outputSchema: AnalyzeLogsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
