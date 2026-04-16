import { prisma } from '@/lib/db'

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD ?? 'dentystka2024'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const password = searchParams.get('password')

  if (password !== ADMIN_PASSWORD) {
    return Response.json({ error: 'Brak autoryzacji' }, { status: 401 })
  }

  const date = searchParams.get('date')

  const where = date ? { date } : {}

  const appointments = await prisma.appointment.findMany({
    where,
    orderBy: [{ date: 'asc' }, { time: 'asc' }],
  })

  return Response.json(appointments)
}

export async function POST(request: Request) {
  const body = await request.json()

  const { name, phone, email, service, date, time, notes } = body

  if (!name || !phone || !service || !date || !time) {
    return Response.json(
      { error: 'Wymagane pola: imię i nazwisko, telefon, usługa, data, godzina' },
      { status: 400 }
    )
  }

  // Check if slot is already taken
  const existing = await prisma.appointment.findFirst({
    where: {
      date,
      time,
      status: { not: 'cancelled' },
    },
  })

  if (existing) {
    return Response.json(
      { error: 'Ten termin jest już zajęty. Proszę wybrać inny.' },
      { status: 409 }
    )
  }

  const appointment = await prisma.appointment.create({
    data: { name, phone, email: email || null, service, date, time, notes: notes || null },
  })

  return Response.json(appointment, { status: 201 })
}

export async function PATCH(request: Request) {
  const body = await request.json()
  const { id, status, password } = body

  if (password !== ADMIN_PASSWORD) {
    return Response.json({ error: 'Brak autoryzacji' }, { status: 401 })
  }

  if (!id || !status) {
    return Response.json({ error: 'Wymagane pola: id, status' }, { status: 400 })
  }

  const appointment = await prisma.appointment.update({
    where: { id },
    data: { status },
  })

  return Response.json(appointment)
}

export async function DELETE(request: Request) {
  const { searchParams } = new URL(request.url)
  const id = searchParams.get('id')
  const password = searchParams.get('password')

  if (password !== ADMIN_PASSWORD) {
    return Response.json({ error: 'Brak autoryzacji' }, { status: 401 })
  }

  if (!id) {
    return Response.json({ error: 'Wymagane pole: id' }, { status: 400 })
  }

  await prisma.appointment.delete({ where: { id } })
  return Response.json({ success: true })
}
