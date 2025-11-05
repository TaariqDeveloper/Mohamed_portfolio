// Simple authentication middleware
export const authenticateAdmin = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization

    if (!authHeader) {
      return res.status(401).json({
        success: false,
        message: 'No authorization token provided',
      })
    }

    const token = authHeader.split(' ')[1] // Bearer <token>

    // Simple token verification (in production, use JWT or proper session management)
    // For now, we'll use a simple password-based token
    const validToken = process.env.ADMIN_TOKEN || 'admin-secret-token'

    if (token !== validToken) {
      return res.status(401).json({
        success: false,
        message: 'Invalid or expired token',
      })
    }

    // Token is valid, proceed to next middleware
    next()
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'Authentication failed',
    })
  }
}

