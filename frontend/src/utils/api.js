// API base URL - uses proxy in development
const API_BASE_URL = import.meta.env.VITE_API_URL || '/api'

// Backend base URL for images
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000'

/**
 * Normalize image URL - converts relative paths to full URLs
 */
export const getImageUrl = (imageUrl) => {
  if (!imageUrl) return 'https://via.placeholder.com/600x400?text=Project'
  
  // If it's already a full URL (http/https), return as is
  if (imageUrl.startsWith('http://') || imageUrl.startsWith('https://')) {
    return imageUrl
  }
  
  // If it's a relative path starting with /uploads/, use backend URL
  if (imageUrl.startsWith('/uploads/')) {
    return `${BACKEND_URL}${imageUrl}`
  }
  
  // If it's a relative path without /uploads/, try to use it directly (for proxy)
  if (imageUrl.startsWith('/')) {
    return imageUrl
  }
  
  // Default: return as is
  return imageUrl
}

/**
 * Get auth token from localStorage
 */
const getAuthToken = () => {
  return localStorage.getItem('adminToken')
}

/**
 * Generic API fetch function with error handling
 */
const apiFetch = async (endpoint, options = {}) => {
  try {
    const token = getAuthToken()
    const headers = {
      'Content-Type': 'application/json',
      ...options.headers,
    }

    // Add auth token if available
    if (token) {
      headers['Authorization'] = `Bearer ${token}`
    }

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      headers,
      ...options,
    })

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || 'An error occurred')
    }

    return data
  } catch (error) {
    console.error('API Error:', error)
    throw error
  }
}

// Contact API
export const contactAPI = {
  submit: (formData) =>
    apiFetch('/contact', {
      method: 'POST',
      body: JSON.stringify(formData),
    }),
  getAll: (params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    return apiFetch(`/contact${queryString ? `?${queryString}` : ''}`)
  },
  getById: (id) => apiFetch(`/contact/${id}`),
}

// Projects API
export const projectsAPI = {
  getAll: (params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    return apiFetch(`/projects${queryString ? `?${queryString}` : ''}`)
  },
  getById: (id) => apiFetch(`/projects/${id}`),
  create: (projectData) =>
    apiFetch('/projects', {
      method: 'POST',
      body: JSON.stringify(projectData),
    }),
  update: (id, projectData) =>
    apiFetch(`/projects/${id}`, {
      method: 'PUT',
      body: JSON.stringify(projectData),
    }),
  delete: (id) =>
    apiFetch(`/projects/${id}`, {
      method: 'DELETE',
    }),
}

// Skills API
export const skillsAPI = {
  getAll: (params = {}) => {
    const queryString = new URLSearchParams(params).toString()
    return apiFetch(`/skills${queryString ? `?${queryString}` : ''}`)
  },
  getByCategory: () => apiFetch('/skills/category'),
  getById: (id) => apiFetch(`/skills/${id}`),
  create: (skillData) =>
    apiFetch('/skills', {
      method: 'POST',
      body: JSON.stringify(skillData),
    }),
  update: (id, skillData) =>
    apiFetch(`/skills/${id}`, {
      method: 'PUT',
      body: JSON.stringify(skillData),
    }),
  delete: (id) =>
    apiFetch(`/skills/${id}`, {
      method: 'DELETE',
    }),
}

// Upload API
export const uploadAPI = {
  uploadImage: async (file) => {
    const token = getAuthToken()
    const formData = new FormData()
    formData.append('image', file)

    const response = await fetch(`${API_BASE_URL}/upload`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
      body: formData,
    })

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || 'Upload failed')
    }

    // Return URL (use relative path for proxy in development)
    // In production, you might want to use full URL
    const imageUrl = data.url.startsWith('http') ? data.url : data.url
    return {
      ...data,
      url: imageUrl,
    }
  },
}

// Health check
export const healthCheck = () => apiFetch('/health')

export default apiFetch

