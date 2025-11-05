import { query } from '../config/database.js'

// Get all projects
export const getProjects = async (req, res) => {
  try {
    const { featured, limit = 100, offset = 0 } = req.query

    let sql = 'SELECT * FROM projects'
    const params = []

    if (featured === 'true') {
      sql += ' WHERE is_featured = TRUE'
    }

    sql += ' ORDER BY created_at DESC LIMIT ? OFFSET ?'
    params.push(parseInt(limit), parseInt(offset))

    const projects = await query(sql, params)

    // Parse JSON tags if they exist
    const formattedProjects = projects.map((project) => ({
      ...project,
      tags: project.tags ? JSON.parse(project.tags) : [],
      is_featured: Boolean(project.is_featured),
    }))

    res.status(200).json({
      success: true,
      count: formattedProjects.length,
      data: formattedProjects,
    })
  } catch (error) {
    console.error('Error fetching projects:', error)
    res.status(500).json({
      success: false,
      message: 'Server error. Please try again later.',
    })
  }
}

// Get single project by ID
export const getProjectById = async (req, res) => {
  try {
    const { id } = req.params

    const sql = 'SELECT * FROM projects WHERE id = ?'
    const projects = await query(sql, [id])

    if (!projects || projects.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Project not found',
      })
    }

    const project = projects[0]
    project.tags = project.tags ? JSON.parse(project.tags) : []
    project.is_featured = Boolean(project.is_featured)

    res.status(200).json({
      success: true,
      data: project,
    })
  } catch (error) {
    console.error('Error fetching project:', error)
    res.status(500).json({
      success: false,
      message: 'Server error. Please try again later.',
    })
  }
}

// Create new project
export const createProject = async (req, res) => {
  try {
    const { title, description, image_url, github_url, demo_url, tags, is_featured } = req.body

    // Validation
    if (!title || !description) {
      return res.status(400).json({
        success: false,
        message: 'Title and description are required',
      })
    }

    // Prepare tags as JSON
    const tagsJson = tags ? JSON.stringify(Array.isArray(tags) ? tags : [tags]) : JSON.stringify([])

    const sql = `
      INSERT INTO projects (title, description, image_url, github_url, demo_url, tags, is_featured)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `

    const result = await query(sql, [
      title,
      description,
      image_url || null,
      github_url || null,
      demo_url || null,
      tagsJson,
      is_featured ? 1 : 0,
    ])

    res.status(201).json({
      success: true,
      message: 'Project created successfully',
      data: {
        id: result.insertId,
        title,
      },
    })
  } catch (error) {
    console.error('Error creating project:', error)
    res.status(500).json({
      success: false,
      message: 'Server error. Please try again later.',
    })
  }
}

// Update project
export const updateProject = async (req, res) => {
  try {
    const { id } = req.params
    const { title, description, image_url, github_url, demo_url, tags, is_featured } = req.body

    // Check if project exists
    const checkSql = 'SELECT * FROM projects WHERE id = ?'
    const existing = await query(checkSql, [id])

    if (!existing || existing.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Project not found',
      })
    }

    // Build update query dynamically
    const updates = []
    const params = []

    if (title !== undefined) {
      updates.push('title = ?')
      params.push(title)
    }
    if (description !== undefined) {
      updates.push('description = ?')
      params.push(description)
    }
    if (image_url !== undefined) {
      updates.push('image_url = ?')
      params.push(image_url)
    }
    if (github_url !== undefined) {
      updates.push('github_url = ?')
      params.push(github_url)
    }
    if (demo_url !== undefined) {
      updates.push('demo_url = ?')
      params.push(demo_url)
    }
    if (tags !== undefined) {
      const tagsJson = JSON.stringify(Array.isArray(tags) ? tags : [tags])
      updates.push('tags = ?')
      params.push(tagsJson)
    }
    if (is_featured !== undefined) {
      updates.push('is_featured = ?')
      params.push(is_featured ? 1 : 0)
    }

    if (updates.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No fields to update',
      })
    }

    params.push(id)
    const sql = `UPDATE projects SET ${updates.join(', ')} WHERE id = ?`
    await query(sql, params)

    res.status(200).json({
      success: true,
      message: 'Project updated successfully',
    })
  } catch (error) {
    console.error('Error updating project:', error)
    res.status(500).json({
      success: false,
      message: 'Server error. Please try again later.',
    })
  }
}

// Delete project
export const deleteProject = async (req, res) => {
  try {
    const { id } = req.params

    // Check if project exists
    const checkSql = 'SELECT * FROM projects WHERE id = ?'
    const existing = await query(checkSql, [id])

    if (!existing || existing.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Project not found',
      })
    }

    const sql = 'DELETE FROM projects WHERE id = ?'
    await query(sql, [id])

    res.status(200).json({
      success: true,
      message: 'Project deleted successfully',
    })
  } catch (error) {
    console.error('Error deleting project:', error)
    res.status(500).json({
      success: false,
      message: 'Server error. Please try again later.',
    })
  }
}

