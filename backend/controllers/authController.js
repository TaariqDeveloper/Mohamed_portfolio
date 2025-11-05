// Simple authentication controller
export const login = async (req, res) => {
  try {
    const { email, password } = req.body

    // Get admin credentials from environment variables
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@example.com'
    const adminPassword = process.env.ADMIN_PASSWORD || 'admin123'

    // Validation
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email and password are required',
      })
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid email address',
      })
    }

    // Check credentials
    if (email !== adminEmail || password !== adminPassword) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password',
      })
    }

    // Generate a simple token (in production, use JWT)
    const token = process.env.ADMIN_TOKEN || 'admin-secret-token'

    res.status(200).json({
      success: true,
      message: 'Login successful',
      token,
      user: {
        email: adminEmail,
      },
    })
  } catch (error) {
    console.error('Login error:', error)
    res.status(500).json({
      success: false,
      message: 'Server error during login',
    })
  }
}

export const verifyToken = async (req, res) => {
  try {
    const authHeader = req.headers.authorization

    if (!authHeader) {
      return res.status(401).json({
        success: false,
        message: 'No authorization token provided',
      })
    }

    const token = authHeader.split(' ')[1]
    const validToken = process.env.ADMIN_TOKEN || 'admin-secret-token'

    if (token !== validToken) {
      return res.status(401).json({
        success: false,
        message: 'Invalid or expired token',
      })
    }

    res.status(200).json({
      success: true,
      message: 'Token is valid',
    })
  } catch (error) {
    console.error('Token verification error:', error)
    res.status(500).json({
      success: false,
      message: 'Server error during token verification',
    })
  }
}

