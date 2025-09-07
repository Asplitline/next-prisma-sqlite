
'use client'
import { useEffect, useState } from 'react'

type Todo = { id: string; title: string; done?: boolean; createdAt?: string }

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [title, setTitle] = useState('')

  async function load() {
    const res = await fetch('/api/todos', { cache: 'no-store' })
    const data = await res.json()
    setTodos(data)
  }

  useEffect(() => { load() }, [])

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    const t = title.trim()
    if (!t) return
    await fetch('/api/todos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: t })
    })
    setTitle('')
    load()
  }

  return (
    <main style={{maxWidth: 640, margin: '40px auto', fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, Arial'}}>
      <h1 style={{fontSize: 24, fontWeight: 700}}>Next.js + ORM (SQLite) — Todos</h1>
      <form onSubmit={onSubmit} style={{display: 'flex', gap: 8, marginTop: 16}}>
        <input
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="Add a todo…"
          style={{flex: 1, padding: '10px 12px', border: '1px solid #ddd', borderRadius: 8}}
        />
        <button type="submit" style={{padding: '10px 16px', borderRadius: 8, border: '1px solid #333', background: '#111', color: 'white'}}>Add</button>
      </form>

      <ul style={{marginTop: 24, padding: 0, listStyle: 'none', display: 'grid', gap: 8}}>
        {todos.map(t => (
          <li key={t.id} style={{border: '1px solid #eee', borderRadius: 8, padding: 12}}>
            <div style={{fontWeight: 600}}>{t.title}</div>
            <div style={{opacity: 0.6, fontSize: 12}}>{t.createdAt ?? ''}</div>
          </li>
        ))}
      </ul>
    </main>
  )
}
