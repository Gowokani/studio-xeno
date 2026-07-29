'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase-client'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

const bgStyle = {
  minHeight: '100vh',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  background: '#111111',
  backgroundImage: 'radial-gradient(ellipse 70% 55% at 50% 45%, #222222 0%, #181818 40%, #111111 70%, #0a0a0a 100%)',
  color: '#c8c8c8',
  fontFamily: "'Rajdhani', sans-serif",
}

const inputStyle = {
  width: '100%',
  padding: '12px 16px',
  background: 'rgba(200,200,200,0.04)',
  border: '1px solid rgba(180,180,180,0.10)',
  borderRadius: 2,
  color: '#c8c8c8',
  fontSize: 14,
  outline: 'none',
  boxSizing: 'border-box',
  fontFamily: "'Rajdhani', sans-serif",
}

export default function RegisterPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(false)
  const router = useRouter()
  const supabase = createClient()

  const handleRegister = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    const { error } = await supabase.auth.signUp({ email, password })
    if (error) {
      setError(error.message)
      setLoading(false)
    } else {
      setDone(true)
    }
  }

  if (done) {
    return (
      <div style={bgStyle}>
        <div style={{ textAlign: 'center', maxWidth: 400, padding: 32 }}>
          <h1 style={{ fontSize: 24, fontWeight: 600, letterSpacing: '0.06em', marginBottom: 12, textTransform: 'uppercase' }}>Account Created</h1>
          <p style={{ color: '#787878', lineHeight: 1.6, marginBottom: 24 }}>
            Your account has been created. You should receive a confirmation email shortly. Once confirmed, you can sign in.
          </p>
          <Link href="/login" style={{ color: '#c8c8c8', fontSize: 13, letterSpacing: '0.15em', textTransform: 'uppercase', textDecoration: 'underline' }}>Go to Login →</Link>
        </div>
      </div>
    )
  }

  return (
    <div style={bgStyle}>
      <form onSubmit={handleRegister} style={{ width: '100%', maxWidth: 380, padding: 32 }}>
        <h1 style={{ fontSize: 28, fontWeight: 600, letterSpacing: '0.12em', marginBottom: 4, textTransform: 'uppercase' }}>Create Account</h1>
        <p style={{ color: '#787878', marginBottom: 36, fontSize: 13, letterSpacing: '0.15em', textTransform: 'uppercase' }}>Admin Registration</p>
        {error && (
          <div style={{ background: 'rgba(200,60,60,0.08)', border: '1px solid rgba(200,60,60,0.2)', borderRadius: 2, padding: '12px 16px', marginBottom: 16, fontSize: 13, color: '#c86060' }}>
            {error}
          </div>
        )}
        <div style={{ marginBottom: 16 }}>
          <label style={{ display: 'block', fontSize: 11, color: '#787878', marginBottom: 6, letterSpacing: '0.15em', textTransform: 'uppercase' }}>Email</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required style={inputStyle} />
        </div>
        <div style={{ marginBottom: 28 }}>
          <label style={{ display: 'block', fontSize: 11, color: '#787878', marginBottom: 6, letterSpacing: '0.15em', textTransform: 'uppercase' }}>Password</label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Min 6 characters" required minLength={6} style={inputStyle} />
        </div>
        <button type="submit" disabled={loading}
          style={{
            width: '100%',
            padding: '14px 36px',
            background: 'rgba(200,200,200,0.08)',
            color: '#c8c8c8',
            fontFamily: "'Rajdhani', sans-serif",
            fontSize: 13,
            fontWeight: 600,
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            border: '1px solid rgba(200,200,200,0.2)',
            borderRadius: 2,
            cursor: loading ? 'not-allowed' : 'pointer',
            opacity: loading ? 0.5 : 1,
            transition: 'all 0.3s',
          }}
          onMouseEnter={(e) => {
            if (!loading) {
              e.currentTarget.style.background = 'rgba(200,200,200,0.15)'
              e.currentTarget.style.borderColor = 'rgba(200,200,200,0.35)'
            }
          }}
          onMouseLeave={(e) => {
            if (!loading) {
              e.currentTarget.style.background = 'rgba(200,200,200,0.08)'
              e.currentTarget.style.borderColor = 'rgba(200,200,200,0.2)'
            }
          }}
        >
          {loading ? 'Creating account...' : 'Create Account'}
        </button>
        <div style={{ marginTop: 20, textAlign: 'center' }}>
          <Link href="/login" style={{ color: '#787878', fontSize: 12, letterSpacing: '0.1em', textDecoration: 'none' }}>
            Already have an account? <span style={{ color: '#c8c8c8', textDecoration: 'underline' }}>Sign in</span>
          </Link>
        </div>
      </form>
    </div>
  )
}
