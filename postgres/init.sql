-- Suppression des tables si elles existent (pour pouvoir relancer le script facilement)
DROP TABLE IF EXISTS orders;
DROP TABLE IF EXISTS products;
DROP TABLE IF EXISTS suppliers;

-- 1. Table des Fournisseurs
CREATE TABLE suppliers (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100),
    phone VARCHAR(20),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Table des Articles (liés à un fournisseur)
CREATE TABLE products (
    id SERIAL PRIMARY KEY,
    sku VARCHAR(50) UNIQUE NOT NULL,
    name VARCHAR(100) NOT NULL,
    price_ht NUMERIC(10, 2) NOT NULL,
    stock_quantity INT DEFAULT 0,
    supplier_id INT REFERENCES suppliers(id) ON DELETE SET NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. Table des Commandes d'achats
CREATE TABLE orders (
    id SERIAL PRIMARY KEY,
    product_id INT REFERENCES products(id) ON DELETE CASCADE,
    quantity INT NOT NULL,
    order_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    status VARCHAR(20) DEFAULT 'En attente' -- En attente, Expédié, Livré, Annulé
);

-- ============================================================================
-- Insertion du Jeu de Données (Seed Data)
-- ============================================================================

-- Fournisseurs
INSERT INTO suppliers (name, email, phone) VALUES
('Tech Distri France', 'contact@techdistri.fr', '0140203040'),
('EcoPack Solutions', 'sales@ecopack.com', '0491001122'),
('Bureau Confort', 'info@bureauconfort.be', '+3225006070');

-- Articles
-- (On utilise des sous-requêtes pour récupérer les IDs des fournisseurs de manière dynamique)
INSERT INTO products (sku, name, price_ht, stock_quantity, supplier_id) VALUES
('LAP-DELL-XPS', 'Ordinateur Portable Dell XPS 13', 999.99, 15, (SELECT id FROM suppliers WHERE name = 'Tech Distri France')),
('MON-ASUS-27', 'Écran Asus 27 pouces', 189.50, 30, (SELECT id FROM suppliers WHERE name = 'Tech Distri France')),
('BOX-CARD-X10', 'Lot de 100 cartons de transport', 45.00, 200, (SELECT id FROM suppliers WHERE name = 'EcoPack Solutions')),
('CHAIR-ERG-01', 'Chaise de bureau ergonomique', 249.00, 8, (SELECT id FROM suppliers WHERE name = 'Bureau Confort'));

-- Commandes
INSERT INTO orders (product_id, quantity, status) VALUES
((SELECT id FROM products WHERE sku = 'LAP-DELL-XPS'), 5, 'Livré'),
((SELECT id FROM products WHERE sku = 'CHAIR-ERG-01'), 2, 'En attente'),
((SELECT id FROM products WHERE sku = 'BOX-CARD-X10'), 50, 'Expédié');