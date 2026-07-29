import { createAdminClient } from '@/lib/supabase'
import AdminDashboardCards from './AdminDashboardCards'

async function getCounts() {
  const supabase = createAdminClient()
  const tables = [
    'Service', 'PortfolioProject', 'Testimonial', 'Client',
    'ProcessStep', 'Strength', 'ContactSubmission', 'NavigationLink', 'SocialLink',
  ]
  const counts = {}
  for (const table of tables) {
    const { count } = await supabase.from(table).select('*', { count: 'exact', head: true })
    counts[table] = count || 0
  }
  return counts
}

export default async function AdminDashboard() {
  const counts = await getCounts()

  const cards = [
    { label: 'Services', count: counts.Service, href: '/admin/services', color: '#c8c8c8' },
    { label: 'Portfolio Projects', count: counts.PortfolioProject, href: '/admin/portfolio', color: '#a0a0a0' },
    { label: 'Testimonials', count: counts.Testimonial, href: '/admin/testimonials', color: '#909090' },
    { label: 'Clients', count: counts.Client, href: '/admin/clients', color: '#b0b0b0' },
    { label: 'Process Steps', count: counts.ProcessStep, href: '/admin/process', color: '#8a8a8a' },
    { label: 'Strengths', count: counts.Strength, href: '/admin/strengths', color: '#787878' },
    { label: 'Messages', count: counts.ContactSubmission, href: '/admin/messages', color: '#6e6e6e' },
    { label: 'Nav Links', count: counts.NavigationLink, href: '/admin/navigation', color: '#585858' },
    { label: 'Social Links', count: counts.SocialLink, href: '/admin/social', color: '#484848' },
  ]

  return (
    <div>
      <h1 style={{ fontSize: 24, fontWeight: 600, letterSpacing: '0.06em', marginBottom: 8, textTransform: 'uppercase' }}>Dashboard</h1>
      <p style={{ color: '#787878', fontSize: 13, letterSpacing: '0.1em', marginBottom: 32, textTransform: 'uppercase' }}>Manage your studio content</p>
      <AdminDashboardCards cards={cards} />
    </div>
  )
}
