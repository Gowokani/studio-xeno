'use client'

import Link from 'next/link'

export default function AdminDashboardCards({ cards }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 16 }}>
      {cards.map((card) => (
        <Link
          key={card.href}
          href={card.href}
          style={{ textDecoration: 'none', color: 'inherit' }}
        >
          <div
            style={{
              background: 'rgba(200,200,200,0.03)',
              border: '1px solid rgba(180,180,180,0.08)',
              borderRadius: 2,
              padding: 24,
              transition: 'all 0.3s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(200,200,200,0.06)'
              e.currentTarget.style.borderColor = 'rgba(200,200,200,0.18)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(200,200,200,0.03)'
              e.currentTarget.style.borderColor = 'rgba(180,180,180,0.08)'
            }}
          >
            <div style={{ fontSize: 36, fontWeight: 600, color: '#c8c8c8', marginBottom: 8, letterSpacing: '0.02em' }}>
              {card.count}
            </div>
            <div style={{ fontSize: 12, color: '#787878', letterSpacing: '0.1em', textTransform: 'uppercase' }}>{card.label}</div>
          </div>
        </Link>
      ))}
    </div>
  )
}
