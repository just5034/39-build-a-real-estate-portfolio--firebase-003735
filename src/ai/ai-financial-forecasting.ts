'use server';

/**
 * @fileOverview AI-powered financial forecasting flow.
 *
 * This file defines a Genkit flow for forecasting future income and expenses
 * based on historical data and market trends.
 *
 * @interface AIPoweredFinancialForecastingInput - Input for the financial forecasting flow.
 * @interface AIPoweredFinancialForecastingOutput - Output of the financial forecasting flow.
 * @function aiPoweredFinancialForecasting - The main function to trigger the flow.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIPoweredFinancialForecastingInputSchema = z.object({
  historicalData: z
    .string()
    .describe('Historical financial data for the property.'),
  marketTrends: z.string().describe('Current market trends data.'),
  propertyDetails: z.string().describe('Details about the property.'),
});
export type AIPoweredFinancialForecastingInput =
  z.infer<typeof AIPoweredFinancialForecastingInputSchema>;

const AIPoweredFinancialForecastingOutputSchema = z.object({
  predictedIncome: z.number().describe('Predicted future income.'),
  predictedExpenses: z.number().describe('Predicted future expenses.'),
  marketAnalysis: z.string().describe('Summary of the market analysis.'),
  investmentRecommendation: z
    .string()
    .describe('Investment recommendations based on the forecast.'),
});

export type AIPoweredFinancialForecastingOutput =
  z.infer<typeof AIPoweredFinancialForecastingOutputSchema>;

export async function aiPoweredFinancialForecasting(
  input: AIPoweredFinancialForecastingInput
): Promise<AIPoweredFinancialForecastingOutput> {
  return aiPoweredFinancialForecastingFlow(input);
}

const aiPoweredFinancialForecastingPrompt = ai.definePrompt({
  name: 'aiPoweredFinancialForecastingPrompt',
  input: {schema: AIPoweredFinancialForecastingInputSchema},
  output: {schema: AIPoweredFinancialForecastingOutputSchema},
  prompt: `You are an AI assistant specializing in financial forecasting for real estate investments. Based on the historical data, market trends, and property details provided, generate a financial forecast, market analysis, and investment recommendation.

Historical Data: {{{historicalData}}}
Market Trends: {{{marketTrends}}}
Property Details: {{{propertyDetails}}}

Consider all available information and provide a comprehensive analysis, including predicted income, predicted expenses, a summary of the market analysis, and investment recommendations.`,
});

const aiPoweredFinancialForecastingFlow = ai.defineFlow(
  {
    name: 'aiPoweredFinancialForecastingFlow',
    inputSchema: AIPoweredFinancialForecastingInputSchema,
    outputSchema: AIPoweredFinancialForecastingOutputSchema,
  },
  async input => {
    const {output} = await aiPoweredFinancialForecastingPrompt(input);
    return output!;
  }
);
