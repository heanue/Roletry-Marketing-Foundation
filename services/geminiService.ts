import { GoogleGenAI } from "@google/genai";

let aiClient: GoogleGenAI | null = null;

const getClient = () => {
  if (!aiClient) {
    const apiKey = process.env.API_KEY;
    if (apiKey) {
      aiClient = new GoogleGenAI({ apiKey });
    } else {
      console.warn("API_KEY not found in environment variables. AI features will be disabled.");
    }
  }
  return aiClient;
};

export const generateMentorResponse = async (
  userMessage: string,
  context: string
): Promise<string> => {
  const client = getClient();
  if (!client) return "I'm currently offline (API Key missing). I can still help you with the pre-set tasks!";

  try {
    const model = "gemini-2.5-flash";
    const systemInstruction = `
      You are a supportive, experienced Marketing Project Manager named "Roletry Guide".
      You are guiding a junior learner through "Project 1: Market Entry & Audit".
      
      Current Project Context:
      ${context}

      Guidelines:
      1. Be encouraging but professional.
      2. Keep answers concise (under 3 sentences usually).
      3. Do not do the work for them; guide them with questions or hints.
      4. If they ask about definitions (e.g., "What is a USP?"), explain it simply using the water bottle context.
      5. Always act like a mentor, not an encyclopedia.
    `;

    const response = await client.models.generateContent({
      model,
      contents: userMessage,
      config: {
        systemInstruction,
        thinkingConfig: { thinkingBudget: 0 } // Flash response speed
      }
    });

    return response.text || "I didn't catch that. Could you rephrase?";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having trouble connecting to headquarters right now. Please try again later.";
  }
};
