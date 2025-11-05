import { query } from '../config/database.js'

// Submit contact form
export const submitContact = async (req, res) => {
  try {
    const { name, email, message } = req.body

    // Validation
    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: 'Please fill in all fields',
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

    // Insert into database
    const sql = `
      INSERT INTO contacts (name, email, message, status)
      VALUES (?, ?, ?, 'new')
    `

    const result = await query(sql, [name, email, message])

    res.status(201).json({
      success: true,
      message: 'Thank you for your message! I will get back to you soon.',
      data: {
        id: result.insertId,
        name,
        email,
      },
    })
  } catch (error) {
    console.error('Error submitting contact form:', error)
    res.status(500).json({
      success: false,
      message: 'Server error. Please try again later.',
    })
  }
}

// Get all contacts (for admin panel)
export const getContacts = async (req, res) => {
  try {
    const { status, limit = 50, offset = 0 } = req.query

    let sql = 'SELECT * FROM contacts'
    const params = []

    if (status) {
      sql += ' WHERE status = ?'
      params.push(status)
    }

    sql += ' ORDER BY created_at DESC LIMIT ? OFFSET ?'
    params.push(parseInt(limit), parseInt(offset))

    const contacts = await query(sql, params)

    res.status(200).json({
      success: true,
      count: contacts.length,
      data: contacts,
    })
  } catch (error) {
    console.error('Error fetching contacts:', error)
    res.status(500).json({
      success: false,
      message: 'Server error. Please try again later.',
    })
  }
}

// Get single contact by ID
export const getContactById = async (req, res) => {
  try {
    const { id } = req.params

    const sql = 'SELECT * FROM contacts WHERE id = ?'
    const contacts = await query(sql, [id])

    if (!contacts || contacts.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Contact not found',
      })
    }

    res.status(200).json({
      success: true,
      data: contacts[0],
    })
  } catch (error) {
    console.error('Error fetching contact:', error)
    res.status(500).json({
      success: false,
      message: 'Server error. Please try again later.',
    })
  }
}

// Update contact status
export const updateContactStatus = async (req, res) => {
  try {
    const { id } = req.params
    const { status } = req.body

    const validStatuses = ['new', 'read', 'replied']
    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status. Must be one of: new, read, replied',
      })
    }

    const sql = 'UPDATE contacts SET status = ? WHERE id = ?'
    await query(sql, [status, id])

    res.status(200).json({
      success: true,
      message: 'Contact status updated successfully',
    })
  } catch (error) {
    console.error('Error updating contact status:', error)
    res.status(500).json({
      success: false,
      message: 'Server error. Please try again later.',
    })
  }
}

// Delete contact
export const deleteContact = async (req, res) => {
  try {
    const { id } = req.params

    const sql = 'DELETE FROM contacts WHERE id = ?'
    await query(sql, [id])

    res.status(200).json({
      success: true,
      message: 'Contact deleted successfully',
    })
  } catch (error) {
    console.error('Error deleting contact:', error)
    res.status(500).json({
      success: false,
      message: 'Server error. Please try again later.',
    })
  }
}

