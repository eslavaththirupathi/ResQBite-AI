import { GoogleGenAI, Type, Schema } from '@google/genai';

// Initialize Google Gen AI client
const ai = new GoogleGenAI({
  apiKey: import.meta.env.VITE_GEMINI_API_KEY || '',
});

export interface DetailedAnalysis {
  isFood: boolean;
  foodCategory?: string;
  freshnessScore?: number;
  safetyStatus?: string;
  estimatedShelfLife?: string;
  rejectionReason?: string;
}

// -------------------------------------------------------------
// STEP 1: Progressive Fast Check (Is it food or not?)
// -------------------------------------------------------------
export async function progressiveStep1_CheckIsFood(base64Image: string): Promise<boolean> {
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: [
      {
        text: "STRICT FILTER: Is this image showing edible food, raw produce, or beverages? Reply with ONLY the word 'YES' or 'NO'. If it shows non-food items (clothing, shoes, electronics, paper, furniture, animals, people without food), reply 'NO'.",
      },
      {
        inlineData: {
          mimeType: 'image/jpeg',
          data: base64Image.replace(/^data:image\/\w+;base64,/, ''),
        },
      },
    ],
  });

  const text = response.text?.trim().toUpperCase() || '';
  return text.includes('YES');
}

// -------------------------------------------------------------
// STEP 2: Deep Analysis (Quality, Freshness & Safety)
// -------------------------------------------------------------
const AnalysisSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    isFood: { type: Type.BOOLEAN },
    foodCategory: { type: Type.STRING },
    freshnessScore: { type: Type.INTEGER },
    safetyStatus: { type: Type.STRING },
    estimatedShelfLife: { type: Type.STRING },
    rejectionReason: { type: Type.STRING },
  },
  required: ['isFood'],
};

export async function progressiveStep2_AnalyzeQuality(base64Images: string[]): Promise<DetailedAnalysis> {
  const imageParts = base64Images.map((img) => ({
    inlineData: {
      mimeType: 'image/jpeg',
      data: img.replace(/^data:image\/\w+;base64,/, ''),
    },
  }));

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: [
      {
        text: 'Evaluate the food image(s). Provide the food category, calculate a freshness score (0-100), give safety status (e.g. Safe to Consume, Requires Refrigeration), and estimated remaining shelf life.',
      },
      ...imageParts,
    ],
    config: {
      responseMimeType: 'application/json',
      responseSchema: AnalysisSchema,
    },
  });

  return JSON.parse(response.text || '{}');
}