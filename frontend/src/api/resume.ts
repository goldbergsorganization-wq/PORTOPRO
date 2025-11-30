import { getApiClient } from './client';

export const resumeAPI = {
  generateResume: async (data: {
    fullName: string;
    email: string;
    phone: string;
    city: string;
    state: string;
    summary?: string;
    skills: string[];
    experience?: string;
    education?: string;
  }) => {
    const response = await getApiClient().post('/resumes/generate', data);
    return response.data;
  },
};
