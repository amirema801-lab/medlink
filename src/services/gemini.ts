import { GoogleGenAI } from "@google/genai";

const genAI = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export const checkSymptoms = async (symptoms: string) => {
  try {
    const prompt = `
      You are a medical AI assistant. Analyze the following symptoms and provide a JSON response.
      The response must include:
      - urgencyLevel: "low" | "medium" | "high" | "emergency"
      - possibleConditions: string[]
      - nextSteps: string[]
      - advice: string (short, empathetic advice)

      Symptoms: "${symptoms}"

      JSON Response:
    `;

    const response = await genAI.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt
    });

    const text = response.text || "";
    // Simple JSON extraction from markdown if present
    const jsonStr = text.replace(/```json|```/g, "").trim();
    return JSON.parse(jsonStr);
  } catch (error) {
    console.error("Gemini Error:", error);
    return {
      urgencyLevel: "medium",
      possibleConditions: ["Analysis Unavailable"],
      nextSteps: ["Consult a doctor if symptoms persist"],
      advice: "Our AI assistant is temporarily offline. Please consult a medical professional."
    };
  }
};

export const getHealthTips = async (userContext: string) => {
  try {
    const prompt = `
      Given the user context: "${userContext}", provide 3 short, personalized health tips as an array of strings.
      JSON Response: ["tip1", "tip2", "tip3"]
    `;
    const response = await genAI.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt
    });

    const text = response.text || "";
    const jsonStr = text.replace(/```json|```/g, "").trim();
    return JSON.parse(jsonStr);
  } catch (error) {
    return ["Stay hydrated", "Maintain a balanced diet", "Get 8 hours of sleep"];
  }
};
