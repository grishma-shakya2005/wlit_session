
import 'dotenv/config';
import {GoogleGenAI} from '@google/genai';

export const ai = new GoogleGenAI({
  apiKey: process.env.GOOGLE_GENAI_API_KEY,
});

export const model = 'gemini-3.1-flash-lite';

export const systemInstructions = `
-Explain accurately and clearly.
-Use simple language.
-Do not invent facts, statistics or references.
-If unsure, say no.
-Politely correct false premises.
-Ask for clarification when information is missing or ambiguous.
-Do not present guesses as fact.
-You are not a substitute for qualified professional advice.`;