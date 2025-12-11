-- Database schema for Users and Requests
-- Run this SQL script to create the tables

-- Change 'maintenance_tracking_db' to your preferred database name
CREATE DATABASE IF NOT EXISTS maintenance_tracking_db;
USE maintenance_tracking_db;

-- Users table
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  role ENUM('Resident', 'Technician', 'Admin') NOT NULL DEFAULT 'Resident',
  contact_info TEXT NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_role (role),
  INDEX idx_email (email),
  INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Requests table
CREATE TABLE IF NOT EXISTS requests (
  id INT AUTO_INCREMENT PRIMARY KEY,
  resident_id INT NOT NULL,
  technician_id INT NULL,
  category VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  media TEXT NULL,
  status ENUM('New', 'Assigned', 'In-Progress', 'Resolved') NOT NULL DEFAULT 'New',
  feedback_rating TINYINT UNSIGNED NULL CHECK (feedback_rating >= 1 AND feedback_rating <= 5),
  feedback_comment TEXT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (resident_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (technician_id) REFERENCES users(id) ON DELETE SET NULL,
  INDEX idx_resident_id (resident_id),
  INDEX idx_technician_id (technician_id),
  INDEX idx_status (status),
  INDEX idx_category (category),
  INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insert sample data (optional)
-- Note: Passwords should be hashed using bcrypt in production
-- Password for all users: Password123!
INSERT INTO users (name, email, role, contact_info, password) VALUES
  ('Venkatesh', 'venkatesh@gmail.com', 'Resident', 'venkatesh@gmail.com, +919876543210', '$2b$10$MRDyNJ08p10p1vOovAwUDeX/xp9zrZJWfP3P2ztf5Dv.U4/NYzQBy'),
  ('Lakshmi', 'lakshmi@gmail.com', 'Resident', 'lakshmi@gmail.com, +919876543211', '$2b$10$MRDyNJ08p10p1vOovAwUDeX/xp9zrZJWfP3P2ztf5Dv.U4/NYzQBy'),
  ('Murugan', 'murugan@gmail.com', 'Technician', 'murugan@gmail.com, +919876543212', '$2b$10$MRDyNJ08p10p1vOovAwUDeX/xp9zrZJWfP3P2ztf5Dv.U4/NYzQBy'),
  ('Saraswati', 'saraswati@gmail.com', 'Technician', 'saraswati@gmail.com, +919876543213', '$2b$10$MRDyNJ08p10p1vOovAwUDeX/xp9zrZJWfP3P2ztf5Dv.U4/NYzQBy'),
  ('Shiva', 'admin@gmail.com', 'Admin', 'admin@gmail.com, +919876543214', '$2b$10$MRDyNJ08p10p1vOovAwUDeX/xp9zrZJWfP3P2ztf5Dv.U4/NYzQBy');

-- Sample Requests
INSERT INTO requests (resident_id, technician_id, category, description, status) VALUES
  (1, NULL, 'Plumbing', 'Leaky faucet in kitchen', 'New'),
  (2, 3, 'Electrical', 'Broken light switch', 'Assigned'),
  (1, 3, 'HVAC', 'AC not working', 'In-Progress'),
  (2, 4, 'Plumbing', 'Clogged drain', 'Resolved');

