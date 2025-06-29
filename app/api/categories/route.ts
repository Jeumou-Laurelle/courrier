import { type NextRequest, NextResponse } from "next/server"
import { sql } from "@/lib/database"

export async function GET() {
  try {
    const categories = await sql`
      SELECT * FROM categories 
      WHERE is_active = true 
      ORDER BY name ASC
    `

    return NextResponse.json(categories)
  } catch (error) {
    console.error("Error fetching categories:", error)
    return NextResponse.json({ error: "Erreur lors de la récupération des catégories" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const { name, description, color } = await request.json()

    const result = await sql`
      INSERT INTO categories (name, description, color)
      VALUES (${name}, ${description}, ${color || "#3B82F6"})
      RETURNING *
    `

    return NextResponse.json(result[0], { status: 201 })
  } catch (error) {
    console.error("Error creating category:", error)
    return NextResponse.json({ error: "Erreur lors de la création de la catégorie" }, { status: 500 })
  }
}
