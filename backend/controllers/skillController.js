import { query } from '../config/database.js'

// Get all skills
export const getSkills = async (req, res) => {
  try {
    const { category, limit = 100, offset = 0 } = req.query

    let sql = 'SELECT * FROM skills'
    const params = []

    if (category) {
      sql += ' WHERE category = ?'
      params.push(category)
    }

    sql += ' ORDER BY category ASC, name ASC LIMIT ? OFFSET ?'
    params.push(parseInt(limit), parseInt(offset))

    const skills = await query(sql, params)

    res.status(200).json({
      success: true,
      count: skills.length,
      data: skills,
    })
  } catch (error) {
    console.error('Error fetching skills:', error)
    res.status(500).json({
      success: false,
      message: 'Server error. Please try again later.',
    })
  }
}

// Get skills grouped by category
export const getSkillsByCategory = async (req, res) => {
  try {
    const sql = 'SELECT * FROM skills ORDER BY category ASC, name ASC'
    const skills = await query(sql)

    // Group skills by category
    const grouped = skills.reduce((acc, skill) => {
      const category = skill.category
      if (!acc[category]) {
        acc[category] = []
      }
      acc[category].push(skill)
      return acc
    }, {})

    res.status(200).json({
      success: true,
      count: skills.length,
      data: grouped,
    })
  } catch (error) {
    console.error('Error fetching skills by category:', error)
    res.status(500).json({
      success: false,
      message: 'Server error. Please try again later.',
    })
  }
}

// Get single skill by ID
export const getSkillById = async (req, res) => {
  try {
    const { id } = req.params

    const sql = 'SELECT * FROM skills WHERE id = ?'
    const skills = await query(sql, [id])

    if (!skills || skills.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Skill not found',
      })
    }

    res.status(200).json({
      success: true,
      data: skills[0],
    })
  } catch (error) {
    console.error('Error fetching skill:', error)
    res.status(500).json({
      success: false,
      message: 'Server error. Please try again later.',
    })
  }
}

// Create new skill
export const createSkill = async (req, res) => {
  try {
    const { name, category, level } = req.body

    // Validation
    if (!name || !category || level === undefined) {
      return res.status(400).json({
        success: false,
        message: 'Name, category, and level are required',
      })
    }

    // Level validation
    const levelNum = parseInt(level)
    if (isNaN(levelNum) || levelNum < 0 || levelNum > 100) {
      return res.status(400).json({
        success: false,
        message: 'Level must be a number between 0 and 100',
      })
    }

    // Check if skill already exists
    const checkSql = 'SELECT * FROM skills WHERE name = ? AND category = ?'
    const existing = await query(checkSql, [name, category])

    if (existing && existing.length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Skill with this name and category already exists',
      })
    }

    const sql = 'INSERT INTO skills (name, category, level) VALUES (?, ?, ?)'
    const result = await query(sql, [name, category, levelNum])

    res.status(201).json({
      success: true,
      message: 'Skill created successfully',
      data: {
        id: result.insertId,
        name,
        category,
        level: levelNum,
      },
    })
  } catch (error) {
    console.error('Error creating skill:', error)
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({
        success: false,
        message: 'Skill with this name and category already exists',
      })
    }
    res.status(500).json({
      success: false,
      message: 'Server error. Please try again later.',
    })
  }
}

// Update skill
export const updateSkill = async (req, res) => {
  try {
    const { id } = req.params
    const { name, category, level } = req.body

    // Check if skill exists
    const checkSql = 'SELECT * FROM skills WHERE id = ?'
    const existing = await query(checkSql, [id])

    if (!existing || existing.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Skill not found',
      })
    }

    // Build update query dynamically
    const updates = []
    const params = []

    if (name !== undefined) {
      updates.push('name = ?')
      params.push(name)
    }
    if (category !== undefined) {
      updates.push('category = ?')
      params.push(category)
    }
    if (level !== undefined) {
      const levelNum = parseInt(level)
      if (isNaN(levelNum) || levelNum < 0 || levelNum > 100) {
        return res.status(400).json({
          success: false,
          message: 'Level must be a number between 0 and 100',
        })
      }
      updates.push('level = ?')
      params.push(levelNum)
    }

    if (updates.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No fields to update',
      })
    }

    params.push(id)
    const sql = `UPDATE skills SET ${updates.join(', ')} WHERE id = ?`
    await query(sql, params)

    res.status(200).json({
      success: true,
      message: 'Skill updated successfully',
    })
  } catch (error) {
    console.error('Error updating skill:', error)
    res.status(500).json({
      success: false,
      message: 'Server error. Please try again later.',
    })
  }
}

// Delete skill
export const deleteSkill = async (req, res) => {
  try {
    const { id } = req.params

    // Check if skill exists
    const checkSql = 'SELECT * FROM skills WHERE id = ?'
    const existing = await query(checkSql, [id])

    if (!existing || existing.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Skill not found',
      })
    }

    const sql = 'DELETE FROM skills WHERE id = ?'
    await query(sql, [id])

    res.status(200).json({
      success: true,
      message: 'Skill deleted successfully',
    })
  } catch (error) {
    console.error('Error deleting skill:', error)
    res.status(500).json({
      success: false,
      message: 'Server error. Please try again later.',
    })
  }
}

