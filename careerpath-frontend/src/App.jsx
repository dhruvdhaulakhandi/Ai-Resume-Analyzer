
import { useState } from 'react'
import axios from 'axios'
import './App.css'

function App() {
  const [file, setFile] = useState(null)
  const [skillGaps, setSkillGaps] = useState('')
  const [roadmap, setRoadmap] = useState('')
  const [loading, setLoading] = useState(false)

  const handleFileChange = (e) => {
    setFile(e.target.files[0])
  }

  const handleUpload = async () => {
    if (!file) {
      alert('Please select a resume file first')
      return
    }

    setLoading(true)
    const formData = new FormData()
    formData.append('file', file)

    try {
      const response = await axios.post('https://careerpath-ai-backend-801v.onrender.com/upload-resume', formData)
      setSkillGaps(response.data.skill_gap_analysis)
    } catch (error) {
      alert('Error uploading resume')
      console.error(error)
    }
    setLoading(false)
  }

  const handleGenerateRoadmap = async () => {
    setLoading(true)
    try {
      const response = await axios.post(
          `https://careerpath-ai-backend-801v.onrender.com/generate-roadmap?skill_gaps=${encodeURIComponent(skillGaps)}`
      )
      setRoadmap(response.data.roadmap)
    } catch (error) {
      alert('Error generating roadmap')
      console.error(error)
    }
    setLoading(false)
  }

  return (
      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px', fontFamily: 'Arial' }}>
        <h1>CareerPath AI</h1>
        <p>Upload your resume to get skill-gap analysis and a personalized learning roadmap</p>

        <input type="file" accept=".pdf" onChange={handleFileChange} />
        <button onClick={handleUpload} disabled={loading} style={{ marginLeft: '10px' }}>
          {loading ? 'Analyzing...' : 'Analyze Resume'}
        </button>

        {skillGaps && (
            <div style={{ marginTop: '20px' }}>
              <h2>Skill Gap Analysis</h2>
              <pre style={{ whiteSpace: 'pre-wrap' }}>{skillGaps}</pre>
              <button onClick={handleGenerateRoadmap} disabled={loading}>
                {loading ? 'Generating...' : 'Generate Roadmap'}
              </button>
            </div>
        )}

        {roadmap && (
            <div style={{ marginTop: '20px' }}>
              <h2>Your Learning Roadmap</h2>
              <pre style={{ whiteSpace: 'pre-wrap' }}>{roadmap}</pre>
            </div>
        )}
      </div>
  )
}

export default App