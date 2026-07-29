import { createAdminClient } from './supabase'

const supabase = createAdminClient()

export async function getTable(table, options = {}) {
  const { orderBy, ascending = true } = options
  let query = supabase.from(table).select('*')
  if (orderBy) query = query.order(orderBy, { ascending })
  const { data, error } = await query
  if (error) throw new Error(error.message)
  return data
}

export async function getById(table, id) {
  const { data, error } = await supabase.from(table).select('*').eq('id', id).single()
  if (error) throw new Error(error.message)
  return data
}

export async function createRecord(table, values) {
  const { data, error } = await supabase.from(table).insert(values).select().single()
  if (error) throw new Error(error.message)
  return data
}

export async function updateRecord(table, id, values) {
  const { data, error } = await supabase.from(table).update(values).eq('id', id).select().single()
  if (error) throw new Error(error.message)
  return data
}

export async function deleteRecord(table, id) {
  const { error } = await supabase.from(table).delete().eq('id', id)
  if (error) throw new Error(error.message)
}
