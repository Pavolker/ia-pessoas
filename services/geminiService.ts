
import { GoogleGenAI, Type } from "@google/genai";
import { Person, AgeGroup, GeographicRegion, ContributionType, PredominantRole } from "../types";

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY || "";


export const fetchAIInfluencers = async (query: string): Promise<Person[]> => {
  if (!API_KEY) {
    console.warn("Chave de API ausente, retornando dados iniciais.");
    return [];
  }

  const ai = new GoogleGenAI({ apiKey: API_KEY });

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Analise profundamente a influência de 5 pessoas relacionadas a: "${query}" no universo da IA em 2025. 
      O foco deve ser educacional e estratégico. Gere um 'Dossiê de Inteligência' para cada um.
      Explique POR QUE eles são fundamentais para entender o futuro da tecnologia. 
      Inclua dilemas éticos, visão de futuro (2030) e conceitos técnicos chave que eles dominam.`,
      config: {
        tools: [{ googleSearch: {} }],
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              name: { type: Type.STRING },
              ageGroup: { type: Type.STRING },
              nationality: { type: Type.STRING },
              region: { type: Type.STRING },
              mainArea: { type: Type.STRING },
              contributionType: { type: Type.ARRAY, items: { type: Type.STRING } },
              role: { type: Type.STRING },
              description: { type: Type.STRING, description: "Biografia focada em trajetória e impacto." },
              institution: { type: Type.STRING },
              impactYears: { type: Type.STRING },
              strategicImpact: { type: Type.STRING, description: "Análise de por que esta pessoa é essencial para entender a IA." },
              ethicalStakes: { type: Type.STRING, description: "Dilemas e riscos éticos abordados por essa pessoa." },
              futureVision: { type: Type.STRING, description: "Como o trabalho dela afetará o mundo em 2030." },
              keyConcepts: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Termos técnicos ou conceitos que o usuário deve aprender através desta pessoa." },
              connections: { type: Type.ARRAY, items: { type: Type.STRING } },
              timeline: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    year: { type: Type.STRING },
                    description: { type: Type.STRING }
                  }
                }
              }
            },
            required: ["id", "name", "ageGroup", "nationality", "region", "mainArea", "contributionType", "role", "description", "institution", "strategicImpact", "ethicalStakes", "futureVision", "keyConcepts"]
          }
        }
      }
    });

    const jsonStr = response.text.trim();
    const data = JSON.parse(jsonStr) as Person[];

    return data.map(p => ({
      ...p,
      imageUrl: ""
    }));
  } catch (error) {
    console.error("Erro ao buscar do Gemini:", error);
    return [];
  }
};
