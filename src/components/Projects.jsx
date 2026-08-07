import React from 'react'
import ProjectCard from './ProjectCard'
import { projects } from '../data/projects'

export default function Projects() {
  return (
    <section id="projects" style={{ padding: '100px 5%', background: 'var(--section-alt)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <p className="section-label">What I've Built</p>
        <h2 className="section-title">Academic Projects.</h2>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
          gap: '24px',
        }}>
          {projects.map((project, index) => (
            // index passed so badge alternates purple / cyan per card
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '56px' }}>
          <p style={{
            fontFamily: 'var(--font-body)',
            color: 'var(--text-muted)',
            marginBottom: '16px', fontSize: '0.95rem',
          }}>
            Want to see more of my code?
          </p>
          <a
            href="https://github.com/HRITHIKA-NAIR"
            target="_blank" rel="noopener noreferrer"
            className="btn btn-outline"
          >
            View GitHub Profile ↗
          </a>
        </div>
      </div>
    </section>
  )
}