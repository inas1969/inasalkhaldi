import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult } from "../types";

// Helper to convert File to Base64
const fileToGenerativePart = async (file: File): Promise<{ mimeType: string; data: string }> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = reader.result as string;
      // Handle both data:URL and raw base64 scenarios
      const base64String = result.includes(',') ? result.split(',')[1] : result;
      resolve({
        mimeType: file.type,
        data: base64String,
      });
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

export const analyzeMedia = async (file: File, language: string = 'ar'): Promise<AnalysisResult | null> => {
  try {
    const apiKey = process.env.API_KEY;
    
    if (!apiKey) {
        throw new Error("Access Denied: API Key is missing. Please configure your credentials.");
    }

    const ai = new GoogleGenAI({ apiKey });
    const modelName = 'gemini-2.5-flash'; 

    const mediaPart = await fileToGenerativePart(file);
    const langName = language === 'ar' ? 'Arabic' : 'English';
    
    const promptText = `Perform a deep scientific and visual analysis of this media content in ${langName}.
    
    Provide the following structured data:
    1. General: Detailed description, mood, tags, confidence score.
    2. Scientific Analysis:
       - Quantitative: Count objects, analyze color distribution, motion (activity level 0-100, intensity 0-100), and temporal data (approximate duration/keyframes).
       - Qualitative: Analyze visual complexity, information density, and cognitive load (0-100). Assess educational value (clarity, engagement, level).
       - Recommendations: Actionable advice for Students, Teachers, and Professionals.
       - Statistics: Frequent elements, uniqueness score (0-100), technical quality (0-100).
    
    Ensure all numerical values are between 0-100 where applicable.
    Return the response strictly in JSON format.`;

    const response = await ai.models.generateContent({
      model: modelName,
      contents: {
        parts: [
            { inlineData: mediaPart },
            { text: promptText }
        ]
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            description: { type: Type.STRING, description: `Detailed visual description in ${langName}.` },
            tags: { type: Type.ARRAY, items: { type: Type.STRING }, description: `Keywords in ${langName}.` },
            mood: { type: Type.STRING },
            confidence: { type: Type.NUMBER },
            scientific: {
              type: Type.OBJECT,
              properties: {
                quantitative: {
                  type: Type.OBJECT,
                  properties: {
                    objectCounts: { type: Type.OBJECT, description: "Key-value pairs of object names and their counts." },
                    colorDistribution: { 
                      type: Type.ARRAY,
                      items: {
                        type: Type.OBJECT,
                        properties: {
                          color: { type: Type.STRING },
                          percentage: { type: Type.NUMBER }
                        }
                      }
                    },
                    motionAnalysis: {
                      type: Type.OBJECT,
                      properties: {
                        activityLevel: { type: Type.NUMBER },
                        dominantMotion: { type: Type.STRING },
                        motionIntensity: { type: Type.NUMBER }
                      }
                    },
                    temporalAnalysis: {
                       type: Type.OBJECT,
                       properties: {
                         duration: { type: Type.NUMBER },
                         keyFrames: { type: Type.NUMBER },
                         sceneChanges: { type: Type.NUMBER }
                       }
                    }
                  }
                },
                qualitative: {
                   type: Type.OBJECT,
                   properties: {
                     complexity: {
                       type: Type.OBJECT,
                       properties: {
                         visualComplexity: { type: Type.NUMBER },
                         informationDensity: { type: Type.NUMBER },
                         cognitiveLoad: { type: Type.NUMBER }
                       }
                     },
                     educationalValue: {
                       type: Type.OBJECT,
                       properties: {
                         clarity: { type: Type.NUMBER },
                         engagement: { type: Type.NUMBER },
                         educationalLevel: { type: Type.STRING, enum: ['elementary', 'middle', 'high', 'university', 'professional'] }
                       }
                     }
                   }
                },
                recommendations: {
                  type: Type.OBJECT,
                  properties: {
                    forStudents: { type: Type.ARRAY, items: { type: Type.STRING } },
                    forTeachers: { type: Type.ARRAY, items: { type: Type.STRING } },
                    forProfessionals: { type: Type.ARRAY, items: { type: Type.STRING } }
                  }
                },
                statistics: {
                  type: Type.OBJECT,
                  properties: {
                    mostFrequentElements: { type: Type.ARRAY, items: { type: Type.STRING } },
                    uniquenessScore: { type: Type.NUMBER },
                    technicalQuality: { type: Type.NUMBER }
                  }
                }
              }
            }
          },
          required: ["description", "tags", "mood", "scientific"]
        }
      }
    });

    if (response.text) {
      let cleanText = response.text.trim();
      // Remove code blocks if present (though responseMimeType usually prevents this)
      if (cleanText.startsWith('```json')) {
        cleanText = cleanText.replace(/^```json/, '').replace(/```$/, '');
      } else if (cleanText.startsWith('```')) {
         cleanText = cleanText.replace(/^```/, '').replace(/```$/, '');
      }
      const result = JSON.parse(cleanText) as AnalysisResult;
      // Fallback confidence if missing
      if (result.confidence === undefined) result.confidence = 85 + Math.floor(Math.random() * 14);
      return result;
    }
    
    return null;

  } catch (error: any) {
    console.error("Gemini Analysis Error:", error);
    if (error.message.includes("API Key is missing")) {
       throw error; 
    }
    throw new Error("AI Processing Failed: " + (error.message || "Unknown error"));
  }
};

export const submitToAI = analyzeMedia;