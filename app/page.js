import Link from 'next/link'

/* ─── DATA ─────────────────────────────────────────────────────── */
const STATS = [
  { value: '4 Crore+',   label: 'Customers Served',       suffix: '' },
  { value: '70,000+',    label: 'Active CSP Partners',     suffix: '' },
  { value: '773',        label: 'Districts Covered',       suffix: '' },
  { value: '$5 Billion', label: 'Gross Transaction Value', suffix: '' },
]

const SERVICES = [
  {
    icon: '🏧',
    title: 'AEPS Banking',
    desc: 'Aadhaar-based cash withdrawal, balance enquiry and mini-statement using biometric authentication. Bank-agnostic and fully secure.',
    tag: 'Banking',
    href: '/services#aeps',
    color: 'from-blue-50 to-indigo-50',
    accent: '#0F2D6B',
  },
  {
    icon: '💸',
    title: 'Money Transfer (DMT)',
    desc: 'Real-time, OTP-secured domestic money transfer to any bank across India and Nepal. Highest success rate on platform.',
    tag: 'Remittance',
    href: '/services#dmt',
    color: 'from-green-50 to-emerald-50',
    accent: '#059669',
  },
  {
    icon: '📄',
    title: 'PAN Card Services',
    desc: 'Instant EKYC-based PAN card application. Aadhaar OTP authentication only — no physical documents required.',
    tag: 'Government',
    href: '/services#pan',
    color: 'from-orange-50 to-amber-50',
    accent: '#F97316',
  },
  {
    icon: '⚡',
    title: 'Bill Payments (BBPS)',
    desc: 'Pay electricity, gas, water, broadband, DTH and 100+ utility bills through Bharat Bill Payment System.',
    tag: 'Utility',
    href: '/services#bills',
    color: 'from-yellow-50 to-orange-50',
    accent: '#D97706',
  },
  {
    icon: '🛡️',
    title: 'Insurance Services',
    desc: 'Life, health and micro-insurance products accessible to rural customers through your service point.',
    tag: 'Insurance',
    href: '/services#insurance',
    color: 'from-purple-50 to-violet-50',
    accent: '#7C3AED',
  },
  {
    icon: '🚂',
    title: 'IRCTC & Travel',
    desc: 'Book train tickets, bus tickets and domestic flights on behalf of customers. Earn commission on every booking.',
    tag: 'Travel',
    href: '/services#travel',
    color: 'from-rose-50 to-red-50',
    accent: '#E11D48',
  },
  {
    icon: '💳',
    title: 'Micro ATM (MATM)',
    desc: 'Enable card-based cash withdrawals at your shop. Serve customers with debit cards from any bank.',
    tag: 'Banking',
    href: '/services#matm',
    color: 'from-teal-50 to-cyan-50',
    accent: '#0D9488',
  },
  {
    icon: '🤝',
    title: 'Lending Support',
    desc: 'Facilitate EMI collection for lending partners. Real-time bank credit with reduced collection costs.',
    tag: 'Lending',
    href: '/services#lending',
    color: 'from-slate-50 to-gray-50',
    accent: '#475569',
  },
]

const AUDIENCE = [
  {
    who: 'Retailers & Kirana Owners',
    headline: 'Turn Your Shop into a Bank',
    body: 'Earn daily commission income by offering 25+ financial services from your existing shop. No additional infrastructure needed — just a smartphone and biometric device.',
    bullets: [
      'Zero upfront cost to get started',
      'Daily commission payout on every transaction',
      'Dedicated field support and training',
      '7-day customer service helpline',
    ],
    cta: { label: 'Become a Partner', href: '/become-partner' },
    img: '🏪',
    flip: false,
  },
  {
    who: 'Rural Customers',
    headline: 'Banking Services, Right at Your Doorstep',
    body: 'Access your bank account, send money, pay bills and get government benefits without travelling to a distant bank branch. Served by a trusted local ROINET partner in your village.',
    bullets: [
      'Open 7 days, early morning to late evening',
      'Services on bank holidays too',
      'Assisted by someone from your own community',
      'All transactions 100% secure and certified',
    ],
    cta: { label: 'Find a Service Point', href: '/contact' },
    img: '👨‍👩‍👧‍👦',
    flip: true,
  },
  {
    who: 'Banks & Financial Institutions',
    headline: 'Reach the Last Mile with ROINET',
    body: 'Partner with India\'s trusted BC network to extend your banking services to underserved districts. Access 70,000+ trained CSPs across 773 districts in 22 states.',
    bullets: [
      '6+ national banks already partnered',
      'Recognised by Deloitte & Economic Times',
      'Robust, security-certified technology platform',
      'Scalable to any geography',
    ],
    cta: { label: 'Partner with ROINET', href: '/contact#institutional' },
    img: '🏦',
    flip: false,
  },
]

const TESTIMONIALS = [
  {
    name: 'Upendra Prasad Satapathy',
    role: 'ROINET Partner — 3 Years',
    text: 'ROINET Xpresso portal is the best AEPS/DMT portal in India. Largest service portfolio and excellent backend support. I have used portals of other companies in the past — nothing compares.',
    stars: 5,
    state: 'Odisha',
  },
  {
    name: 'Puran Singh',
    role: 'ROINET Partner — 4 Years',
    text: 'Excellent 7-day customer support and the best portal features, including chatbot and multilingual options. The lending support helped us grow our transactions significantly.',
    stars: 5,
    state: 'Rajasthan',
  },
  {
    name: 'Vijay Kumar Saw',
    role: 'ROINET Partner — 5 Years',
    text: 'My life completely changed after becoming a ROINET partner. Using AEPS, DMT, IRCTC, PAN Card and MATM services. The field support team is outstanding and the portal is fast.',
    stars: 5,
    state: 'Jharkhand',
  },
]

const BANK_PARTNERS = [
  'State Bank of India', 'Bank of Baroda', 'Punjab National Bank', 'Axis Bank',
  'IDBI Bank', 'Union Bank', 'Canara Bank', 'IndusInd Bank',
]

/* ─── COMPONENTS ────────────────────────────────────────────────── */
function StarRating({ n }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} className={`w-4 h-4 ${i < n ? 'text-orange-400' : 'text-slate-200'}`} fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}

/* ─── PAGE ──────────────────────────────────────────────────────── */
export default function HomePage() {
  return (
    <>
      {/* ══════════════════════════ HERO ══════════════════════════ */}
      <section className="relative min-h-screen bg-navy-DEFAULT overflow-hidden flex items-center">
        {/* Background layers */}
        <div className="absolute inset-0 bg-gradient-to-br from-navy-800 via-navy-DEFAULT to-[#0A2D5E]" />

        {/* Dot pattern */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.15) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />

        {/* Orange glow */}
        <div className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full bg-orange-DEFAULT opacity-10 blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-64 h-64 rounded-full bg-blue-400 opacity-10 blur-3xl" />

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-5 pt-28 pb-20 w-full">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left */}
            <div>
              <span className="section-eyebrow text-orange-300">
                Trusted Financial Services Platform
              </span>
              <h1
                className="text-white font-display font-800 leading-tight mb-6"
                style={{ fontFamily: 'Sora, sans-serif', fontWeight: 800, fontSize: 'clamp(2.4rem, 5vw, 3.8rem)', lineHeight: 1.1 }}
              >
                Banking for{' '}
                <span
                  style={{
                    background: 'linear-gradient(135deg, #F97316 0%, #FBBF24 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  Every Indian.
                </span>
                <br />
                Delivered Locally.
              </h1>
              <p className="text-slate-300 text-lg leading-relaxed mb-8 max-w-xl">
                India's most trusted rural fintech platform — bringing banking, money transfer, insurance and government services to 4 crore+ customers through a network of 70,000+ local CSP partners.
              </p>
              <div className="flex flex-wrap gap-3 mb-12">
                <Link href="/become-partner" className="btn-primary text-base py-3.5 px-7">
                  Become a Partner →
                </Link>
                <Link href="/services" className="btn-secondary text-base py-3.5 px-7">
                  Explore Services
                </Link>
              </div>

              {/* Trust badges */}
              <div className="flex flex-wrap items-center gap-4">
                {['Recognised by Deloitte', 'ET Financial Inclusion Award', 'RBI Certified Platform'].map((b) => (
                  <span key={b} className="flex items-center gap-1.5 text-slate-400 text-xs font-medium">
                    <svg className="w-3.5 h-3.5 text-green-400 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {b}
                  </span>
                ))}
              </div>
            </div>

            {/* Right: Stats grid */}
            <div className="grid grid-cols-2 gap-4">
              {STATS.map((s, i) => (
                <div
                  key={s.label}
                  className={`rounded-2xl p-6 border border-white/10 ${
                    i === 0 ? 'bg-orange-DEFAULT' : 'bg-white/5 backdrop-blur'
                  }`}
                >
                  <p
                    style={{
                      fontFamily: 'Sora, sans-serif',
                      fontWeight: 800,
                      fontSize: 'clamp(1.6rem, 3vw, 2.4rem)',
                      color: i === 0 ? '#fff' : '#F97316',
                      lineHeight: 1,
                    }}
                  >
                    {s.value}
                  </p>
                  <p className={`text-sm mt-2 font-medium ${i === 0 ? 'text-white/80' : 'text-slate-400'}`}>
                    {s.label}
                  </p>
                </div>
              ))}

              {/* Mission tagline block */}
              <div className="col-span-2 rounded-2xl bg-white/5 border border-white/10 px-6 py-5 backdrop-blur">
                <p className="text-slate-300 text-sm leading-relaxed italic">
                  "Our mission is to empower 100 million lives by March 2030 through accessible, technology-driven financial services."
                </p>
                <p className="text-orange-300 text-xs font-semibold mt-2 uppercase tracking-wide">— ROINET Leadership</p>
              </div>
            </div>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
            <p className="text-slate-500 text-xs uppercase tracking-widest">Scroll</p>
            <div className="w-px h-8 bg-gradient-to-b from-slate-600 to-transparent" />
          </div>
        </div>
      </section>

      {/* ════════════════ BANK PARTNER STRIP ═════════════════════ */}
      <section className="bg-slate-50 border-y border-slate-100 py-5 overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 mb-3">
          <p className="text-slate-400 text-xs font-semibold uppercase tracking-widest text-center">Trusted by India's Leading Banks & Financial Institutions</p>
        </div>
        <div className="relative overflow-hidden">
          <div className="marquee-track">
            {[...BANK_PARTNERS, ...BANK_PARTNERS].map((b, i) => (
              <div
                key={i}
                className="flex items-center justify-center mx-6 px-8 py-3 rounded-xl bg-white border border-slate-100 shadow-sm shrink-0"
                style={{ minWidth: '180px' }}
              >
                <span className="text-navy-DEFAULT font-semibold text-sm">{b}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════ SERVICES ═══════════════════════════ */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5">
          <div className="text-center mb-14">
            <span className="section-eyebrow">25+ Services on One Platform</span>
            <h2 className="section-title">Everything Your Customers Need,<br />Everything You Need to Earn</h2>
            <p className="text-slate-500 mt-4 text-base max-w-2xl mx-auto">
              One platform, one login, one device — and a full portfolio of financial services that lets you serve every customer who walks into your shop.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SERVICES.map((svc) => (
              <Link
                key={svc.title}
                href={svc.href}
                className={`card-lift group rounded-2xl p-6 bg-gradient-to-br ${svc.color} border border-slate-100`}
              >
                <div className="text-3xl mb-4">{svc.icon}</div>
                <span className="tag mb-3">{svc.tag}</span>
                <h3 className="font-bold text-navy-DEFAULT text-base mb-2 group-hover:text-orange-DEFAULT transition-colors">
                  {svc.title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed">{svc.desc}</p>
                <div className="flex items-center gap-1 mt-4 text-xs font-semibold" style={{ color: svc.accent }}>
                  Learn more
                  <svg className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link href="/services" className="btn-navy">View All Services →</Link>
          </div>
        </div>
      </section>

      {/* ════════════════ WHO WE SERVE ════════════════════════════ */}
      <section className="py-24 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-5">
          <div className="text-center mb-16">
            <span className="section-eyebrow">Who We Serve</span>
            <h2 className="section-title">Built for Everyone in Bharat</h2>
          </div>

          <div className="flex flex-col gap-20">
            {AUDIENCE.map((aud) => (
              <div
                key={aud.who}
                className={`grid lg:grid-cols-2 gap-12 items-center ${aud.flip ? 'lg:flex-row-reverse' : ''}`}
                style={{ direction: aud.flip ? 'ltr' : 'ltr' }}
              >
                {/* Visual */}
                <div
                  className={`rounded-3xl bg-gradient-to-br from-navy-DEFAULT to-navy-600 p-16 flex items-center justify-center text-center ${aud.flip ? 'lg:order-2' : ''}`}
                  style={{ minHeight: '320px' }}
                >
                  <div>
                    <div className="text-7xl mb-4">{aud.img}</div>
                    <span className="text-white/60 text-sm font-semibold uppercase tracking-widest">{aud.who}</span>
                  </div>
                </div>

                {/* Text */}
                <div className={aud.flip ? 'lg:order-1' : ''}>
                  <span className="section-eyebrow">{aud.who}</span>
                  <h3 className="section-title mb-4">{aud.headline}</h3>
                  <p className="text-slate-600 text-base leading-relaxed mb-6">{aud.body}</p>
                  <ul className="space-y-3 mb-8">
                    {aud.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-3">
                        <div className="w-5 h-5 rounded-full bg-orange-DEFAULT flex items-center justify-center shrink-0 mt-0.5">
                          <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <span className="text-slate-600 text-sm">{b}</span>
                      </li>
                    ))}
                  </ul>
                  <Link href={aud.cta.href} className="btn-primary">{aud.cta.label} →</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════ IMPACT NUMBERS ══════════════════════════ */}
      <section className="py-20 bg-navy-DEFAULT relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.2) 1px, transparent 1px)',
            backgroundSize: '32px 32px',
          }}
        />
        <div className="absolute top-0 right-1/4 w-72 h-72 rounded-full bg-orange-DEFAULT opacity-10 blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-5">
          <div className="text-center mb-12">
            <span className="section-eyebrow text-orange-300">Our Impact</span>
            <h2 className="section-title-white">Scaling Financial Inclusion<br />Across Bharat</h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { n: '8+', sub: 'Years of Operation', detail: 'Serving since 2012' },
              { n: '22', sub: 'States Covered', detail: '520+ districts penetrated' },
              { n: '30L+', sub: 'Service Points', detail: '3.78 lakh active CSPs' },
              { n: '6+', sub: 'Bank Partners', detail: 'National & private banks' },
            ].map((stat) => (
              <div key={stat.sub} className="text-center rounded-2xl bg-white/5 border border-white/10 px-6 py-8 backdrop-blur">
                <p className="stat-num-white">{stat.n}</p>
                <p className="text-white font-semibold text-sm mt-2">{stat.sub}</p>
                <p className="text-slate-500 text-xs mt-1">{stat.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════ TESTIMONIALS ════════════════════════════ */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5">
          <div className="text-center mb-14">
            <span className="section-eyebrow">Partner Stories</span>
            <h2 className="section-title">Real Partners. Real Earnings.<br />Real Impact.</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="card-lift rounded-2xl border border-slate-100 p-7 bg-white shadow-sm">
                <StarRating n={t.stars} />
                <p className="text-slate-600 text-sm leading-relaxed mt-4 mb-6 italic">"{t.text}"</p>
                <div className="flex items-center justify-between border-t border-slate-100 pt-4">
                  <div>
                    <p className="font-bold text-navy-DEFAULT text-sm">{t.name}</p>
                    <p className="text-slate-400 text-xs mt-0.5">{t.role}</p>
                  </div>
                  <span className="tag text-xs">{t.state}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════ TECHNOLOGY ════════════════════════════ */}
      <section className="py-24 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-5">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="section-eyebrow">Platform Technology</span>
              <h2 className="section-title mb-6">A Platform Built for India's Most Challenging Geographies</h2>
              <p className="text-slate-600 text-base leading-relaxed mb-8">
                The ROINET Xpresso platform is engineered for low-bandwidth, high-reliability environments. Works on 2G networks, supports multilingual interfaces, and offers industry-leading transaction success rates.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: '🔒', label: 'Security Certified', desc: 'RBI & PCI-DSS compliant platform' },
                  { icon: '📱', label: 'Multilingual Support', desc: 'Available in 10+ Indian languages' },
                  { icon: '⚡', label: 'Industry-Best Uptime', desc: '99.9% platform availability' },
                  { icon: '🤖', label: 'AI-Enabled Chatbot', desc: 'Instant query resolution for partners' },
                  { icon: '🌐', label: 'Works on 2G/3G', desc: 'Designed for rural connectivity' },
                  { icon: '📊', label: 'Real-Time Dashboard', desc: 'Live transaction monitoring' },
                ].map((f) => (
                  <div key={f.label} className="rounded-xl bg-white border border-slate-100 p-4 shadow-sm">
                    <div className="text-xl mb-2">{f.icon}</div>
                    <p className="font-bold text-navy-DEFAULT text-sm">{f.label}</p>
                    <p className="text-slate-500 text-xs mt-1">{f.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-3xl bg-navy-DEFAULT p-10 text-white">
              <p className="text-orange-300 font-semibold text-sm uppercase tracking-widest mb-4">Recognised By</p>
              <div className="space-y-4">
                {[
                  { org: 'Deloitte', rec: 'Recognised for financial inclusion excellence and technology innovation' },
                  { org: 'Economic Times', rec: 'Featured as a leading rural fintech player transforming Bharat' },
                  { org: 'National Payments Corporation of India (NPCI)', rec: 'Enabled partner with access to core payment infrastructure' },
                  { org: 'IRCTC', rec: 'Principal Agency for rural rail ticketing services' },
                ].map((r) => (
                  <div key={r.org} className="rounded-xl bg-white/5 border border-white/10 p-4">
                    <p className="font-bold text-orange-300 text-sm">{r.org}</p>
                    <p className="text-slate-400 text-xs mt-1 leading-relaxed">{r.rec}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════ JOIN CTA ════════════════════════════════ */}
      <section className="py-24 bg-orange-DEFAULT relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-15"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.3) 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />
        <div className="relative max-w-7xl mx-auto px-5 text-center">
          <h2
            className="text-white font-display font-800 leading-tight mb-6"
            style={{ fontFamily: 'Sora, sans-serif', fontWeight: 800, fontSize: 'clamp(2rem, 4vw, 3rem)' }}
          >
            Start Earning from Your Shop Today
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-xl mx-auto">
            Join 70,000+ partners across India who earn daily commission income by offering banking services. Zero investment. Immediate activation.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/become-partner"
              className="bg-white text-orange-DEFAULT font-bold text-base px-8 py-4 rounded-lg hover:bg-orange-50 transition-colors"
            >
              Apply to Become a Partner →
            </Link>
            <Link href="/contact" className="btn-secondary text-base py-4 px-8">
              Talk to Our Team
            </Link>
          </div>
          <div className="flex flex-wrap justify-center items-center gap-6 mt-10">
            {['No upfront fees', 'Daily commission payout', '7-day support', 'Training provided'].map((b) => (
              <span key={b} className="flex items-center gap-2 text-white/80 text-sm font-medium">
                <svg className="w-4 h-4 text-white shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                {b}
              </span>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
