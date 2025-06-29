import { type NextRequest, NextResponse } from "next/server"
import { sql } from "@/lib/database"

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const id = Number.parseInt(params.id)

    const result = await sql`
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
      WHERE d.id = ${id}
    `

    if (result.length === 0) {
      return NextResponse.json({ error: "Document non trouvé" }, { status: 404 })
    }

    return NextResponse.json(result[0])
  } catch (error) {
    console.error("Error fetching document:", error)
    return NextResponse.json({ error: "Erreur lors de la récupération du document" }, { status: 500 })
  }
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const id = Number.parseInt(params.id)
    const body = await request.json()

    const {
      subject,
      description,
      sender_name,
      sender_email,
      sender_address,
      recipient_name,
      recipient_email,
      category_id,
      priority_id,
      status_id,
      assigned_to,
      due_date,
      is_confidential,
    } = body

    const result = await sql`
      UPDATE documents SET
        subject = ${subject},
        description = ${description},
        sender_name = ${sender_name},
        sender_email = ${sender_email},
        sender_address = ${sender_address},
        recipient_name = ${recipient_name},
        recipient_email = ${recipient_email},
        category_id = ${category_id},
        priority_id = ${priority_id},
        status_id = ${status_id},
        assigned_to = ${assigned_to},
        due_date = ${due_date},
        is_confidential = ${is_confidential},
        updated_at = CURRENT_TIMESTAMP
      WHERE id = ${id}
      RETURNING *
    `

    if (result.length === 0) {
      return NextResponse.json({ error: "Document non trouvé" }, { status: 404 })
    }

    return NextResponse.json(result[0])
  } catch (error) {
    console.error("Error updating document:", error)
    return NextResponse.json({ error: "Erreur lors de la mise à jour du document" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const id = Number.parseInt(params.id)

    const result = await sql`
      DELETE FROM documents WHERE id = ${id} RETURNING *
    `

    if (result.length === 0) {
      return NextResponse.json({ error: "Document non trouvé" }, { status: 404 })
    }

    return NextResponse.json({ message: "Document supprimé avec succès" })
  } catch (error) {
    console.error("Error deleting document:", error)
    return NextResponse.json({ error: "Erreur lors de la suppression du document" }, { status: 500 })
  }
}
