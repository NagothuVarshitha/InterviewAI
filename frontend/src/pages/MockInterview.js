import React, {useState} from 'react'
import api from '../api/api'

export default function MockInterview(){
  const [question, setQuestion] = useState('Describe a challenging project you worked on')
  const [answer, setAnswer] = useState('')
  const [feedback, setFeedback] = useState(null)

  const submit = async e => {
    e.preventDefault()
    const res = await api.post('/interview/feedback', { question, answer })
    setFeedback(res.data.feedback)
  }

  return (
    <div>
      <h2>Mock Interview</h2>
      <form onSubmit={submit}>
        <textarea value={question} onChange={e=>setQuestion(e.target.value)} rows={3} />
        <textarea value={answer} onChange={e=>setAnswer(e.target.value)} rows={6} />
        <button type="submit">Get Feedback</button>
      </form>
      {feedback && <div><h3>Feedback</h3><pre>{feedback}</pre></div>}
    </div>
  )
}
