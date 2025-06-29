"use server"

import { sql } from "@/lib/database"
import { revalidatePath } from "next/cache"

export async function createDocument(formData: FormData) {
  try {
    const subject = formData.get("subject") as string
    const description = formData.get("description") as string
    const document_type = formData.get("document_type") as string
    const category_id = formData.get("category_id") as string
    const priority_id = formData.get("priority_id") as string
    const sender_name = formData.get("sender_name") as string
    const sender_email = formData.get("sender_email") as string
    const recipient_name = formData.get("recipient_name") as string
    const recipient_email = formData.get("recipient_email") as string
    const due_date = formData.get("due_date") as string
    const is_confidential = formData.get("is_confidential") === "on"

    // Générer une référence unique
    const reference = `DOC-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`

    // Statut par défaut : "Nouveau" (ID 1)
    const status_id = 1
    // Utilisateur par défaut : admin (ID 1) - à remplacer par l'utilisateur connecté
    const created_by = 1

    await sql`
      INSERT INTO documents (
        reference, subject, description, document_type, category_id, priority_id,
        status_id, created_by, sender_name, sender_email, recipient_name, 
        recipient_email, due_date, is_confidential
      ) VALUES (
        ${reference}, ${subject}, ${description}, ${document_type}, 
        ${category_id ? Number.parseInt(category_id) : null}, 
        ${priority_id ? Number.parseInt(priority_id) : null},
        ${status_id}, ${created_by}, ${sender_name}, ${sender_email}, 
        ${recipient_name}, ${recipient_email}, ${due_date || null}, ${is_confidential}
      )
    `

    revalidatePath("/courrier-entrant")
    revalidatePath("/courrier-sortant")
    revalidatePath("/")

    return { success: true, message: "Document créé avec succès" }
  } catch (error) {
    console.error("Error creating document:", error)
    return { success: false, message: "Erreur lors de la création du document" }
  }
}

export async function updateDocumentStatus(documentId: number, statusId: number) {
  try {
    await sql`
      UPDATE documents 
      SET status_id = ${statusId}, updated_at = CURRENT_TIMESTAMP
      WHERE id = ${documentId}
    `

    // Enregistrer l'action
    await sql`
      INSERT INTO document_actions (document_id, user_id, action_type, description)
      VALUES (${documentId}, 1, 'updated', 'Statut mis à jour')
    `

    revalidatePath("/courrier-entrant")
    revalidatePath("/courrier-sortant")
    revalidatePath("/")

    return { success: true, message: "Statut mis à jour avec succès" }
  } catch (error) {
    console.error("Error updating document status:", error)
    return { success: false, message: "Erreur lors de la mise à jour du statut" }
  }
}

export async function assignDocument(documentId: number, userId: number) {
  try {
    await sql`
      UPDATE documents 
      SET assigned_to = ${userId}, updated_at = CURRENT_TIMESTAMP
      WHERE id = ${documentId}
    `

    // Enregistrer l'action
    await sql`
      INSERT INTO document_actions (document_id, user_id, action_type, description)
      VALUES (${documentId}, 1, 'assigned', 'Document assigné')
    `

    revalidatePath("/courrier-entrant")
    revalidatePath("/courrier-sortant")
    revalidatePath("/")

    return { success: true, message: "Document assigné avec succès" }
  } catch (error) {
    console.error("Error assigning document:", error)
    return { success: false, message: "Erreur lors de l'assignation du document" }
  }
}

export async function archiveDocument(documentId: number) {
  try {
    await sql`
      UPDATE documents 
      SET is_archived = true, archived_date = CURRENT_TIMESTAMP, updated_at = CURRENT_TIMESTAMP
      WHERE id = ${documentId}
    `

    // Enregistrer l'action
    await sql`
      INSERT INTO document_actions (document_id, user_id, action_type, description)
      VALUES (${documentId}, 1, 'archived', 'Document archivé')
    `

    revalidatePath("/courrier-entrant")
    revalidatePath("/courrier-sortant")
    revalidatePath("/archives")
    revalidatePath("/")

    return { success: true, message: "Document archivé avec succès" }
  } catch (error) {
    console.error("Error archiving document:", error)
    return { success: false, message: "Erreur lors de l'archivage du document" }
  }
}

export async function addComment(documentId: number, content: string) {
  try {
    await sql`
      INSERT INTO comments (document_id, user_id, content)
      VALUES (${documentId}, 1, ${content})
    `

    // Enregistrer l'action
    await sql`
      INSERT INTO document_actions (document_id, user_id, action_type, description)
      VALUES (${documentId}, 1, 'commented', 'Commentaire ajouté')
    `

    revalidatePath("/courrier-entrant")
    revalidatePath("/courrier-sortant")

    return { success: true, message: "Commentaire ajouté avec succès" }
  } catch (error) {
    console.error("Error adding comment:", error)
    return { success: false, message: "Erreur lors de l'ajout du commentaire" }
  }
}
