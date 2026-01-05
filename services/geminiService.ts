
import { GoogleGenAI } from "@google/genai";
import { ICON_STYLE_PROMPT_TEMPLATE } from "../constants";

export const generateIcon = async (subject: string, colorName: string, hex: string): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const prompt = ICON_STYLE_PROMPT_TEMPLATE(subject, colorName, hex);
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          { text: prompt }
        ],
      },
      config: {
        imageConfig: {
          aspectRatio: "1:1"
        }
      }
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    
    throw new Error("No image data received from Gemini API");
  } catch (error) {
    console.error("Icon Generation Error:", error);
    throw error;
  }
};
