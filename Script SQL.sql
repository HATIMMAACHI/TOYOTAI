CREATE DATABASE toyota_db;
USE toyota_db;

-- =========================
-- TABLE UTILISATEURS
-- =========================
CREATE TABLE utilisateurs (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('ADMIN', 'RECEPTIONNISTE') NOT NULL,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- =========================
-- TABLE CLIENTS
-- =========================
CREATE TABLE clients (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(50) NOT NULL,
    prenom VARCHAR(50) NOT NULL,
    cin VARCHAR(20) UNIQUE NOT NULL,
    telephone VARCHAR(20),
    email VARCHAR(100),
    adresse TEXT,
    date_inscription DATE,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- INDEX pour recherche rapide
CREATE INDEX idx_client_nom ON clients(nom);
CREATE INDEX idx_client_cin ON clients(cin);

-- =========================
-- TABLE VEHICULES
-- =========================
CREATE TABLE vehicules (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    immatriculation VARCHAR(50) UNIQUE NOT NULL,
    marque VARCHAR(50),
    modele VARCHAR(50),
    annee INT,
    couleur VARCHAR(30),
    kilometrage DOUBLE DEFAULT 0,

    client_id BIGINT NOT NULL,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    FOREIGN KEY (client_id) REFERENCES clients(id)
        ON DELETE CASCADE
);

CREATE INDEX idx_vehicule_client ON vehicules(client_id);
CREATE INDEX idx_vehicule_immat ON vehicules(immatriculation);

-- =========================
-- TABLE INTERVENTIONS
-- =========================
CREATE TABLE interventions (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    date_intervention DATE NOT NULL,
    type_intervention VARCHAR(100),
    description TEXT,
    cout DECIMAL(10,2),

    vehicule_id BIGINT NOT NULL,
    technicien_id BIGINT,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    FOREIGN KEY (vehicule_id) REFERENCES vehicules(id)
        ON DELETE CASCADE,

    FOREIGN KEY (technicien_id) REFERENCES utilisateurs(id)
        ON DELETE SET NULL
);

CREATE INDEX idx_intervention_date ON interventions(date_intervention);
CREATE INDEX idx_intervention_vehicule ON interventions(vehicule_id);

CREATE TABLE roles (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) UNIQUE NOT NULL
);

INSERT INTO roles (name) VALUES ('ADMIN'), ('RECEPTIONNISTE');

ALTER TABLE utilisateurs
DROP COLUMN role;

ALTER TABLE utilisateurs
ADD role_id BIGINT,
ADD FOREIGN KEY (role_id) REFERENCES roles(id);

CREATE TABLE historique_kilometrage (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    vehicule_id BIGINT NOT NULL,
    kilometrage DOUBLE NOT NULL,
    date_releve DATE,

    FOREIGN KEY (vehicule_id) REFERENCES vehicules(id)
        ON DELETE CASCADE
);

CREATE TABLE notifications (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    message TEXT,
    date_notification DATE,
    lu BOOLEAN DEFAULT FALSE,
    client_id BIGINT,

    FOREIGN KEY (client_id) REFERENCES clients(id)
        ON DELETE CASCADE
);

CREATE TABLE logs (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    action VARCHAR(255),
    date_action TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    utilisateur_id BIGINT,

    FOREIGN KEY (utilisateur_id) REFERENCES utilisateurs(id)
        ON DELETE SET NULL
);