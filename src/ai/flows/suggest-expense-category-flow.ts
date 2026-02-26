'use server';
/**
 * @fileOverview An AI agent to suggest expense categories based on transaction descriptions or receipts.
 *
 * - suggestExpenseCategory - A function that handles the expense categorization process.
 * - SuggestExpenseCategoryInput - The input type for the suggestExpenseCategory function.
 * - SuggestExpenseCategoryOutput - The return type for the suggestExpenseCategory function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestExpenseCategoryInputSchema = z
  .object({
    description: z
      .string()
      .optional()
      .describe('The transaction description.'),
    receiptImage: z
      .string()
      .optional()
      .describe(
        "An uploaded receipt image, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
      ),
  })
  .refine(data => data.description || data.receiptImage, {
    message: 'Either description or receiptImage must be provided.',
  });
export type SuggestExpenseCategoryInput = z.infer<
  typeof SuggestExpenseCategoryInputSchema
>;

const SuggestExpenseCategoryOutputSchema = z.object({
  category: z.string().describe('The suggested expense category.'),
  confidence: z
    .number()
    .min(0)
    .max(1)
    .describe('A confidence score (0.0 to 1.0) for the suggested category.'),
});
export type SuggestExpenseCategoryOutput = z.infer<
  typeof SuggestExpenseCategoryOutputSchema
>;

export async function suggestExpenseCategory(
  input: SuggestExpenseCategoryInput
): Promise<SuggestExpenseCategoryOutput> {
  return suggestExpenseCategoryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestExpenseCategoryPrompt',
  input: {schema: SuggestExpenseCategoryInputSchema},
  output: {schema: SuggestExpenseCategoryOutputSchema},
  prompt: `You are an AI assistant specialized in categorizing business expenses. Your goal is to analyze the provided information (either a transaction description, an uploaded receipt, or both) and suggest the most appropriate expense category, along with a confidence score for your suggestion (between 0.0 and 1.0).

Here are some common expense categories you might consider: 'Office Supplies', 'Travel', 'Utilities', 'Rent', 'Salaries', 'Marketing', 'Software Subscriptions', 'Meals & Entertainment', 'Consulting Fees', 'Insurance', 'Repairs & Maintenance', 'Vehicle Expenses', 'Bank Fees', 'Taxes', 'Miscellaneous'. Feel free to suggest a more specific category if appropriate.

Input for categorization:
{{#if description}}
Transaction Description: {{{description}}}
{{/if}}
{{#if receiptImage}}
Receipt Image: {{media url=receiptImage}}
{{/if}}

Based on the input, please provide the most suitable expense category and your confidence in this categorization. Ensure your response strictly follows the JSON format outlined in the output schema.`,
});

const suggestExpenseCategoryFlow = ai.defineFlow(
  {
    name: 'suggestExpenseCategoryFlow',
    inputSchema: SuggestExpenseCategoryInputSchema,
    outputSchema: SuggestExpenseCategoryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    if (!output) {
      throw new Error('Failed to generate expense category.');
    }
    return output;
  }
);
