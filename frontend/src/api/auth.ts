import { getApiClient } from './client';

export interface SignupData {
  email: string;
  password: string;
  fullName: string;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface AuthResponse {
  user: {
    id: string;
    email: string;
    fullName: string;
    city?: string;
    state?: string;
  };
  token: string;
}

export const authAPI = {
  signup: async (data: SignupData): Promise<AuthResponse> => {
    const response = await getApiClient().post('/auth/signup', data);
    return response.data;
  },

  login: async (data: LoginData): Promise<AuthResponse> => {
    const response = await getApiClient().post('/auth/login', data);
    return response.data;
  },

  getProfile: async () => {
    const response = await getApiClient().get('/users/me');
    return response.data;
  },
};
