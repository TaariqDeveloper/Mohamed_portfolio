import express from 'express'
import {
  getSkills,
  getSkillsByCategory,
  getSkillById,
  createSkill,
  updateSkill,
  deleteSkill,
} from '../controllers/skillController.js'

const router = express.Router()

// Public routes
router.get('/category', getSkillsByCategory)
router.get('/', getSkills)
router.get('/:id', getSkillById)

// Admin routes (you can add authentication middleware here)
router.post('/', createSkill)
router.put('/:id', updateSkill)
router.delete('/:id', deleteSkill)

export default router

