export const CLINIC_INFO = {
  name: 'Dentystka',
  fullName: 'Dentystka Stomatologia Rodzinna Monika Gerc',
  owner: 'lek. Monika Gerc',
  address: 'Gołkowska 17, 05-502 Piaseczno',
  phone: '797 787 070',
  email: 'dentystkapiaseczno@gmail.com',
  facebook: 'https://www.facebook.com/dentystkapiaseczno/',
  googleRating: 4.8,
  googleReviews: 35,
  description:
    'Zajmujemy się kompleksowym leczeniem stomatologicznym dzieci i dorosłych, ze szczególnym uwzględnieniem potrzeb najmłodszych pacjentów.',
  hours: {
    'Poniedziałek': '11:00 – 20:00',
    'Wtorek': '11:00 – 20:00',
    'Środa': '11:00 – 20:00',
    'Czwartek': '11:00 – 20:00',
    'Piątek': '11:00 – 20:00',
    'Sobota': '11:00 – 20:00',
    'Niedziela': 'Zamknięte',
  },
} as const

export const SERVICES = [
  {
    id: 'przeglad',
    name: 'Badanie stomatologiczne',
    description: 'Kompleksowy przegląd jamy ustnej z planem leczenia.',
    duration: 30,
    category: 'stomatologia' as const,
    color: 'from-violet-500 to-purple-600',
  },
  {
    id: 'prochnica',
    name: 'Leczenie próchnicy',
    description: 'Usuwanie próchnicy i odbudowa zęba kompozytem.',
    duration: 60,
    category: 'stomatologia' as const,
    color: 'from-blue-500 to-indigo-600',
  },
  {
    id: 'kanalowe',
    name: 'Leczenie kanałowe',
    description: 'Endodontyczne leczenie kanałowe z użyciem nowoczesnych technik.',
    duration: 90,
    category: 'stomatologia' as const,
    color: 'from-sky-500 to-blue-600',
  },
  {
    id: 'chirurgia',
    name: 'Chirurgia stomatologiczna',
    description: 'Ekstrakcje zębów i drobne zabiegi chirurgiczne.',
    duration: 60,
    category: 'stomatologia' as const,
    color: 'from-teal-500 to-cyan-600',
  },
  {
    id: 'wybielanie',
    name: 'Wybielanie zębów',
    description: 'Profesjonalne wybielanie dla pięknego, białego uśmiechu.',
    duration: 60,
    category: 'stomatologia' as const,
    color: 'from-amber-400 to-orange-500',
  },
  {
    id: 'kamien',
    name: 'Usuwanie kamienia nazębnego',
    description: 'Skaling i polerowanie dla zdrowych dziąseł.',
    duration: 45,
    category: 'stomatologia' as const,
    color: 'from-emerald-500 to-green-600',
  },
  {
    id: 'piaskowanie',
    name: 'Piaskowanie',
    description: 'Usuwanie osadów i przebarwień metodą piaskowania.',
    duration: 30,
    category: 'stomatologia' as const,
    color: 'from-lime-500 to-emerald-600',
  },
  {
    id: 'estetyczna',
    name: 'Stomatologia estetyczna',
    description: 'Bonding, licówki i inne zabiegi poprawiające estetykę uśmiechu.',
    duration: 60,
    category: 'stomatologia' as const,
    color: 'from-pink-500 to-rose-600',
  },
  {
    id: 'protezy',
    name: 'Protezy',
    description: 'Protezy częściowe i całkowite — przywracamy piękny uśmiech.',
    duration: 60,
    category: 'stomatologia' as const,
    color: 'from-purple-500 to-violet-600',
  },
  {
    id: 'kwas-hialuronowy',
    name: 'Kwas hialuronowy',
    description: 'Modelowanie ust i wypełnianie zmarszczek kwasem hialuronowym.',
    duration: 45,
    category: 'kosmetyka' as const,
    color: 'from-rose-400 to-pink-500',
  },
  {
    id: 'botox',
    name: 'Toksyna botulinowa',
    description: 'Redukcja zmarszczek mimicznych — czoło, lwia zmarszczka, kurze łapki.',
    duration: 30,
    category: 'kosmetyka' as const,
    color: 'from-fuchsia-400 to-purple-500',
  },
  {
    id: 'mezoterapia',
    name: 'Mezoterapia igłowa',
    description: 'Odżywienie i regeneracja skóry twarzy koktajlami witaminowymi.',
    duration: 45,
    category: 'kosmetyka' as const,
    color: 'from-pink-400 to-fuchsia-500',
  },
  {
    id: 'osocze',
    name: 'Osocze bogatopłytkowe',
    description: 'Naturalna regeneracja skóry z wykorzystaniem własnego osocza.',
    duration: 60,
    category: 'kosmetyka' as const,
    color: 'from-red-400 to-rose-500',
  },
  {
    id: 'peelingi',
    name: 'Peelingi medyczne',
    description: 'Profesjonalne peelingi chemiczne dla odnowy i rozświetlenia skóry.',
    duration: 30,
    category: 'kosmetyka' as const,
    color: 'from-orange-400 to-amber-500',
  },
] as const

export const PAYMENT_METHODS = [
  'Gotówka',
  'Karta płatnicza',
  'BLIK',
  'Przelew',
  'Revolut',
  'Raty',
] as const

export const TIME_SLOTS = [
  '11:00', '11:30', '12:00', '12:30',
  '13:00', '13:30', '14:00', '14:30',
  '15:00', '15:30', '16:00', '16:30',
  '17:00', '17:30', '18:00', '18:30',
  '19:00', '19:30',
] as const

export const DAY_NAMES = [
  'Niedziela', 'Poniedziałek', 'Wtorek', 'Środa',
  'Czwartek', 'Piątek', 'Sobota',
] as const

export const ADMIN_PASSWORD = 'dentystka2024'
