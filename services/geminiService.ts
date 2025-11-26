import { GoogleGenAI } from "@google/genai";

// Initialize Gemini
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const MODEL_NAME = "gemini-2.5-flash";

/**
 * Enhances a short description into a professional line item description.
 */
export const enhanceDescription = async (input: string): Promise<string> => {
  if (!input || input.trim().length === 0) return "";

  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: `You are a professional WordPress developer invoice assistant. 
      Rewrite the following short task description into a professional, concise line item description for an invoice. 
      Keep it under 20 words. Be specific and technical where appropriate.
      
      Input: "${input}"`,
    });

    return response.text?.trim() || input;
  } catch (error) {
    console.error("Gemini enhancement failed:", error);
    return input; // Fallback to original
  }
};

/**
 * Generates a polite invoice note or payment terms based on tone.
 */
export const generateInvoiceNote = async (context: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: `Write a short, professional invoice footer note. Context: ${context}. Max 1 sentence.`,
    });
    return response.text?.trim() || "";
  } catch (error) {
    return "";
  }
};