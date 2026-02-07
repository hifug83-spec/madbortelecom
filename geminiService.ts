// Gemini AI service integration
export const geminiService = {
  apiKey: process.env.GEMINI_API_KEY || '',
  
  async sendMessage(message: string): Promise<string> {
    // Placeholder for Gemini API integration
    console.log('Sending message to Gemini:', message);
    return 'Response from Gemini';
  }
};
