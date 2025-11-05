# Quick Start Guide

## Before Starting

### 1. MySQL Setup
Make sure MySQL is installed and running on your system.

### 2. Create Database
Run the SQL script to create the database:
```bash
mysql -u root -p < backend/database/schema.sql
```
Or manually in MySQL:
```sql
source backend/database/schema.sql
```

### 3. Configure Backend (Optional)
Create `backend/.env` file if you need custom settings:
```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=portfolio_db
NODE_ENV=development
```

**Note:** If you don't create `.env`, it will use defaults (root user, no password, portfolio_db database).

## Starting the Servers

### Option 1: Run Both Together (Recommended)
```bash
npm run dev:all:backend
```
This starts both frontend and backend simultaneously.

### Option 2: Run Separately

**Terminal 1 - Backend:**
```bash
npm run dev:backend
```
You should see: `🚀 Server running on http://localhost:5000`

**Terminal 2 - Frontend:**
```bash
npm run dev
```
You should see: `VITE v5.x.x ready`

## Troubleshooting

### Backend Won't Start
- ✅ Check MySQL is running
- ✅ Verify database `portfolio_db` exists
- ✅ Check `.env` file has correct credentials (if using one)
- ✅ Check port 5000 is not in use

### Connection Errors (ECONNREFUSED)
- ✅ Make sure backend is running on port 5000
- ✅ Check backend terminal for errors
- ✅ Verify MySQL connection is successful

### Database Connection Error
- ✅ MySQL service is running
- ✅ Database `portfolio_db` exists
- ✅ User has correct permissions
- ✅ Password is correct (if using one)

## Testing

1. Open http://localhost:5173
2. Check browser console (F12) - should see API calls
3. Try submitting contact form
4. Check projects and skills sections load

## Ports Used

- **Frontend**: http://localhost:5173
- **Backend**: http://localhost:5000

