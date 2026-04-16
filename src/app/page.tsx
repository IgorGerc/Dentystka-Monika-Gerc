import Link from 'next/link'
import Image from 'next/image'
import {
  Phone,
  MapPin,
  Mail,
  Clock,
  Star,
  Award,
  Heart,
  Users,
  CreditCard,
  ChevronRight,
  Sparkles,
  ArrowRight,
} from 'lucide-react'
import { CLINIC_INFO, SERVICES, PAYMENT_METHODS } from '@/lib/constants'

function FacebookIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
    </svg>
  )
}

const dentalServices = SERVICES.filter((s) => s.category === 'stomatologia')
const cosmeticServices = SERVICES.filter((s) => s.category === 'kosmetyka')

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden min-h-[600px] lg:min-h-[700px]">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-primary-dark to-purple-950" />
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-full opacity-20">
            {/* Butterfly pattern overlay */}
            <div className="absolute top-10 left-[10%] w-24 h-24 border border-white/20 rounded-full" />
            <div className="absolute top-32 right-[15%] w-16 h-16 border border-white/10 rounded-full" />
            <div className="absolute bottom-20 left-[20%] w-32 h-32 border border-white/10 rounded-full" />
            <div className="absolute top-1/2 right-[10%] w-20 h-20 border border-white/15 rounded-full" />
          </div>
          <div className="absolute -top-20 -right-20 w-[500px] h-[500px] bg-accent/20 rounded-full blur-[100px]" />
          <div className="absolute -bottom-20 -left-20 w-[400px] h-[400px] bg-primary-light/20 rounded-full blur-[100px]" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-36">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-8">
                <Award size={16} className="text-yellow-300" />
                <span className="text-purple-100 text-sm font-medium">
                  Laureatka &quot;Orły Stomatologii&quot; 2020
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6 text-white">
                Twój uśmiech{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-300 via-purple-200 to-violet-300">
                  w dobrych rękach
                </span>
              </h1>

              <p className="text-lg sm:text-xl text-purple-200 mb-10 max-w-xl leading-relaxed">
                Stomatologia i medycyna estetyczna w Piasecznie.
                Kompleksowa opieka dla całej rodziny w ciepłej, przyjaznej atmosferze.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <Link
                  href="/rezerwacja"
                  className="group inline-flex items-center justify-center gap-2 bg-white text-primary font-bold px-8 py-4 rounded-2xl hover:bg-purple-50 transition-all text-lg shadow-xl shadow-black/20"
                >
                  Umów wizytę
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <a
                  href={`tel:${CLINIC_INFO.phone.replace(/\s/g, '')}`}
                  className="inline-flex items-center justify-center gap-2 border-2 border-white/20 text-white font-medium px-8 py-4 rounded-2xl hover:bg-white/10 transition-all backdrop-blur-sm"
                >
                  <Phone size={18} />
                  {CLINIC_INFO.phone}
                </a>
              </div>

              {/* Stats */}
              <div className="flex flex-wrap gap-8">
                <div>
                  <div className="flex gap-1 mb-1">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star
                        key={i}
                        size={14}
                        className={i <= Math.floor(CLINIC_INFO.googleRating) ? 'text-yellow-300 fill-yellow-300' : 'text-yellow-300/40'}
                      />
                    ))}
                  </div>
                  <p className="text-purple-300 text-sm">
                    {CLINIC_INFO.googleRating}/5 — {CLINIC_INFO.googleReviews} opinii
                  </p>
                </div>
                <div>
                  <p className="text-white font-bold text-lg">521+</p>
                  <p className="text-purple-300 text-sm">obserwujących</p>
                </div>
                <div>
                  <p className="text-white font-bold text-lg">2 w 1</p>
                  <p className="text-purple-300 text-sm">stomatologia + kosmetyka</p>
                </div>
              </div>
            </div>

            {/* Hero image */}
            <div className="hidden lg:block relative">
              <div className="relative w-full aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border-2 border-white/10">
                <Image
                  src="/images/monika-gerc.jpg"
                  alt="lek. Monika Gerc — stomatolog"
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 1024px) 0vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-purple-900/60 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <p className="text-white font-bold text-xl">lek. Monika Gerc</p>
                  <p className="text-purple-200">Stomatolog &bull; Medycyna estetyczna</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DENTAL SERVICES */}
      <section id="uslugi" className="py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block text-primary font-semibold text-sm uppercase tracking-wider mb-3">
              Nasza oferta
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-text mb-4">
              Usługi stomatologiczne
            </h2>
            <p className="text-text-light max-w-2xl mx-auto text-lg">
              Kompleksowa opieka stomatologiczna dla dzieci i dorosłych
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {dentalServices.map((service, i) => (
              <Link
                key={service.id}
                href={`/rezerwacja?usluga=${service.id}`}
                className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-purple-50 hover:border-purple-200 hover:-translate-y-1"
              >
                {/* Gradient top bar */}
                <div className={`h-1.5 bg-gradient-to-r ${service.color}`} />
                <div className="p-6">
                  {/* Number badge */}
                  <div className={`inline-flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br ${service.color} text-white font-bold text-sm mb-4`}>
                    {String(i + 1).padStart(2, '0')}
                  </div>
                  <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors">
                    {service.name}
                  </h3>
                  <p className="text-text-light text-sm mb-4 leading-relaxed">
                    {service.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-text-light flex items-center gap-1.5 bg-purple-50 px-2.5 py-1 rounded-full">
                      <Clock size={12} />
                      ok. {service.duration} min
                    </span>
                    <span className="text-primary text-sm font-medium flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      Umów <ChevronRight size={14} />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* COSMETIC SERVICES */}
      <section id="kosmetyka" className="py-20 sm:py-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-pink-50 via-purple-50 to-rose-50" />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-pink-200/30 rounded-full blur-[120px]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-2 text-accent font-semibold text-sm uppercase tracking-wider mb-3">
              <Sparkles size={16} />
              Nowa oferta
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-text mb-4">
              Medycyna estetyczna
            </h2>
            <p className="text-text-light max-w-2xl mx-auto text-lg">
              Profesjonalne zabiegi kosmetyczne w gabinecie lekarskim — bezpiecznie i z dbałością o naturalny efekt
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {cosmeticServices.map((service) => (
              <Link
                key={service.id}
                href={`/rezerwacja?usluga=${service.id}`}
                className="group relative bg-white/80 backdrop-blur-sm rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-pink-100 hover:border-pink-300 hover:-translate-y-1"
              >
                <div className="p-6">
                  <div className={`inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br ${service.color} text-white mb-4`}>
                    <Sparkles size={22} />
                  </div>
                  <h3 className="text-lg font-bold mb-2 group-hover:text-accent transition-colors">
                    {service.name}
                  </h3>
                  <p className="text-text-light text-sm mb-4 leading-relaxed">
                    {service.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-text-light flex items-center gap-1.5 bg-pink-50 px-2.5 py-1 rounded-full">
                      <Clock size={12} />
                      ok. {service.duration} min
                    </span>
                    <span className="text-accent text-sm font-medium flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      Umów <ChevronRight size={14} />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* TEAM / ABOUT */}
      <section id="o-nas" className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block text-primary font-semibold text-sm uppercase tracking-wider mb-3">
              Poznaj nas
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-text mb-4">
              Nasz zespół
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            {/* Photos grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-lg">
                <Image
                  src="/images/team-1.jpg"
                  alt="Zespół gabinetu Dentystka"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 50vw, 25vw"
                />
              </div>
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-lg mt-8">
                <Image
                  src="/images/team-2.jpg"
                  alt="Zespół gabinetu Dentystka"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 50vw, 25vw"
                />
              </div>
            </div>

            {/* Description */}
            <div>
              <h3 className="text-2xl font-bold mb-6">
                Gabinet z duszą i motylkami
              </h3>
              <p className="text-text-light text-lg mb-6 leading-relaxed">
                <strong className="text-text">Dentystka Stomatologia Rodzinna</strong> to gabinet
                prowadzony przez <strong className="text-text">lek. Monikę Gerc</strong>, w którym
                każdy pacjent traktowany jest indywidualnie i z najwyższą troską.
              </p>
              <p className="text-text-light text-lg mb-8 leading-relaxed">
                Specjalizujemy się w leczeniu zarówno dzieci, jak i dorosłych.
                Oprócz stomatologii oferujemy zabiegi medycyny estetycznej.
                Naszym celem jest sprawienie, by każda wizyta była komfortowym
                doświadczeniem — nawet dla najmłodszych pacjentów.
              </p>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-bg rounded-2xl p-5 border border-purple-100">
                  <Award className="text-primary mb-3" size={28} />
                  <p className="font-bold text-text">Orły Stomatologii</p>
                  <p className="text-sm text-text-light">Laureatka 2020</p>
                </div>
                <div className="bg-bg rounded-2xl p-5 border border-purple-100">
                  <Star className="text-yellow-500 mb-3 fill-yellow-500" size={28} />
                  <p className="font-bold text-text">{CLINIC_INFO.googleRating}/5</p>
                  <p className="text-sm text-text-light">{CLINIC_INFO.googleReviews} opinii Google</p>
                </div>
                <div className="bg-bg rounded-2xl p-5 border border-purple-100">
                  <Heart className="text-accent mb-3" size={28} />
                  <p className="font-bold text-text">Dla całej rodziny</p>
                  <p className="text-sm text-text-light">Dzieci i dorośli</p>
                </div>
                <div className="bg-bg rounded-2xl p-5 border border-purple-100">
                  <CreditCard className="text-green-600 mb-3" size={28} />
                  <p className="font-bold text-text">Wygodne płatności</p>
                  <p className="text-sm text-text-light">BLIK, karta, raty</p>
                </div>
              </div>
            </div>
          </div>

          {/* Award photo */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg">
              <Image
                src="/images/award.jpg"
                alt="Monika Gerc — nagroda"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg">
              <Image
                src="/images/team-3.jpg"
                alt="Zespół gabinetu"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg">
              <Image
                src="/images/gabinet.jpg"
                alt="Wnętrze gabinetu Dentystka"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block text-primary font-semibold text-sm uppercase tracking-wider mb-3">
              Opinie
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-text mb-4">
              Co mówią nasi pacjenci
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                text: 'Pani doktor jest moją ulubioną dentystką. Pozytywne podejście i dokładne leczenie. Polecam serdecznie!',
                author: 'Pacjentka',
                source: 'ZnanyLekarz',
              },
              {
                text: 'Wspaniała atmosfera, cierpliwe podejście do dzieci. Moje córki nie boją się dentysty dzięki Pani Monice.',
                author: 'Mama dwóch pacjentek',
                source: 'Google',
              },
              {
                text: 'Profesjonalizm na najwyższym poziomie. Wszystko dokładnie wytłumaczone, bez pośpiechu. Gorąco polecam!',
                author: 'Stały pacjent',
                source: 'Google',
              },
            ].map((review, i) => (
              <div
                key={i}
                className="relative bg-white rounded-2xl p-8 shadow-sm border border-purple-100"
              >
                {/* Quote mark */}
                <div className="absolute top-4 right-6 text-6xl text-purple-100 font-serif leading-none">
                  &ldquo;
                </div>
                <div className="flex gap-1 mb-5">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} size={18} className="text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-text-light mb-6 leading-relaxed relative z-10">
                  {review.text}
                </p>
                <div className="flex items-center justify-between">
                  <p className="font-bold text-text">— {review.author}</p>
                  <span className="text-xs text-text-light bg-purple-50 px-2 py-1 rounded-full">
                    {review.source}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="kontakt" className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block text-primary font-semibold text-sm uppercase tracking-wider mb-3">
              Skontaktuj się
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-text mb-4">
              Kontakt
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Contact cards */}
            <div className="grid grid-cols-2 gap-4">
              <a
                href={`tel:${CLINIC_INFO.phone.replace(/\s/g, '')}`}
                className="flex flex-col items-center bg-bg rounded-2xl p-6 hover:shadow-lg transition-all group border border-purple-100 hover:border-primary"
              >
                <div className="w-14 h-14 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-3 group-hover:bg-primary group-hover:text-white transition-colors">
                  <Phone size={24} />
                </div>
                <h3 className="font-bold mb-1 text-sm">Telefon</h3>
                <p className="text-text-light text-sm">{CLINIC_INFO.phone}</p>
              </a>

              <a
                href={`mailto:${CLINIC_INFO.email}`}
                className="flex flex-col items-center bg-bg rounded-2xl p-6 hover:shadow-lg transition-all group border border-purple-100 hover:border-primary"
              >
                <div className="w-14 h-14 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-3 group-hover:bg-primary group-hover:text-white transition-colors">
                  <Mail size={24} />
                </div>
                <h3 className="font-bold mb-1 text-sm">Email</h3>
                <p className="text-text-light text-xs">{CLINIC_INFO.email}</p>
              </a>

              <div className="flex flex-col items-center bg-bg rounded-2xl p-6 border border-purple-100">
                <div className="w-14 h-14 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-3">
                  <Clock size={24} />
                </div>
                <h3 className="font-bold mb-1 text-sm">Godziny</h3>
                <p className="text-text-light text-sm">Pon–Sob 11–20</p>
              </div>

              <a
                href={CLINIC_INFO.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center bg-bg rounded-2xl p-6 hover:shadow-lg transition-all group border border-purple-100 hover:border-primary"
              >
                <div className="w-14 h-14 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-3 group-hover:bg-primary group-hover:text-white transition-colors">
                  <FacebookIcon size={24} />
                </div>
                <h3 className="font-bold mb-1 text-sm">Facebook</h3>
                <p className="text-text-light text-sm">Obserwuj nas</p>
              </a>
            </div>

            {/* Map */}
            <div className="rounded-2xl overflow-hidden shadow-lg border border-purple-100">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2448.5!2d20.837!3d52.073!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNTLCsDA0JzIzLjAiTiAyMMKwNTAnMTMuMCJF!5e0!3m2!1spl!2spl!4v1"
                width="100%"
                height="300"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Lokalizacja gabinetu"
              />
              <div className="bg-white p-5">
                <p className="font-bold mb-1">{CLINIC_INFO.fullName}</p>
                <p className="text-text-light flex items-center gap-2 text-sm">
                  <MapPin size={16} className="text-primary shrink-0" />
                  {CLINIC_INFO.address}
                </p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center mt-16">
            <div className="inline-flex flex-col items-center bg-gradient-to-br from-primary to-primary-dark rounded-3xl p-10 text-white shadow-xl">
              <h3 className="text-2xl font-bold mb-3">Gotowy na wizytę?</h3>
              <p className="text-purple-200 mb-6">Zarezerwuj termin online w kilka kliknięć</p>
              <Link
                href="/rezerwacja"
                className="group inline-flex items-center gap-2 bg-white text-primary font-bold px-8 py-4 rounded-2xl hover:bg-purple-50 transition-colors text-lg"
              >
                Umów wizytę
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
