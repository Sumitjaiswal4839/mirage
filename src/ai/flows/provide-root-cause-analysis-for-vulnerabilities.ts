'use server';

/**
 * @fileOverview A Genkit flow for providing root cause analysis of vulnerabilities.
 *
 * - provideRootCauseAnalysisForVulnerabilities - A function that performs root cause analysis.
 * - ProvideRootCauseAnalysisForVulnerabilitiesInput - The input type for the provideRootCauseAnalysisForVulnerabilities function.
 * - ProvideRootCauseAnalysisForVulnerabilitiesOutput - The return type for the provideRootCauseAnalysisForVulnerabilities function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProvideRootCauseAnalysisForVulnerabilitiesInputSchema = z.object({
  vulnerabilityReport: z
    .string()
    .describe(
      'A detailed report from a vulnerability scanner, including identified vulnerabilities, affected systems, and severity scores.'
    ),
  realTimeMonitoringData: z
    .string()
    .describe(
      'Real-time monitoring data, including system logs, network traffic, and anomaly detections, for correlating with vulnerability data.'
    ),
});

export type ProvideRootCauseAnalysisForVulnerabilitiesInput = z.infer<
  typeof ProvideRootCauseAnalysisForVulnerabilitiesInputSchema
>;

const ProvideRootCauseAnalysisForVulnerabilitiesOutputSchema = z.object({
  rootCauseAnalysis: z
    .string()
    .describe(
      'A detailed analysis of the root cause of the identified vulnerabilities, including the underlying issues and potential exploits.'
    ),
  recommendations: z
    .string()
    .describe(
      'Actionable recommendations for remediating the vulnerabilities and preventing future occurrences, tailored to the specific root causes identified.'
    ),
  confidenceScore: z
    .number()
    .describe(
      'A confidence score (0-1) indicating the certainty of the root cause analysis.'
    ),
});

export type ProvideRootCauseAnalysisForVulnerabilitiesOutput = z.infer<
  typeof ProvideRootCauseAnalysisForVulnerabilitiesOutputSchema
>;

export async function provideRootCauseAnalysisForVulnerabilities(
  input: ProvideRootCauseAnalysisForVulnerabilitiesInput
): Promise<ProvideRootCauseAnalysisForVulnerabilitiesOutput> {
  return provideRootCauseAnalysisForVulnerabilitiesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'provideRootCauseAnalysisForVulnerabilitiesPrompt',
  input: {
    schema: ProvideRootCauseAnalysisForVulnerabilitiesInputSchema,
  },
  output: {
    schema: ProvideRootCauseAnalysisForVulnerabilitiesOutputSchema,
  },
  prompt: `You are an expert security analyst specializing in root cause analysis of vulnerabilities.

You will analyze vulnerability reports and real-time monitoring data to determine the underlying causes of identified vulnerabilities and provide actionable recommendations.

Analyze the following vulnerability report:
{{{vulnerabilityReport}}}

Correlate with the following real-time monitoring data:
{{{realTimeMonitoringData}}}

Provide a detailed root cause analysis, specific recommendations for remediation, and a confidence score indicating the certainty of your analysis.

Confidence score should be between 0 and 1.
  `,
});

const provideRootCauseAnalysisForVulnerabilitiesFlow = ai.defineFlow(
  {
    name: 'provideRootCauseAnalysisForVulnerabilitiesFlow',
    inputSchema: ProvideRootCauseAnalysisForVulnerabilitiesInputSchema,
    outputSchema: ProvideRootCauseAnalysisForVulnerabilitiesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
