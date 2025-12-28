/* eslint-disable @typescript-eslint/no-explicit-any */
import apiClient from "@/lib/api";
import { API_ENDPOINTS } from "@/lib/constants";

export const aiService = {


  generateVisualCaption: async (data: FormData): Promise<any> => {
    const response = await apiClient.request<any>(API_ENDPOINTS.ai.image.generateCaption, {
      method: 'POST',
      body: data
    });
    return response.data;
  },

  generateRegex: async (data: { description: string; language: string; explanationLanguage: string; token: string }): Promise<any> => {
    const response = await apiClient.request<any>(API_ENDPOINTS.developer.regexGenerator, {
      method: 'POST',
      body: JSON.stringify(data)
    });

    const responseData = response.data;

    if (typeof responseData === 'string') {
      try {
        const cleanJson = responseData.replace(/^```(?:json)?\s*/, '').replace(/\s*```$/, '');
        return JSON.parse(cleanJson);
      } catch (e) {
        return {
          pattern: "Error parsing output",
          explanation: responseData
        };
      }
    }

    return responseData;
  }
};
