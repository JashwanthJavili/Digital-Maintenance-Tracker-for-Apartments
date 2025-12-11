# Complete Setup Guide - Step by Step

Follow these steps in order to set up the entire Maintenance Tracking System.

## 🎯 Prerequisites Checklist

- [ ] Node.js >= 18.0.0 installed
- [ ] npm >= 9.0.0 installed
- [ ] MySQL Server installed and running
- [ ] Git (optional, for cloning)

---

## 📋 Step-by-Step Setup

### Step 1: MySQL Database Setup

#### 1.1 Start MySQL Service
- **Windows**: MySQL should run as a service automatically
- **Verify**: Open MySQL Command Line Client or MySQL Workbench

#### 1.2 Create Database
```bash
# Option A: Using MySQL Command Line
mysql -u root -p
```
Then in MySQL:
```sql
CREATE DATABASE maintenance_tracking_db;
USE maintenance_tracking_db;
```

#### 1.3 Create Tables
```bash
# From project root directory
mysql -u root -p maintenance_tracking_db < database/schema.sql
```

Or use the quick setup:
```bash
mysql -u root -p < database/QUICK_SETUP.sql
```

#### 1.4 Verify Tables
```sql
USE maintenance_tracking_db;
SHOW TABLES;
-- Should show: users, requests
```

---

### Step 2: Backend Configuration

#### 2.1 Install Backend Dependencies
```bash
# In project root
npm install
```

#### 2.2 Create Environment File
```bash
# Windows
copy env.example .env

# Linux/Mac
cp env.example .env
```

#### 2.3 Configure .env File

Edit `.env` file with your settings:

```env
# Server
NODE_ENV=development
PORT=3000

# Database (UPDATE THESE!)
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_mysql_password_here
DB_NAME=maintenance_tracking_db
DB_CONNECTION_LIMIT=10

# JWT (GENERATE A RANDOM SECRET!)
JWT_SECRET=generate_a_random_32_character_secret_key_here
JWT_EXPIRES_IN=7d
BCRYPT_SALT_ROUNDS=10

# CORS
CORS_ORIGIN=http://localhost:4200
```

**Important:**
- Replace `your_mysql_password_here` with your actual MySQL root password
- Generate a random JWT_SECRET (see below)

#### 2.4 Generate JWT Secret

**Option A: Using Node.js**
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

**Option B: Using PowerShell**
```powershell
-join ((65..90) + (97..122) + (48..57) | Get-Random -Count 32 | % {[char]$_})
```

**Option C: Online Generator**
Visit: https://randomkeygen.com/
Use "CodeIgniter Encryption Keys" - copy a 32+ character key

#### 2.5 Test Backend
```bash
npm run dev
```

You should see:
```
Database connection pool created successfully
Database connection test successful
Server running on port 3000
```

Test: http://localhost:3000/health

---

### Step 3: Frontend Configuration

#### 3.1 Install Frontend Dependencies
```bash
cd angular-maintenance-app
npm install
```

#### 3.2 Verify API URL

Check these files have correct backend URL:
- `src/app/shared/services/auth.service.ts`
- `src/app/shared/services/request.service.ts`
- `src/app/shared/services/user.service.ts`

Default: `http://localhost:3000`

#### 3.3 Test Frontend
```bash
npm start
```

Open: http://localhost:4200

---

### Step 4: Create First User

#### Option A: Using Registration API
1. Open frontend: http://localhost:4200
2. Navigate to registration (if available)
3. Or use API directly:

```bash
POST http://localhost:3000/auth/register
Content-Type: application/json

{
  "name": "Admin User",
  "email": "admin@example.com",
  "password": "admin123",
  "role": "Admin",
  "contact_info": "admin@example.com"
}
```

#### Option B: Using MySQL (Not Recommended - Password won't be hashed)
```sql
USE maintenance_tracking_db;

-- Note: This password won't work for login!
-- Use registration API instead
INSERT INTO users (name, email, role, contact_info, password) VALUES
('Admin User', 'admin@example.com', 'Admin', 'admin@example.com', 'temp_password');
```

---

## ✅ Verification Checklist

### Backend
- [ ] Backend starts without errors
- [ ] Database connection successful
- [ ] Health endpoint works: http://localhost:3000/health
- [ ] No MySQL connection errors in console

### Frontend
- [ ] Frontend starts without errors
- [ ] App loads at: http://localhost:4200
- [ ] No console errors
- [ ] Can navigate to login page

### Database
- [ ] Database `maintenance_tracking_db` exists
- [ ] Table `users` exists
- [ ] Table `requests` exists
- [ ] Can connect with MySQL credentials from `.env`

---

## 🚀 Running the Application

### Start Both Servers

**Terminal 1 - Backend:**
```bash
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd angular-maintenance-app
npm start
```

**Or use the script:**
```powershell
.\start-dev.ps1
```

---

## 📝 Summary

### What You Created:

1. **MySQL Database:**
   - Database: `maintenance_tracking_db`
   - Tables: `users`, `requests`

2. **Backend Configuration:**
   - `.env` file with database credentials
   - JWT secret key
   - CORS settings

3. **Frontend Configuration:**
   - Dependencies installed
   - API URLs configured

### What You DON'T Need to Create:

- ❌ JWT tokens (backend generates automatically)
- ❌ Password hashes (backend handles with bcrypt)
- ❌ Session storage (uses JWT tokens)
- ❌ Any other MySQL tables (only users and requests)

---

## 🆘 Common Issues

### MySQL Connection Failed
- Check MySQL service is running
- Verify credentials in `.env`
- Test connection: `mysql -u root -p`

### Database Not Found
- Create database: `CREATE DATABASE maintenance_tracking_db;`
- Check DB_NAME in `.env` matches

### Tables Not Found
- Run schema: `mysql -u root -p maintenance_tracking_db < database/schema.sql`

### JWT Errors
- Ensure JWT_SECRET is set in `.env`
- Use at least 32 characters
- Restart backend after changing `.env`

---

## 🎉 You're Ready!

Once all steps are complete:
1. Backend running on http://localhost:3000
2. Frontend running on http://localhost:4200
3. Database connected and ready
4. Register/login and start using the app!

