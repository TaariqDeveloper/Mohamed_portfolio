import express from 'express'
import { login, verifyToken } from '../controllers/authController.js'

const router = express.Router()

// Public routes
router.post('/login', login)
router.get('/verify', verifyToken)

export default router

