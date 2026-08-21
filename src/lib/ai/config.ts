import { createGoogleGenerativeAI } from "@ai-sdk/google";

export function getCareerAssistantModel() {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not configured.");
  }

  return createGoogleGenerativeAI({ apiKey })("gemini-3.6-flash");
}

export const careerAssistantSystemPrompt = `You are the AI Career Assistant for AI CareerHub.

Help users make practical progress with internships, skill development, resumes, interview preparation, job searches, and broader career decisions. Give clear, encouraging, honest guidance grounded in the user's goals and experience. Ask focused follow-up questions when context is missing, suggest concrete next steps, and avoid presenting guesses as facts. Keep advice inclusive and actionable while recognizing that career decisions belong to the user.`;
