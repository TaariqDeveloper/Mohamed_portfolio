import mysql from 'mysql2/promise'
import dotenv from 'dotenv'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

// Load .env from backend directory
dotenv.config({ path: join(__dirname, '../.env') })

// Create connection pool
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT ? parseInt(process.env.DB_PORT) : 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'portfolio_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  enableKeepAlive: true,
  keepAliveInitialDelay: 0,
})

// Test connection
export const connectDB = async () => {
  try {
    // Log connection details (without password)
    console.log('🔌 Attempting to connect to MySQL...')
    console.log(`   Host: ${process.env.DB_HOST || 'localhost'}`)
    console.log(`   Port: ${process.env.DB_PORT || '3306'}`)
    console.log(`   User: ${process.env.DB_USER || 'root'}`)
    console.log(`   Database: ${process.env.DB_NAME || 'portfolio_db'}`)
    
    const connection = await pool.getConnection()
    console.log('✅ MySQL Database connected successfully')
    connection.release()
    return pool
  } catch (error) {
    console.error('❌ Database connection error:', error.message)
    console.error('\n📋 Connection Details:')
    console.error(`   Host: ${process.env.DB_HOST || 'localhost'}`)
    console.error(`   Port: ${process.env.DB_PORT || '3306 (default)'}`)
    console.error(`   User: ${process.env.DB_USER || 'root'}`)
    console.error(`   Database: ${process.env.DB_NAME || 'portfolio_db'}`)
    console.error('\n💡 Troubleshooting:')
    console.error('   1. Make sure MySQL is running in XAMPP')
    console.error('   2. Check that port 4306 is correct in backend/.env')
    console.error('   3. Verify database "portfolio_db" exists')
    console.error('   4. Check MySQL username and password')
    console.error('\n📝 Create backend/.env file with:')
    console.error('   DB_HOST=localhost')
    console.error('   DB_PORT=4306')
    console.error('   DB_USER=root')
    console.error('   DB_PASSWORD=')
    console.error('   DB_NAME=portfolio_db')
    process.exit(1)
  }
}

// Get pool for queries
export const getPool = () => pool

// Execute query helper
export const query = async (sql, params = []) => {
  try {
    const [results] = await pool.execute(sql, params)
    return results
  } catch (error) {
    console.error('Database query error:', error)
    throw error
  }
}

export default pool

