export interface User {
  id: string;
  email: string;
  fullName: string;
  phone?: string;
  city?: string;
  state?: string;
  role: string;
  profileImage?: string;
}

export interface Certificate {
  id: string;
  userId: string;
  certificateName: string;
  issuer?: string;
  issueDate?: Date;
  expirationDate?: Date;
  certificateImage?: string;
  certificatePDF?: string;
  certificateType: string;
  status: string;
}

export interface Job {
  id: string;
  title: string;
  description: string;
  company: string;
  salary?: number;
  city: string;
  state: string;
  region?: string;
  requirements: string[];
  employmentType: string;
  experienceLevel: string;
  companyImage?: string;
  isActive: boolean;
}

export interface JWTPayload {
  userId: string;
  email: string;
  iat: number;
  exp: number;
}
