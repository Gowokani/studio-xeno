import { createAdminClient } from '@/lib/supabase'
import { StudiotForm } from './form'

export default async function StudioPage() {
  const supabase = createAdminClient()
  const { data: studio } = await supabase.from('Studio').select('*').limit(1).single()
  return (
    <div>
      <h1 style={{ fontSize: 24, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 8 }}>Studio Settings</h1>
      <p style={{ color: '#787878', fontSize: 13, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 32 }}>Edit your studio profile and branding</p>
      <StudiotForm studio={studio} />
    </div>
  )
}
