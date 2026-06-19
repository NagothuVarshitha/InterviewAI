import React from 'react'

/**
 * Dashboard Page - Modern AI SaaS Summary
 * 
 * Design Pattern:
 * - Summary cards for key actions
 * - Clean information hierarchy
 * - Easy-to-scan metrics for practice sessions
 * 
 * Interview Point: Demonstrates simple dashboard layout with cards
 */

export default function Dashboard() {
  return (
    <div className="page-wrapper">
      <div className="container">
        <section className="dashboard-header slide-up">
          <h2 className="dashboard-title">Your AI Interview Dashboard</h2>
          <p className="text-muted">
            Review your practice progress, upload new resumes, and start AI-generated mock interviews.
          </p>
        </section>

        <section className="dashboard-grid">
          <div className="dashboard-card">
            <div className="dashboard-card-icon">📝</div>
            <div className="dashboard-card-title">Resumes Uploaded</div>
            <div className="dashboard-card-stat">3</div>
            <p className="text-muted">Track how many resume versions you have analyzed.</p>
          </div>

          <div className="dashboard-card">
            <div className="dashboard-card-icon">🎯</div>
            <div className="dashboard-card-title">Practice Sessions</div>
            <div className="dashboard-card-stat">7</div>
            <p className="text-muted">See how many interview simulations you completed.</p>
          </div>

          <div className="dashboard-card">
            <div className="dashboard-card-icon">💡</div>
            <div className="dashboard-card-title">Top Skill Focus</div>
            <div className="dashboard-card-stat">Technical</div>
            <p className="text-muted">AI recommendations based on your recent practice.</p>
          </div>

          <div className="dashboard-card">
            <div className="dashboard-card-icon">📈</div>
            <div className="dashboard-card-title">Confidence Score</div>
            <div className="dashboard-card-stat">85%</div>
            <p className="text-muted">An example metric to motivate interview practice.</p>
          </div>
        </section>

        <section className="features-grid">
          <div className="feature-card slide-up">
            <div className="feature-icon">🚀</div>
            <h3 className="feature-title">Jump into a mock interview</h3>
            <p className="feature-description">
              Practice technical and behavioral questions with AI-generated prompts.
            </p>
          </div>

          <div className="feature-card slide-up">
            <div className="feature-icon">📄</div>
            <h3 className="feature-title">Update your resume</h3>
            <p className="feature-description">
              Upload the latest resume version, then get tailored interview questions.
            </p>
          </div>
        </section>
      </div>
    </div>
  )
}
