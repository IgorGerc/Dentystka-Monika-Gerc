'use client'

import { useState, useEffect, useCallback } from 'react'
import {
  Calendar, Clock, User, Phone, Mail, FileText,
  LogIn, LogOut, Check, X, Trash2, Filter,
  Plus, Lock, Unlock, Settings, ChevronLeft, ChevronRight,
} from 'lucide-react'
import { SERVICES, ADMIN_PASSWORD, TIME_SLOTS, DAY_NAMES } from '@/lib/constants'

type Appointment = {
  id: string
  name: string
  phone: string
  email: string | null
  service: string
  date: string
  time: string
  notes: string | null
  status: string
  source: string
  createdAt: string
}

type ScheduleRule = {
  id: string
  dayOfWeek: number
  lastSlot: string
  active: boolean
}

type BlockedSlot = {
  id: string
  date: string
  time: string
}

export default function AdminPage() {
  const [password, setPassword] = useState('')
  const [authenticated, setAuthenticated] = useState(false)
  const [activeTab, setActiveTab] = useState<'appointments' | 'schedule' | 'add'>('appointments')

  // Appointments state
  const [appointments, setAppointments] = useState<Appointment[]>([])
  const [loading, setLoading] = useState(false)
  const [filterDate, setFilterDate] = useState('')
  const [filterStatus, setFilterStatus] = useState<string>('all')

  // Schedule state
  const [scheduleRules, setScheduleRules] = useState<ScheduleRule[]>([])
  const [blockedSlots, setBlockedSlots] = useState<BlockedSlot[]>([])
  const [newRuleDay, setNewRuleDay] = useState(1)
  const [newRuleLastSlot, setNewRuleLastSlot] = useState('15:00')
  const [blockDate, setBlockDate] = useState('')
  const [blockTime, setBlockTime] = useState('')

  // Add appointment state
  const [addName, setAddName] = useState('')
  const [addPhone, setAddPhone] = useState('')
  const [addEmail, setAddEmail] = useState('')
  const [addService, setAddService] = useState<string>(SERVICES[0].id)
  const [addDate, setAddDate] = useState('')
  const [addTime, setAddTime] = useState('')
  const [addNotes, setAddNotes] = useState('')
  const [addSubmitting, setAddSubmitting] = useState(false)
  const [addSuccess, setAddSuccess] = useState('')

  const fetchAppointments = useCallback(async () => {
    setLoading(true)
    const dateParam = filterDate ? `&date=${filterDate}` : ''
    const res = await fetch(`/api/appointments?password=${ADMIN_PASSWORD}${dateParam}`)
    if (res.ok) {
      setAppointments(await res.json())
    }
    setLoading(false)
  }, [filterDate])

  const fetchSchedule = useCallback(async () => {
    const res = await fetch(`/api/schedule?password=${ADMIN_PASSWORD}`)
    if (res.ok) {
      const data = await res.json()
      setScheduleRules(data.rules)
      setBlockedSlots(data.blockedSlots)
    }
  }, [])

  useEffect(() => {
    if (authenticated) {
      fetchAppointments()
      fetchSchedule()
    }
  }, [authenticated, filterDate, fetchAppointments, fetchSchedule])

  const handleLogin = () => {
    if (password === ADMIN_PASSWORD) {
      setAuthenticated(true)
    } else {
      alert('Nieprawidłowe hasło')
    }
  }

  const updateStatus = async (id: string, status: string) => {
    await fetch('/api/appointments', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status, password: ADMIN_PASSWORD }),
    })
    fetchAppointments()
  }

  const deleteAppointment = async (id: string) => {
    if (!confirm('Na pewno chcesz usunąć tę wizytę?')) return
    await fetch(`/api/appointments?id=${id}&password=${ADMIN_PASSWORD}`, { method: 'DELETE' })
    fetchAppointments()
  }

  // Schedule actions
  const addScheduleRule = async () => {
    await fetch('/api/schedule', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        password: ADMIN_PASSWORD,
        action: 'addRule',
        dayOfWeek: newRuleDay,
        lastSlot: newRuleLastSlot,
      }),
    })
    fetchSchedule()
  }

  const deleteScheduleRule = async (id: string) => {
    await fetch('/api/schedule', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password: ADMIN_PASSWORD, action: 'deleteRule', id }),
    })
    fetchSchedule()
  }

  const blockSlot = async () => {
    if (!blockDate || !blockTime) return
    await fetch('/api/schedule', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        password: ADMIN_PASSWORD,
        action: 'blockSlot',
        date: blockDate,
        time: blockTime,
      }),
    })
    setBlockTime('')
    fetchSchedule()
  }

  const blockWholeDay = async () => {
    if (!blockDate) return
    if (!confirm(`Zablokować cały dzień ${blockDate}?`)) return
    await fetch('/api/schedule', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        password: ADMIN_PASSWORD,
        action: 'blockDay',
        date: blockDate,
        slots: [...TIME_SLOTS],
      }),
    })
    fetchSchedule()
  }

  const unblockSlot = async (id: string) => {
    await fetch('/api/schedule', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password: ADMIN_PASSWORD, action: 'unblockSlot', id }),
    })
    fetchSchedule()
  }

  const unblockDay = async (date: string) => {
    await fetch('/api/schedule', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password: ADMIN_PASSWORD, action: 'unblockDay', date }),
    })
    fetchSchedule()
  }

  // Add appointment manually
  const handleAddAppointment = async () => {
    if (!addName || !addPhone || !addDate || !addTime) {
      alert('Wypełnij wszystkie wymagane pola')
      return
    }
    setAddSubmitting(true)
    const res = await fetch('/api/appointments', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: addName,
        phone: addPhone,
        email: addEmail || null,
        service: addService,
        date: addDate,
        time: addTime,
        notes: addNotes ? `[Dodane przez admin] ${addNotes}` : '[Dodane przez admin]',
      }),
    })
    if (res.ok) {
      setAddSuccess(`Wizyta dodana: ${addName}, ${addDate} o ${addTime}`)
      setAddName('')
      setAddPhone('')
      setAddEmail('')
      setAddNotes('')
      setAddTime('')
      fetchAppointments()
    } else {
      const data = await res.json()
      alert(data.error || 'Błąd dodawania wizyty')
    }
    setAddSubmitting(false)
  }

  // Login screen
  if (!authenticated) {
    return (
      <div className="max-w-md mx-auto px-4 py-16">
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-purple-100">
          <div className="text-center mb-6">
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <LogIn size={32} className="text-primary" />
            </div>
            <h1 className="text-2xl font-bold">Panel administracyjny</h1>
            <p className="text-text-light text-sm mt-1">Zaloguj się, aby zarządzać wizytami</p>
          </div>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
            placeholder="Hasło"
            className="w-full px-4 py-3 rounded-xl border border-purple-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none mb-4"
          />
          <button
            onClick={handleLogin}
            className="w-full py-3 bg-primary text-white rounded-xl font-bold hover:bg-primary-dark transition-colors"
          >
            Zaloguj
          </button>
        </div>
      </div>
    )
  }

  const filteredAppointments =
    filterStatus === 'all'
      ? appointments
      : appointments.filter((a) => a.status === filterStatus)

  const statusColors: Record<string, string> = {
    pending: 'bg-yellow-100 text-yellow-800',
    confirmed: 'bg-green-100 text-green-800',
    cancelled: 'bg-red-100 text-red-800',
    completed: 'bg-blue-100 text-blue-800',
  }

  const statusLabels: Record<string, string> = {
    pending: 'Oczekująca',
    confirmed: 'Potwierdzona',
    cancelled: 'Anulowana',
    completed: 'Zakończona',
  }

  // Group blocked slots by date
  const blockedByDate = blockedSlots.reduce<Record<string, BlockedSlot[]>>((acc, slot) => {
    if (!acc[slot.date]) acc[slot.date] = []
    acc[slot.date].push(slot)
    return acc
  }, {})

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Panel administracyjny</h1>
          <p className="text-text-light text-sm">Zarządzanie wizytami i harmonogramem</p>
        </div>
        <button
          onClick={() => setAuthenticated(false)}
          className="flex items-center gap-2 text-text-light hover:text-accent transition-colors text-sm"
        >
          <LogOut size={16} /> Wyloguj
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-purple-50 p-1 rounded-xl mb-6">
        {[
          { id: 'appointments' as const, label: 'Wizyty', icon: Calendar },
          { id: 'schedule' as const, label: 'Harmonogram', icon: Settings },
          { id: 'add' as const, label: 'Dodaj wizytę', icon: Plus },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-medium transition-colors ${
              activeTab === tab.id
                ? 'bg-white text-primary shadow-sm'
                : 'text-text-light hover:text-text'
            }`}
          >
            <tab.icon size={16} />
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB: APPOINTMENTS */}
      {activeTab === 'appointments' && (
        <>
          {/* Filters */}
          <div className="bg-white rounded-xl border border-purple-100 p-4 mb-6 flex flex-wrap gap-4 items-center">
            <Filter size={16} className="text-text-light" />
            <input
              type="date"
              value={filterDate}
              onChange={(e) => setFilterDate(e.target.value)}
              className="px-3 py-2 rounded-lg border border-purple-200 text-sm"
            />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-3 py-2 rounded-lg border border-purple-200 text-sm"
            >
              <option value="all">Wszystkie statusy</option>
              <option value="pending">Oczekujące</option>
              <option value="confirmed">Potwierdzone</option>
              <option value="completed">Zakończone</option>
              <option value="cancelled">Anulowane</option>
            </select>
            {filterDate && (
              <button onClick={() => setFilterDate('')} className="text-sm text-primary hover:text-primary-dark">
                Wyczyść filtr
              </button>
            )}
            <span className="ml-auto text-sm text-text-light">{filteredAppointments.length} wizyt</span>
          </div>

          {loading ? (
            <div className="text-center py-12 text-text-light">Ładowanie...</div>
          ) : filteredAppointments.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-xl border border-purple-100">
              <Calendar size={40} className="text-text-light mx-auto mb-3" />
              <p className="text-text-light">Brak wizyt do wyświetlenia</p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredAppointments.map((apt) => {
                const service = SERVICES.find((s) => s.id === apt.service)
                return (
                  <div key={apt.id} className="bg-white rounded-xl border border-purple-100 p-4 sm:p-5">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2 flex-wrap">
                          <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${statusColors[apt.status] || 'bg-gray-100'}`}>
                            {statusLabels[apt.status] || apt.status}
                          </span>
                          <span className="text-sm font-bold text-primary">
                            {service?.name || apt.service}
                          </span>
                          {apt.notes?.includes('[Dodane przez admin]') && (
                            <span className="px-2 py-0.5 rounded-full text-xs bg-purple-100 text-purple-700">
                              Telefonicznie
                            </span>
                          )}
                        </div>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-sm">
                          <span className="flex items-center gap-1.5 text-text-light">
                            <User size={14} /> {apt.name}
                          </span>
                          <span className="flex items-center gap-1.5 text-text-light">
                            <Phone size={14} /> {apt.phone}
                          </span>
                          <span className="flex items-center gap-1.5 text-text-light">
                            <Calendar size={14} /> {apt.date}
                          </span>
                          <span className="flex items-center gap-1.5 text-text-light">
                            <Clock size={14} /> {apt.time}
                          </span>
                        </div>
                        {apt.email && (
                          <p className="text-xs text-text-light mt-1 flex items-center gap-1">
                            <Mail size={12} /> {apt.email}
                          </p>
                        )}
                        {apt.notes && (
                          <p className="text-xs text-text-light mt-1 flex items-center gap-1">
                            <FileText size={12} /> {apt.notes}
                          </p>
                        )}
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        {apt.status === 'pending' && (
                          <button
                            onClick={() => updateStatus(apt.id, 'confirmed')}
                            className="p-2 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors"
                            title="Potwierdź"
                          >
                            <Check size={16} />
                          </button>
                        )}
                        {(apt.status === 'pending' || apt.status === 'confirmed') && (
                          <>
                            <button
                              onClick={() => updateStatus(apt.id, 'completed')}
                              className="p-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors"
                              title="Zakończ"
                            >
                              <Check size={16} />
                            </button>
                            <button
                              onClick={() => updateStatus(apt.id, 'cancelled')}
                              className="p-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors"
                              title="Anuluj"
                            >
                              <X size={16} />
                            </button>
                          </>
                        )}
                        <button
                          onClick={() => deleteAppointment(apt.id)}
                          className="p-2 bg-gray-100 text-gray-500 rounded-lg hover:bg-red-100 hover:text-red-600 transition-colors"
                          title="Usuń"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </>
      )}

      {/* TAB: SCHEDULE */}
      {activeTab === 'schedule' && (
        <div className="space-y-6">
          {/* Recurring rules */}
          <div className="bg-white rounded-xl border border-purple-100 p-6">
            <h2 className="text-lg font-bold mb-1 flex items-center gap-2">
              <Settings size={20} className="text-primary" />
              Stałe godziny pracy
            </h2>
            <p className="text-text-light text-sm mb-4">
              Ustaw ostatni dostępny slot dla każdego dnia tygodnia. Godziny po nim będą automatycznie blokowane.
            </p>

            {/* Existing rules */}
            {scheduleRules.length > 0 && (
              <div className="space-y-2 mb-4">
                {scheduleRules.map((rule) => (
                  <div key={rule.id} className="flex items-center justify-between bg-purple-50 rounded-lg p-3">
                    <div className="flex items-center gap-3">
                      <span className="font-medium text-sm w-28">{DAY_NAMES[rule.dayOfWeek]}</span>
                      <span className="text-sm text-text-light">
                        Ostatni slot: <strong className="text-primary">{rule.lastSlot}</strong>
                      </span>
                    </div>
                    <button
                      onClick={() => deleteScheduleRule(rule.id)}
                      className="p-1.5 text-red-500 hover:bg-red-100 rounded-lg transition-colors"
                      title="Usuń regułę"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* Add new rule */}
            <div className="flex flex-wrap gap-3 items-end border-t border-purple-100 pt-4">
              <div>
                <label className="block text-xs font-medium mb-1">Dzień tygodnia</label>
                <select
                  value={newRuleDay}
                  onChange={(e) => setNewRuleDay(Number(e.target.value))}
                  className="px-3 py-2 rounded-lg border border-purple-200 text-sm"
                >
                  {[1, 2, 3, 4, 5, 6].map((d) => (
                    <option key={d} value={d}>{DAY_NAMES[d]}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Ostatni dostępny slot</label>
                <select
                  value={newRuleLastSlot}
                  onChange={(e) => setNewRuleLastSlot(e.target.value)}
                  className="px-3 py-2 rounded-lg border border-purple-200 text-sm"
                >
                  {TIME_SLOTS.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>
              <button
                onClick={addScheduleRule}
                className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primary-dark transition-colors"
              >
                Dodaj regułę
              </button>
            </div>

            <p className="text-xs text-text-light mt-3">
              Przykład: Piątek, ostatni slot 15:00 — pacjenci mogą rezerwować do 15:00, po tej godzinie sloty będą zablokowane.
            </p>
          </div>

          {/* Block specific slots */}
          <div className="bg-white rounded-xl border border-purple-100 p-6">
            <h2 className="text-lg font-bold mb-1 flex items-center gap-2">
              <Lock size={20} className="text-accent" />
              Blokowanie terminów
            </h2>
            <p className="text-text-light text-sm mb-4">
              Blokuj pojedyncze godziny lub całe dni (np. urlop, szkolenie, przerwa).
            </p>

            <div className="flex flex-wrap gap-3 items-end mb-4">
              <div>
                <label className="block text-xs font-medium mb-1">Data</label>
                <input
                  type="date"
                  value={blockDate}
                  onChange={(e) => setBlockDate(e.target.value)}
                  className="px-3 py-2 rounded-lg border border-purple-200 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Godzina (opcja)</label>
                <select
                  value={blockTime}
                  onChange={(e) => setBlockTime(e.target.value)}
                  className="px-3 py-2 rounded-lg border border-purple-200 text-sm"
                >
                  <option value="">-- wybierz --</option>
                  {TIME_SLOTS.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>
              <button
                onClick={blockSlot}
                disabled={!blockDate || !blockTime}
                className="px-4 py-2 bg-accent text-white rounded-lg text-sm font-medium hover:bg-accent/90 transition-colors disabled:opacity-40"
              >
                Zablokuj godzinę
              </button>
              <button
                onClick={blockWholeDay}
                disabled={!blockDate}
                className="px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700 transition-colors disabled:opacity-40"
              >
                Zablokuj cały dzień
              </button>
            </div>

            {/* List of blocked slots */}
            {Object.keys(blockedByDate).length > 0 && (
              <div className="space-y-3 border-t border-purple-100 pt-4">
                <h3 className="text-sm font-medium">Zablokowane terminy:</h3>
                {Object.entries(blockedByDate)
                  .sort(([a], [b]) => a.localeCompare(b))
                  .map(([date, slots]) => (
                    <div key={date} className="bg-red-50 rounded-lg p-3">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium text-sm">{date}</span>
                        <button
                          onClick={() => unblockDay(date)}
                          className="text-xs text-red-600 hover:text-red-800 flex items-center gap-1"
                        >
                          <Unlock size={12} /> Odblokuj dzień
                        </button>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {slots
                          .sort((a, b) => a.time.localeCompare(b.time))
                          .map((slot) => (
                            <button
                              key={slot.id}
                              onClick={() => unblockSlot(slot.id)}
                              className="px-2 py-1 bg-red-100 text-red-700 rounded text-xs hover:bg-red-200 transition-colors flex items-center gap-1"
                              title="Kliknij, aby odblokować"
                            >
                              {slot.time} <X size={10} />
                            </button>
                          ))}
                      </div>
                    </div>
                  ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB: ADD APPOINTMENT */}
      {activeTab === 'add' && (
        <div className="bg-white rounded-xl border border-purple-100 p-6 max-w-2xl">
          <h2 className="text-lg font-bold mb-1 flex items-center gap-2">
            <Plus size={20} className="text-primary" />
            Dodaj wizytę ręcznie
          </h2>
          <p className="text-text-light text-sm mb-6">
            Dla pacjentów, którzy dzwonią telefonicznie lub przychodzą osobiście.
          </p>

          {addSuccess && (
            <div className="bg-green-50 border border-green-200 text-green-700 rounded-xl p-4 mb-6 flex items-center justify-between">
              <span>{addSuccess}</span>
              <button onClick={() => setAddSuccess('')} className="text-green-600"><X size={16} /></button>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1.5">Imię i nazwisko *</label>
              <input
                type="text"
                value={addName}
                onChange={(e) => setAddName(e.target.value)}
                placeholder="Jan Kowalski"
                className="w-full px-4 py-2.5 rounded-xl border border-purple-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">Telefon *</label>
              <input
                type="tel"
                value={addPhone}
                onChange={(e) => setAddPhone(e.target.value)}
                placeholder="123 456 789"
                className="w-full px-4 py-2.5 rounded-xl border border-purple-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">Email</label>
              <input
                type="email"
                value={addEmail}
                onChange={(e) => setAddEmail(e.target.value)}
                placeholder="jan@email.pl"
                className="w-full px-4 py-2.5 rounded-xl border border-purple-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">Usługa *</label>
              <select
                value={addService}
                onChange={(e) => setAddService(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-purple-200 focus:border-primary outline-none text-sm"
              >
                <optgroup label="Stomatologia">
                  {SERVICES.filter((s) => s.category === 'stomatologia').map((s) => (
                    <option key={s.id} value={s.id}>{s.name}</option>
                  ))}
                </optgroup>
                <optgroup label="Kosmetyka">
                  {SERVICES.filter((s) => s.category === 'kosmetyka').map((s) => (
                    <option key={s.id} value={s.id}>{s.name}</option>
                  ))}
                </optgroup>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">Data *</label>
              <input
                type="date"
                value={addDate}
                onChange={(e) => setAddDate(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-purple-200 focus:border-primary outline-none text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">Godzina *</label>
              <select
                value={addTime}
                onChange={(e) => setAddTime(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-purple-200 focus:border-primary outline-none text-sm"
              >
                <option value="">-- wybierz --</option>
                {TIME_SLOTS.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium mb-1.5">Uwagi</label>
              <textarea
                value={addNotes}
                onChange={(e) => setAddNotes(e.target.value)}
                placeholder="Dodatkowe informacje..."
                rows={2}
                className="w-full px-4 py-2.5 rounded-xl border border-purple-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm resize-none"
              />
            </div>
          </div>

          <button
            onClick={handleAddAppointment}
            disabled={addSubmitting || !addName || !addPhone || !addDate || !addTime}
            className="mt-6 w-full py-3 bg-primary text-white rounded-xl font-bold hover:bg-primary-dark transition-colors disabled:opacity-40"
          >
            {addSubmitting ? 'Dodawanie...' : 'Dodaj wizytę'}
          </button>
        </div>
      )}
    </div>
  )
}
