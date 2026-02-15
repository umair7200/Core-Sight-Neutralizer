
import { GoogleGenAI, Type } from "@google/genai";
import { ForensicReport } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const analyzeForensics = async (base64Image: string): Promise<ForensicReport> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: {
      parts: [
        {
          inlineData: {
            mimeType: 'image/jpeg',
            data: base64Image.split(',')[1],
          },
        },
        {
          text: "Perform a forensic analysis of this face. Detect AI synthesis (GAN patterns), beauty filters (skin smoothing, feature warping), and lighting inconsistencies. Return results in JSON format."
        }
      ],
    },
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          aiSynthesisConfidence: { type: Type.NUMBER, description: "0-100 scale" },
          filterProbability: { type: Type.NUMBER, description: "0-100 scale" },
          authenticityScore: { type: Type.NUMBER, description: "0-100 scale" },
          detectedAnomalies: { type: Type.ARRAY, items: { type: Type.STRING } },
          verdict: { type: Type.STRING, enum: ['GENUINE', 'MANIPULATED', 'HIGH_PROBABILITY_DEEPFAKE'] },
        },
        required: ["aiSynthesisConfidence", "filterProbability", "authenticityScore", "detectedAnomalies", "verdict"]
      },
      systemInstruction: "You are a world-class digital forensic expert specializing in deepfake detection and image manipulation analysis."
    }
  });

  return JSON.parse(response.text || '{}');
};

export const restoreNeutralizedImage = async (base64Image: string): Promise<string> => {
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        {
          inlineData: {
            mimeType: 'image/jpeg',
            data: base64Image.split(',')[1],
          },
        },
        {
          text: "Reconstruct the original, unedited forensic state of this image. Neutralize and remove all detected beauty filters, skin smoothing, face warping, and AI synthesis layers. Reveal natural skin textures, authentic lighting, and the original facial structure of the subject."
        }
      ],
    }
  });

  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }
  
  throw new Error("Failed to generate restoration image");
};
