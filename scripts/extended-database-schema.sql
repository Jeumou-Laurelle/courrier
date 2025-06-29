-- Extension du schéma de base de données pour supporter toutes les fonctionnalités

-- Table des commentaires et instructions
CREATE TABLE IF NOT EXISTS comments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    document_id UUID REFERENCES documents(id) ON DELETE CASCADE,
    user_id UUID REFERENCES users(id),
    content TEXT NOT NULL,
    is_instruction BOOLEAN DEFAULT false,
    is_internal BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT NOW()
);

-- Table des transferts de documents
CREATE TABLE IF NOT EXISTS document_transfers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    document_id UUID REFERENCES documents(id) ON DELETE CASCADE,
    from_user_id UUID REFERENCES users(id),
    to_user_id UUID REFERENCES users(id),
    transfer_type VARCHAR(20) CHECK (transfer_type IN ('information', 'treatment')),
    comment TEXT,
    created_at TIMESTAMP DEFAULT NOW()
);

-- Table des notifications
CREATE TABLE IF NOT EXISTS notifications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id),
    document_id UUID REFERENCES documents(id),
    type VARCHAR(50) NOT NULL,
    message TEXT NOT NULL,
    is_read BOOLEAN DEFAULT false,
    created_at TIMESTAMP DEFAULT NOW()
);

-- Table des pièces jointes
CREATE TABLE IF NOT EXISTS attachments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    document_id UUID REFERENCES documents(id) ON DELETE CASCADE,
    filename VARCHAR(255) NOT NULL,
    original_filename VARCHAR(255) NOT NULL,
    file_path TEXT NOT NULL,
    file_size BIGINT,
    mime_type VARCHAR(100),
    is_main_content BOOLEAN DEFAULT false,
    created_at TIMESTAMP DEFAULT NOW()
);

-- Table des signatures électroniques
CREATE TABLE IF NOT EXISTS electronic_signatures (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    document_id UUID REFERENCES documents(id) ON DELETE CASCADE,
    user_id UUID REFERENCES users(id),
    signature_data TEXT NOT NULL,
    certificate_info JSONB,
    signed_at TIMESTAMP DEFAULT NOW(),
    is_valid BOOLEAN DEFAULT true
);

-- Table des listes de diffusion
CREATE TABLE IF NOT EXISTS mailing_lists (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    description TEXT,
    category VARCHAR(100),
    is_public BOOLEAN DEFAULT true,
    created_by UUID REFERENCES users(id),
    created_at TIMESTAMP DEFAULT NOW()
);

-- Table des contacts dans les listes de diffusion
CREATE TABLE IF NOT EXISTS mailing_list_contacts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    mailing_list_id UUID REFERENCES mailing_lists(id) ON DELETE CASCADE,
    contact_name VARCHAR(255) NOT NULL,
    contact_email VARCHAR(255) NOT NULL,
    contact_role VARCHAR(100),
    contact_department VARCHAR(100),
    is_external BOOLEAN DEFAULT false,
    created_at TIMESTAMP DEFAULT NOW()
);

-- Table des impressions (traçabilité)
CREATE TABLE IF NOT EXISTS print_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    document_id UUID REFERENCES documents(id),
    user_id UUID REFERENCES users(id),
    printer_name VARCHAR(255),
    pages_printed INTEGER,
    printed_at TIMESTAMP DEFAULT NOW()
);

-- Table des accès aux documents (traçabilité)
CREATE TABLE IF NOT EXISTS document_access_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    document_id UUID REFERENCES documents(id),
    user_id UUID REFERENCES users(id),
    access_type VARCHAR(50) CHECK (access_type IN ('view', 'download', 'edit', 'print')),
    ip_address INET,
    user_agent TEXT,
    accessed_at TIMESTAMP DEFAULT NOW()
);

-- Table de configuration des alertes email
CREATE TABLE IF NOT EXISTS email_alert_configs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) UNIQUE,
    frequency VARCHAR(20) CHECK (frequency IN ('daily', 'weekly', 'monthly')),
    alert_types TEXT[],
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Table des workflows de validation
CREATE TABLE IF NOT EXISTS validation_workflows (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    description TEXT,
    steps JSONB NOT NULL,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT NOW()
);

-- Table des instances de workflow
CREATE TABLE IF NOT EXISTS workflow_instances (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    document_id UUID REFERENCES documents(id),
    workflow_id UUID REFERENCES validation_workflows(id),
    current_step INTEGER DEFAULT 1,
    status VARCHAR(20) CHECK (status IN ('pending', 'in_progress', 'completed', 'rejected')),
    started_at TIMESTAMP DEFAULT NOW(),
    completed_at TIMESTAMP
);

-- Ajout de colonnes manquantes à la table documents
ALTER TABLE documents ADD COLUMN IF NOT EXISTS sender_address TEXT;
ALTER TABLE documents ADD COLUMN IF NOT EXISTS archive_number VARCHAR(100);
ALTER TABLE documents ADD COLUMN IF NOT EXISTS archive_location TEXT;
ALTER TABLE documents ADD COLUMN IF NOT EXISTS retention_period INTEGER;
ALTER TABLE documents ADD COLUMN IF NOT EXISTS archive_keywords TEXT[];
ALTER TABLE documents ADD COLUMN IF NOT EXISTS archive_notes TEXT;
ALTER TABLE documents ADD COLUMN IF NOT EXISTS ocr_content TEXT;
ALTER TABLE documents ADD COLUMN IF NOT EXISTS scan_quality VARCHAR(20);
ALTER TABLE documents ADD COLUMN IF NOT EXISTS is_confidential BOOLEAN DEFAULT false;

-- Index pour améliorer les performances
CREATE INDEX IF NOT EXISTS idx_documents_type ON documents(type);
CREATE INDEX IF NOT EXISTS idx_documents_status ON documents(status);
CREATE INDEX IF NOT EXISTS idx_documents_created_at ON documents(created_at);
CREATE INDEX IF NOT EXISTS idx_documents_assigned_to ON documents(assigned_to);
CREATE INDEX IF NOT EXISTS idx_document_history_document_id ON document_history(document_id);
CREATE INDEX IF NOT EXISTS idx_comments_document_id ON comments(document_id);
CREATE INDEX IF NOT EXISTS idx_notifications_user_id ON notifications(user_id);
CREATE INDEX IF NOT EXISTS idx_document_access_logs_document_id ON document_access_logs(document_id);

-- Triggers pour la traçabilité automatique
CREATE OR REPLACE FUNCTION log_document_access()
RETURNS TRIGGER AS $$
BEGIN
    -- Cette fonction sera appelée pour logger les accès aux documents
    -- L'implémentation dépendra du contexte d'application
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Vues pour les statistiques
CREATE OR REPLACE VIEW document_statistics AS
SELECT 
    COUNT(*) as total_documents,
    COUNT(*) FILTER (WHERE type = 'incoming') as incoming_count,
    COUNT(*) FILTER (WHERE type = 'outgoing') as outgoing_count,
    COUNT(*) FILTER (WHERE status = 'pending') as pending_count,
    COUNT(*) FILTER (WHERE status = 'processing') as processing_count,
    COUNT(*) FILTER (WHERE status = 'completed') as completed_count,
    COUNT(*) FILTER (WHERE status = 'archived') as archived_count,
    COUNT(*) FILTER (WHERE priority = 'urgent') as urgent_count,
    COUNT(*) FILTER (WHERE due_date < NOW() AND status NOT IN ('completed', 'archived')) as overdue_count,
    DATE_TRUNC('month', NOW()) as period
FROM documents;

-- Insertion de données de test pour les nouvelles tables
INSERT INTO mailing_lists (name, description, category, is_public, created_by) 
SELECT 'Direction Générale', 'Membres de la direction', 'Direction', true, u.id
FROM users u WHERE u.role = 'admin' LIMIT 1
ON CONFLICT DO NOTHING;

INSERT INTO mailing_lists (name, description, category, is_public, created_by)
SELECT 'Service Comptabilité', 'Équipe comptabilité', 'Comptabilité', true, u.id
FROM users u WHERE u.role = 'admin' LIMIT 1
ON CONFLICT DO NOTHING;

-- Insertion de contacts dans les listes
INSERT INTO mailing_list_contacts (mailing_list_id, contact_name, contact_email, contact_role, contact_department)
SELECT ml.id, 'Marie Dubois', 'marie.dubois@luvvix.com', 'Directrice', 'Direction'
FROM mailing_lists ml WHERE ml.name = 'Direction Générale'
ON CONFLICT DO NOTHING;

INSERT INTO mailing_list_contacts (mailing_list_id, contact_name, contact_email, contact_role, contact_department)
SELECT ml.id, 'Sophie Laurent', 'sophie.laurent@luvvix.com', 'Responsable Comptable', 'Comptabilité'
FROM mailing_lists ml WHERE ml.name = 'Service Comptabilité'
ON CONFLICT DO NOTHING;

-- Configuration par défaut des alertes email
INSERT INTO email_alert_configs (user_id, frequency, alert_types, is_active)
SELECT id, 'daily', ARRAY['new_document', 'urgent_document', 'overdue_document'], true
FROM users
ON CONFLICT (user_id) DO NOTHING;
