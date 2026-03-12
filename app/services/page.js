import Link from 'next/link'

export const metadata = {
  title: 'Our Services — ROINET Solution',
  description: 'Explore ROINET\'s full portfolio: AEPS banking, money transfer, bill payments, insurance, PAN card, IRCTC travel, Micro ATM, and lending support.',
}

const SERVICES = [
  {
    id: 'aeps',
    icon: '🏧',
    tag: 'Banking',
    title: 'AEPS — Aadhaar Enabled Payment System',
    headline: 'Biometric Cash Withdrawal for Every Indian',
    body: 'Enable your customers to withdraw cash directly from their bank accounts using only their Aadhaar card and fingerprint. No debit card needed. No bank visit needed. 100% biometric authentication — fully secure and bank-agnostic.',
    bullets: [
      'Cash withdrawal using Aadhaar + fingerprint',
      'Balance enquiry and mini-statement',
      'Supports DBT subsidies and government relief funds',
      'Works with any bank account across India',
      'Industry-leading transaction success rate',
    ],
    highlight: 'Bank Agnostic',
    color: '#0F2D6B',
    bg: 'from-blue-50 to-indigo-50',
  },
  {
    id: 'dmt',
    icon: '💸',
    tag: 'Remittance',
    title: 'DMT — Domestic Money Transfer',
    headline: 'Send Money Across India in Seconds',
    body: 'Offer real-time, OTP-secured money transfer from your shop. Customers can send money to any bank account across India and Nepal — instantly, safely, and at the lowest cost.',
    bullets: [
      'Real-time transfer to any Indian bank account',
      'Nepal corridor supported',
      'OTP-secured transactions',
      'Highest platform success rate in the industry',
      'Attractive commission per transaction',
    ],
    highlight: 'Real-Time Transfer',
    color: '#059669',
    bg: 'from-green-50 to-emerald-50',
  },
  {
    id: 'matm',
    icon: '💳',
    tag: 'Banking',
    title: 'MATM — Micro ATM Services',
    headline: 'Card-Based Cash Withdrawal at Your Shop',
    body: 'Enable customers to withdraw cash using their debit cards through a compact Micro ATM device. Serve customers from any bank, at any time, including bank holidays.',
    bullets: [
      'Accepts debit cards from all major banks',
      'Compact, easy-to-use device',
      'Available on bank holidays and weekends',
      'No bank branch required',
      'Commission on every successful withdrawal',
    ],
    highlight: 'All Banks Supported',
    color: '#0D9488',
    bg: 'from-teal-50 to-cyan-50',
  },
  {
    id: 'bills',
    icon: '⚡',
    tag: 'Utility',
    title: 'BBPS — Bharat Bill Payment System',
    headline: 'Pay Any Bill from One Counter',
    body: 'Become the one-stop bill payment centre for your area. Offer payment for 100+ biller categories through the RBI-authorised Bharat Bill Payment System — electricity, gas, water, broadband, DTH and more.',
    bullets: [
      'Electricity bills (all state boards)',
      'Gas, water, and broadband payments',
      'Mobile postpaid and DTH recharges',
      'School and college fee payments',
      'Insurance premium payments',
    ],
    highlight: 'BBPS Authorised',
    color: '#D97706',
    bg: 'from-yellow-50 to-orange-50',
  },
  {
    id: 'insurance',
    icon: '🛡️',
    tag: 'Insurance',
    title: 'Insurance Services',
    headline: 'Protect Every Family in Your Community',
    body: 'Offer life, health and micro-insurance products to your customers. Partner with leading insurers to provide affordable protection to underserved communities who have never had access to insurance before.',
    bullets: [
      'Life insurance products',
      'Health and micro-health insurance',
      'Pradhan Mantri insurance schemes',
      'IRDAI-approved corporate agency',
      'Commission on every policy sold',
    ],
    highlight: 'IRDAI Approved',
    color: '#7C3AED',
    bg: 'from-purple-50 to-violet-50',
  },
  {
    id: 'pan',
    icon: '📄',
    tag: 'Government',
    title: 'PAN Card Services',
    headline: 'Instant EKYC PAN Cards — No Paperwork',
    body: 'Help customers apply for a PAN card digitally with only Aadhaar OTP authentication. No physical documents required. Customer receives PAN number within 2 hours and physical card within days.',
    bullets: [
      'EKYC-based, fully digital application',
      'Aadhaar OTP authentication only',
      'PAN number generated in ~2 hours',
      'Physical card delivered to customer address',
      'Income tax and GST filing assistance',
    ],
    highlight: 'Digital & Paperless',
    color: '#F97316',
    bg: 'from-orange-50 to-amber-50',
  },
  {
    id: 'travel',
    icon: '🚂',
    tag: 'Travel',
    title: 'IRCTC & Travel Booking',
    headline: 'Book Trains, Buses and Flights for Your Customers',
    body: 'Become an IRCTC Principal Agent and earn commission on every travel booking. Book train tickets, bus tickets and domestic flights — all from one platform.',
    bullets: [
      'IRCTC Principal Agency authorised',
      'Train ticket booking (all classes)',
      'Bus ticket booking pan-India',
      'Domestic flight booking',
      'Commission on every booking confirmed',
    ],
    highlight: 'IRCTC Principal Agency',
    color: '#E11D48',
    bg: 'from-rose-50 to-red-50',
  },
  {
    id: 'lending',
    icon: '🤝',
    tag: 'Lending',
    title: 'Lending & EMI Collection',
    headline: 'Help Customers Repay Loans Easily',
    body: 'Facilitate loan EMI collection for partnered lending institutions. Lending companies get real-time credit for collections; you earn an attractive commission for every payment collected.',
    bullets: [
      'Real-time credit to lending companies',
      'Significantly reduces collection costs for lenders',
      'Attractive retailer commission per payment',
      'Growing portfolio of lending partners',
      'Helps customers avoid loan defaults',
    ],
    highlight: 'Real-Time Settlement',
    color: '#475569',
    bg: 'from-slate-50 to-gray-50',
  },
]

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-navy-DEFAULT pt-32 pb-16 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-15"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.2) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
        <div className="relative max-w-7xl mx-auto px-5 text-center">
          <span className="section-eyebrow text-orange-300">Full Service Portfolio</span>
          <h1 className="section-title-white mb-4">25+ Services. One Platform. One Login.</h1>
          <p className="text-slate-300 text-lg max-w-2xl mx-auto">
            Everything your customers need, consolidated into a single easy-to-use platform — designed for India's most challenging last-mile environments.
          </p>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-5">
          <div className="flex flex-col gap-8">
            {SERVICES.map((svc, i) => (
              <div
                key={svc.id}
                id={svc.id}
                className={`rounded-3xl overflow-hidden bg-white border border-slate-100 shadow-sm grid lg:grid-cols-5 ${i % 2 === 1 ? '' : ''}`}
              >
                {/* Visual panel */}
                <div
                  className={`lg:col-span-2 bg-gradient-to-br ${svc.bg} flex flex-col justify-center p-10 ${i % 2 === 1 ? 'lg:order-2' : ''}`}
                >
                  <div className="text-6xl mb-5">{svc.icon}</div>
                  <span
                    className="text-xs font-bold uppercase tracking-widest mb-2"
                    style={{ color: svc.color }}
                  >
                    {svc.tag}
                  </span>
                  <h3 className="font-display font-700 text-navy-DEFAULT text-xl leading-snug mb-3" style={{ fontFamily: 'Sora,sans-serif', fontWeight: 700 }}>
                    {svc.title}
                  </h3>
                  <span
                    className="inline-block text-xs font-bold uppercase tracking-wide px-3 py-1.5 rounded-full mt-2"
                    style={{ background: `${svc.color}18`, color: svc.color }}
                  >
                    ✓ {svc.highlight}
                  </span>
                </div>

                {/* Content panel */}
                <div className={`lg:col-span-3 p-10 flex flex-col justify-center ${i % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <h2 className="section-title mb-4" style={{ fontSize: 'clamp(1.4rem, 2.5vw, 2rem)' }}>
                    {svc.headline}
                  </h2>
                  <p className="text-slate-600 text-base leading-relaxed mb-6">{svc.body}</p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-8">
                    {svc.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2">
                        <div
                          className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                          style={{ background: svc.color }}
                        >
                          <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <span className="text-slate-600 text-sm">{b}</span>
                      </li>
                    ))}
                  </ul>
                  <Link href="/become-partner" className="btn-primary self-start">
                    Offer This Service →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-navy-DEFAULT">
        <div className="max-w-4xl mx-auto px-5 text-center">
          <h2 className="section-title-white mb-4">Ready to Offer All These Services?</h2>
          <p className="text-slate-300 text-base mb-8">Join ROINET today and start earning commission on every transaction, every day.</p>
          <Link href="/become-partner" className="btn-primary text-base py-4 px-8">
            Apply to Become a Partner →
          </Link>
        </div>
      </section>
    </>
  )
}
