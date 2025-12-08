import axios from "axios";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

export const aiService = {
  generateCaption: async (data: { topic: string; platform: string; tone: string; language: string }) => {
    const response = await axios.post(`${API_URL}/api/ai/caption`, data);
    return response.data.data;
  },

  generateScript: async (data: { topic: string; duration: string; tone: string; language: string }) => {
    const response = await axios.post(`${API_URL}/api/ai/script`, data);
    return response.data.data;
  },

  generateHashtags: async (data: { topic: string; platform: string; language: string }) => {
    const response = await axios.post(`${API_URL}/api/ai/hashtags`, data);
    return response.data.data;
  },

  generateStoryIdeas: async (data: { topic: string; goal: string; language: string }) => {
    const response = await axios.post(`${API_URL}/api/ai/story-ideas`, data);
    return response.data.data;
  },

  generateComments: async (data: { content: string; tone: string; language: string }) => {
    const response = await axios.post(`${API_URL}/api/ai/comments`, data);
    return response.data.data;
  },

  generateVisualCaption: async (data: FormData) => {
    const response = await axios.post(`${API_URL}/api/ai/visual-caption`, data, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    if (response.data.note) {
      return response.data.data;
    }
    return response.data.data;
  }
};
