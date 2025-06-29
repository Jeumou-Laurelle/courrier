import { NextResponse } from "next/server"
import { sql } from "@/lib/database"

export async function GET() {
  try {
    const users = await sql`
      SELECT 
        id, username, email, first_name, last_name, 
        role, department, is_active, created_at
      FROM users 
      WHERE is_active = true 
      ORDER BY first_name, last_name ASC
    `

    return NextResponse.json(users)
  } catch (error) {
    console.error("Error fetching users:", error)
    return NextResponse.json({ error: "Erreur lors de la récupération des utilisateurs" }, { status: 500 })
  }
}
