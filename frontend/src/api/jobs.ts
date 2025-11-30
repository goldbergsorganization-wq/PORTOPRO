import { getApiClient } from './client';

export interface Job {
  id: string;
  title: string;
  description: string;
  company: string;
  salary?: number;
  city: string;
  state: string;
  requirements: string[];
  employmentType: string;
  experienceLevel: string;
  companyImage?: string;
  isActive: boolean;
}

export const jobsAPI = {
  getJobs: async (filters?: {
    city?: string;
    state?: string;
    title?: string;
    experienceLevel?: string;
    limit?: number;
    offset?: number;
  }) => {
    const params = new URLSearchParams();
    if (filters?.city) params.append('city', filters.city);
    if (filters?.state) params.append('state', filters.state);
    if (filters?.title) params.append('title', filters.title);
    if (filters?.experienceLevel) params.append('experienceLevel', filters.experienceLevel);
    if (filters?.limit) params.append('limit', String(filters.limit));
    if (filters?.offset) params.append('offset', String(filters.offset));

    const response = await getApiClient().get(`/jobs?${params.toString()}`);
    return response.data;
  },

  getJobDetails: async (jobId: string) => {
    const response = await getApiClient().get(`/jobs/${jobId}`);
    return response.data;
  },

  applyToJob: async (jobId: string) => {
    const response = await getApiClient().post(`/jobs/${jobId}/apply`);
    return response.data;
  },
};
