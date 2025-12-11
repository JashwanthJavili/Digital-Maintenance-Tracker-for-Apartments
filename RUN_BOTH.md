# Running Frontend and Backend

This guide explains how to run both the Express.js backend and Angular frontend simultaneously.

## Prerequisites

- **Node.js** >= 18.0.0
- **npm** >= 9.0.0
- **MySQL** >= 5.7 or MySQL 8.0
- **Angular CLI** (installed globally or via npm)

## Quick Start

### Option 1: Run in Separate Terminals (Recommended)

#### Terminal 1 - Backend (Express.js)
```bash
# Navigate to project root
cd "C:\Users\Jashwanth J\Downloads\Project"

# Install dependencies (first time only)
npm install

# Create .env file from template
copy env.example .env

# Edit .env file with your database credentials
# DB_HOST=localhost
# DB_PORT=3306
# DB_USER=root
# DB_PASSWORD=your_password
# DB_NAME=your_database_name

# Run backend server
npm run dev
```

Backend will run on: **http://localhost:3000**

#### Terminal 2 - Frontend (Angular)
```bash
# Navigate to Angular app directory
cd "C:\Users\Jashwanth J\Downloads\Project\angular-maintenance-app"

# Install dependencies (first time only)
npm install

# Run Angular development server
npm start
# or
ng serve
```

Frontend will run on: **http://localhost:4200**

---

### Option 2: Using npm-run-all (Run Both Simultaneously)

#### Step 1: Install dependencies (includes npm-run-all)
```bash
# In project root
npm install
```

#### Step 2: Run both servers
```bash
npm run dev:all
```

This will start both backend and frontend in parallel.

### Option 3: Using PowerShell Script (Windows)

```powershell
# Run the PowerShell script
.\start-dev.ps1
```

This opens two separate terminal windows, one for each server.

### Option 4: Using Bash Script (Linux/Mac)

```bash
# Make script executable
chmod +x start-dev.sh

# Run the script
./start-dev.sh
```

---

## Detailed Setup Instructions

### Backend Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Configure Environment Variables**
   ```bash
   # Copy the example file
   copy env.example .env
   
   # Edit .env with your settings:
   # - Database credentials
   # - JWT secret
   # - Port (default: 3000)
   ```

3. **Set Up Database**
   ```bash
   # Create database
   mysql -u root -p
   CREATE DATABASE your_database_name;
   
   # Run schema
   mysql -u root -p your_database_name < database/schema.sql
   ```

4. **Run Backend**
   ```bash
   npm run dev
   ```

   Backend API: **http://localhost:3000**

### Frontend Setup

1. **Install Dependencies**
   ```bash
   cd angular-maintenance-app
   npm install
   ```

2. **Configure API URL** (if different from default)
   
   Edit `src/app/shared/services/auth.service.ts`:
   ```typescript
   private readonly API_URL = 'http://localhost:3000';
   ```

   Also update in:
   - `src/app/shared/services/request.service.ts`
   - `src/app/shared/services/user.service.ts`

3. **Run Frontend**
   ```bash
   npm start
   # or
   ng serve
   ```

   Frontend App: **http://localhost:4200**

---

## Ports

- **Backend API**: `http://localhost:3000`
- **Frontend App**: `http://localhost:4200`

---

## Verification

### Check Backend
Open browser: http://localhost:3000/health

Expected response:
```json
{
  "success": true,
  "message": "Server is running",
  "timestamp": "2024-01-01T10:00:00.000Z"
}
```

### Check Frontend
Open browser: http://localhost:4200

You should see the Angular application.

---

## Troubleshooting

### Backend Issues

**Port Already in Use**
```bash
# Change PORT in .env file
PORT=3001
```

**Database Connection Error**
- Verify MySQL is running
- Check credentials in `.env`
- Ensure database exists

**Module Not Found**
```bash
npm install
```

### Frontend Issues

**Port Already in Use**
```bash
ng serve --port 4201
```

**Cannot Find Angular Modules**
```bash
cd angular-maintenance-app
npm install
```

**CORS Errors**
- Ensure backend CORS is configured in `.env`:
  ```
  CORS_ORIGIN=http://localhost:4200
  ```

---

## Development Workflow

1. **Start MySQL** (if not running as service)
2. **Start Backend** (`npm run dev` in project root)
3. **Start Frontend** (`npm start` in angular-maintenance-app)
4. **Open Browser**: http://localhost:4200
5. **Make Changes**: Both servers auto-reload on file changes

---

## Production Build

### Backend
```bash
npm run build
npm start
```

### Frontend
```bash
cd angular-maintenance-app
npm run build
# Output in: dist/maintenance-tracking-system/
```

---

## Environment Variables (.env)

Required backend variables:
```env
NODE_ENV=development
PORT=3000
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=your_database_name
JWT_SECRET=your_jwt_secret_key_here_change_in_production
JWT_EXPIRES_IN=7d
BCRYPT_SALT_ROUNDS=10
CORS_ORIGIN=http://localhost:4200
```

