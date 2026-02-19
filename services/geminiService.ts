
import { GoogleGenAI, Type } from "@google/genai";

// Initialize Gemini API client correctly using process.env.API_KEY directly.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getTutorResponse = async (courseTitle: string, history: { role: 'user' | 'model', text: string }[], userInput: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        ...history.map(h => ({ role: h.role === 'user' ? 'user' : 'model', parts: [{ text: h.text }] })),
        { role: 'user', parts: [{ text: userInput }] }
      ],
      config: {
        systemInstruction: `You are an expert AI Tutor at AIMS (AI-Powered Management School). 
        You are teaching the course: ${courseTitle}. 
        Keep your answers academic yet conversational, focused on management concepts, and adapt to the student's level of understanding. 
        Always provide practical business examples or AI use cases relevant to the topic.`
      }
    });
    // Ensure text property is accessed correctly (it's a property, not a method).
    return response.text || "I'm sorry, I couldn't process that. Could you rephrase?";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "The school server is currently busy. Please try again in a moment.";
  }
};

export const generateDetailedNotes = async (topic: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Generate detailed academic notes for the management topic: "${topic}". Include key definitions, theoretical frameworks, real-world industry applications, and how AI is changing this field. Use Markdown formatting for readability.`,
    });
    return response.text || "Failed to generate notes.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Could not generate notes at this time.";
  }
};

export const generateMockTest = async (courseTitle: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Generate a 5-question multiple choice quiz for the course: "${courseTitle}". 
      Return the output strictly in JSON format matching the schema provided.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            questions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  question: { type: Type.STRING },
                  options: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING }
                  },
                  correctIndex: { type: Type.NUMBER },
                  explanation: { type: Type.STRING }
                },
                required: ["question", "options", "correctIndex", "explanation"]
              }
            }
          },
          required: ["questions"]
        }
      }
    });
    // response.text returns the JSON string when responseMimeType is set.
    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Gemini Error:", error);
    return null;
  }
};

export const generateReportCardAnalysis = async (studentData: any) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Analyze this student's performance at AIMS: ${JSON.stringify(studentData)}. 
      Provide a professional summary, highlighting strengths, areas of improvement, and an "AI Readiness Score" (0-100). Format as a short report.`,
    });
    return response.text || "Analysis unavailable.";
  } catch (error) {
    return "Failed to analyze student performance.";
  }
};
