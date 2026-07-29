'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

const s = {
  field: { marginBottom: 20 },
  label: { display: 'block', fontSize: 10, color: '#585858', marginBottom: 6, letterSpacing: '0.15em', textTransform: 'uppercase' },
  input: { width: '100%', padding: '10px 14px', background: 'rgba(200,200,200,0.04)', border: '1px solid rgba(180,180,180,0.10)', borderRadius: 2, color: '#c8c8c8', fontSize: 13, outline: 'none', boxSizing: 'border-box', fontFamily: "'Rajdhani', sans-serif" },
  textarea: { width: '100%', padding: '10px 14px', background: 'rgba(200,200,200,0.04)', border: '1px solid rgba(180,180,180,0.10)', borderRadius: 2, color: '#c8c8c8', fontSize: 13, outline: 'none', resize: 'vertical', minHeight: 80, boxSizing: 'border-box', fontFamily: "'Rajdhani', sans-serif" },
  row: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 },
}

export function StudiotForm({ studio }) {
  const router = useRouter()
  const [saving, setSaving] = useState(false)
  const [msg, setMsg] = useState('')
  const [form, setForm] = useState(studio || {})

  const update = (key, value) => setForm((f) => ({ ...f, [key]: value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    setMsg('')
    try {
      const res = await fetch('/api/admin/studio', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (res.ok) {
        setMsg('Saved successfully')
        router.refresh()
      } else {
        setMsg(`Error: ${data.error}`)
      }
    } catch {
      setMsg('Network error')
    }
    setSaving(false)
  }

  const msgStyle = (isError) => ({
    padding: '10px 14px',
    borderRadius: 2,
    fontSize: 13,
    marginBottom: 16,
    background: isError ? 'rgba(200,60,60,0.08)' : 'rgba(60,200,60,0.08)',
    border: `1px solid ${isError ? 'rgba(200,60,60,0.2)' : 'rgba(60,200,60,0.2)'}`,
    color: isError ? '#c86060' : '#60c860',
  })

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: 700 }}>
      {msg && (
        <div style={msgStyle(msg.startsWith('Error'))}>{msg}</div>
      )}
      <div style={s.row}>
        <div style={s.field}>
          <label style={s.label}>Studio Name</label>
          <input style={s.input} value={form.name || ''} onChange={(e) => update('name', e.target.value)} />
        </div>
        <div style={s.field}>
          <label style={s.label}>Email</label>
          <input style={s.input} value={form.email || ''} onChange={(e) => update('email', e.target.value)} />
        </div>
      </div>
      <div style={s.field}>
        <label style={s.label}>Tagline</label>
        <input style={s.input} value={form.tagline || ''} onChange={(e) => update('tagline', e.target.value)} />
      </div>
      <div style={s.field}>
        <label style={s.label}>Description</label>
        <textarea style={s.textarea} value={form.description || ''} onChange={(e) => update('description', e.target.value)} />
      </div>
      <div style={s.field}>
        <label style={s.label}>Location</label>
        <input style={s.input} value={form.location || ''} onChange={(e) => update('location', e.target.value)} />
      </div>
      <div style={s.row}>
        <div style={s.field}>
          <label style={s.label}>Projects Delivered (stat)</label>
          <input style={s.input} value={form.statsProjectsDelivered || ''} onChange={(e) => update('statsProjectsDelivered', e.target.value)} />
        </div>
        <div style={s.field}>
          <label style={s.label}>Global Clients (stat)</label>
          <input style={s.input} value={form.statsGlobalClients || ''} onChange={(e) => update('statsGlobalClients', e.target.value)} />
        </div>
      </div>
      <div style={s.row}>
        <div style={s.field}>
          <label style={s.label}>Years Experience (stat)</label>
          <input style={s.input} value={form.statsYearsExperience || ''} onChange={(e) => update('statsYearsExperience', e.target.value)} />
        </div>
        <div style={s.field}>
          <label style={s.label}>Copyright Year</label>
          <input style={s.input} type="number" value={form.copyrightYear || ''} onChange={(e) => update('copyrightYear', parseInt(e.target.value) || 0)} />
        </div>
      </div>
      <div style={s.row}>
        <div style={s.field}>
          <label style={s.label}>Showreel Duration</label>
          <input style={s.input} value={form.showreelDuration || ''} onChange={(e) => update('showreelDuration', e.target.value)} />
        </div>
        <div style={s.field}>
          <label style={s.label}>Showreel Label</label>
          <input style={s.input} value={form.showreelLabel || ''} onChange={(e) => update('showreelLabel', e.target.value)} />
        </div>
      </div>
      <div style={s.field}>
        <label style={s.label}>Showreel Video URL</label>
         <input style={s.input} value={form.showreelVideoUrl || ''} onChange={(e) => update('showreelVideoUrl', e.target.value)} placeholder="https://youtube.com/watch?v=... or /shorts/..." />
      </div>
      <button type="submit" disabled={saving} style={{
        padding: '12px 36px',
        background: 'rgba(200,200,200,0.08)',
        color: '#c8c8c8',
        fontFamily: "'Rajdhani', sans-serif",
        fontSize: 13,
        fontWeight: 600,
        letterSpacing: '0.2em',
        textTransform: 'uppercase',
        border: '1px solid rgba(200,200,200,0.2)',
        borderRadius: 2,
        cursor: saving ? 'not-allowed' : 'pointer',
        opacity: saving ? 0.5 : 1,
        transition: 'all 0.3s',
      }}
      onMouseEnter={(e) => { if (!saving) { e.currentTarget.style.background = 'rgba(200,200,200,0.15)'; e.currentTarget.style.borderColor = 'rgba(200,200,200,0.35)' } }}
      onMouseLeave={(e) => { if (!saving) { e.currentTarget.style.background = 'rgba(200,200,200,0.08)'; e.currentTarget.style.borderColor = 'rgba(200,200,200,0.2)' } }}
      >
        {saving ? 'Saving...' : 'Save Changes'}
      </button>
    </form>
  )
}
