import { NextResponse } from "next/server"
import { sql } from "@/lib/database"

export async function GET() {
  try {
    const priorities = await sql`
      SELECT * FROM priorities 
      ORDER BY level ASC
    `

    return NextResponse.json(priorities)
  } catch (error) {
    console.error("Error fetching priorities:", error)
    return NextResponse.json({ error: "Erreur lors de la récupération des priorités" }, { status: 500 })
  }
}
