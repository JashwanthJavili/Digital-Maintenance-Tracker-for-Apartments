# MySQL Database Setup Guide

Complete step-by-step guide to set up MySQL database for the Maintenance Tracking System.

## Prerequisites

- MySQL Server installed and running
- MySQL command-line client or MySQL Workbench
- Access to MySQL with root privileges (or a user with CREATE DATABASE permissions)

---

## Step 1: Install MySQL (If Not Installed)

### Windows
1. Download MySQL Installer from: https://dev.mysql.com/downloads/installer/
2. Run the installer
3. Choose "Developer Default" or "Server only"
4. Set root password during installation
5. Start MySQL service

### Verify Installation
```bash
mysql --version
```

---

## Step 2: Start MySQL Service

### Windows
- MySQL should start automatically as a Windows service
- Or start manually: Services → MySQL → Start

### Check if MySQL is Running
```bash
# Windows PowerShell
Get-Service MySQL*

# Or try to connect
mysql -u root -p
```

---

## Step 3: Create Database

### Option A: Using MySQL Command Line

1. **Open MySQL Command Line Client** or PowerShell/Terminal
2. **Login to MySQL:**
   ```bash
   mysql -u root -p
   ```
   Enter your MySQL root password when prompted

3. **Create the Database:**
   ```sql
   CREATE DATABASE maintenance_tracking_db;
   ```

4. **Verify Database Created:**
   ```sql
   SHOW DATABASES;
   ```
   You should see `maintenance_tracking_db` in the list

5. **Select the Database:**
   ```sql
   USE maintenance_tracking_db;
   ```

### Option B: Using MySQL Workbench

1. Open MySQL Workbench
2. Connect to your MySQL server
3. Click "Create a new schema" (or right-click → Create Schema)
4. Name it: `maintenance_tracking_db`
5. Click "Apply"

---

## Step 4: Create Tables

### Option A: Using SQL Script File (Recommended)

1. **Navigate to project directory:**
   ```bash
   cd "C:\Users\Jashwanth J\Downloads\Project"
   ```

2. **Run the schema file:**
   ```bash
   mysql -u root -p maintenance_tracking_db < database/schema.sql
   ```
   
   Enter your MySQL password when prompted.

### Option B: Copy and Paste SQL Commands

1. **Open MySQL Command Line or Workbench**
2. **Select your database:**
   ```sql
   USE maintenance_tracking_db;
   ```

3. **Copy and paste the entire contents of `database/schema.sql`**

The schema includes:
- ✅ `users` table (with email, password, role)
- ✅ `requests` table (with feedback_rating and feedback_comment)

---

## Step 5: Verify Tables Created

```sql
USE maintenance_tracking_db;

-- Show all tables
SHOW TABLES;

-- Should show:
-- - users
-- - requests

-- Check users table structure
DESCRIBE users;

-- Check requests table structure
DESCRIBE requests;
```

---

## Step 6: Configure Environment Variables

1. **Copy the example file:**
   ```bash
   copy env.example .env
   ```

2. **Edit `.env` file** with your MySQL credentials:

```env
# Server Configuration
NODE_ENV=development
PORT=3000

# Database Configuration
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_mysql_root_password_here
DB_NAME=maintenance_tracking_db
DB_CONNECTION_LIMIT=10

# Security
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production_min_32_chars
JWT_EXPIRES_IN=7d
BCRYPT_SALT_ROUNDS=10

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100

# CORS
CORS_ORIGIN=http://localhost:4200
```

### Important Notes:
- **DB_PASSWORD**: Your MySQL root password (or user password)
- **DB_NAME**: The database name you created (`maintenance_tracking_db`)
- **JWT_SECRET**: Generate a random secret key (at least 32 characters)
  - You can use: `openssl rand -base64 32` (if you have OpenSSL)
  - Or use an online generator: https://randomkeygen.com/
  - Example: `MySuperSecretJWTKey12345678901234567890`

---

## Step 7: Test Database Connection

### Test from Backend

1. **Start the backend server:**
   ```bash
   npm run dev
   ```

2. **Check the console output** - you should see:
   ```
   Database connection pool created successfully
   Database connection test successful
   Server running on port 3000
   ```

3. **Test the health endpoint:**
   Open browser: http://localhost:3000/health

---

## Step 8: Create Initial Users (Optional)

You can create users manually or use the registration API.

### Using MySQL Command Line:

```sql
USE maintenance_tracking_db;

-- Create a Resident user
-- Password: password123 (hashed with bcrypt)
INSERT INTO users (name, email, role, contact_info, password) VALUES
('John Doe', 'john.doe@example.com', 'Resident', 'john.doe@example.com, +1234567890', '$2b$10$rOzJqZqZqZqZqZqZqZqZqOZqZqZqZqZqZqZqZqZqZqZqZqZqZq');

-- Create a Technician user
INSERT INTO users (name, email, role, contact_info, password) VALUES
('Mike Johnson', 'mike.johnson@example.com', 'Technician', 'mike.johnson@example.com, +1234567892', '$2b$10$rOzJqZqZqZqZqZqZqZqZqOZqZqZqZqZqZqZqZqZqZqZqZqZq');

-- Create an Admin user
INSERT INTO users (name, email, role, contact_info, password) VALUES
('Admin User', 'admin@example.com', 'Admin', 'admin@example.com, +1234567894', '$2b$10$rOzJqZqZqZqZqZqZqZqZqOZqZqZqZqZqZqZqZqZqZqZqZqZq');
```

**Note:** The password hash above is just an example. In production, passwords are hashed using bcrypt when users register via the API.

### Better: Use Registration API

Use the frontend registration form or API:
```bash
POST http://localhost:3000/auth/register
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "Resident",
  "contact_info": "john@example.com, +1234567890"
}
```

---

## Database Schema Overview

### Users Table
```sql
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  role ENUM('Resident', 'Technician', 'Admin') NOT NULL DEFAULT 'Resident',
  contact_info TEXT NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**Fields:**
- `id`: Auto-increment primary key
- `name`: User's full name
- `email`: Unique email address (used for login)
- `role`: User role (Resident, Technician, or Admin)
- `contact_info`: Contact information
- `password`: Bcrypt hashed password
- `created_at`: Timestamp

### Requests Table
```sql
CREATE TABLE requests (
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
  FOREIGN KEY (technician_id) REFERENCES users(id) ON DELETE SET NULL
);
```

**Fields:**
- `id`: Auto-increment primary key
- `resident_id`: Foreign key to users table (who created the request)
- `technician_id`: Foreign key to users table (who is assigned, nullable)
- `category`: Type of maintenance (Plumbing, Electrical, etc.)
- `description`: Detailed description
- `media`: Optional media URL
- `status`: Request status (New → Assigned → In-Progress → Resolved)
- `feedback_rating`: Rating 1-5 (nullable, only for resolved requests)
- `feedback_comment`: Optional feedback comment
- `created_at`: Timestamp

---

## JWT Setup (No MySQL Required!)

**Important:** JWT is handled by the backend code, NOT MySQL!

### What You Need to Do:

1. **Generate a JWT Secret Key:**
   - Use at least 32 random characters
   - Keep it secret and secure
   - Don't commit it to git

2. **Add to `.env` file:**
   ```env
   JWT_SECRET=your_super_secret_jwt_key_here_min_32_characters_long
   JWT_EXPIRES_IN=7d
   ```

3. **That's it!** The backend handles:
   - Token generation (on login/register)
   - Token verification (on protected routes)
   - Token expiration

### Generate JWT Secret (Optional)

**Using Node.js:**
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

**Using PowerShell:**
```powershell
-join ((65..90) + (97..122) + (48..57) | Get-Random -Count 32 | % {[char]$_})
```

**Or use online generator:**
https://randomkeygen.com/ (use "CodeIgniter Encryption Keys")

---

## Complete Setup Checklist

- [ ] MySQL Server installed and running
- [ ] Database `maintenance_tracking_db` created
- [ ] Tables `users` and `requests` created (via schema.sql)
- [ ] `.env` file created from `env.example`
- [ ] `.env` configured with:
  - [ ] Database credentials (DB_HOST, DB_USER, DB_PASSWORD, DB_NAME)
  - [ ] JWT_SECRET (random 32+ character string)
  - [ ] JWT_EXPIRES_IN (default: 7d)
  - [ ] CORS_ORIGIN (http://localhost:4200)
- [ ] Backend dependencies installed (`npm install`)
- [ ] Backend server starts without errors
- [ ] Database connection test successful

---

## Troubleshooting

### "Access Denied" Error
- Check MySQL username and password in `.env`
- Verify MySQL user has permissions:
  ```sql
  GRANT ALL PRIVILEGES ON maintenance_tracking_db.* TO 'root'@'localhost';
  FLUSH PRIVILEGES;
  ```

### "Database Doesn't Exist" Error
- Verify database name in `.env` matches created database
- Check: `SHOW DATABASES;` in MySQL

### "Table Doesn't Exist" Error
- Run the schema file again:
  ```bash
  mysql -u root -p maintenance_tracking_db < database/schema.sql
  ```

### "Cannot Connect to MySQL Server"
- Verify MySQL service is running
- Check DB_HOST and DB_PORT in `.env`
- Try: `mysql -u root -p -h localhost`

### "Foreign Key Constraint Fails"
- Ensure `users` table exists before creating `requests`
- Check that referenced user IDs exist

---

## Quick Reference Commands

```bash
# Connect to MySQL
mysql -u root -p

# Create database
CREATE DATABASE maintenance_tracking_db;

# Use database
USE maintenance_tracking_db;

# Run schema file
mysql -u root -p maintenance_tracking_db < database/schema.sql

# Check tables
SHOW TABLES;

# View table structure
DESCRIBE users;
DESCRIBE requests;

# View all users
SELECT id, name, email, role FROM users;

# View all requests
SELECT * FROM requests;
```

---

## Next Steps

After MySQL setup:
1. ✅ Start backend: `npm run dev`
2. ✅ Start frontend: `cd angular-maintenance-app && npm start`
3. ✅ Open browser: http://localhost:4200
4. ✅ Register a user or login with existing credentials

Your database is now ready! 🎉

