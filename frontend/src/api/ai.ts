import { getApiClient } from './client';

export interface ChatMessage {
  id: string;
  message: string;
  response?: string;
  createdAt: string;
}

export const aiAPI = {
  chat: async (message: string): Promise<ChatMessage> => {
    const response = await getApiClient().post('/ai/chat', { message });
    return response.data;
  },

  getChatHistory: async (): Promise<ChatMessage[]> => {
    const response = await getApiClient().get('/ai/chat/history');
    return response.data;
  },

  generateResume: async (data: {
    fullName: string;
    skills: string[];
    experience?: string;
    education?: string;
    summary?: string;
  }) => {
    const response = await getApiClient().post('/ai/generate-resume', data);
    return response.data;
  },
};
