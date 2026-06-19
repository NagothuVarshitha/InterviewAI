import api from './api'

/**
 * Upload resume PDF file
 * POST /api/resumes/upload
 * Expected: multipart/form-data with file
 * Returns: { filename, extracted_text }
 */
export function uploadResume(formData) {
  return api.post('/api/resumes/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  })
}
