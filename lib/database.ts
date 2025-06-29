import { neon } from "@neondatabase/serverless"

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is not defined")
}

export const sql = neon(process.env.DATABASE_URL)

// Types pour la base de données
export interface User {
  id: number
  username: string
  email: string
  password_hash: string
  first_name: string
  last_name: string
  role: "admin" | "manager" | "user" | "viewer"
  department?: string
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface Document {
  id: number
  reference: string
  subject: string
  description?: string
  sender_name?: string
  sender_email?: string
  sender_address?: string
  recipient_name?: string
  recipient_email?: string
  document_type: "incoming" | "outgoing" | "internal"
  category_id?: number
  priority_id?: number
  status_id?: number
  assigned_to?: number
  created_by: number
  received_date?: string
  due_date?: string
  processed_date?: string
  archived_date?: string
  file_path?: string
  file_name?: string
  file_size?: number
  file_type?: string
  is_confidential: boolean
  is_archived: boolean
  created_at: string
  updated_at: string
}

export interface Category {
  id: number
  name: string
  description?: string
  color: string
  is_active: boolean
  created_at: string
}

export interface Priority {
  id: number
  name: string
  level: number
  color: string
  delay_days: number
}

export interface Status {
  id: number
  name: string
  description?: string
  color: string
  is_final: boolean
}
