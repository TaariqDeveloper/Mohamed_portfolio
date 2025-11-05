import express from 'express'
import {
  submitContact,
  getContacts,
  getContactById,
  updateContactStatus,
  deleteContact,
} from '../controllers/contactController.js'

const router = express.Router()

// Public route
router.post('/', submitContact)

// Admin routes (you can add authentication middleware here)
router.get('/', getContacts)
router.get('/:id', getContactById)
router.patch('/:id/status', updateContactStatus)
router.delete('/:id', deleteContact)

export default router

