import { NextResponse } from "next/server"
import { sql } from "@/lib/database"

export async function GET() {
  try {
    const statuses = await sql`
      SELECT * FROM statuses 
      ORDER BY id ASC
    `

    return NextResponse.json(statuses)
  } catch (error) {
    console.error("Error fetching statuses:", error)
    return NextResponse.json({ error: "Erreur lors de la récupération des statuts" }, { status: 500 })
  }
}
