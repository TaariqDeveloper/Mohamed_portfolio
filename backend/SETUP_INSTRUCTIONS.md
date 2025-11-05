# Database Setup Instructions

## Important: MySQL Port Configuration

Your MySQL is running on **port 4306** (from XAMPP).

## Step 1: Create .env file

Create a file named `.env` in the `backend` folder with the following content:

```env
# Server Configuration
PORT=5000

# Database Configuration
DB_HOST=localhost
DB_PORT=4306
DB_USER=root
DB_PASSWORD=
DB_NAME=portfolio_db

# Environment
NODE_ENV=development
```

**Note:** 
- If your MySQL has a password, add it to `DB_PASSWORD=`
- If you don't have a password, leave `DB_PASSWORD=` empty

## Step 2: Create the Database

Make sure the database exists. Run this in MySQL:

```sql
CREATE DATABASE IF NOT EXISTS portfolio_db;
USE portfolio_db;
```

Or run the schema file:
```bash
mysql -u root -p -P 4306 < backend/database/schema.sql
```

## Step 3: Restart Backend

After creating the `.env` file, restart your backend server:

```bash
npm run dev:backend
```

You should see:
```
✅ MySQL Database connected successfully
🚀 Server running on http://localhost:5000
```

