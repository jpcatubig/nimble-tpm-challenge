'use client'

import { useState, useEffect } from 'react'
import { getComments, addComment, type Comment } from '@/lib/supabase'
import { formatDate } from '@/lib/utils'
import { MessageSquare, Send } from 'lucide-react'

interface Props {
  page: string
  section?: string
}

export default function Comments({ page, section }: Props) {
  const [comments, setComments] = useState<Comment[]>([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [body, setBody] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  useEffect(() => {
    getComments(page, section)
      .then(setComments)
      .catch(() => {/* Supabase not yet configured; silently ignore */})
      .finally(() => setLoading(false))
  }, [page, section])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!name.trim() || !body.trim()) return
    setSubmitting(true)
    setError(null)
    try {
      const c = await addComment({ page, section, author_name: name.trim(), author_email: email.trim() || undefined, body: body.trim() })
      setComments(prev => [...prev, c])
      setBody('')
      setSuccess(true)
      setTimeout(() => setSuccess(false), 3000)
    } catch {
      setError('Could not save comment. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section style={{
      marginTop: 56, borderTop: '1px solid var(--border)',
      paddingTop: 40,
    }}>
      <h3 style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 15, fontWeight: 700, color: 'var(--navy)', marginBottom: 24 }}>
        <MessageSquare size={16} />
        Reviewer comments
        {comments.length > 0 && (
          <span style={{ background: 'var(--teal)', color: '#fff', fontSize: 11, fontWeight: 700, padding: '1px 8px', borderRadius: 99 }}>
            {comments.length}
          </span>
        )}
      </h3>

      {/* Existing comments */}
      {loading ? (
        <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>Loading comments…</p>
      ) : comments.length === 0 ? (
        <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 24 }}>No comments yet — be the first.</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 32 }}>
          {comments.map(c => (
            <div key={c.id} style={{
              background: 'var(--bg-card)', border: '1px solid var(--border)',
              borderRadius: 10, padding: '14px 18px',
              boxShadow: 'var(--shadow)',
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--navy)' }}>{c.author_name}</span>
                <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{formatDate(c.created_at)}</span>
              </div>
              <p style={{ fontSize: 14, lineHeight: 1.6, color: 'var(--text)', whiteSpace: 'pre-wrap' }}>{c.body}</p>
            </div>
          ))}
        </div>
      )}

      {/* Submit form */}
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 560 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <input
            type="text"
            placeholder="Your name *"
            value={name}
            onChange={e => setName(e.target.value)}
            required
            style={inputStyle}
          />
          <input
            type="email"
            placeholder="Email (optional)"
            value={email}
            onChange={e => setEmail(e.target.value)}
            style={inputStyle}
          />
        </div>
        <textarea
          placeholder="Leave a comment…"
          value={body}
          onChange={e => setBody(e.target.value)}
          required
          rows={4}
          style={{ ...inputStyle, resize: 'vertical', minHeight: 100 }}
        />
        {error && <p style={{ fontSize: 12, color: 'var(--red)' }}>{error}</p>}
        {success && <p style={{ fontSize: 12, color: '#059669' }}>Comment saved!</p>}
        <button
          type="submit"
          disabled={submitting}
          style={{
            alignSelf: 'flex-start',
            display: 'flex', alignItems: 'center', gap: 6,
            background: 'var(--navy)', color: '#fff',
            border: 'none', borderRadius: 8,
            padding: '10px 20px', fontSize: 13, fontWeight: 600,
            cursor: submitting ? 'not-allowed' : 'pointer',
            opacity: submitting ? .6 : 1,
            transition: 'opacity .15s',
          }}
        >
          <Send size={13} />
          {submitting ? 'Saving…' : 'Post comment'}
        </button>
      </form>
    </section>
  )
}

const inputStyle: React.CSSProperties = {
  background: 'var(--bg-card)',
  border: '1px solid var(--border)',
  borderRadius: 8,
  padding: '10px 14px',
  fontSize: 14,
  color: 'var(--text)',
  fontFamily: 'var(--font-sans)',
  outline: 'none',
  width: '100%',
  transition: 'border-color .15s',
}
