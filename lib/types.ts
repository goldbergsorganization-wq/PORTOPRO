export interface Profile {
  id: string
  full_name: string
  email: string
  location: string
  phone: string
  avatar_url: string
  bio: string
  created_at: string
  updated_at: string
}

export interface Certificate {
  id: string
  user_id: string
  title: string
  certificate_type: string
  issuer: string
  issue_date: string
  expiry_date: string | null
  certificate_number: string
  file_url: string
  created_at: string
}

export interface Job {
  id: string
  title: string
  description: string
  company: string
  location: string
  salary_min: number | null
  salary_max: number | null
  job_type: string
  requirements: string[]
  created_at: string
}

export interface JobApplication {
  id: string
  user_id: string
  job_id: string
  status: "pending" | "accepted" | "rejected"
  applied_at: string
  job?: Job
}

export interface AIMessage {
  id: string
  user_id: string
  role: "user" | "assistant"
  content: string
  created_at: string
}
