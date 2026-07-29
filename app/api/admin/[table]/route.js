import { createAdminClient } from '@/lib/supabase'

const allowedTables = [
  'Service', 'PortfolioProject', 'Testimonial', 'Client',
  'ProcessStep', 'Strength', 'NavigationLink', 'SocialLink',
  'ContactSubmission',
]

export async function GET(request, { params }) {
  const { table } = await params
  if (!allowedTables.includes(table)) {
    return Response.json({ error: 'Invalid table' }, { status: 400 })
  }
  const supabase = createAdminClient()
  const { searchParams } = new URL(request.url)

  if (table === 'ContactSubmission') {
    const { data, error } = await supabase.from(table).select('*').order('createdAt', { ascending: false })
    if (error) return Response.json({ error: error.message }, { status: 500 })
    return Response.json(data)
  }

  const { data, error } = await supabase.from(table).select('*').order('sortOrder', { ascending: true })
  if (error) return Response.json({ error: error.message }, { status: 500 })
  return Response.json(data)
}

export async function POST(request, { params }) {
  const { table } = await params
  if (!allowedTables.includes(table)) {
    return Response.json({ error: 'Invalid table' }, { status: 400 })
  }
  const body = await request.json()
  const supabase = createAdminClient()
  const { data, error } = await supabase.from(table).insert(body).select().single()
  if (error) return Response.json({ error: error.message }, { status: 500 })
  return Response.json(data, { status: 201 })
}

export async function PUT(request, { params }) {
  const { table } = await params
  if (!allowedTables.includes(table)) {
    return Response.json({ error: 'Invalid table' }, { status: 400 })
  }
  const body = await request.json()
  const { id, ...values } = body
  if (!id) return Response.json({ error: 'ID required' }, { status: 400 })
  const supabase = createAdminClient()
  const { data, error } = await supabase.from(table).update(values).eq('id', id).select().single()
  if (error) return Response.json({ error: error.message }, { status: 500 })
  return Response.json(data)
}

export async function DELETE(request, { params }) {
  const { table } = await params
  if (!allowedTables.includes(table)) {
    return Response.json({ error: 'Invalid table' }, { status: 400 })
  }
  const { id } = await request.json()
  if (!id) return Response.json({ error: 'ID required' }, { status: 400 })
  const supabase = createAdminClient()
  const { error } = await supabase.from(table).delete().eq('id', id)
  if (error) return Response.json({ error: error.message }, { status: 500 })
  return Response.json({ success: true })
}
