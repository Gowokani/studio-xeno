'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase-client'
import { useRouter } from 'next/navigation'

const s = {
  page: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#111111',
    backgroundImage: 'radial-gradient(ellipse 70% 55% at 50% 45%, #222222 0%, #181818 40%, #111111 70%, #0a0a0a 100%)',
    color: '#c8c8c8',
    fontFamily: "'Rajdhani', sans-serif",
  },
  input: {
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
  },
}

export default function ResetPasswordPage() {
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(false)
  const [ready, setReady] = useState(false)
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const code = params.get('code')
    if (code) {
      supabase.auth.exchangeCodeForSession(code).then(({ error }) => {
        if (error) {
          setError(error.message)
        } else {
          setReady(true)
        }
      })
    } else {
      setError('Invalid or missing reset code.')
    }
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    const { error } = await supabase.auth.updateUser({ password })
    setLoading(false)
    if (error) {
      setError(error.message)
    } else {
      setDone(true)
      setTimeout(() => router.push('/login'), 2000)
    }
  }

  if (done) {
    return (
      <div style={s.page}>
        <div style={{ textAlign: 'center', maxWidth: 400, padding: 32 }}>
          <h1 style={{ fontSize: 24, fontWeight: 600, letterSpacing: '0.06em', marginBottom: 12, textTransform: 'uppercase' }}>Password Updated</h1>
          <p style={{ color: '#787878', lineHeight: 1.6 }}>
            Your password has been successfully updated. Redirecting to login...
          </p>
        </div>
      </div>
    )
  }

  return (
    <div style={s.page}>
      <form onSubmit={handleSubmit} style={{ width: '100%', maxWidth: 380, padding: 32 }}>
        <h1 style={{ fontSize: 28, fontWeight: 600, letterSpacing: '0.12em', marginBottom: 4, textTransform: 'uppercase' }}>Reset Password</h1>
        <p style={{ color: '#787878', marginBottom: 36, fontSize: 13, letterSpacing: '0.15em', textTransform: 'uppercase' }}>Enter your new password</p>
        {error && (
          <div style={{ background: 'rgba(200,60,60,0.08)', border: '1px solid rgba(200,60,60,0.2)', borderRadius: 2, padding: '12px 16px', marginBottom: 16, fontSize: 13, color: '#c86060' }}>
            {error}
          </div>
        )}
        <div style={{ marginBottom: 28 }}>
          <label style={{ display: 'block', fontSize: 11, color: '#787878', marginBottom: 6, letterSpacing: '0.15em', textTransform: 'uppercase' }}>New Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Min 6 characters"
            required
            minLength={6}
            style={s.input}
          />
        </div>
        <button
          type="submit"
          disabled={loading || !ready}
          style={{
            width: '100%',
            padding: '14px 36px',
            background: loading || !ready ? 'rgba(200,200,200,0.03)' : 'rgba(200,200,200,0.08)',
            color: '#c8c8c8',
            fontFamily: "'Rajdhani', sans-serif",
            fontSize: 13,
            fontWeight: 600,
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            border: '1px solid rgba(200,200,200,0.2)',
            borderRadius: 2,
            cursor: loading || !ready ? 'not-allowed' : 'pointer',
            opacity: loading || !ready ? 0.5 : 1,
            transition: 'all 0.3s',
          }}
          onMouseEnter={(e) => {
            if (!loading && ready) {
              e.currentTarget.style.background = 'rgba(200,200,200,0.15)'
              e.currentTarget.style.borderColor = 'rgba(200,200,200,0.35)'
            }
          }}
          onMouseLeave={(e) => {
            if (!loading && ready) {
              e.currentTarget.style.background = 'rgba(200,200,200,0.08)'
              e.currentTarget.style.borderColor = 'rgba(200,200,200,0.2)'
            }
          }}
        >
          {!ready ? 'Verifying...' : loading ? 'Updating...' : 'Update Password'}
        </button>
      </form>
    </div>
  )
}
