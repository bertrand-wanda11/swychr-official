export interface ProductPillar {
  id: string
  name: string
  icon: string
  gradient: string
  headline: string
  description: string
  bullets: string[]
  ctaStep: string
}

export interface UseCaseStory {
  id: string
  name: string
  emoji: string
  quote: string
  tools: string[]
  keyTools: string[]
}

export interface FaqItem {
  category: string
  question: string
  answer: string
}

export interface LegalDoc {
  title: string
  sections: string[]
}

export const PRODUCTS: ProductPillar[] = [
  {
    id: 'wallet',
    name: 'Stablecoin E-Wallet & P2P',
    icon: '◎',
    gradient: '#8312aa,#27053a',
    headline: 'Send, receive, and hold dollars without bank hurdles',
    description:
      'Protect your hard-earned wealth from local currency devaluation. Hold dollar-backed stablecoins (USDC, USDT, and pUSD) in a high-speed wallet. Send funds instantly to any SwyChr user globally using just their tag or phone number—free and sub-second.',
    bullets: [
      'Instant internal P2P transfers across borders',
      'On-chain deposits and withdrawals on Base, Polygon, Tron, Arbitrum, Ethereum, Solana',
      'Built-in multi-asset swap engine at live market rates',
    ],
    ctaStep: 'Send or swap in seconds',
  },
  {
    id: 'cards',
    name: 'USD Virtual Cards',
    icon: '▭',
    gradient: '#27053a,#8312aa',
    headline: 'Pay anywhere online and tap in-store worldwide',
    description:
      'Overcome local card transaction limits. Generate instant virtual USD cards funded straight from your stablecoin balance.',
    bullets: [
      'Contactless ready: add to Apple Pay and Google Wallet for tap-to-pay at POS terminals worldwide',
      'Pay for Netflix, AWS, OpenAI, Spotify, Google Workspace, Meta Ads, Amazon, AliExpress, ASOS',
      'Real-time transaction notifications and instant card freezing',
    ],
    ctaStep: 'Create your card and tap to pay',
  },
  {
    id: 'accounts',
    name: 'Multi-Currency Virtual Accounts',
    icon: '£$€',
    gradient: '#670e88,#ae65c8',
    headline: 'Get paid like a local in 5+ global currencies',
    description:
      'No more losing 10% to intermediary correspondent banks or waiting a week for wire transfers. SwyChr issues dedicated, named receiving accounts to collect payments worldwide.',
    bullets: [
      'USD: ACH & FedWire routing numbers',
      'EUR: dedicated SEPA IBAN',
      'GBP: UK Sort Code & Account Number',
      'BRL (PIX) & COP corridors',
      'Instant off-ramp to Mobile Money or local bank',
    ],
    ctaStep: 'Share your account details and get paid',
  },
  {
    id: 'bridge',
    name: 'Local On & Off-Ramps',
    icon: '⇄',
    gradient: '#3b0853,#9636b7',
    headline: 'Seamless bridge between cash, mobile money, and crypto',
    description:
      'Move fluidly between your local currency and global digital dollars. Cash out into Mobile Money in seconds or fund your stablecoin wallet directly from your domestic provider.',
    bullets: [
      'MTN MoMo, Orange Money, M-Pesa, Airtel Money across Cameroon, Rwanda, Ivory Coast, Senegal, Ghana, and beyond',
      'Real-time bank account transfers across key supported jurisdictions',
    ],
    ctaStep: 'Cash in or out to Mobile Money',
  },
  {
    id: 'earn',
    name: 'Web3 Earn',
    icon: '↗',
    gradient: '#670e88,#d9a400',
    headline: 'Put your idle dollars to work',
    description:
      'Beat inflation with institutional-grade decentralized finance simplified for everyday users.',
    bullets: [
      'Stablecoin yield on idle USDC and stablecoin holdings with zero lockup penalties',
      'On-chain staking: verified pools inside the wallet',
      'Tokenized stocks & RWAs (Coming Soon): fractional shares from $1',
    ],
    ctaStep: 'Start earning on idle dollars',
  },
  {
    id: 'utilities',
    name: 'Lifestyle & Utilities',
    icon: '⚡',
    gradient: '#500b6c,#cb9bdb',
    headline: 'Pay for everyday utilities and top up across continents',
    description:
      'Use your digital wallet balance to take care of everyday essentials for yourself and family back home.',
    bullets: [
      'Airtime & mobile data: 600+ operators in 125+ countries',
      'Gift cards: Amazon, Apple, Steam, PlayStation, Uber',
      'Bills: ENEO, Camwater, Canal+, DSTV and regional utilities',
    ],
    ctaStep: 'Top up and pay bills in-app',
  },
]

export const USE_CASES: UseCaseStory[] = [
  {
    id: 'freelancers',
    name: 'Freelancers & Remote Workers',
    emoji: '💻',
    quote:
      'I do UX design for clients in London and New York from Douala. Traditional wire transfers took 5 days and cost me up to $45 in fees. With SwyChr, my clients pay my dedicated EUR and USD virtual accounts, and I off-ramp directly to my MTN Mobile Money in under two minutes.',
    tools: ['accounts', 'cards', 'bridge'],
    keyTools: ['Virtual Foreign IBANs', 'Instant USD Cards for SaaS tools', 'Mobile Money Off-ramp'],
  },
  {
    id: 'diaspora',
    name: 'Cross-Border Families & Diaspora',
    emoji: '🏡',
    quote:
      'Sending money back home used to mean queuing at an agent desk and paying predatory FX spreads. With SwyChr, I convert my salary into stablecoins, send to my family via P2P for free, and pay my parents’ electricity and utility bills directly from the app.',
    tools: ['wallet', 'utilities', 'bridge'],
    keyTools: ['Free P2P Remittance', '125+ Country Bill Payment', 'Telco Airtime Top-ups'],
  },
  {
    id: 'nomads',
    name: 'Digital Nomads & Global Travelers',
    emoji: '✈️',
    quote:
      'Traveling across Africa and Europe is complicated when your domestic card gets blocked abroad. I generate a SwyChr USD card, add it to my Apple Watch, and tap to pay for hotels, Uber, and coffee across Lisbon, Nairobi, and Kigali without foreign transaction penalties.',
    tools: ['cards', 'wallet', 'bridge'],
    keyTools: ['Contactless Virtual Cards (Apple/Google Pay)', 'Multi-chain on-ramps'],
  },
  {
    id: 'traders',
    name: 'Digital Savers & Web3 Traders',
    emoji: '📈',
    quote:
      'Local inflation was eating away at my cash savings. I use SwyChr to hold my emergency fund in digital dollars, collect daily yield on my stablecoin balance, and bridge funds across Arbitrum and Base without complex Web3 wallet setups.',
    tools: ['earn', 'wallet'],
    keyTools: ['High-Yield Stablecoin Vaults', 'Multi-Chain Wallet', 'pUSD Storage'],
  },
]

export const SECURITY_PILLARS = [
  {
    title: 'Biometric & Connect ID',
    description: 'FaceID, fingerprint recognition, and hardware-bound session management.',
  },
  {
    title: 'MPC Security',
    description:
      'Non-custodial transparency with safe multi-signature infrastructure safeguarding on-chain flows.',
  },
  {
    title: 'IP & Device Whitelisting',
    description: 'Mandatory fraud protection for all card issuance and withdrawal activity.',
  },
  {
    title: 'Regulated Footprint',
    description:
      'Licensed cooperative and microfinance banking partners anchored across operating jurisdictions.',
  },
]

export const REGIONS = [
  {
    name: 'West & Central Africa',
    countries: [
      'Cameroon',
      'Nigeria',
      'Ghana',
      'Ivory Coast',
      'Senegal',
      'Chad',
      'Niger',
      'CAR',
    ],
  },
  {
    name: 'East Africa',
    countries: ['Rwanda', 'Kenya', 'Uganda', 'Tanzania'],
  },
  {
    name: 'Global Offramps & Onramps',
    countries: ['USA', 'UK', 'Eurozone (24 SEPA EUR countries)', 'Brazil', 'Colombia', 'UAE'],
  },
]

export const CARRIERS = ['MTN MoMo', 'Orange Money', 'M-Pesa', 'Airtel Money', 'Vodafone', 'SEPA']

export const FAQS: FaqItem[] = [
  {
    category: 'Getting started',
    question: 'How do I open an account?',
    answer: 'Download the app and sign up. Account opening is self-serve and instant.',
  },
  {
    category: 'Getting started',
    question: 'Which stablecoins can I hold?',
    answer: 'USDC, USDT and pUSD.',
  },
  {
    category: 'Cards',
    question: 'Can I add my card to Apple Pay or Google Wallet?',
    answer: 'Yes. SwyChr USD virtual cards are contactless-ready for both.',
  },
  {
    category: 'Cards',
    question: 'How do I freeze a card?',
    answer: 'Open the card in the app and tap Freeze. It takes effect instantly.',
  },
  {
    category: 'Money movement',
    question: 'How do I cash out to Mobile Money?',
    answer:
      'Choose Off-ramp in the app, pick your provider (MTN MoMo, Orange Money, M-Pesa, Airtel Money) and confirm.',
  },
  {
    category: 'Money movement',
    question: 'Which currencies can I receive?',
    answer: 'USD (ACH & FedWire), EUR (SEPA), GBP (Faster Payments), BRL (PIX) and COP.',
  },
  {
    category: 'Safety',
    question: 'Is SwyChr a bank?',
    answer:
      'No. SwyChr is a technology platform; banking and remittance services are provided by licensed partners and regulated cooperative entities.',
  },
  {
    category: 'Safety',
    question: 'How is my account protected?',
    answer:
      'Biometrics, MPC security, and mandatory IP and device whitelisting for card issuance and withdrawals.',
  },
]

export const LEGAL_DOCS: Record<string, LegalDoc> = {
  privacy: {
    title: 'Privacy Policy',
    sections: [
      'Information we collect',
      'How we use information',
      'Sharing with partners',
      'Your rights',
      'Contact',
    ],
  },
  terms: {
    title: 'Terms of Service',
    sections: [
      'Using SwyChr',
      'Accounts & eligibility',
      'Fees & limits',
      'Prohibited activity',
      'Liability',
      'Changes to terms',
    ],
  },
  compliance: {
    title: 'Compliance & KYC Standards',
    sections: [
      'Identity verification (KYC)',
      'Anti-money-laundering',
      'Regulated partners',
      'Fraud & device controls',
      'Reporting concerns',
    ],
  },
}

export const FOOTER_COLUMNS = [
  {
    heading: 'Services',
    links: [
      { label: 'Stablecoin E-Wallet', to: '/wallet' },
      { label: 'Virtual USD Cards', to: '/cards' },
      { label: 'Global Virtual Accounts', to: '/accounts' },
      { label: 'Mobile Money Bridge', to: '/bridge' },
      { label: 'Earn & Staking', to: '/earn' },
      { label: 'Airtime & Utilities', to: '/utilities' },
    ],
  },
  {
    heading: 'Use Cases & Solutions',
    links: [
      { label: 'Freelancers & Remote Workers', to: '/freelancers' },
      { label: 'Diaspora & Family Remittances', to: '/diaspora' },
      { label: 'Cross-Border Traders', to: '/traders' },
      { label: 'Digital Nomads', to: '/nomads' },
    ],
  },
  {
    heading: 'Resources & Support',
    links: [
      { label: 'Help Center / FAQ', to: '/help' },
      { label: 'Developer API (SwychConnect)', to: '/api' },
      { label: 'Status Page', to: '/status' },
      { label: 'Fee Schedule & Limits', to: '/fees' },
      { label: 'Contact Support', to: '/contact' },
    ],
  },
  {
    heading: 'Corporate & Legal',
    links: [
      { label: 'Privacy Policy', to: '/privacy' },
      { label: 'Terms of Service', to: '/terms' },
      { label: 'Compliance & KYC Standards', to: '/compliance' },
      { label: 'theswychgroup.io ↗', href: 'https://theswychgroup.io' },
    ],
  },
]