
import { GoogleGenAI, Type } from "@google/genai";

export async function generateRecipe(ingredients: string[]): Promise<any> {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const prompt = `Crie uma receita saudável e criativa usando prioritariamente estes ingredientes: ${ingredients.join(', ')}. 
  A receita deve ser sofisticada mas fácil de fazer.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            description: { type: Type.STRING },
            ingredients: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING } 
            },
            instructions: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING } 
            },
          },
          required: ["title", "description", "ingredients", "instructions"]
        },
      },
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Erro ao gerar receita:", error);
    throw error;
  }
}
