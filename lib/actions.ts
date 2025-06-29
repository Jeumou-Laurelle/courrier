"use server"

import { sql } from "@/lib/database"
import { revalidatePath } from "next/cache"

// Types pour les actions
interface DocumentData {
  title: string
  content?: string
  type: "incoming" | "outgoing"
  priority: "low" | "medium" | "high" | "urgent"
  category_id?: string
  sender_name?: string
  sender_email?: string
  sender_address?: string
  recipient_name?: string
  recipient_email?: string
  due_date?: string
  tags?: string[]
  attachments?: string[]
  is_confidential?: boolean
}

interface CommentData {
  document_id: string
  content: string
  is_instruction: boolean
  is_internal: boolean
}

interface TransferData {
  document_id: string
  to_user_id: string
  comment?: string
  transfer_type: "information" | "treatment"
}

// Gestion des courriers - Réception et enregistrement
export async function createDocument(data: DocumentData) {
  try {
    // Génération automatique du numéro d'enregistrement
    const year = new Date().getFullYear()
    const prefix = data.type === "incoming" ? "CE" : "CS"

    const countResult = await sql(
      `SELECT COUNT(*) FROM documents WHERE type = $1 AND EXTRACT(YEAR FROM created_at) = $2`,
      [data.type, year],
    )
    const count = Number.parseInt(countResult[0].count) + 1
    const reference = `${prefix}-${year}-${count.toString().padStart(6, "0")}`

    // Insertion du document
    const [document] = await sql(
      `
      INSERT INTO documents (
        reference, title, content, type, status, priority, category_id,
        sender_name, sender_email, sender_address, recipient_name, recipient_email,
        due_date, tags, is_confidential, created_at, updated_at
      ) VALUES (
        $1, $2, $3, $4, 'pending', $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, NOW(), NOW()
      ) RETURNING *
    `,
      [
        reference,
        data.title,
        data.content,
        data.type,
        data.priority,
        data.category_id,
        data.sender_name,
        data.sender_email,
        data.sender_address,
        data.recipient_name,
        data.recipient_email,
        data.due_date,
        data.tags,
        data.is_confidential || false,
      ],
    )

    // Enregistrement de l'historique
    await sql(
      `
      INSERT INTO document_history (document_id, action, user_id, comment, created_at)
      VALUES ($1, 'created', $2, 'Document créé et enregistré dans le système', NOW())
    `,
      [document.id, "1"],
    ) // TODO: Récupérer l'ID de l'utilisateur connecté

    // Déclenchement automatique de la distribution si configuré
    if (data.type === "incoming") {
      await triggerAutomaticDistribution(document.id)
    }

    revalidatePath("/courrier-entrant")
    revalidatePath("/courrier-sortant")
    revalidatePath("/")

    return { success: true, document, message: "Document créé avec succès" }
  } catch (error) {
    console.error("Erreur lors de la création du document:", error)
    return { success: false, message: "Erreur lors de la création du document" }
  }
}

// Ajout de commentaires et instructions
export async function addComment(data: CommentData) {
  try {
    const [comment] = await sql(
      `
      INSERT INTO comments (document_id, user_id, content, is_instruction, is_internal, created_at)
      VALUES ($1, $2, $3, $4, $5, NOW())
      RETURNING *
    `,
      [data.document_id, "1", data.content, data.is_instruction, data.is_internal],
    )

    // Enregistrement dans l'historique
    const actionType = data.is_instruction ? "instruction_added" : "comment_added"
    await sql(
      `
      INSERT INTO document_history (document_id, action, user_id, comment, created_at)
      VALUES ($1, $2, $3, $4, NOW())
    `,
      [data.document_id, actionType, "1", data.content],
    )

    revalidatePath("/courrier-entrant")
    revalidatePath("/courrier-sortant")

    return { success: true, comment, message: "Commentaire ajouté avec succès" }
  } catch (error) {
    console.error("Erreur lors de l'ajout du commentaire:", error)
    return { success: false, message: "Erreur lors de l'ajout du commentaire" }
  }
}

// Transfert de courrier pour information ou traitement
export async function transferDocument(data: TransferData) {
  try {
    // Mise à jour de l'assignation
    await sql(
      `
      UPDATE documents 
      SET assigned_to = $1, updated_at = NOW()
      WHERE id = $2
    `,
      [data.to_user_id, data.document_id],
    )

    // Enregistrement du transfert
    await sql(
      `
      INSERT INTO document_transfers (document_id, from_user_id, to_user_id, transfer_type, comment, created_at)
      VALUES ($1, $2, $3, $4, $5, NOW())
    `,
      [data.document_id, "1", data.to_user_id, data.transfer_type, data.comment],
    )

    // Historique
    await sql(
      `
      INSERT INTO document_history (document_id, action, user_id, comment, created_at)
      VALUES ($1, 'transferred', $2, $3, NOW())
    `,
      [data.document_id, "1", `Document transféré pour ${data.transfer_type}`],
    )

    // Envoi de notification automatique
    await sendNotification(data.to_user_id, data.document_id, data.transfer_type)

    revalidatePath("/courrier-entrant")
    revalidatePath("/courrier-sortant")

    return { success: true, message: "Document transféré avec succès" }
  } catch (error) {
    console.error("Erreur lors du transfert:", error)
    return { success: false, message: "Erreur lors du transfert du document" }
  }
}

// Clôture de courrier
export async function closeDocument(documentId: string, comment?: string) {
  try {
    await sql(
      `
      UPDATE documents 
      SET status = 'completed', updated_at = NOW()
      WHERE id = $1
    `,
      [documentId],
    )

    await sql(
      `
      INSERT INTO document_history (document_id, action, user_id, comment, created_at)
      VALUES ($1, 'closed', $2, $3, NOW())
    `,
      [documentId, "1", comment || "Document clôturé"],
    )

    revalidatePath("/courrier-entrant")
    revalidatePath("/courrier-sortant")

    return { success: true, message: "Document clôturé avec succès" }
  } catch (error) {
    console.error("Erreur lors de la clôture:", error)
    return { success: false, message: "Erreur lors de la clôture du document" }
  }
}

// Archivage avec formulaire de pré-saisie
export async function archiveDocument(
  documentId: string,
  archiveData: {
    archive_number?: string
    location?: string
    retention_period?: number
    keywords?: string[]
    notes?: string
  },
) {
  try {
    await sql(
      `
      UPDATE documents 
      SET 
        status = 'archived',
        is_archived = true,
        archived_date = NOW(),
        archive_number = $2,
        archive_location = $3,
        retention_period = $4,
        archive_keywords = $5,
        archive_notes = $6,
        updated_at = NOW()
      WHERE id = $1
    `,
      [
        documentId,
        archiveData.archive_number,
        archiveData.location,
        archiveData.retention_period,
        archiveData.keywords,
        archiveData.notes,
      ],
    )

    await sql(
      `
      INSERT INTO document_history (document_id, action, user_id, comment, created_at)
      VALUES ($1, 'archived', $2, 'Document archivé', NOW())
    `,
      [documentId, "1"],
    )

    revalidatePath("/archives")
    revalidatePath("/")

    return { success: true, message: "Document archivé avec succès" }
  } catch (error) {
    console.error("Erreur lors de l'archivage:", error)
    return { success: false, message: "Erreur lors de l'archivage du document" }
  }
}

// Distribution automatique
async function triggerAutomaticDistribution(documentId: string) {
  try {
    // Logique de distribution automatique basée sur les règles configurées
    // Par exemple, assigner automatiquement selon la catégorie ou l'expéditeur

    const [document] = await sql(
      `
      SELECT * FROM documents WHERE id = $1
    `,
      [documentId],
    )

    if (document) {
      // Règles de distribution automatique
      let assignedUserId = null

      // Exemple de règles
      if (document.category_id === "comptabilite") {
        // Assigner au responsable comptabilité
        const [user] = await sql(`
          SELECT id FROM users WHERE department = 'Comptabilité' AND role = 'manager' LIMIT 1
        `)
        assignedUserId = user?.id
      }

      if (assignedUserId) {
        await sql(
          `
          UPDATE documents SET assigned_to = $1 WHERE id = $2
        `,
          [assignedUserId, documentId],
        )

        await sql(
          `
          INSERT INTO document_history (document_id, action, user_id, comment, created_at)
          VALUES ($1, 'auto_assigned', $2, 'Distribution automatique', NOW())
        `,
          [documentId, assignedUserId],
        )
      }
    }
  } catch (error) {
    console.error("Erreur lors de la distribution automatique:", error)
  }
}

// Envoi de notifications
async function sendNotification(userId: string, documentId: string, type: string) {
  try {
    await sql(
      `
      INSERT INTO notifications (user_id, document_id, type, message, is_read, created_at)
      VALUES ($1, $2, $3, $4, false, NOW())
    `,
      [userId, documentId, type, `Nouveau document assigné pour ${type}`],
    )
  } catch (error) {
    console.error("Erreur lors de l'envoi de notification:", error)
  }
}

// Génération de statistiques
export async function generateStatistics(period: "day" | "week" | "month" | "year") {
  try {
    let dateFilter = ""
    switch (period) {
      case "day":
        dateFilter = "created_at >= CURRENT_DATE"
        break
      case "week":
        dateFilter = "created_at >= CURRENT_DATE - INTERVAL '7 days'"
        break
      case "month":
        dateFilter = "created_at >= CURRENT_DATE - INTERVAL '1 month'"
        break
      case "year":
        dateFilter = "created_at >= CURRENT_DATE - INTERVAL '1 year'"
        break
    }

    const stats = await sql(`
      SELECT 
        COUNT(*) as total,
        COUNT(*) FILTER (WHERE status = 'pending') as pending,
        COUNT(*) FILTER (WHERE status = 'processing') as processing,
        COUNT(*) FILTER (WHERE status = 'completed') as completed,
        COUNT(*) FILTER (WHERE status = 'archived') as archived,
        COUNT(*) FILTER (WHERE type = 'incoming') as incoming,
        COUNT(*) FILTER (WHERE type = 'outgoing') as outgoing,
        COUNT(*) FILTER (WHERE priority = 'urgent') as urgent,
        COUNT(*) FILTER (WHERE due_date < NOW() AND status NOT IN ('completed', 'archived')) as overdue
      FROM documents 
      WHERE ${dateFilter}
    `)

    return { success: true, stats: stats[0] }
  } catch (error) {
    console.error("Erreur lors de la génération des statistiques:", error)
    return { success: false, message: "Erreur lors de la génération des statistiques" }
  }
}

// Configuration des alertes email
export async function configureEmailAlerts(config: {
  user_id: string
  frequency: "daily" | "weekly" | "monthly"
  alert_types: string[]
  is_active: boolean
}) {
  try {
    await sql(
      `
      INSERT INTO email_alert_configs (user_id, frequency, alert_types, is_active, created_at)
      VALUES ($1, $2, $3, $4, NOW())
      ON CONFLICT (user_id) 
      DO UPDATE SET 
        frequency = $2,
        alert_types = $3,
        is_active = $4,
        updated_at = NOW()
    `,
      [config.user_id, config.frequency, config.alert_types, config.is_active],
    )

    return { success: true, message: "Configuration des alertes mise à jour" }
  } catch (error) {
    console.error("Erreur lors de la configuration des alertes:", error)
    return { success: false, message: "Erreur lors de la configuration des alertes" }
  }
}
