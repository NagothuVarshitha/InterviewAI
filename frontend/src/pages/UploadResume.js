import React, { useState } from 'react'
import { uploadResume } from '../services/resumeService'
import Alert from '../components/Alert'

/**
 * UploadResume Page - Modern Resume Upload Experience
 * 
 * Design Pattern:
 * - Upload area with drag/drop style card
 * - Clear success/error messaging
 * - Preview of extracted text
 * 
 * Interview Point: Shows file uploads with user-friendly UI
 */

export default function UploadResume() {
  const [file, setFile] = useState(null)
  const [result, setResult] = useState(null)
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState('')
  const [loading, setLoading] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    if (!file) {
      setMessage('Please select a PDF file.')
      setMessageType('error')
      return
    }

    const formData = new FormData()
    formData.append('file', file)
    setMessage('')
    setMessageType('')
    setLoading(true)

    try {
      const response = await uploadResume(formData)
      setResult(response.data)
      setMessage('Resume uploaded successfully!')
      setMessageType('success')
      setFile(null)
    } catch (err) {
      const errorMsg = err.response?.data?.detail || 'Upload failed. Please try again.'
      setMessage(errorMsg)
      setMessageType('error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="page-wrapper">
      <div className="container">
        <div className="card slide-up">
          <div className="card-header">
            <h2 className="card-title">Upload your resume</h2>
            <p className="card-description">
              Convert your PDF resume into AI-tailored interview questions.
            </p>
          </div>

          {message && <Alert type={messageType}>{message}</Alert>}

          <form onSubmit={submit}>
            <label htmlFor="resume-upload" className="upload-area">
              <div className="upload-icon">📄</div>
              <div className="upload-text">
                {file ? file.name : 'Select or drag a PDF file here'}
              </div>
              <div className="upload-subtext">Supports PDF uploads only</div>
            </label>
            <input
              id="resume-upload"
              className="file-input"
              type="file"
              accept="application/pdf"
              onChange={(e) => setFile(e.target.files[0])}
              disabled={loading}
            />

            <button
              type="submit"
              className={`btn btn-primary btn-block ${loading ? 'btn-loading' : ''}`}
              disabled={loading || !file}
            >
              {loading ? 'Uploading...' : 'Upload Resume'}
            </button>
          </form>
        </div>

        {result && (
          <div className="card slide-up mt-2xl">
            <div className="card-header">
              <h3 className="card-title">Upload Result</h3>
            </div>
            <div className="mb-lg">
              <p className="text-muted">Filename</p>
              <strong>{result.filename}</strong>
            </div>
            <div>
              <p className="text-muted">Extracted Text Preview</p>
              <pre className="code-block">
                {result.extracted_text?.substring(0, 500) || 'No text extracted'}...
              </pre>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
