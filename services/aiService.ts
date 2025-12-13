/* eslint-disable @typescript-eslint/no-explicit-any */
import apiClient from "@/lib/api";
import { API_ENDPOINTS } from "@/lib/constants";

export const aiService = {
  generateCaption: async (data: { topic: string; platform: string; tone: string; language: string; token: string }): Promise<any> => {
    const response = await apiClient.request<any>(API_ENDPOINTS.ai.generateCaption, {
      method: 'POST',
      body: JSON.stringify(data)
    });
    return response.data;
  },

  generateScript: async (data: { topic: string; duration: string; tone: string; language: string; token: string }): Promise<any> => {
    const response = await apiClient.request<any>(API_ENDPOINTS.ai.generateScript, {
      method: 'POST',
      body: JSON.stringify(data)
    });
    return response.data;
  },

  generateHashtags: async (data: { topic: string; platform: string; language: string; token: string }): Promise<any> => {
    const response = await apiClient.request<any>(API_ENDPOINTS.ai.generateHashtags, {
      method: 'POST',
      body: JSON.stringify(data)
    });
    return response.data;
  },

  generateStoryIdeas: async (data: { topic: string; goal: string; language: string; token: string }): Promise<any> => {
    const response = await apiClient.request<any>(API_ENDPOINTS.ai.generateIdeas, {
      method: 'POST',
      body: JSON.stringify(data)
    });
    return response.data;
  },

  generateComments: async (data: { content: string; tone: string; language: string; token: string }): Promise<any> => {
    const response = await apiClient.request<any>(API_ENDPOINTS.ai.generateComments, {
      method: 'POST',
      body: JSON.stringify(data)
    });
    return response.data;
  },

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
        console.error("Failed to parse JSON", e);
        return {
          pattern: "Error parsing output",
          explanation: responseData
        };
      }
    }

    return responseData;
  }
};
