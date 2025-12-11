-- Quick MySQL Setup Script
-- Run this file to set up the entire database quickly

-- Step 1: Create Database
CREATE DATABASE IF NOT EXISTS maintenance_tracking_db;
USE maintenance_tracking_db;

-- Step 2: Create Users Table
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

-- Step 3: Create Requests Table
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

-- Step 4: Verify Setup
SELECT 'Database setup complete!' AS Status;
SELECT COUNT(*) AS 'Users Table' FROM information_schema.tables WHERE table_schema = 'maintenance_tracking_db' AND table_name = 'users';
SELECT COUNT(*) AS 'Requests Table' FROM information_schema.tables WHERE table_schema = 'maintenance_tracking_db' AND table_name = 'requests';

