import { GoogleGenAI, Type, Schema } from "@google/genai";
import { AIResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const fetchMBTIAnalysis = async (mbtiType: string): Promise<AIResult> => {
  const modelId = "gemini-3-flash-preview";
  
  const responseSchema: Schema = {
    type: Type.OBJECT,
    properties: {
      nickname: { type: Type.STRING, description: "A cute, creative nickname for this personality type in Korean" },
      summary: { type: Type.STRING, description: "A brief, warm, and cute summary of the personality in Korean" },
      strengths: { 
        type: Type.ARRAY, 
        items: { type: Type.STRING },
        description: "List of 3 key strengths in Korean"
      },
      weaknesses: { 
        type: Type.ARRAY, 
        items: { type: Type.STRING },
        description: "List of 3 key weaknesses in Korean"
      },
      bestMatch: { type: Type.STRING, description: "The most compatible MBTI type or a character archetype in Korean" },
      advice: { type: Type.STRING, description: "A one-sentence cheering advice in Korean" }
    },
    required: ["nickname", "summary", "strengths", "weaknesses", "bestMatch", "advice"]
  };

  const prompt = `
    Analyze the MBTI personality type: ${mbtiType}.
    The target audience is young adults who like cute and simple things.
    Tone: Cute, Friendly, Warm, Emoji-friendly, Korean.
    Provide the response strictly in JSON format.
  `;

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        systemInstruction: "You are a professional yet very cute personality analyst. You use emojis frequently and speak in a soft, kind Korean tone (using '해요' style)."
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response text");
    
    return JSON.parse(text) as AIResult;
  } catch (error) {
    console.error("Gemini API Error:", error);
    // Fallback data in case of error
    return {
      nickname: "신비로운 유니콘",
      summary: "AI가 잠시 휴식을 취하고 있어요. 하지만 당신은 분명 멋진 사람일 거예요!",
      strengths: ["긍정적", "호기심", "다정함"],
      weaknesses: ["가끔 덜렁댐", "귀차니즘", "걱정"],
      bestMatch: "모든 사람",
      advice: "오늘도 당신답게 빛나는 하루 보내세요!"
    };
  }
};