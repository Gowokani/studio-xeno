'use client'

import { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'

const s = {
  table: { width: '100%', borderCollapse: 'collapse', fontSize: 13 },
  th: { textAlign: 'left', padding: '10px 12px', borderBottom: '1px solid rgba(180,180,180,0.08)', color: '#787878', fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.15em', fontWeight: 600 },
  td: { padding: '10px 12px', borderBottom: '1px solid rgba(180,180,180,0.05)', verticalAlign: 'top' },
  input: { width: '100%', padding: '8px 10px', background: 'rgba(200,200,200,0.04)', border: '1px solid rgba(180,180,180,0.10)', borderRadius: 2, color: '#c8c8c8', fontSize: 12, outline: 'none', boxSizing: 'border-box', fontFamily: "'Rajdhani', sans-serif" },
  textarea: { width: '100%', padding: '8px 10px', background: 'rgba(200,200,200,0.04)', border: '1px solid rgba(180,180,180,0.10)', borderRadius: 2, color: '#c8c8c8', fontSize: 12, outline: 'none', resize: 'vertical', minHeight: 60, boxSizing: 'border-box', fontFamily: "'Rajdhani', sans-serif" },
  btn: { padding: '6px 14px', border: '1px solid rgba(180,180,180,0.10)', borderRadius: 2, fontSize: 11, cursor: 'pointer', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', fontFamily: "'Rajdhani', sans-serif", background: 'transparent', transition: 'all 0.3s' },
  select: { padding: '8px 10px', background: 'rgba(200,200,200,0.04)', border: '1px solid rgba(180,180,180,0.10)', borderRadius: 2, color: '#c8c8c8', fontSize: 12, outline: 'none', fontFamily: "'Rajdhani', sans-serif" },
}

export default function AdminTable({ table, columns, title, description }) {
  const router = useRouter()
  const [data, setData] = useState([])
  const [editing, setEditing] = useState(null)
  const [newItem, setNewItem] = useState(false)
  const [form, setForm] = useState({})
  const [loading, setLoading] = useState(true)

  const fetchData = useCallback(async () => {
    try {
      const res = await fetch(`/api/admin/${table}`)
      const json = await res.json()
      if (Array.isArray(json)) {
        setData(json)
      } else {
        console.error('API error:', json)
        setData([])
      }
    } catch (e) {
      console.error('Fetch error:', e)
      setData([])
    }
    setLoading(false)
  }, [table])

  useEffect(() => { fetchData() }, [fetchData])

  const update = (key, value) => setForm((f) => ({ ...f, [key]: value }))

  const startEdit = (item) => {
    setForm({ ...item })
    setEditing(item.id)
    setNewItem(false)
  }

  const startNew = () => {
    const defaults = {}
    columns.forEach((c) => {
      if (c.type === 'boolean') defaults[c.key] = false
      else if (c.key === 'sortOrder') defaults[c.key] = data.length + 1
      else if (c.key === 'studioId') defaults[c.key] = 1
      else defaults[c.key] = ''
    })
    setForm(defaults)
    setNewItem(true)
    setEditing(null)
  }

  const save = async (id) => {
    const method = id ? 'PUT' : 'POST'
    const res = await fetch(`/api/admin/${table}`, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(id ? { id, ...form } : form),
    })
    if (res.ok) {
      setEditing(null)
      setNewItem(false)
      fetchData()
    }
  }

  const remove = async (id) => {
    if (!confirm('Delete this item?')) return
    await fetch(`/api/admin/${table}`, {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    })
    fetchData()
  }

  const renderField = (col, value) => {
    if (col.type === 'textarea') {
      return <textarea style={s.textarea} value={value || ''} onChange={(e) => update(col.key, e.target.value)} />
    }
    if (col.type === 'boolean') {
      return (
        <select style={s.select} value={value ? 'true' : 'false'} onChange={(e) => update(col.key, e.target.value === 'true')}>
          <option value="false">No</option>
          <option value="true">Yes</option>
        </select>
      )
    }
    if (col.type === 'json') {
      return <textarea style={s.textarea} value={typeof value === 'string' ? value : JSON.stringify(value, null, 2) || ''} onChange={(e) => update(col.key, e.target.value)} />
    }
    if (col.type === 'number') {
      return <input style={s.input} type="number" value={value ?? ''} onChange={(e) => update(col.key, e.target.value === '' ? null : Number(e.target.value))} />
    }
    return <input style={s.input} value={value || ''} onChange={(e) => update(col.key, e.target.value)} />
  }

  const displayValue = (col, value) => {
    if (col.type === 'json' && value) {
      try { return JSON.parse(value).join(', ') } catch { return String(value).slice(0, 60) }
    }
    if (col.type === 'boolean') return value ? 'Yes' : 'No'
    if (typeof value === 'string') return value.length > 50 ? value.slice(0, 50) + '…' : value
    return value ?? ''
  }

  if (loading) return <p style={{ color: '#787878', fontSize: 13 }}>Loading...</p>

  const visibleColumns = columns.filter((c) => c.show !== false)

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 4 }}>{title}</h1>
          {description && <p style={{ color: '#787878', fontSize: 13, letterSpacing: '0.1em', textTransform: 'uppercase' }}>{description}</p>}
        </div>
        <button onClick={startNew} style={{ ...s.btn, background: 'rgba(200,200,200,0.08)', color: '#c8c8c8', border: '1px solid rgba(200,200,200,0.2)' }}
          onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(200,200,200,0.15)'; e.currentTarget.style.borderColor = 'rgba(200,200,200,0.35)' }}
          onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(200,200,200,0.08)'; e.currentTarget.style.borderColor = 'rgba(200,200,200,0.2)' }}
        >
          + Add New
        </button>
      </div>

      {newItem && (
        <div style={{ background: 'rgba(200,200,200,0.03)', border: '1px solid rgba(180,180,180,0.10)', borderRadius: 2, padding: 20, marginBottom: 24 }}>
          <h3 style={{ fontSize: 13, marginBottom: 16, color: '#787878', letterSpacing: '0.1em', textTransform: 'uppercase' }}>New Item</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 12 }}>
            {columns.map((col) => (
              <div key={col.key}>
                <label style={{ display: 'block', fontSize: 10, color: '#585858', marginBottom: 4, letterSpacing: '0.15em', textTransform: 'uppercase' }}>{col.label}</label>
                {renderField(col, form[col.key])}
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
            <button onClick={() => save(null)} style={{ ...s.btn, background: 'rgba(200,200,200,0.08)', color: '#c8c8c8', border: '1px solid rgba(200,200,200,0.2)' }}
              onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(200,200,200,0.15)'; e.currentTarget.style.borderColor = 'rgba(200,200,200,0.35)' }}
              onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(200,200,200,0.08)'; e.currentTarget.style.borderColor = 'rgba(200,200,200,0.2)' }}
            >Save</button>
            <button onClick={() => setNewItem(false)} style={{ ...s.btn, color: '#787878', border: '1px solid rgba(180,180,180,0.10)' }}
              onMouseEnter={(e) => { e.currentTarget.style.color = '#c8c8c8'; e.currentTarget.style.borderColor = 'rgba(200,200,200,0.25)' }}
              onMouseLeave={(e) => { e.currentTarget.style.color = '#787878'; e.currentTarget.style.borderColor = 'rgba(180,180,180,0.10)' }}
            >Cancel</button>
          </div>
        </div>
      )}

      {data.length === 0 ? (
        <p style={{ color: '#585858', fontSize: 14 }}>No items yet. Click &quot;+ Add New&quot; to create one.</p>
      ) : (
        <div style={{ overflowX: 'auto' }}>
          <table style={s.table}>
            <thead>
              <tr>
                {visibleColumns.map((col) => <th key={col.key} style={s.th}>{col.label}</th>)}
                <th style={s.th}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {data.map((item) => (
                <tr key={item.id}>
                  {editing === item.id ? (
                    <>
                      {visibleColumns.map((col) => (
                        <td key={col.key} style={s.td}>{renderField(col, form[col.key])}</td>
                      ))}
                      <td style={s.td}>
                        <div style={{ display: 'flex', gap: 6 }}>
                          <button onClick={() => save(item.id)} style={{ ...s.btn, background: 'rgba(200,200,200,0.08)', color: '#c8c8c8', border: '1px solid rgba(200,200,200,0.2)' }}
                            onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(200,200,200,0.15)'; e.currentTarget.style.borderColor = 'rgba(200,200,200,0.35)' }}
                            onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(200,200,200,0.08)'; e.currentTarget.style.borderColor = 'rgba(200,200,200,0.2)' }}
                          >Save</button>
                          <button onClick={() => setEditing(null)} style={{ ...s.btn, color: '#787878', border: '1px solid rgba(180,180,180,0.10)' }}
                            onMouseEnter={(e) => { e.currentTarget.style.color = '#c8c8c8'; e.currentTarget.style.borderColor = 'rgba(200,200,200,0.25)' }}
                            onMouseLeave={(e) => { e.currentTarget.style.color = '#787878'; e.currentTarget.style.borderColor = 'rgba(180,180,180,0.10)' }}
                          >Cancel</button>
                        </div>
                      </td>
                    </>
                  ) : (
                    <>
                      {visibleColumns.map((col) => (
                        <td key={col.key} style={s.td}>{displayValue(col, item[col.key])}</td>
                      ))}
                      <td style={s.td}>
                        <div style={{ display: 'flex', gap: 6 }}>
                          <button onClick={() => startEdit(item)} style={{ ...s.btn, color: '#c8c8c8', border: '1px solid rgba(200,200,200,0.15)' }}
                            onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(200,200,200,0.08)' }}
                            onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent' }}
                          >Edit</button>
                          <button onClick={() => remove(item.id)} style={{ ...s.btn, color: '#c86060', border: '1px solid rgba(200,60,60,0.2)' }}
                            onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(200,60,60,0.08)' }}
                            onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent' }}
                          >Delete</button>
                        </div>
                      </td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
