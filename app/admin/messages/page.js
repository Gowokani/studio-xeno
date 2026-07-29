'use client'

import { useState, useEffect } from 'react'

const s = {
  th: { textAlign: 'left', padding: '10px 12px', borderBottom: '1px solid rgba(180,180,180,0.08)', color: '#787878', fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.15em', fontWeight: 600 },
  td: { padding: '10px 12px', borderBottom: '1px solid rgba(180,180,180,0.05)', fontSize: 13 },
  btn: { padding: '6px 14px', border: '1px solid rgba(180,180,180,0.10)', borderRadius: 2, fontSize: 11, cursor: 'pointer', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', fontFamily: "'Rajdhani', sans-serif", background: 'transparent', transition: 'all 0.3s' },
}

export default function MessagesPage() {
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(true)
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    fetch('/api/admin/ContactSubmission?view=messages')
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data)) setMessages(data)
        setLoading(false)
      })
  }, [])

  const handleDelete = async (id) => {
    if (!confirm('Delete this message?')) return
    const res = await fetch('/api/admin/ContactSubmission', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    })
    if (res.ok) {
      setMessages((prev) => prev.filter((m) => m.id !== id))
      if (selected?.id === id) setSelected(null)
    }
  }

  if (loading) return <p style={{ color: '#787878', fontSize: 13 }}>Loading...</p>

  return (
    <div>
      <h1 style={{ fontSize: 24, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 4 }}>Messages</h1>
      <p style={{ color: '#787878', fontSize: 13, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 24 }}>Contact form submissions</p>

      {selected ? (
        <div>
          <button onClick={() => setSelected(null)} style={{ ...s.btn, color: '#787878', border: 'none', padding: 0, marginBottom: 20, fontSize: 12 }}
            onMouseEnter={(e) => e.currentTarget.style.color = '#c8c8c8'}
            onMouseLeave={(e) => e.currentTarget.style.color = '#787878'}
          >← Back to all messages</button>
          <div style={{ background: 'rgba(200,200,200,0.03)', border: '1px solid rgba(180,180,180,0.08)', borderRadius: 2, padding: 24 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 20 }}>
              <div><div style={{ fontSize: 10, color: '#585858', marginBottom: 4, letterSpacing: '0.15em', textTransform: 'uppercase' }}>Name</div><div style={{ fontSize: 14, color: '#c8c8c8' }}>{selected.name}</div></div>
              <div><div style={{ fontSize: 10, color: '#585858', marginBottom: 4, letterSpacing: '0.15em', textTransform: 'uppercase' }}>Email</div><div style={{ fontSize: 14, color: '#c8c8c8' }}>{selected.email}</div></div>
              <div><div style={{ fontSize: 10, color: '#585858', marginBottom: 4, letterSpacing: '0.15em', textTransform: 'uppercase' }}>Project Type</div><div style={{ fontSize: 14, color: '#c8c8c8' }}>{selected.projectType || '—'}</div></div>
              <div><div style={{ fontSize: 10, color: '#585858', marginBottom: 4, letterSpacing: '0.15em', textTransform: 'uppercase' }}>Budget Range</div><div style={{ fontSize: 14, color: '#c8c8c8' }}>{selected.budgetRange || '—'}</div></div>
              <div><div style={{ fontSize: 10, color: '#585858', marginBottom: 4, letterSpacing: '0.15em', textTransform: 'uppercase' }}>Date</div><div style={{ fontSize: 14, color: '#c8c8c8' }}>{new Date(selected.createdAt).toLocaleDateString()}</div></div>
              <div><div style={{ fontSize: 10, color: '#585858', marginBottom: 4, letterSpacing: '0.15em', textTransform: 'uppercase' }}>Read</div><div style={{ fontSize: 14, color: '#c8c8c8' }}>{selected.read ? 'Yes' : 'No'}</div></div>
            </div>
            <div style={{ fontSize: 10, color: '#585858', marginBottom: 4, letterSpacing: '0.15em', textTransform: 'uppercase' }}>Message</div>
            <div style={{ fontSize: 14, lineHeight: 1.6, color: '#c8c8c8', background: 'rgba(0,0,0,0.3)', padding: 16, borderRadius: 2, whiteSpace: 'pre-wrap' }}>{selected.message}</div>
            <div style={{ marginTop: 20, display: 'flex', gap: 8 }}>
              <button onClick={() => handleDelete(selected.id)} style={{ ...s.btn, color: '#c86060', border: '1px solid rgba(200,60,60,0.2)' }}
                onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(200,60,60,0.08)' }}
                onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent' }}
              >Delete</button>
            </div>
          </div>
        </div>
      ) : messages.length === 0 ? (
        <p style={{ color: '#585858', fontSize: 14 }}>No messages yet.</p>
      ) : (
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead>
              <tr>
                <th style={s.th}>Date</th>
                <th style={s.th}>Name</th>
                <th style={s.th}>Email</th>
                <th style={s.th}>Project</th>
                <th style={s.th}>Action</th>
              </tr>
            </thead>
            <tbody>
              {messages.map((msg) => (
                <tr key={msg.id}>
                  <td style={s.td}>{new Date(msg.createdAt).toLocaleDateString()}</td>
                  <td style={{ ...s.td, fontWeight: msg.read ? 400 : 600 }}>{msg.name}</td>
                  <td style={s.td}>{msg.email}</td>
                  <td style={{ ...s.td, color: '#787878' }}>{msg.projectType || '—'}</td>
                  <td style={s.td}>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button onClick={() => setSelected(msg)} style={{ ...s.btn, color: '#c8c8c8', border: '1px solid rgba(200,200,200,0.15)' }}
                        onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(200,200,200,0.08)' }}
                        onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent' }}
                      >View</button>
                      <button onClick={() => handleDelete(msg.id)} style={{ ...s.btn, color: '#c86060', border: '1px solid rgba(200,60,60,0.2)' }}
                        onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(200,60,60,0.08)' }}
                        onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent' }}
                      >Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
