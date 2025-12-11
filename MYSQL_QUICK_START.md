# MySQL Quick Start Guide 🚀

## What You Need to Do

### ✅ Step 1: Create Database

Open MySQL Command Line or MySQL Workbench and run:

```sql
CREATE DATABASE maintenance_tracking_db;
```

### ✅ Step 2: Create Tables

**Option A: Using Command Line (Easiest)**
```bash
mysql -u root -p maintenance_tracking_db < database/schema.sql
```

**Option B: Copy-Paste SQL**
1. Open `database/schema.sql`
2. Change `your_database_name` to `maintenance_tracking_db`
3. Copy all SQL commands
4. Paste into MySQL and run

### ✅ Step 3: Configure .env File

1. Copy `env.example` to `.env`
2. Edit `.env` with your MySQL password:

```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=YOUR_MYSQL_PASSWORD_HERE
DB_NAME=maintenance_tracking_db

JWT_SECRET=generate_random_32_character_secret_here
```

### ✅ Step 4: Generate JWT Secret

Run this command:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Copy the output and paste it as `JWT_SECRET` in `.env`

---

## That's It! 🎉

**You DON'T need to:**
- ❌ Create JWT tokens manually (backend does this)
- ❌ Hash passwords manually (backend does this with bcrypt)
- ❌ Create any other tables (only users and requests)
- ❌ Set up sessions (uses JWT)

**You ONLY need:**
- ✅ Database created
- ✅ Tables created (users, requests)
- ✅ .env file configured

---

## Quick Test

```bash
# Start backend
npm run dev

# Should see:
# "Database connection test successful"
# "Server running on port 3000"
```

If you see errors, check:
1. MySQL is running
2. Database name matches in `.env`
3. MySQL password is correct in `.env`

