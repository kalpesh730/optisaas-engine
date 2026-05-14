import { GoogleGenerativeAI } from '@google/generative-ai';

const getGeminiModel = () => {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY is not defined in environment variables");
  }
  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  // Using gemini-1.5-flash as it is fast and suitable for this text task
  return genAI.getGenerativeModel({ model: "gemini-1.5-flash" }); 
};

export const generateExecutiveInsight = async (data: any): Promise<string> => {
  try {
    const model = getGeminiModel();
    
    const prompt = `Act as a world-class SaaS consultant. Based on this feature usage data: ${JSON.stringify(data)}, provide a 2-bullet executive summary for the CEO. Bullet 1: Which feature to double down on. Bullet 2: Which feature is bloatware and should be hidden. Max 50 words.`;
    
    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error("Error generating executive insight:", error);
    return "Error generating AI insights. Please check API key and logs.";
  }
};
