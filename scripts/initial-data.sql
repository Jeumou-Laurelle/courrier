-- Données initiales pour LuvviX Courrier

-- Insertion des priorités
INSERT INTO priorities (name, level, color, delay_days) VALUES
('Basse', 1, '#6B7280', 14),
('Normale', 2, '#3B82F6', 7),
('Haute', 3, '#F59E0B', 3),
('Urgente', 4, '#EF4444', 1);

-- Insertion des statuts
INSERT INTO statuses (name, description, color, is_final) VALUES
('Nouveau', 'Document nouvellement reçu', '#6B7280', FALSE),
('En attente', 'En attente de traitement', '#F59E0B', FALSE),
('En cours', 'En cours de traitement', '#3B82F6', FALSE),
('En validation', 'En attente de validation', '#8B5CF6', FALSE),
('Validé', 'Document validé', '#10B981', TRUE),
('Rejeté', 'Document rejeté', '#EF4444', TRUE),
('Archivé', 'Document archivé', '#6B7280', TRUE);

-- Insertion des catégories
INSERT INTO categories (name, description, color) VALUES
('Facture', 'Factures fournisseurs et clients', '#3B82F6'),
('Contrat', 'Contrats et accords', '#8B5CF6'),
('Réclamation', 'Réclamations clients', '#EF4444'),
('RH', 'Documents ressources humaines', '#10B981'),
('Juridique', 'Documents juridiques', '#F59E0B'),
('Comptabilité', 'Documents comptables', '#06B6D4'),
('Marketing', 'Documents marketing', '#EC4899'),
('Technique', 'Documentation technique', '#6B7280');

-- Insertion d'un utilisateur administrateur par défaut
INSERT INTO users (username, email, password_hash, first_name, last_name, role, department) VALUES
('admin', 'admin@luvvix.com', '$2b$10$example_hash', 'Administrateur', 'Système', 'admin', 'IT');

-- Insertion des paramètres système
INSERT INTO system_settings (setting_key, setting_value, description) VALUES
('company_name', 'LuvviX Corporation', 'Nom de l\'entreprise'),
('max_file_size', '50', 'Taille maximale des fichiers en MB'),
('retention_period', '2555', 'Période de conservation en jours (7 ans)'),
('auto_archive', 'true', 'Archivage automatique activé'),
('email_notifications', 'true', 'Notifications par email activées'),
('default_priority', '2', 'Priorité par défaut (Normale)'),
('working_days', '1,2,3,4,5', 'Jours ouvrés (Lundi à Vendredi)');

-- Insertion des étiquettes par défaut
INSERT INTO tags (name, color) VALUES
('Urgent', '#EF4444'),
('Confidentiel', '#8B5CF6'),
('À archiver', '#6B7280'),
('Suivi client', '#10B981'),
('Validation requise', '#F59E0B');
