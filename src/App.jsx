import React, { useState } from 'react'
import axios from 'axios'
import './App.css'

// N8N Webhook URL (Deployed)
const N8N_WEBHOOK_URL = 'https://gmavitynnovations.app.n8n.cloud/webhook/mapleads'

function App() {
  const [prompt, setPrompt] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!prompt.trim()) {
      setError('Please enter a search query')
      return
    }

    setLoading(true)
    setError('')
    setSuccess('')

    try {
      // Call N8N webhook
      const response = await axios.post(N8N_WEBHOOK_URL,
        { prompt: prompt },
        {
          responseType: 'blob', // Important for CSV download
          timeout: 120000 // 2 minutes timeout
        }
      )

      // Create download link
      const url = window.URL.createObjectURL(new Blob([response.data]))
      const link = document.createElement('a')
      link.href = url
      link.setAttribute('download', `leads_${Date.now()}.csv`)
      document.body.appendChild(link)
      link.click()
      link.remove()

      setSuccess('✅ CSV downloaded successfully!')
      setPrompt('') // Clear input
    } catch (err) {
      console.error('Error:', err)
      setError('❌ Failed to generate leads. Ensure N8N workflow is active.')
    } finally {
      setLoading(false)
    }
  }

  const setExamplePrompt = (text) => {
    setPrompt(text)
  }

  return (
    <div className="app">
      <div className="container">
        <h1 className="title">🗺️ MapLeads Generator</h1>
        <p className="subtitle">Generate business leads from any location worldwide</p>

        <form onSubmit={handleSubmit} className="form">
          <div className="form-group">
            <label htmlFor="prompt">Enter your search query:</label>
            <input
              type="text"
              id="prompt"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder='e.g. "restaurants in Lahore" or "all businesses in B-17 Islamabad"'
              required
              className="input"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="button"
          >
            {loading ? '⏳ Generating...' : '🔍 Generate Leads'}
          </button>
        </form>

        {error && (
          <div className="error">
            {error}
          </div>
        )}

        {success && (
          <div className="success">
            {success}
          </div>
        )}

        {loading && (
          <div className="loading-info">
            <div className="spinner"></div>
            <p>Searching businesses... This may take 30-60 seconds</p>
          </div>
        )}

        <div className="examples">
          <h3>💡 Example Queries:</h3>
          <div className="example-chips">
            <button type="button" onClick={() => setExamplePrompt('restaurants in Lahore')} className="chip">
              Restaurants in Lahore
            </button>
            <button type="button" onClick={() => setExamplePrompt('hotels in Dubai')} className="chip">
              Hotels in Dubai
            </button>
            <button type="button" onClick={() => setExamplePrompt('all businesses in B-17 Islamabad')} className="chip">
              All businesses in B-17
            </button>
            <button type="button" onClick={() => setExamplePrompt('gyms in Karachi')} className="chip">
              Gyms in Karachi
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
