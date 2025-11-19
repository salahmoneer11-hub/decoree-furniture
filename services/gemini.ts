import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const GeminiService = {
  generateDescription: async (productName: string, category: string): Promise<string> => {
    try {
      const model = 'gemini-2.5-flash';
      const prompt = `
        تخيل أنك خبير تسويق لماركة أثاث فاخرة.
        اكتب وصفاً جذاباً، راقياً، وشاعرياً باللغة العربية لقطعة أثاث.
        اسم القطعة: ${productName}
        القسم: ${category}
        
        اجعل الوصف قصيراً (حوالي سطرين أو ثلاثة) وركز على الجمال، الراحة، والفخامة.
        لا تضف أي مقدمات أو ترويسات، فقط النص الوصفي.
      `;

      const response = await ai.models.generateContent({
        model: model,
        contents: prompt,
      });

      return response.text.trim();
    } catch (error) {
      console.error("Gemini API Error:", error);
      return "قطعة أثاث مميزة وفاخرة تليق بمنزلك."; // Fallback
    }
  }
};
