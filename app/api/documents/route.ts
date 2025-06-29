import { type NextRequest, NextResponse } from "next/server"
import { sql } from "@/lib/database"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = Number.parseInt(searchParams.get("page") || "1")
    const limit = Number.parseInt(searchParams.get("limit") || "10")
    const type = searchParams.get("type")
    const status = searchParams.get("status")
    const search = searchParams.get("search")

    const offset = (page - 1) * limit

    let query = `
      SELECT d.*, c.name as category_name, c.color as category_color,
             u.name as assigned_user_name
      FROM documents d
      LEFT JOIN categories c ON d.category_id = c.id
      LEFT JOIN users u ON d.assigned_to = u.id
      WHERE 1=1
    `

    const params: any[] = []
    let paramIndex = 1

    if (type) {
      query += ` AND d.type = $${paramIndex}`
      params.push(type)
      paramIndex++
    }

    if (status) {
      query += ` AND d.status = $${paramIndex}`
      params.push(status)
      paramIndex++
    }

    if (search) {
      query += ` AND (d.title ILIKE $${paramIndex} OR d.reference ILIKE $${paramIndex})`
      params.push(`%${search}%`)
      paramIndex++
    }

    query += ` ORDER BY d.created_at DESC LIMIT $${paramIndex} OFFSET $${paramIndex + 1}`
    params.push(limit, offset)

    const documents = await sql(query, params)

    // Compter le total
    let countQuery = `SELECT COUNT(*) FROM documents d WHERE 1=1`
    const countParams: any[] = []
    let countParamIndex = 1

    if (type) {
      countQuery += ` AND d.type = $${countParamIndex}`
      countParams.push(type)
      countParamIndex++
    }

    if (status) {
      countQuery += ` AND d.status = $${countParamIndex}`
      countParams.push(status)
      countParamIndex++
    }

    if (search) {
      countQuery += ` AND (d.title ILIKE $${countParamIndex} OR d.reference ILIKE $${countParamIndex})`
      countParams.push(`%${search}%`)
      countParamIndex++
    }

    const [{ count }] = await sql(countQuery, countParams)

    return NextResponse.json({
      documents,
      pagination: {
        page,
        limit,
        total: Number.parseInt(count),
        pages: Math.ceil(Number.parseInt(count) / limit),
      },
    })
  } catch (error) {
    console.error("Erreur lors de la récupération des documents:", error)
    return NextResponse.json({ error: "Erreur interne du serveur" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { title, content, type, priority, category_id, assigned_to, due_date, tags } = body

    // Générer une référence unique
    const year = new Date().getFullYear()
    const prefix = type === "incoming" ? "CE" : "CS"
    const countResult = await sql(
      `SELECT COUNT(*) FROM documents WHERE type = $1 AND EXTRACT(YEAR FROM created_at) = $2`,
      [type, year],
    )
    const count = Number.parseInt(countResult[0].count) + 1
    const reference = `${prefix}-${year}-${count.toString().padStart(4, "0")}`

    const [document] = await sql(
      `
      INSERT INTO documents (reference, title, content, type, status, priority, category_id, assigned_to, due_date, tags)
      VALUES ($1, $2, $3, $4, 'pending', $5, $6, $7, $8, $9)
      RETURNING *
    `,
      [reference, title, content, type, priority, category_id, assigned_to, due_date, tags],
    )

    return NextResponse.json(document, { status: 201 })
  } catch (error) {
    console.error("Erreur lors de la création du document:", error)
    return NextResponse.json({ error: "Erreur lors de la création du document" }, { status: 500 })
  }
}
