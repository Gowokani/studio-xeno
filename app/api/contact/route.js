import { createAdminClient } from '@/lib/supabase'

export async function POST(request) {
  try {
    const body = await request.json()
    const { name, email, projectType, budgetRange, message } = body

    if (!name || !email || !message) {
      return Response.json({ error: 'Name, email, and message are required.' }, { status: 400 })
    }

    const supabase = createAdminClient()

    const { data: studio, error: studioError } = await supabase
      .from('Studio')
      .select('id')
      .limit(1)
      .single()

    if (studioError || !studio) {
      console.error('Studio lookup error:', studioError)
      return Response.json({ error: 'Studio not configured.' }, { status: 500 })
    }

    const { data: submission, error: insertError } = await supabase
      .from('ContactSubmission')
      .insert({
        studioId: studio.id,
        name,
        email,
        projectType: projectType || '',
        budgetRange: budgetRange || '',
        message,
      })
      .select('id')
      .single()

    if (insertError) {
      console.error('Insert error:', insertError)
      return Response.json({ error: insertError.message }, { status: 500 })
    }

    return Response.json({ success: true, id: submission.id }, { status: 201 })
  } catch (error) {
    console.error('Contact submission error:', error)
    return Response.json({ error: 'Internal server error.', details: error.message }, { status: 500 })
  }
}
