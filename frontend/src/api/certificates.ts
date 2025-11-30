import { getApiClient } from './client';

export interface Certificate {
  id: string;
  certificateName: string;
  issuer?: string;
  issueDate?: string;
  expirationDate?: string;
  certificateImage?: string;
  certificatePDF?: string;
  certificateType: string;
  status: string;
}

export const certificatesAPI = {
  getCertificates: async () => {
    const response = await getApiClient().get('/certificates');
    return response.data;
  },

  addCertificate: async (data: {
    certificateName: string;
    issuer?: string;
    issueDate?: string;
    expirationDate?: string;
    certificateImage?: string;
    certificatePDF?: string;
    certificateType?: string;
  }) => {
    const response = await getApiClient().post('/certificates', data);
    return response.data;
  },

  deleteCertificate: async (certificateId: string) => {
    const response = await getApiClient().delete(`/certificates/${certificateId}`);
    return response.data;
  },
};
