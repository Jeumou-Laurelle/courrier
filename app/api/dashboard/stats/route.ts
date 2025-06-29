import { NextResponse } from "next/server"
import { sql } from "@/lib/database"

export async function GET() {
  try {
    // Statistiques générales
    const [totalDocs] = await sql(`SELECT COUNT(*) as count FROM documents`)
    const [pendingDocs] = await sql(`SELECT COUNT(*) as count FROM documents WHERE status = 'pending'`)
    const [processingDocs] = await sql(`SELECT COUNT(*) as count FROM documents WHERE status = 'processing'`)
    const [completedDocs] = await sql(`SELECT COUNT(*) as count FROM documents WHERE status = 'completed'`)

    // Documents par type
    const docsByType = await sql(`
      SELECT type, COUNT(*) as count 
      FROM documents 
      GROUP BY type
    `)

    // Documents par priorité
    const docsByPriority = await sql(`
      SELECT priority, COUNT(*) as count 
      FROM documents 
      GROUP BY priority
    `)

    // Documents récents
    const recentDocs = await sql(`
      SELECT d.*, c.name as category_name, c.color as category_color
      FROM documents d
      LEFT JOIN categories c ON d.category_id = c.id
      ORDER BY d.created_at DESC
      LIMIT 5
    `)

    // Activité récente
    const recentActivity = await sql(`
      SELECT dh.*, d.title as document_title, u.name as user_name
      FROM document_history dh
      JOIN documents d ON dh.document_id = d.id
      JOIN users u ON dh.user_id = u.id
      ORDER BY dh.created_at DESC
      LIMIT 10
    `)

    // Documents en retard
    const overdueDocs = await sql(`
      SELECT COUNT(*) as count 
      FROM documents 
      WHERE due_date < NOW() AND status NOT IN ('completed', 'archived')
    `)

    return NextResponse.json({
      stats: {
        total: Number.parseInt(totalDocs.count),
        pending: Number.parseInt(pendingDocs.count),
        processing: Number.parseInt(processingDocs.count),
        completed: Number.parseInt(completedDocs.count),
        overdue: Number.parseInt(overdueDocs[0].count),
      },
      docsByType: docsByType.map((item) => ({
        type: item.type,
        count: Number.parseInt(item.count),
      })),
      docsByPriority: docsByPriority.map((item) => ({
        priority: item.priority,
        count: Number.parseInt(item.count),
      })),
      recentDocs,
      recentActivity,
    })
  } catch (error) {
    console.error("Erreur lors de la récupération des statistiques:", error)
    return NextResponse.json({ error: "Erreur interne du serveur" }, { status: 500 })
  }
}
