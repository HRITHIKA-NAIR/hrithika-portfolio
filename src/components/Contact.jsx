import React, { useState, useRef } from 'react'
import emailjs from '@emailjs/browser'
import { GithubIcon, EmailIcon, LinkedInIcon, LocationIcon } from './Icons'

const SERVICE_ID  = 'service_cu4k20l'
const TEMPLATE_ID = 'template_ms30pd5'
const PUBLIC_KEY  = 'rlLJ2eMY6m_j7UMrz'

export default function Contact() {
  const formRef = useRef(null)
  const [status, setStatus] = useState('idle')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try {
      await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, PUBLIC_KEY)
      setStatus('sent')
      formRef.current.reset()
    } catch (err) {
      console.error('EmailJS error:', err)
      setStatus('error')
    }
  }

  const inputStyle = {
    width: '100%',
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: '10px',
    padding: '14px 18px',
    color: 'var(--text-primary)',
    fontFamily: 'var(--font-body)',
    fontSize: '0.95rem',
    outline: 'none',
    transition: 'border-color 0.2s ease',
    resize: 'none',
  }

  // Reusable row with SVG icon
  const ContactRow = ({ icon, bg, border, label, children }) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
      <div style={{
        width: '44px', height: '44px',
        background: bg,
        border: `1px solid ${border}`,
        borderRadius: '10px',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexShrink: 0,
      }}>
        {icon}
      </div>
      <div>
        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontFamily: 'var(--font-body)', marginBottom: '2px' }}>
          {label}
        </p>
        {children}
      </div>
    </div>
  )

  return (
    <section id="contact" style={{ padding: '100px 5%', background: 'var(--section-alt)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <p className="section-label">Get In Touch</p>
        <h2 className="section-title">Contact.</h2>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '60px', alignItems: 'start',
        }}>

          {/* Left — info */}
          <div>
            <p style={{
              fontFamily: 'var(--font-body)', fontSize: '1rem',
              color: 'var(--text-muted)', lineHeight: 1.8, marginBottom: '40px',
            }}>
              I'm currently open to internship and graduate opportunities.
              Whether you have a question, a project idea, or just want to say hello — my inbox is always open.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

              <ContactRow
                icon={<EmailIcon size={22} />}
                bg="rgba(124,58,237,0.12)" border="var(--border)"
                label="Email"
              >
                <a href="mailto:hrithikanair2003@gmail.com"
                  style={{ fontFamily: 'var(--font-body)', fontSize: '0.9rem', color: 'var(--text-primary)', textDecoration: 'none' }}
                  onMouseEnter={e => e.target.style.color = 'var(--accent)'}
                  onMouseLeave={e => e.target.style.color = 'var(--text-primary)'}>
                  hrithikanair2003@gmail.com
                </a>
              </ContactRow>

              <ContactRow
                icon={<LinkedInIcon size={20} />}
                bg="rgba(6,182,212,0.08)" border="rgba(6,182,212,0.2)"
                label="LinkedIn"
              >
                <a href="https://www.linkedin.com/in/hrithika-deepu-nair-1b81b0290"
                  target="_blank" rel="noopener noreferrer"
                  style={{ fontFamily: 'var(--font-body)', fontSize: '0.9rem', color: 'var(--text-primary)', textDecoration: 'none' }}
                  onMouseEnter={e => e.target.style.color = 'var(--accent-2)'}
                  onMouseLeave={e => e.target.style.color = 'var(--text-primary)'}>
                  linkedin.com/in/hrithika-deepu-nair
                </a>
              </ContactRow>

              <ContactRow
                icon={<GithubIcon size={20} />}
                bg="rgba(124,58,237,0.08)" border="var(--border)"
                label="GitHub"
              >
                <a href="https://github.com/HRITHIKA-NAIR"
                  target="_blank" rel="noopener noreferrer"
                  style={{ fontFamily: 'var(--font-body)', fontSize: '0.9rem', color: 'var(--text-primary)', textDecoration: 'none' }}
                  onMouseEnter={e => e.target.style.color = 'var(--accent)'}
                  onMouseLeave={e => e.target.style.color = 'var(--text-primary)'}>
                  github.com/HRITHIKA-NAIR
                </a>
              </ContactRow>

              <ContactRow
                icon={<LocationIcon size={20} />}
                bg="rgba(6,182,212,0.08)" border="rgba(6,182,212,0.2)"
                label="Location"
              >
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.9rem', color: 'var(--text-primary)' }}>
                  Dubai, UAE
                </p>
              </ContactRow>

            </div>
          </div>

          {/* Right — form */}
          <div style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            borderRadius: '16px', padding: '36px',
          }}>
            <form ref={formRef} onSubmit={handleSubmit}
              style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

              <div>
                <label style={{ display: 'block', fontFamily: 'var(--font-body)', fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '8px', fontWeight: 500 }}>
                  Your Name
                </label>
                <input type="text" name="from_name" required placeholder="What's your name?"
                  style={inputStyle}
                  onFocus={e => e.target.style.borderColor = 'var(--accent)'}
                  onBlur={e => e.target.style.borderColor = 'var(--border)'} />
              </div>

              <div>
                <label style={{ display: 'block', fontFamily: 'var(--font-body)', fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '8px', fontWeight: 500 }}>
                  Your Email
                </label>
                <input type="email" name="from_email" required placeholder="What's your email address?"
                  style={inputStyle}
                  onFocus={e => e.target.style.borderColor = 'var(--accent)'}
                  onBlur={e => e.target.style.borderColor = 'var(--border)'} />
              </div>

              <div>
                <label style={{ display: 'block', fontFamily: 'var(--font-body)', fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '8px', fontWeight: 500 }}>
                  Your Message
                </label>
                <textarea name="message" required placeholder="What would you like to say?"
                  rows={5} style={inputStyle}
                  onFocus={e => e.target.style.borderColor = 'var(--accent)'}
                  onBlur={e => e.target.style.borderColor = 'var(--border)'} />
              </div>

              <button
                type="submit"
                disabled={status === 'sending' || status === 'sent'}
                style={{
                  width: '100%', padding: '14px',
                  background: status === 'sent' ? '#10b981' : status === 'error' ? '#ef4444' : 'var(--accent)',
                  color: 'white', border: 'none', borderRadius: '10px',
                  fontFamily: 'var(--font-body)', fontSize: '0.95rem', fontWeight: 500,
                  cursor: status === 'sending' || status === 'sent' ? 'not-allowed' : 'pointer',
                  transition: 'background 0.2s ease',
                  opacity: status === 'sending' ? 0.75 : 1,
                }}
                onMouseEnter={e => { if (status === 'idle') e.currentTarget.style.background = '#6d28d9' }}
                onMouseLeave={e => { if (status === 'idle') e.currentTarget.style.background = 'var(--accent)' }}
              >
                {status === 'idle'    && 'Send Message'}
                {status === 'sending' && 'Sending…'}
                {status === 'sent'    && '✓ Message Sent!'}
                {status === 'error'   && 'Failed — Try Again'}
              </button>

              {status === 'error' && (
                <p style={{ color: '#f87171', fontSize: '0.82rem', fontFamily: 'var(--font-body)', textAlign: 'center' }}>
                  Something went wrong. Email me directly at hrithikanair2003@gmail.com
                </p>
              )}
              {status === 'sent' && (
                <p style={{ color: '#6ee7b7', fontSize: '0.82rem', fontFamily: 'var(--font-body)', textAlign: 'center' }}>
                  Thank you! I'll get back to you soon.
                </p>
              )}

            </form>
          </div>
        </div>
      </div>
    </section>
  )
}