'use client'

import { useState, useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { Calendar, Clock, User, Phone, Mail, FileText, CheckCircle, ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-react'
import Link from 'next/link'
import { SERVICES } from '@/lib/constants'

type Slot = { time: string; available: boolean }

export default function RezerwacjaPage() {
  return (
    <Suspense fallback={<div className="text-center py-16 text-text-light">Ładowanie...</div>}>
      <RezerwacjaContent />
    </Suspense>
  )
}

function RezerwacjaContent() {
  const searchParams = useSearchParams()
  const preselectedService = searchParams.get('usluga') || ''

  const [step, setStep] = useState(1)
  const [selectedService, setSelectedService] = useState(preselectedService)
  const [selectedDate, setSelectedDate] = useState('')
  const [selectedTime, setSelectedTime] = useState('')
  const [slots, setSlots] = useState<Slot[]>([])
  const [loadingSlots, setLoadingSlots] = useState(false)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [notes, setNotes] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  // Calendar state
  const [currentMonth, setCurrentMonth] = useState(() => {
    const now = new Date()
    return new Date(now.getFullYear(), now.getMonth(), 1)
  })

  useEffect(() => {
    if (selectedDate) {
      setLoadingSlots(true)
      setSelectedTime('')
      fetch(`/api/available-slots?date=${selectedDate}`)
        .then((res) => res.json())
        .then((data) => {
          setSlots(data.slots || [])
          setLoadingSlots(false)
        })
        .catch(() => setLoadingSlots(false))
    }
  }, [selectedDate])

  const handleSubmit = async () => {
    setError('')
    setSubmitting(true)

    try {
      const res = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          phone,
          email,
          service: selectedService,
          date: selectedDate,
          time: selectedTime,
          notes,
        }),
      })

      const data = await res.json()

      if (!res.ok) {
        setError(data.error || 'Wystąpił błąd. Spróbuj ponownie.')
        setSubmitting(false)
        return
      }

      setSuccess(true)
    } catch {
      setError('Wystąpił błąd połączenia. Spróbuj ponownie.')
    }
    setSubmitting(false)
  }

  if (success) {
    const serviceName = SERVICES.find((s) => s.id === selectedService)?.name
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-green-200">
          <CheckCircle size={64} className="text-green-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold mb-2">Wizyta umówiona!</h1>
          <p className="text-text-light mb-6">
            Potwierdzimy Twoją wizytę telefonicznie.
          </p>
          <div className="bg-green-50 rounded-xl p-4 text-left mb-6 space-y-2">
            <p><strong>Usługa:</strong> {serviceName}</p>
            <p><strong>Data:</strong> {formatDatePL(selectedDate)}</p>
            <p><strong>Godzina:</strong> {selectedTime}</p>
            <p><strong>Pacjent:</strong> {name}</p>
            <p><strong>Telefon:</strong> {phone}</p>
          </div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-full font-medium hover:bg-primary-dark transition-colors"
          >
            <ArrowLeft size={18} />
            Wróć na stronę główną
          </Link>
        </div>
      </div>
    )
  }

  // Calendar helpers
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const daysInMonth = new Date(
    currentMonth.getFullYear(),
    currentMonth.getMonth() + 1,
    0
  ).getDate()

  const firstDayOfMonth = new Date(
    currentMonth.getFullYear(),
    currentMonth.getMonth(),
    1
  ).getDay()

  // Adjust so Monday = 0
  const startOffset = firstDayOfMonth === 0 ? 6 : firstDayOfMonth - 1

  const monthName = currentMonth.toLocaleDateString('pl-PL', {
    month: 'long',
    year: 'numeric',
  })

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 sm:py-12">
      <Link href="/" className="inline-flex items-center gap-1 text-primary mb-6 hover:text-primary-dark">
        <ArrowLeft size={18} /> Powrót
      </Link>

      <h1 className="text-3xl font-bold mb-2">Umów wizytę</h1>
      <p className="text-text-light mb-8">Wybierz usługę, termin i wypełnij dane kontaktowe.</p>

      {/* Progress */}
      <div className="flex items-center gap-2 mb-8">
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex items-center gap-2 flex-1">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                step >= s ? 'bg-primary text-white' : 'bg-purple-100 text-text-light'
              }`}
            >
              {s}
            </div>
            <span className={`text-sm hidden sm:block ${step >= s ? 'text-primary font-medium' : 'text-text-light'}`}>
              {s === 1 ? 'Usługa' : s === 2 ? 'Termin' : 'Dane'}
            </span>
            {s < 3 && <div className={`flex-1 h-0.5 ${step > s ? 'bg-primary' : 'bg-purple-100'}`} />}
          </div>
        ))}
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 mb-6">
          {error}
        </div>
      )}

      {/* Step 1: Service selection */}
      {step === 1 && (
        <div>
          <h2 className="text-xl font-bold mb-4">Wybierz usługę</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {SERVICES.map((service) => (
              <button
                key={service.id}
                onClick={() => {
                  setSelectedService(service.id)
                  setStep(2)
                }}
                className={`text-left p-4 rounded-xl border-2 transition-all ${
                  selectedService === service.id
                    ? 'border-primary bg-purple-50'
                    : 'border-purple-100 hover:border-primary-light bg-white'
                }`}
              >
                <p className="font-bold">{service.name}</p>
                <p className="text-sm text-text-light">{service.description}</p>
                <p className="text-xs text-text-light mt-1 flex items-center gap-1">
                  <Clock size={12} /> ok. {service.duration} min
                </p>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Step 2: Date & time */}
      {step === 2 && (
        <div>
          <h2 className="text-xl font-bold mb-4">Wybierz termin</h2>

          {/* Calendar */}
          <div className="bg-white rounded-xl border border-purple-100 p-4 mb-6">
            <div className="flex items-center justify-between mb-4">
              <button
                onClick={() =>
                  setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1))
                }
                className="p-1 hover:bg-purple-50 rounded-lg"
              >
                <ChevronLeft size={20} />
              </button>
              <span className="font-bold capitalize">{monthName}</span>
              <button
                onClick={() =>
                  setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1))
                }
                className="p-1 hover:bg-purple-50 rounded-lg"
              >
                <ChevronRight size={20} />
              </button>
            </div>

            <div className="grid grid-cols-7 gap-1 text-center text-sm">
              {['Pn', 'Wt', 'Śr', 'Cz', 'Pt', 'Sb', 'Nd'].map((d) => (
                <div key={d} className="py-1 text-text-light font-medium text-xs">
                  {d}
                </div>
              ))}

              {Array.from({ length: startOffset }).map((_, i) => (
                <div key={`empty-${i}`} />
              ))}

              {Array.from({ length: daysInMonth }).map((_, i) => {
                const day = i + 1
                const dateObj = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day)
                const dateStr = dateObj.toISOString().split('T')[0]
                const isPast = dateObj < today
                const isSunday = dateObj.getDay() === 0
                const isSelected = dateStr === selectedDate
                const isDisabled = isPast || isSunday

                return (
                  <button
                    key={day}
                    disabled={isDisabled}
                    onClick={() => setSelectedDate(dateStr)}
                    className={`py-2 rounded-lg text-sm transition-colors ${
                      isSelected
                        ? 'bg-primary text-white font-bold'
                        : isDisabled
                        ? 'text-gray-300 cursor-not-allowed'
                        : 'hover:bg-purple-50 text-text'
                    }`}
                  >
                    {day}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Time slots */}
          {selectedDate && (
            <div>
              <h3 className="font-bold mb-3 flex items-center gap-2">
                <Calendar size={18} className="text-primary" />
                Dostępne godziny — {formatDatePL(selectedDate)}
              </h3>

              {loadingSlots ? (
                <div className="text-center py-8 text-text-light">Ładowanie godzin...</div>
              ) : slots.length === 0 ? (
                <div className="text-center py-8 text-text-light">Brak dostępnych godzin w tym dniu.</div>
              ) : (
                <div className="grid grid-cols-4 sm:grid-cols-6 gap-2 mb-6">
                  {slots.map((slot) => (
                    <button
                      key={slot.time}
                      disabled={!slot.available}
                      onClick={() => setSelectedTime(slot.time)}
                      className={`py-2.5 rounded-lg text-sm font-medium transition-colors ${
                        selectedTime === slot.time
                          ? 'bg-primary text-white'
                          : !slot.available
                          ? 'bg-gray-100 text-gray-300 cursor-not-allowed line-through'
                          : 'bg-purple-50 text-primary hover:bg-purple-100'
                      }`}
                    >
                      {slot.time}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          <div className="flex gap-3 mt-6">
            <button
              onClick={() => setStep(1)}
              className="px-6 py-3 rounded-full border border-purple-200 text-text-light hover:bg-purple-50 transition-colors"
            >
              Wstecz
            </button>
            <button
              disabled={!selectedDate || !selectedTime}
              onClick={() => setStep(3)}
              className="flex-1 px-6 py-3 rounded-full bg-primary text-white font-bold hover:bg-primary-dark transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Dalej
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Personal data */}
      {step === 3 && (
        <div>
          <h2 className="text-xl font-bold mb-4">Twoje dane</h2>

          <div className="bg-white rounded-xl border border-purple-100 p-4 mb-6">
            <p className="text-sm text-text-light">
              <strong className="text-text">
                {SERVICES.find((s) => s.id === selectedService)?.name}
              </strong>{' '}
              — {formatDatePL(selectedDate)}, godz. {selectedTime}
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1.5">
                <User size={14} className="inline mr-1" />
                Imię i nazwisko *
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Jan Kowalski"
                className="w-full px-4 py-3 rounded-xl border border-purple-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1.5">
                <Phone size={14} className="inline mr-1" />
                Telefon *
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="123 456 789"
                className="w-full px-4 py-3 rounded-xl border border-purple-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1.5">
                <Mail size={14} className="inline mr-1" />
                Email (opcjonalnie)
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="jan@email.pl"
                className="w-full px-4 py-3 rounded-xl border border-purple-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1.5">
                <FileText size={14} className="inline mr-1" />
                Uwagi (opcjonalnie)
              </label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Dodatkowe informacje dla lekarza..."
                rows={3}
                className="w-full px-4 py-3 rounded-xl border border-purple-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none"
              />
            </div>
          </div>

          <div className="flex gap-3 mt-6">
            <button
              onClick={() => setStep(2)}
              className="px-6 py-3 rounded-full border border-purple-200 text-text-light hover:bg-purple-50 transition-colors"
            >
              Wstecz
            </button>
            <button
              disabled={!name || !phone || submitting}
              onClick={handleSubmit}
              className="flex-1 px-6 py-3 rounded-full bg-primary text-white font-bold hover:bg-primary-dark transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {submitting ? 'Rezerwuję...' : 'Zarezerwuj wizytę'}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

function formatDatePL(dateStr: string): string {
  const date = new Date(dateStr + 'T12:00:00')
  return date.toLocaleDateString('pl-PL', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}
