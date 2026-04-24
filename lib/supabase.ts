import { createClient } from '@supabase/supabase-js'

export type Comment = {
  id: string
  page: string          // route slug: 'home' | 'presentation' | 'research' | 'plan' | 'live-tracking' | 'pdpa' | 'risks' | 'about'
  section?: string      // optional anchor / section label
  author_name: string
  author_email?: string
  body: string
  created_at: string
}

const url = process.env.NEXT_PUBLIC_SUPABASE_URL!
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(url, anonKey)

export async function getComments(page: string, section?: string) {
  const query = supabase
    .from('comments')
    .select('*')
    .eq('page', page)
    .order('created_at', { ascending: true })

  if (section) query.eq('section', section)

  const { data, error } = await query
  if (error) throw error
  return data as Comment[]
}

export async function addComment(comment: Omit<Comment, 'id' | 'created_at'>) {
  const { data, error } = await supabase.from('comments').insert(comment).select().single()
  if (error) throw error
  return data as Comment
}
