import { prisma } from '@/lib/db'

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD ?? 'dentystka2024'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const password = searchParams.get('password')

  if (password !== ADMIN_PASSWORD) {
    return Response.json({ error: 'Brak autoryzacji' }, { status: 401 })
  }

  const rules = await prisma.scheduleRule.findMany({
    orderBy: { dayOfWeek: 'asc' },
  })

  const blockedSlots = await prisma.blockedSlot.findMany({
    orderBy: [{ date: 'asc' }, { time: 'asc' }],
  })

  return Response.json({ rules, blockedSlots })
}

export async function POST(request: Request) {
  const body = await request.json()
  const { password, action, ...data } = body

  if (password !== ADMIN_PASSWORD) {
    return Response.json({ error: 'Brak autoryzacji' }, { status: 401 })
  }

  if (action === 'addRule') {
    const { dayOfWeek, lastSlot } = data
    // Remove existing rule for this day
    await prisma.scheduleRule.deleteMany({ where: { dayOfWeek } })
    const rule = await prisma.scheduleRule.create({
      data: { dayOfWeek, lastSlot, active: true },
    })
    return Response.json(rule, { status: 201 })
  }

  if (action === 'deleteRule') {
    await prisma.scheduleRule.delete({ where: { id: data.id } })
    return Response.json({ success: true })
  }

  if (action === 'blockSlot') {
    const { date, time } = data
    const existing = await prisma.blockedSlot.findFirst({ where: { date, time } })
    if (existing) {
      return Response.json({ error: 'Termin już zablokowany' }, { status: 409 })
    }
    const slot = await prisma.blockedSlot.create({ data: { date, time } })
    return Response.json(slot, { status: 201 })
  }

  if (action === 'blockDay') {
    const { date, slots } = data as { date: string; slots: string[] }
    for (const time of slots) {
      const existing = await prisma.blockedSlot.findFirst({ where: { date, time } })
      if (!existing) {
        await prisma.blockedSlot.create({ data: { date, time } })
      }
    }
    return Response.json({ success: true }, { status: 201 })
  }

  if (action === 'unblockSlot') {
    await prisma.blockedSlot.delete({ where: { id: data.id } })
    return Response.json({ success: true })
  }

  if (action === 'unblockDay') {
    const { date } = data
    await prisma.blockedSlot.deleteMany({ where: { date } })
    return Response.json({ success: true })
  }

  return Response.json({ error: 'Nieznana akcja' }, { status: 400 })
}
