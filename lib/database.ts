import { neon } from "@neondatabase/serverless"

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL must be defined")
}

export const sql = neon(process.env.DATABASE_URL)

// Types pour la base de données
export interface Document {
  id: string
  reference: string
  title: string
  content?: string
  type: "incoming" | "outgoing"
  status: "pending" | "processing" | "completed" | "archived"
  priority: "low" | "medium" | "high" | "urgent"
  category_id?: string
  assigned_to?: string
  created_at: Date
  updated_at: Date
  due_date?: Date
  tags?: string[]
}

export interface Category {
  id: string
  name: string
  description?: string
  color: string
  created_at: Date
}

export interface User {
  id: string
  name: string
  email: string
  role: "admin" | "manager" | "user"
  department?: string
  created_at: Date
  is_active: boolean
}

export interface DocumentHistory {
  id: string
  document_id: string
  action: string
  user_id: string
  comment?: string
  created_at: Date
}
