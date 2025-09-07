
import { prisma } from '@/lib/db'

export async function GET() {
  const todos = await prisma.todo.findMany({ orderBy: { createdAt: 'desc' } })
  return Response.json(todos)
}

export async function POST(req: Request) {
  const { title } = await req.json()
  if (!title || !String(title).trim()) {
    return new Response('Bad Request', { status: 400 })
  }
  const todo = await prisma.todo.create({ data: { title: String(title).trim() } })
  return Response.json(todo, { status: 201 })
}
