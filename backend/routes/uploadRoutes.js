import express from 'express'
import { uploadImage } from '../controllers/uploadController.js'
import { authenticateAdmin } from '../middleware/auth.js'
import { uploadSingle } from '../middleware/upload.js'

const router = express.Router()

// Protected upload route (admin only)
router.post('/', authenticateAdmin, uploadSingle, uploadImage)

export default router

