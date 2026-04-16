'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Menu, X, Phone } from 'lucide-react'
import { CLINIC_INFO } from '@/lib/constants'

export function Header() {
  const [isOpen, setIsOpen] = useState(false)

  const navLinks = [
    { href: '/#uslugi', label: 'Stomatologia' },
    { href: '/#kosmetyka', label: 'Kosmetyka' },
    { href: '/#o-nas', label: 'O nas' },
    { href: '/#kontakt', label: 'Kontakt' },
    { href: '/rezerwacja', label: 'Umów wizytę', cta: true },
  ]

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <ButterflyIcon />
            <div>
              <span className="text-2xl font-bold text-primary">
                <span className="text-3xl">D</span>entystka
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={
                  link.cta
                    ? 'bg-primary text-white px-5 py-2.5 rounded-xl font-medium hover:bg-primary-dark transition-colors'
                    : 'text-text-light hover:text-primary transition-colors font-medium'
                }
              >
                {link.label}
              </Link>
            ))}
            <a
              href={`tel:${CLINIC_INFO.phone.replace(/\s/g, '')}`}
              className="flex items-center gap-1.5 text-accent font-medium"
            >
              <Phone size={16} />
              {CLINIC_INFO.phone}
            </a>
          </nav>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 text-text-light"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? 'Zamknij menu' : 'Otwórz menu'}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile nav */}
        {isOpen && (
          <nav className="md:hidden pb-4 border-t">
            <div className="flex flex-col gap-2 pt-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={
                    link.cta
                      ? 'bg-primary text-white px-5 py-3 rounded-xl font-medium text-center'
                      : 'px-4 py-3 text-text-light hover:text-primary transition-colors font-medium'
                  }
                >
                  {link.label}
                </Link>
              ))}
              <a
                href={`tel:${CLINIC_INFO.phone.replace(/\s/g, '')}`}
                className="flex items-center justify-center gap-2 px-4 py-3 text-accent font-medium"
              >
                <Phone size={16} />
                {CLINIC_INFO.phone}
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}

function ButterflyIcon() {
  return (
    <svg width="36" height="36" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M50 50C35 30 10 25 15 50C20 75 45 65 50 50Z"
        fill="#c084fc"
        stroke="#7c3aed"
        strokeWidth="2"
      />
      <path
        d="M50 50C65 30 90 25 85 50C80 75 55 65 50 50Z"
        fill="#c084fc"
        stroke="#7c3aed"
        strokeWidth="2"
      />
      <path
        d="M50 50C40 40 30 45 35 55C40 65 48 58 50 50Z"
        fill="#f0abfc"
        stroke="#7c3aed"
        strokeWidth="1.5"
      />
      <path
        d="M50 50C60 40 70 45 65 55C60 65 52 58 50 50Z"
        fill="#f0abfc"
        stroke="#7c3aed"
        strokeWidth="1.5"
      />
      <line x1="50" y1="45" x2="50" y2="70" stroke="#7c3aed" strokeWidth="2" />
      <circle cx="46" cy="42" r="2" fill="#7c3aed" />
      <circle cx="54" cy="42" r="2" fill="#7c3aed" />
      <line x1="46" y1="42" x2="42" y2="35" stroke="#7c3aed" strokeWidth="1.5" />
      <line x1="54" y1="42" x2="58" y2="35" stroke="#7c3aed" strokeWidth="1.5" />
    </svg>
  )
}
