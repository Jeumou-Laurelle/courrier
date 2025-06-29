-- Création des tables
CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    role VARCHAR(50) NOT NULL CHECK (role IN ('admin', 'manager', 'user')),
    department VARCHAR(255),
    created_at TIMESTAMP DEFAULT NOW(),
    is_active BOOLEAN DEFAULT true
);

CREATE TABLE IF NOT EXISTS categories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    description TEXT,
    color VARCHAR(7) NOT NULL DEFAULT '#3B82F6',
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS documents (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    reference VARCHAR(50) UNIQUE NOT NULL,
    title VARCHAR(500) NOT NULL,
    content TEXT,
    type VARCHAR(20) NOT NULL CHECK (type IN ('incoming', 'outgoing')),
    status VARCHAR(20) NOT NULL CHECK (status IN ('pending', 'processing', 'completed', 'archived')),
    priority VARCHAR(20) NOT NULL CHECK (priority IN ('low', 'medium', 'high', 'urgent')),
    category_id UUID REFERENCES categories(id),
    assigned_to UUID REFERENCES users(id),
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW(),
    due_date TIMESTAMP,
    tags TEXT[]
);

CREATE TABLE IF NOT EXISTS document_history (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    document_id UUID REFERENCES documents(id) ON DELETE CASCADE,
    action VARCHAR(255) NOT NULL,
    user_id UUID REFERENCES users(id),
    comment TEXT,
    created_at TIMESTAMP DEFAULT NOW()
);

-- Insertion des données de test
INSERT INTO users (name, email, role, department) VALUES
('Marie Dubois', 'marie.dubois@luvvix.com', 'admin', 'Direction'),
('Jean Martin', 'jean.martin@luvvix.com', 'manager', 'Secrétariat'),
('Sophie Laurent', 'sophie.laurent@luvvix.com', 'user', 'Comptabilité'),
('Pierre Durand', 'pierre.durand@luvvix.com', 'user', 'Ressources Humaines'),
('Claire Moreau', 'claire.moreau@luvvix.com', 'manager', 'Juridique')
ON CONFLICT (email) DO NOTHING;

INSERT INTO categories (name, description, color) VALUES
('Administratif', 'Documents administratifs généraux', '#3B82F6'),
('Comptabilité', 'Factures, devis, documents comptables', '#10B981'),
('Ressources Humaines', 'Contrats, congés, formations', '#F59E0B'),
('Juridique', 'Contrats, litiges, conformité', '#EF4444'),
('Commercial', 'Propositions, contrats clients', '#8B5CF6'),
('Technique', 'Spécifications, manuels', '#6B7280')
ON CONFLICT DO NOTHING;

-- Insertion de documents de test
WITH user_ids AS (
    SELECT id, email FROM users WHERE email IN ('marie.dubois@luvvix.com', 'jean.martin@luvvix.com', 'sophie.laurent@luvvix.com')
),
category_ids AS (
    SELECT id, name FROM categories WHERE name IN ('Administratif', 'Comptabilité', 'Commercial')
)
INSERT INTO documents (reference, title, content, type, status, priority, category_id, assigned_to, due_date, tags)
SELECT 
    'CE-2024-' || LPAD((ROW_NUMBER() OVER())::text, 4, '0'),
    titles.title,
    'Contenu du document ' || titles.title,
    'incoming',
    statuses.status,
    priorities.priority,
    (SELECT id FROM category_ids ORDER BY RANDOM() LIMIT 1),
    (SELECT id FROM user_ids ORDER BY RANDOM() LIMIT 1),
    NOW() + (RANDOM() * INTERVAL '30 days'),
    ARRAY['urgent', 'important']
FROM (
    VALUES 
    ('Demande de congés - Janvier 2024'),
    ('Facture fournisseur ABC - Décembre'),
    ('Contrat de maintenance informatique'),
    ('Rapport mensuel des ventes'),
    ('Demande de formation professionnelle'),
    ('Réclamation client - Produit défectueux'),
    ('Proposition commerciale - Projet XYZ'),
    ('Convocation assemblée générale'),
    ('Mise à jour politique de sécurité'),
    ('Demande de remboursement frais'),
    ('Contrat de prestation de service'),
    ('Rapport d''audit interne')
) AS titles(title)
CROSS JOIN (
    VALUES ('pending'), ('processing'), ('completed')
) AS statuses(status)
CROSS JOIN (
    VALUES ('low'), ('medium'), ('high'), ('urgent')
) AS priorities(priority)
LIMIT 20;

-- Insertion d'historique pour quelques documents
INSERT INTO document_history (document_id, action, user_id, comment)
SELECT 
    d.id,
    'Document créé',
    (SELECT id FROM users WHERE email = 'marie.dubois@luvvix.com'),
    'Document créé automatiquement'
FROM documents d
LIMIT 10;
