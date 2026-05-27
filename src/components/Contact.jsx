import React, { useState } from 'react'

// ─────────────────────────────────────────────────────────────
// Import your white icons from src/assets/icons/
// ─────────────────────────────────────────────────────────────
import emailIcon    from '../assets/icons/email.png'
import linkIcon     from '../assets/icons/link.png'
import githubIcon   from '../assets/icons/github.png'
import locationIcon from '../assets/icons/location.png'

// ─────────────────────────────────────────────────────────────
// EmailJS setup — fill these in after creating your account
// at https://www.emailjs.com
// ─────────────────────────────────────────────────────────────
const EMAILJS_SERVICE_ID  = 'YOUR_SERVICE_ID'   // 📌
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID'  // 📌
const EMAILJS_PUBLIC_KEY  = 'YOUR_PUBLIC_KEY'   // 📌

export default function Contact() {
  const [form, setForm]     = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) return
    setStatus('sending')
    try {
      const { default: emailjs } = await import('emailjs-com')
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        { from_name: form.name, from_email: form.email, message: form.message },
        EMAILJS_PUBLIC_KEY
      )
      setStatus('sent')
      setForm({ name: '', email: '', message: '' })
    } catch (err) {
      console.error(err)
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

  // Reusable contact row
  const ContactRow = ({ icon, iconAlt, bg, border, label, children }) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
      <div style={{
        width: '44px', height: '44px',
        background: bg,
        border: `1px solid ${border}`,
        borderRadius: '10px',
        display: 'flex', alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
      }}>
        <img src={icon} alt={iconAlt} style={{ width: '22px', height: '22px', objectFit: 'contain' }} />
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
    <section id="contact" style={{ padding: '100px 5%', background: 'rgba(255,255,255,0.01)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <p className="section-label">Get In Touch</p>
        <h2 className="section-title">Contact.</h2>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '60px',
          alignItems: 'start',
        }}>

          {/* ── Left — info ── */}
          <div>
            <p style={{
              fontFamily: 'var(--font-body)',
              fontSize: '1rem',
              color: 'var(--text-muted)',
              lineHeight: 1.8,
              marginBottom: '40px',
            }}>
              I'm currently open to internship and graduate opportunities.
              Whether you have a question, a project idea, or just want to say hello — my inbox is always open.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

              <ContactRow
                icon={emailIcon} iconAlt="email"
                bg="rgba(124,58,237,0.15)" border="var(--border)"
                label="Email"
              >
                <a
                  href="mailto:hrithikanair2003@gmail.com"
                  style={{ fontFamily: 'var(--font-body)', fontSize: '0.9rem', color: 'var(--text-primary)', textDecoration: 'none' }}
                  onMouseEnter={e => e.target.style.color = 'var(--accent)'}
                  onMouseLeave={e => e.target.style.color = 'var(--text-primary)'}
                >
                  hrithikanair2003@gmail.com
                </a>
              </ContactRow>

              <ContactRow
                icon={linkIcon} iconAlt="linkedin"
                bg="rgba(6,182,212,0.1)" border="rgba(6,182,212,0.2)"
                label="LinkedIn"
              >
                <a
                  href="https://www.linkedin.com/in/hrithika-deepu-nair-1b81b0290"
                  target="_blank" rel="noopener noreferrer"
                  style={{ fontFamily: 'var(--font-body)', fontSize: '0.9rem', color: 'var(--text-primary)', textDecoration: 'none' }}
                  onMouseEnter={e => e.target.style.color = 'var(--accent-2)'}
                  onMouseLeave={e => e.target.style.color = 'var(--text-primary)'}
                >
                  linkedin.com/in/hrithika-deepu-nair
                </a>
              </ContactRow>

              <ContactRow
                icon={githubIcon} iconAlt="github"
                bg="rgba(124,58,237,0.1)" border="var(--border)"
                label="GitHub"
              >
                <a
                  href="https://github.com/HRITHIKA-NAIR"
                  target="_blank" rel="noopener noreferrer"
                  style={{ fontFamily: 'var(--font-body)', fontSize: '0.9rem', color: 'var(--text-primary)', textDecoration: 'none' }}
                  onMouseEnter={e => e.target.style.color = 'var(--accent)'}
                  onMouseLeave={e => e.target.style.color = 'var(--text-primary)'}
                >
                  github.com/HRITHIKA-NAIR
                </a>
              </ContactRow>

              <ContactRow
                icon={locationIcon} iconAlt="location"
                bg="rgba(6,182,212,0.1)" border="rgba(6,182,212,0.2)"
                label="Location"
              >
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.9rem', color: 'var(--text-primary)' }}>
                  Dubai, UAE
                </p>
              </ContactRow>

            </div>
          </div>

          {/* ── Right — form ── */}
          <div style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            borderRadius: '16px',
            padding: '36px',
          }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

              <div>
                <label style={{ display: 'block', fontFamily: 'var(--font-body)', fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '8px', fontWeight: 500 }}>
                  Your Name
                </label>
                <input
                  type="text" name="name" value={form.name} onChange={handleChange}
                  placeholder="What's your name?" style={inputStyle}
                  onFocus={e => e.target.style.borderColor = 'var(--accent)'}
                  onBlur={e => e.target.style.borderColor = 'var(--border)'}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontFamily: 'var(--font-body)', fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '8px', fontWeight: 500 }}>
                  Your Email
                </label>
                <input
                  type="email" name="email" value={form.email} onChange={handleChange}
                  placeholder="What's your email address?" style={inputStyle}
                  onFocus={e => e.target.style.borderColor = 'var(--accent)'}
                  onBlur={e => e.target.style.borderColor = 'var(--border)'}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontFamily: 'var(--font-body)', fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '8px', fontWeight: 500 }}>
                  Your Message
                </label>
                <textarea
                  name="message" value={form.message} onChange={handleChange}
                  placeholder="What would you like to say?" rows={5} style={inputStyle}
                  onFocus={e => e.target.style.borderColor = 'var(--accent)'}
                  onBlur={e => e.target.style.borderColor = 'var(--border)'}
                />
              </div>

              <button
                onClick={handleSubmit}
                disabled={status === 'sending' || status === 'sent'}
                style={{
                  width: '100%', padding: '14px',
                  background: status === 'sent' ? '#10b981' : 'var(--accent)',
                  color: 'white', border: 'none', borderRadius: '10px',
                  fontFamily: 'var(--font-body)', fontSize: '0.95rem', fontWeight: 500,
                  cursor: status === 'sending' || status === 'sent' ? 'not-allowed' : 'pointer',
                  transition: 'background 0.2s ease',
                  opacity: status === 'sending' ? 0.75 : 1,
                }}
                onMouseEnter={e => { if (status === 'idle') e.target.style.background = '#6d28d9' }}
                onMouseLeave={e => { if (status === 'idle') e.target.style.background = 'var(--accent)' }}
              >
                {status === 'idle'    && 'Send Message'}
                {status === 'sending' && 'Sending...'}
                {status === 'sent'    && '✓ Message Sent!'}
                {status === 'error'   && 'Error — Try Again'}
              </button>

              {status === 'error' && (
                <p style={{ color: '#f87171', fontSize: '0.82rem', fontFamily: 'var(--font-body)', textAlign: 'center' }}>
                  Something went wrong. Please email me directly at hrithikanair2003@gmail.com
                </p>
              )}

            </div>
          </div>
        </div>
      </div>
    </section>
  )
}