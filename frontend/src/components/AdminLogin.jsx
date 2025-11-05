import { useState } from 'react'
import { motion } from 'framer-motion'
import { FaLock, FaKey, FaEnvelope } from 'react-icons/fa'

const AdminLogin = ({ onLogin, darkMode }) => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    try {
      const response = await fetch('/api/admin/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      })

      const data = await response.json()

      if (response.ok && data.success) {
        // Save token to localStorage
        localStorage.setItem('adminToken', data.token)
        // Dispatch custom event to update navbar
        window.dispatchEvent(new Event('adminLogin'))
        // Call onLogin to update parent state
        onLogin(true)
        // Clear form fields
        setEmail('')
        setPassword('')
      } else {
        setError(data.message || 'Invalid email or password. Please try again.')
      }
    } catch (error) {
      console.error('Login error:', error)
      setError('Network error. Please check if the server is running and try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className={`min-h-screen flex items-center justify-center ${darkMode ? 'bg-background' : 'bg-gray-50'}`}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={`w-full max-w-md p-8 rounded-xl shadow-2xl ${
          darkMode ? 'bg-secondary/50' : 'bg-white'
        }`}
      >
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/20 mb-4">
            <FaLock className="text-primary text-2xl" />
          </div>
          <h2 className={`text-3xl font-heading font-bold mb-2 ${darkMode ? 'text-accent' : 'text-secondary'}`}>
            Admin Login
          </h2>
          <p className={`text-sm ${darkMode ? 'text-accent/70' : 'text-secondary/70'}`}>
            Enter your email and password to access the admin dashboard
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label
              htmlFor="email"
              className={`block mb-2 font-body font-medium ${darkMode ? 'text-accent' : 'text-secondary'}`}
            >
              Email
            </label>
            <div className="relative">
              <FaEnvelope className="absolute left-3 top-1/2 transform -translate-y-1/2 text-primary" />
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className={`w-full pl-10 pr-4 py-3 rounded-lg font-body ${
                  darkMode
                    ? 'bg-secondary/50 text-accent placeholder-accent/50'
                    : 'bg-gray-100 text-secondary placeholder-secondary/50'
                }`}
                placeholder="admin@example.com"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="password"
              className={`block mb-2 font-body font-medium ${darkMode ? 'text-accent' : 'text-secondary'}`}
            >
              Password
            </label>
            <div className="relative">
              <FaKey className="absolute left-3 top-1/2 transform -translate-y-1/2 text-primary" />
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className={`w-full pl-10 pr-4 py-3 rounded-lg font-body ${
                  darkMode
                    ? 'bg-secondary/50 text-accent placeholder-accent/50'
                    : 'bg-gray-100 text-secondary placeholder-secondary/50'
                }`}
                placeholder="Enter password"
              />
            </div>
          </div>

          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-3 rounded-lg bg-red-500/20 text-red-400 border border-red-500/50 text-sm"
            >
              {error}
            </motion.div>
          )}

          <motion.button
            type="submit"
            disabled={isLoading}
            className="gradient-button w-full px-8 py-3 rounded-lg font-body font-medium text-white disabled:opacity-50 disabled:cursor-not-allowed"
            whileHover={isLoading ? {} : { scale: 1.02 }}
            whileTap={isLoading ? {} : { scale: 0.98 }}
          >
            {isLoading ? 'Logging in...' : 'Login'}
          </motion.button>
        </form>
      </motion.div>
    </div>
  )
}

export default AdminLogin

