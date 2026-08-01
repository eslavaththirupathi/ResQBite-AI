// Dynamic Express Backend URL
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

export interface AIInspectionResponse {
  is_food: boolean;
  food_name: string;
  category: string;
  freshness_score: number;
  estimated_shelf_life_hours: number;
  packaging_quality: string;
  confidence: number;
  reason: string;
  estimated_quantity?: string;
}

/**
 * Sends a Base64 image payload to the Express backend for Gemini AI Vision analysis.
 * Keeps the Gemini API key strictly secure on the server side.
 */
export async function analyzeFoodImageWithGemini(imageBase64: string): Promise<AIInspectionResponse> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/v1/analyze/upload`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ imageBase64 }),
    });

    if (!response.ok) {
      throw new Error(`Server inspection failed with status ${response.status}`);
    }

    const result = await response.json();

    if (result.success && result.data) {
      return result.data as AIInspectionResponse;
    } else {
      throw new Error(result.error?.message || 'Gemini Vision AI analysis failed.');
    }
  } catch (error: any) {
    console.error('Error in analyzeFoodImageWithGemini service:', error);
    throw new Error(error.message || 'Failed to inspect image via Express AI backend.');
  }
}