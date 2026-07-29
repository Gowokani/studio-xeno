'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const sidebarLinks = [
  { label: 'Dashboard', href: '/admin', icon: '◈' },
  { label: 'Studio Settings', href: '/admin/studio', icon: '⚙' },
  { label: 'Services', href: '/admin/services', icon: '◆' },
  { label: 'Portfolio', href: '/admin/portfolio', icon: '▣' },
  { label: 'Process Steps', href: '/admin/process', icon: '◎' },
  { label: 'Strengths', href: '/admin/strengths', icon: '✦' },
  { label: 'Testimonials', href: '/admin/testimonials', icon: '★' },
  { label: 'Clients', href: '/admin/clients', icon: '◈' },
  { label: 'Navigation Links', href: '/admin/navigation', icon: '⊞' },
  { label: 'Social Links', href: '/admin/social', icon: '⊡' },
  { label: 'Messages', href: '/admin/messages', icon: '✉' },
]

const linkStyle = (isActive) => ({
  display: 'flex', alignItems: 'center', gap: 10, padding: '9px 20px',
  color: isActive ? '#c8c8c8' : '#686868', textDecoration: 'none', fontSize: 13,
  borderLeft: isActive ? '2px solid #909090' : '2px solid transparent',
  background: isActive ? 'rgba(200,200,200,0.05)' : 'transparent',
  letterSpacing: '0.05em',
  transition: 'all 0.2s',
})

export default function AdminLayout({ children }) {
  const pathname = usePathname()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div style={{ minHeight: '100vh', background: '#111111', backgroundImage: 'radial-gradient(ellipse 70% 55% at 50% 45%, #222222 0%, #181818 40%, #111111 70%, #0a0a0a 100%)', color: '#c8c8c8', fontFamily: "'Rajdhani', sans-serif" }}>
      <style>{`
        @media (min-width: 769px) {
          .admin-layout { display: flex; }
          .admin-sidebar { width: 240px; display: flex !important; flex-direction: column; position: relative !important; }
          .admin-mobile-header { display: none !important; }
          .admin-overlay { display: none !important; }
        }
        @media (max-width: 768px) {
          .admin-layout { display: block; }
          .admin-mobile-header { display: flex !important; }
          .admin-sidebar { position: fixed; top: 0; left: 0; height: 100vh; z-index: 100; transform: translateX(-100%); transition: transform 0.3s ease; width: 260px; display: flex !important; flex-direction: column; overflow-y: auto; }
          .admin-sidebar.open { transform: translateX(0); }
          .admin-sidebar.open .admin-sidebar-close { display: flex !important; }
          .admin-main { padding: 16px !important; padding-top: 68px !important; }
          .admin-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.6); z-index: 99; opacity: 0; pointer-events: none; transition: opacity 0.3s ease; }
          .admin-overlay.open { opacity: 1; pointer-events: auto; }
        }
      `}</style>

      <div className="admin-layout">
        <div className="admin-mobile-header" style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 90,
          height: 52,
          display: 'none', alignItems: 'center',
          background: 'rgba(17,17,17,0.95)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(180,180,180,0.08)',
          padding: '0 16px',
        }}>
          <button
            onClick={() => setSidebarOpen(true)}
            style={{
              background: 'none', border: 'none', color: '#c8c8c8',
              fontSize: 22, cursor: 'pointer', padding: '4px 8px 4px 0',
              fontFamily: "'Rajdhani', sans-serif",
            }}
          >
            ☰
          </button>
          <span style={{ fontSize: 14, fontWeight: 600, letterSpacing: '0.12em' }}>STUDIO XENO</span>
        </div>

        <div
          className={`admin-overlay ${sidebarOpen ? 'open' : ''}`}
          onClick={() => setSidebarOpen(false)}
        />

        <aside className={`admin-sidebar ${sidebarOpen ? 'open' : ''}`} style={{ width: 240, background: '#0a0a0a', borderRight: '1px solid rgba(180,180,180,0.08)', padding: '24px 0', flexShrink: 0 }}>
          <div style={{ padding: '0 20px 20px', borderBottom: '1px solid rgba(180,180,180,0.08)', marginBottom: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <Link href="/" style={{ fontSize: 15, fontWeight: 600, letterSpacing: '0.12em', textDecoration: 'none', color: '#c8c8c8', textTransform: 'uppercase' }}>STUDIO XENO</Link>
                <div style={{ fontSize: 10, color: '#585858', marginTop: 4, letterSpacing: '0.15em', textTransform: 'uppercase' }}>Admin Dashboard</div>
              </div>
              <button
                className="admin-sidebar-close"
                onClick={() => setSidebarOpen(false)}
                style={{
                  background: 'rgba(200,200,200,0.08)',
                  border: '1px solid rgba(180,180,180,0.15)',
                  borderRadius: 2,
                  color: '#c8c8c8',
                  fontSize: 16,
                  width: 30, height: 30,
                  display: 'none', alignItems: 'center', justifyContent: 'center',
                  cursor: 'pointer',
                  fontFamily: "'Rajdhani', sans-serif",
                  flexShrink: 0,
                  marginTop: 2,
                }}
              >
                ✕
              </button>
            </div>
          </div>
          <nav>
            {sidebarLinks.map((link) => {
              const isActive = pathname === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setSidebarOpen(false)}
                  style={linkStyle(isActive)}
                >
                  <span style={{ width: 16, textAlign: 'center', fontSize: 11 }}>{link.icon}</span>
                  {link.label}
                </Link>
              )
            })}
          </nav>
          <div style={{ padding: '24px 20px 0', borderTop: '1px solid rgba(180,180,180,0.08)', marginTop: 16 }}>
            <button
              onClick={() => { window.location.href = '/api/auth/signout' }}
              style={{
                width: '100%', padding: '8px 12px',
                background: 'rgba(200,200,200,0.04)',
                border: '1px solid rgba(180,180,180,0.10)',
                borderRadius: 2,
                color: '#787878',
                fontSize: 11,
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                cursor: 'pointer',
                fontFamily: "'Rajdhani', sans-serif",
                transition: 'all 0.3s',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.color = '#c8c8c8'; e.currentTarget.style.borderColor = 'rgba(200,200,200,0.25)' }}
              onMouseLeave={(e) => { e.currentTarget.style.color = '#787878'; e.currentTarget.style.borderColor = 'rgba(180,180,180,0.10)' }}
            >
              Sign Out
            </button>
          </div>
        </aside>
        <main className="admin-main" style={{ flex: 1, padding: 32, overflowY: 'auto' }}>
          {children}
        </main>
      </div>
    </div>
  )
}
