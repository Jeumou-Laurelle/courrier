import { NextResponse } from "next/server"
import { sql } from "@/lib/database"

export async function GET() {
  try {
    // Statistiques générales
    const [totalDocs] = await sql`SELECT COUNT(*) as count FROM documents`
    const [pendingDocs] = await sql`
      SELECT COUNT(*) as count FROM documents d
      JOIN statuses s ON d.status_id = s.id
      WHERE s.name IN ('Nouveau', 'En attente', 'En cours')
    `
    const [urgentDocs] = await sql`
      SELECT COUNT(*) as count FROM documents d
      JOIN priorities p ON d.priority_id = p.id
      WHERE p.name = 'Urgente' AND d.due_date >= CURRENT_DATE
    `
    const [overdueDocs] = await sql`
      SELECT COUNT(*) as count FROM documents
      WHERE due_date < CURRENT_DATE AND is_archived = false
    `

    // Documents par type
    const docsByType = await sql`
      SELECT document_type, COUNT(*) as count
      FROM documents
      GROUP BY document_type
    `

    // Documents par statut
    const docsByStatus = await sql`
      SELECT s.name, s.color, COUNT(*) as count
      FROM documents d
      JOIN statuses s ON d.status_id = s.id
      GROUP BY s.id, s.name, s.color
      ORDER BY count DESC
    `

    // Documents par catégorie
    const docsByCategory = await sql`
      SELECT c.name, c.color, COUNT(*) as count
      FROM documents d
      JOIN categories c ON d.category_id = c.id
      GROUP BY c.id, c.name, c.color
      ORDER BY count DESC
      LIMIT 5
    `

    // Activité récente
    const recentActivity = await sql`
      SELECT 
        da.action_type,
        da.description,
        da.created_at,
        d.reference,
        d.subject,
        u.first_name || ' ' || u.last_name as user_name
      FROM document_actions da
      JOIN documents d ON da.document_id = d.id
      JOIN users u ON da.user_id = u.id
      ORDER BY da.created_at DESC
      LIMIT 10
    `

    return NextResponse.json({
      stats: {
        total: Number.parseInt(totalDocs.count),
        pending: Number.parseInt(pendingDocs.count),
        urgent: Number.parseInt(urgentDocs.count),
        overdue: Number.parseInt(overdueDocs.count),
      },
      charts: {
        byType: docsByType.map((item) => ({
          name: item.document_type,
          value: Number.parseInt(item.count),
        })),
        byStatus: docsByStatus.map((item) => ({
          name: item.name,
          value: Number.parseInt(item.count),
          color: item.color,
        })),
        byCategory: docsByCategory.map((item) => ({
          name: item.name,
          value: Number.parseInt(item.count),
          color: item.color,
        })),
      },
      recentActivity,
    })
  } catch (error) {
    console.error("Error fetching dashboard stats:", error)
    return NextResponse.json({ error: "Erreur lors de la récupération des statistiques" }, { status: 500 })
  }
}
