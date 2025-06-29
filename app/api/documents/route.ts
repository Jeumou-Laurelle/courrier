import { type NextRequest, NextResponse } from "next/server"
import { sql } from "@/lib/database"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const type = searchParams.get("type")
    const status = searchParams.get("status")
    const category = searchParams.get("category")
    const page = Number.parseInt(searchParams.get("page") || "1")
    const limit = Number.parseInt(searchParams.get("limit") || "10")
    const offset = (page - 1) * limit

    let query = `
      SELECT 
        d.*,
        c.name as category_name,
        c.color as category_color,
        p.name as priority_name,
        p.color as priority_color,
        s.name as status_name,
        s.color as status_color,
        u1.first_name || ' ' || u1.last_name as created_by_name,
        u2.first_name || ' ' || u2.last_name as assigned_to_name
      FROM documents d
      LEFT JOIN categories c ON d.category_id = c.id
      LEFT JOIN priorities p ON d.priority_id = p.id
      LEFT JOIN statuses s ON d.status_id = s.id
      LEFT JOIN users u1 ON d.created_by = u1.id
      LEFT JOIN users u2 ON d.assigned_to = u2.id
      WHERE 1=1
    `

    const params: any[] = []
    let paramIndex = 1

    if (type) {
      query += ` AND d.document_type = $${paramIndex}`
      params.push(type)
      paramIndex++
    }

    if (status) {
      query += ` AND d.status_id = $${paramIndex}`
      params.push(Number.parseInt(status))
      paramIndex++
    }

    if (category) {
      query += ` AND d.category_id = $${paramIndex}`
      params.push(Number.parseInt(category))
      paramIndex++
    }

    query += ` ORDER BY d.created_at DESC LIMIT $${paramIndex} OFFSET $${paramIndex + 1}`
    params.push(limit, offset)

    const documents = await sql(query, params)

    // Compter le total pour la pagination
    let countQuery = `SELECT COUNT(*) as total FROM documents d WHERE 1=1`
    const countParams: any[] = []
    let countParamIndex = 1

    if (type) {
      countQuery += ` AND d.document_type = $${countParamIndex}`
      countParams.push(type)
      countParamIndex++
    }

    if (status) {
      countQuery += ` AND d.status_id = $${countParamIndex}`
      countParams.push(Number.parseInt(status))
      countParamIndex++
    }

    if (category) {
      countQuery += ` AND d.category_id = $${countParamIndex}`
      countParams.push(Number.parseInt(category))
      countParamIndex++
    }

    const [{ total }] = await sql(countQuery, countParams)

    return NextResponse.json({
      documents,
      pagination: {
        page,
        limit,
        total: Number.parseInt(total),
        pages: Math.ceil(Number.parseInt(total) / limit),
      },
    })
  } catch (error) {
    console.error("Error fetching documents:", error)
    return NextResponse.json({ error: "Erreur lors de la récupération des documents" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      subject,
      description,
      sender_name,
      sender_email,
      sender_address,
      recipient_name,
      recipient_email,
      document_type,
      category_id,
      priority_id,
      status_id,
      assigned_to,
      created_by,
      received_date,
      due_date,
      is_confidential,
    } = body

    // Générer une référence unique
    const reference = `DOC-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`

    const result = await sql`
      INSERT INTO documents (
        reference, subject, description, sender_name, sender_email, sender_address,
        recipient_name, recipient_email, document_type, category_id, priority_id,
        status_id, assigned_to, created_by, received_date, due_date, is_confidential
      ) VALUES (
        ${reference}, ${subject}, ${description}, ${sender_name}, ${sender_email}, ${sender_address},
        ${recipient_name}, ${recipient_email}, ${document_type}, ${category_id}, ${priority_id},
        ${status_id}, ${assigned_to}, ${created_by}, ${received_date}, ${due_date}, ${is_confidential || false}
      ) RETURNING *
    `

    return NextResponse.json(result[0], { status: 201 })
  } catch (error) {
    console.error("Error creating document:", error)
    return NextResponse.json({ error: "Erreur lors de la création du document" }, { status: 500 })
  }
}
