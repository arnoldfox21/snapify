import apiClient from "@/lib/api";
import { API_ENDPOINTS } from "@/lib/constants";

export const aiService = {
  generateCaption: async (data: { topic: string; platform: string; tone: string; language: string; token: string }) => {
    const response = await apiClient.request<any>(API_ENDPOINTS.ai.generateCaption, {
      method: 'POST',
      body: JSON.stringify(data)
    });
    return response.data;
  },

  generateScript: async (data: { topic: string; duration: string; tone: string; language: string; token: string }) => {
    const response = await apiClient.request<any>(API_ENDPOINTS.ai.generateScript, {
      method: 'POST',
      body: JSON.stringify(data)
    });
    return response.data;
  },

  generateHashtags: async (data: { topic: string; platform: string; language: string; token: string }) => {
    const response = await apiClient.request<any>(API_ENDPOINTS.ai.generateHashtags, {
      method: 'POST',
      body: JSON.stringify(data)
    });
    return response.data;
  },

  generateStoryIdeas: async (data: { topic: string; goal: string; language: string; token: string }) => {
    const response = await apiClient.request<any>(API_ENDPOINTS.ai.generateIdeas, {
      method: 'POST',
      body: JSON.stringify(data)
    });
    return response.data;
  },

  generateComments: async (data: { content: string; tone: string; language: string; token: string }) => {
    const response = await apiClient.request<any>(API_ENDPOINTS.ai.generateComments, {
      method: 'POST',
      body: JSON.stringify(data)
    });
    return response.data;
  },

  generateVisualCaption: async (data: FormData) => {
    const response = await apiClient.request<any>(API_ENDPOINTS.ai.image.generateCaption, {
      method: 'POST',
      body: data
    });
    return response.data;
  }
};
