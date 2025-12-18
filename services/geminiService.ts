
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";

// Initialize GoogleGenAI right before use to ensure the latest API key is used
export const generateEventContent = async (topic: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response: GenerateContentResponse = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Help me plan an event about: ${topic}. Please provide a catchy title, a compelling description, and 3 suggested sessions with speaker roles.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          description: { type: Type.STRING },
          sessions: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                speakerRole: { type: Type.STRING },
                topic: { type: Type.STRING }
              },
              required: ["title", "speakerRole", "topic"]
            }
          }
        },
        required: ["title", "description", "sessions"]
      }
    }
  });

  try {
    // response.text is a getter, not a method
    return JSON.parse(response.text || '{}');
  } catch (e) {
    console.error("Failed to parse Gemini response", e);
    return null;
  }
};

export const getEventInsights = async (eventData: any) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response: GenerateContentResponse = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Analyze these event stats and give 3 strategic recommendations for the organizer: ${JSON.stringify(eventData)}`,
    config: {
        thinkingConfig: { thinkingBudget: 0 }
    }
  });
  // response.text is a getter property
  return response.text;
};
