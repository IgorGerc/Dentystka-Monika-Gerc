import { prisma } from '@/lib/db'
import { TIME_SLOTS } from '@/lib/constants'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const date = searchParams.get('date')

  if (!date) {
    return Response.json({ error: 'Wymagane pole: date' }, { status: 400 })
  }

  // Check what day of the week it is (0 = Sunday)
  const dayOfWeek = new Date(date + 'T12:00:00').getDay()
  if (dayOfWeek === 0) {
    return Response.json({ slots: [], message: 'Gabinet jest zamknięty w niedziele.' })
  }

  // Get schedule rule for this day of week
  const scheduleRule = await prisma.scheduleRule.findFirst({
    where: { dayOfWeek, active: true },
  })

  // Get booked appointments for this date
  const bookedAppointments = await prisma.appointment.findMany({
    where: {
      date,
      status: { not: 'cancelled' },
    },
    select: { time: true },
  })

  // Get blocked slots for this date
  const blockedSlots = await prisma.blockedSlot.findMany({
    where: { date },
    select: { time: true },
  })

  const bookedTimes = new Set([
    ...bookedAppointments.map((a) => a.time),
    ...blockedSlots.map((b) => b.time),
  ])

  const slots = TIME_SLOTS.map((time) => {
    let available = !bookedTimes.has(time)

    // If there's a schedule rule, block slots after the last allowed slot
    if (scheduleRule && available) {
      if (time > scheduleRule.lastSlot) {
        available = false
      }
    }

    return { time, available }
  })

  return Response.json({ slots })
}
