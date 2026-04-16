import { Phone, Mail, MapPin, Clock } from 'lucide-react'

function FacebookIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
    </svg>
  )
}
import Link from 'next/link'
import { CLINIC_INFO, PAYMENT_METHODS } from '@/lib/constants'

export function Footer() {
  return (
    <footer className="bg-primary-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">Dentystka</h3>
            <p className="text-purple-200 mb-4">{CLINIC_INFO.description}</p>
            <div className="flex gap-3">
              <a
                href={CLINIC_INFO.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors"
                aria-label="Facebook"
              >
                <FacebookIcon size={20} />
              </a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xl font-bold mb-4">Kontakt</h3>
            <ul className="space-y-3 text-purple-200">
              <li className="flex items-start gap-2">
                <MapPin size={18} className="mt-0.5 shrink-0" />
                {CLINIC_INFO.address}
              </li>
              <li className="flex items-center gap-2">
                <Phone size={18} className="shrink-0" />
                <a href={`tel:${CLINIC_INFO.phone.replace(/\s/g, '')}`} className="hover:text-white">
                  {CLINIC_INFO.phone}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={18} className="shrink-0" />
                <a href={`mailto:${CLINIC_INFO.email}`} className="hover:text-white">
                  {CLINIC_INFO.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="text-xl font-bold mb-4">Godziny otwarcia</h3>
            <ul className="space-y-1.5 text-purple-200">
              {Object.entries(CLINIC_INFO.hours).map(([day, hours]) => (
                <li key={day} className="flex justify-between">
                  <span>{day}</span>
                  <span className={hours === 'Zamknięte' ? 'text-accent-light' : ''}>
                    {hours}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Payment & copyright */}
        <div className="border-t border-white/10 mt-8 pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-purple-200 text-sm">
              Akceptujemy: {PAYMENT_METHODS.join(' • ')}
            </p>
            <p className="text-purple-300 text-sm">
              &copy; {new Date().getFullYear()} {CLINIC_INFO.fullName}
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
