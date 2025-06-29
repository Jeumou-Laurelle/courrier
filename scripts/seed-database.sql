-- Script pour peupler la base de données avec des données de test

-- Vérifier et insérer les priorités si elles n'existent pas
INSERT INTO priorities (name, level, color, delay_days) 
SELECT 'Basse', 1, '#6B7280', 14
WHERE NOT EXISTS (SELECT 1 FROM priorities WHERE name = 'Basse');

INSERT INTO priorities (name, level, color, delay_days) 
SELECT 'Normale', 2, '#3B82F6', 7
WHERE NOT EXISTS (SELECT 1 FROM priorities WHERE name = 'Normale');

INSERT INTO priorities (name, level, color, delay_days) 
SELECT 'Haute', 3, '#F59E0B', 3
WHERE NOT EXISTS (SELECT 1 FROM priorities WHERE name = 'Haute');

INSERT INTO priorities (name, level, color, delay_days) 
SELECT 'Urgente', 4, '#EF4444', 1
WHERE NOT EXISTS (SELECT 1 FROM priorities WHERE name = 'Urgente');

-- Vérifier et insérer les statuts si ils n'existent pas
INSERT INTO statuses (name, description, color, is_final) 
SELECT 'Nouveau', 'Document nouvellement reçu', '#6B7280', FALSE
WHERE NOT EXISTS (SELECT 1 FROM statuses WHERE name = 'Nouveau');

INSERT INTO statuses (name, description, color, is_final) 
SELECT 'En attente', 'En attente de traitement', '#F59E0B', FALSE
WHERE NOT EXISTS (SELECT 1 FROM statuses WHERE name = 'En attente');

INSERT INTO statuses (name, description, color, is_final) 
SELECT 'En cours', 'En cours de traitement', '#3B82F6', FALSE
WHERE NOT EXISTS (SELECT 1 FROM statuses WHERE name = 'En cours');

INSERT INTO statuses (name, description, color, is_final) 
SELECT 'En validation', 'En attente de validation', '#8B5CF6', FALSE
WHERE NOT EXISTS (SELECT 1 FROM statuses WHERE name = 'En validation');

INSERT INTO statuses (name, description, color, is_final) 
SELECT 'Validé', 'Document validé', '#10B981', TRUE
WHERE NOT EXISTS (SELECT 1 FROM statuses WHERE name = 'Validé');

INSERT INTO statuses (name, description, color, is_final) 
SELECT 'Rejeté', 'Document rejeté', '#EF4444', TRUE
WHERE NOT EXISTS (SELECT 1 FROM statuses WHERE name = 'Rejeté');

INSERT INTO statuses (name, description, color, is_final) 
SELECT 'Archivé', 'Document archivé', '#6B7280', TRUE
WHERE NOT EXISTS (SELECT 1 FROM statuses WHERE name = 'Archivé');

-- Vérifier et insérer les catégories si elles n'existent pas
INSERT INTO categories (name, description, color) 
SELECT 'Facture', 'Factures fournisseurs et clients', '#3B82F6'
WHERE NOT EXISTS (SELECT 1 FROM categories WHERE name = 'Facture');

INSERT INTO categories (name, description, color) 
SELECT 'Contrat', 'Contrats et accords', '#8B5CF6'
WHERE NOT EXISTS (SELECT 1 FROM categories WHERE name = 'Contrat');

INSERT INTO categories (name, description, color) 
SELECT 'Réclamation', 'Réclamations clients', '#EF4444'
WHERE NOT EXISTS (SELECT 1 FROM categories WHERE name = 'Réclamation');

INSERT INTO categories (name, description, color) 
SELECT 'RH', 'Documents ressources humaines', '#10B981'
WHERE NOT EXISTS (SELECT 1 FROM categories WHERE name = 'RH');

INSERT INTO categories (name, description, color) 
SELECT 'Juridique', 'Documents juridiques', '#F59E0B'
WHERE NOT EXISTS (SELECT 1 FROM categories WHERE name = 'Juridique');

INSERT INTO categories (name, description, color) 
SELECT 'Comptabilité', 'Documents comptables', '#06B6D4'
WHERE NOT EXISTS (SELECT 1 FROM categories WHERE name = 'Comptabilité');

-- Vérifier et insérer l'utilisateur admin si il n'existe pas
INSERT INTO users (username, email, password_hash, first_name, last_name, role, department) 
SELECT 'admin', 'admin@luvvix.com', '$2b$10$example_hash', 'Administrateur', 'Système', 'admin', 'IT'
WHERE NOT EXISTS (SELECT 1 FROM users WHERE username = 'admin');

-- Insérer quelques utilisateurs de test
INSERT INTO users (username, email, password_hash, first_name, last_name, role, department) 
SELECT 'jdupont', 'j.dupont@luvvix.com', '$2b$10$example_hash', 'Jean', 'Dupont', 'user', 'Commercial'
WHERE NOT EXISTS (SELECT 1 FROM users WHERE username = 'jdupont');

INSERT INTO users (username, email, password_hash, first_name, last_name, role, department) 
SELECT 'mmartin', 'm.martin@luvvix.com', '$2b$10$example_hash', 'Marie', 'Martin', 'manager', 'RH'
WHERE NOT EXISTS (SELECT 1 FROM users WHERE username = 'mmartin');

-- Insérer quelques documents de test
INSERT INTO documents (reference, subject, description, document_type, category_id, priority_id, status_id, created_by, sender_name, sender_email, received_date, due_date)
SELECT 
  'DOC-2024-001',
  'Facture fournisseur ABC Corp',
  'Facture pour matériel informatique',
  'incoming',
  (SELECT id FROM categories WHERE name = 'Facture' LIMIT 1),
  (SELECT id FROM priorities WHERE name = 'Normale' LIMIT 1),
  (SELECT id FROM statuses WHERE name = 'Nouveau' LIMIT 1),
  (SELECT id FROM users WHERE username = 'admin' LIMIT 1),
  'ABC Corporation',
  'facturation@abc-corp.com',
  CURRENT_DATE,
  CURRENT_DATE + INTERVAL '7 days'
WHERE NOT EXISTS (SELECT 1 FROM documents WHERE reference = 'DOC-2024-001');

INSERT INTO documents (reference, subject, description, document_type, category_id, priority_id, status_id, created_by, recipient_name, recipient_email, due_date)
SELECT 
  'DOC-2024-002',
  'Contrat de prestation XYZ',
  'Nouveau contrat de prestation de services',
  'outgoing',
  (SELECT id FROM categories WHERE name = 'Contrat' LIMIT 1),
  (SELECT id FROM priorities WHERE name = 'Haute' LIMIT 1),
  (SELECT id FROM statuses WHERE name = 'En cours' LIMIT 1),
  (SELECT id FROM users WHERE username = 'admin' LIMIT 1),
  'XYZ Services',
  'contact@xyz-services.com',
  CURRENT_DATE + INTERVAL '3 days'
WHERE NOT EXISTS (SELECT 1 FROM documents WHERE reference = 'DOC-2024-002');

INSERT INTO documents (reference, subject, description, document_type, category_id, priority_id, status_id, created_by, sender_name, sender_email, received_date, due_date, assigned_to)
SELECT 
  'DOC-2024-003',
  'Réclamation client - Commande #12345',
  'Client mécontent de la livraison tardive',
  'incoming',
  (SELECT id FROM categories WHERE name = 'Réclamation' LIMIT 1),
  (SELECT id FROM priorities WHERE name = 'Urgente' LIMIT 1),
  (SELECT id FROM statuses WHERE name = 'En attente' LIMIT 1),
  (SELECT id FROM users WHERE username = 'admin' LIMIT 1),
  'Pierre Durand',
  'p.durand@email.com',
  CURRENT_DATE - INTERVAL '1 day',
  CURRENT_DATE + INTERVAL '1 day',
  (SELECT id FROM users WHERE username = 'jdupont' LIMIT 1)
WHERE NOT EXISTS (SELECT 1 FROM documents WHERE reference = 'DOC-2024-003');
