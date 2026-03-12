import Link from 'next/link'

export const metadata = {
  title: 'About Us — ROINET Solution',
  description: 'Learn about ROINET Solution\'s mission to bring banking to every Indian. 8+ years, 4 crore customers, 773 districts, founded in 2012.',
}

const TEAM = [
  {
    name: 'Sameer Mathur',
    title: 'Founder & CEO',
    bio: 'MIT Sloan Fellow with 21+ years of distribution and general management experience. Founded ROINET in 2012 with a vision of enabling financial access for every Indian.',
  },
  {
    name: 'Vivek Gupta',
    title: 'Co-Founder & CTO',
    bio: '22+ years in financial inclusion, rural banking and telecom. Architected the Xpresso platform that powers ROINET\'s industry-leading transaction success rates.',
  },
  {
    name: 'Sanjeev Mahajan',
    title: 'Co-Founder & Chief Growth Officer',
    bio: 'Drives revenue growth strategy, new business lines, strategic alliances and customer experience. Leads ROINET\'s lending business initiatives.',
  },
  {
    name: 'Devesh Shanker',
    title: 'Head of Business Development',
    bio: 'Leads sales and channel development with prior experience at Adani Enterprises, Tata Teleservices and Coca-Cola. Expanding ROINET\'s footprint across Bharat.',
  },
  {
    name: 'Alok Kumar',
    title: 'Chief Financial Officer',
    bio: '18+ years in financial management across Indian and international markets. Experience with Duff & Phelps, TCS and Accenture on finance transformation and ERP projects.',
  },
  {
    name: 'Sakshi Aggarwal',
    title: 'Head of Human Resources',
    bio: 'Aligns ROINET\'s mission with workforce strategy. Prior experience at Mastek, Manipal Technologies and FINO Payment Bank in senior HR leadership roles.',
  },
]

const MILESTONES = [
  { year: '2012', event: 'ROINET founded in Delhi with a vision to serve India\'s underbanked population' },
  { year: '2015', event: 'Reached first 10,000 Customer Service Points across 5 states' },
  { year: '2018', event: 'Expanded to 22 states; recognised by Deloitte for financial inclusion excellence' },
  { year: '2020', event: 'Crossed 2 million customers; became IRCTC Principal Agency; secured Singapore investor funding' },
  { year: '2022', event: 'Crossed $1 Billion in transactions; launched multilingual Xpresso platform' },
  { year: '2024', event: 'Surpassed 4 crore customers; 70,000+ active CSPs; $5 Billion GTV milestone' },
  { year: '2030', event: 'Mission: Empower 100 million lives across India\'s underserved communities' },
]

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-navy-DEFAULT pt-32 pb-20 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-15"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.2) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
        <div className="absolute top-1/3 right-1/4 w-72 h-72 rounded-full bg-orange-DEFAULT opacity-10 blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-5">
          <div className="max-w-3xl">
            <span className="section-eyebrow text-orange-300">Our Story</span>
            <h1 className="section-title-white mb-6">
              Building India's Largest<br />Last-Mile Financial Network
            </h1>
            <p className="text-slate-300 text-lg leading-relaxed">
              Founded in 2012, ROINET Solution is a purpose-driven technology company bridging the gap between India's financial infrastructure and its 700 million+ underserved population. We combine technology with human networks to make banking accessible to the last mile.
            </p>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section id="mission" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="section-eyebrow">Our Mission</span>
              <h2 className="section-title mb-6">Enabling Access. Empowering Lives.</h2>
              <p className="text-slate-600 text-base leading-relaxed mb-6">
                ROINET was born with a single, clear purpose: to make financial services accessible to every Indian, regardless of where they live. We believe that access to banking is not a privilege — it is a right.
              </p>
              <p className="text-slate-600 text-base leading-relaxed mb-8">
                By combining a proprietary technology platform with a hyperlocal network of trained community partners, we deliver banking, remittance, insurance and government services directly to the doorsteps of India's most underserved communities.
              </p>

              <div className="bg-navy-DEFAULT rounded-2xl p-6 text-white">
                <p className="text-orange-300 font-bold text-sm uppercase tracking-widest mb-2">Our 2030 Goal</p>
                <p className="text-white text-2xl font-display font-700" style={{ fontFamily: 'Sora,sans-serif', fontWeight: 700 }}>
                  Empower 100 million lives across Bharat
                </p>
                <p className="text-slate-300 text-sm mt-2">Through accessible, technology-driven financial inclusion</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { n: '4 Cr+',   l: 'Customers Served',       sub: 'Across rural India' },
                { n: '8+',      l: 'Years of Operation',      sub: 'Trusted since 2012' },
                { n: '70,000+', l: 'Active CSP Partners',     sub: 'Last-mile agents' },
                { n: '$5B',     l: 'Gross Transaction Value', sub: 'Processed securely' },
                { n: '773',     l: 'Districts Covered',       sub: 'Across 22 states' },
                { n: '6+',      l: 'Bank Partners',           sub: 'National & private' },
              ].map((s) => (
                <div key={s.l} className="rounded-xl bg-[#F8FAFC] border border-slate-100 px-5 py-5">
                  <p className="stat-num" style={{ fontSize: 'clamp(1.4rem, 2.5vw, 2rem)' }}>{s.n}</p>
                  <p className="font-bold text-navy-DEFAULT text-sm mt-1">{s.l}</p>
                  <p className="text-slate-400 text-xs mt-0.5">{s.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-[#F8FAFC]">
        <div className="max-w-4xl mx-auto px-5">
          <div className="text-center mb-14">
            <span className="section-eyebrow">Our Journey</span>
            <h2 className="section-title">A Decade of Financial Inclusion</h2>
          </div>
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-6 lg:left-1/2 top-0 bottom-0 w-px bg-slate-200 -translate-x-1/2" />
            <div className="flex flex-col gap-8">
              {MILESTONES.map((m, i) => (
                <div
                  key={m.year}
                  className={`relative flex gap-6 ${i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center lg:items-start`}
                >
                  {/* Dot */}
                  <div
                    className="absolute left-6 lg:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full border-2 border-white shadow-md z-10"
                    style={{ background: m.year === '2030' ? '#F97316' : '#0F2D6B' }}
                  />

                  {/* Year badge */}
                  <div className={`hidden lg:flex w-1/2 ${i % 2 === 0 ? 'justify-end pr-10' : 'justify-start pl-10'}`}>
                    <span
                      className="text-sm font-bold px-4 py-2 rounded-full"
                      style={{
                        background: m.year === '2030' ? '#F97316' : '#0F2D6B',
                        color: '#fff',
                      }}
                    >
                      {m.year}
                    </span>
                  </div>

                  {/* Content */}
                  <div className={`ml-14 lg:ml-0 w-full lg:w-1/2 ${i % 2 === 0 ? 'lg:pl-10' : 'lg:pr-10'}`}>
                    <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-5">
                      <span className="text-orange-DEFAULT text-xs font-bold uppercase tracking-widest lg:hidden">{m.year}</span>
                      <p className="text-slate-700 text-sm leading-relaxed mt-1">{m.event}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section id="team" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5">
          <div className="text-center mb-14">
            <span className="section-eyebrow">Leadership</span>
            <h2 className="section-title">The Team Behind ROINET</h2>
            <p className="text-slate-500 mt-4 max-w-xl mx-auto text-base">
              A seasoned leadership team with 20+ years each of experience in fintech, banking, telecom and FMCG — united by a shared purpose.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {TEAM.map((member) => (
              <div key={member.name} className="card-lift rounded-2xl border border-slate-100 p-7 bg-white shadow-sm">
                <div className="w-14 h-14 rounded-full bg-navy-DEFAULT flex items-center justify-center mb-4">
                  <span className="text-white font-bold text-lg" style={{ fontFamily: 'Sora,sans-serif' }}>
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <h3 className="font-bold text-navy-DEFAULT text-base">{member.name}</h3>
                <p className="text-orange-DEFAULT text-xs font-semibold uppercase tracking-wide mt-0.5 mb-3">{member.title}</p>
                <p className="text-slate-500 text-sm leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recognitions */}
      <section id="recognitions" className="py-20 bg-navy-DEFAULT">
        <div className="max-w-7xl mx-auto px-5">
          <div className="text-center mb-12">
            <span className="section-eyebrow text-orange-300">Recognition & Trust</span>
            <h2 className="section-title-white">Recognised by India's Most Respected Institutions</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { org: 'Deloitte', icon: '🏆', desc: 'Recognised for financial inclusion excellence and technology-driven social impact.' },
              { org: 'Economic Times', icon: '📰', desc: 'Featured as a leading rural fintech company transforming banking in Bharat.' },
              { org: 'NPCI (Mr. AP Hota)', icon: '🌐', desc: 'Advisor: Chief architect of modern payment interfaces; former head of NPCI.' },
              { org: 'RBI Certified', icon: '🔒', desc: 'Security certified platform. All transactions fully compliant with RBI guidelines.' },
            ].map((r) => (
              <div key={r.org} className="rounded-2xl bg-white/5 border border-white/10 p-6">
                <div className="text-3xl mb-3">{r.icon}</div>
                <h3 className="text-orange-300 font-bold text-sm mb-2">{r.org}</h3>
                <p className="text-slate-400 text-xs leading-relaxed">{r.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-orange-DEFAULT relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-15"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.3) 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />
        <div className="relative max-w-4xl mx-auto px-5 text-center">
          <h2 className="text-white font-display font-700 text-3xl mb-4" style={{ fontFamily: 'Sora,sans-serif', fontWeight: 700 }}>
            Be Part of Our Mission
          </h2>
          <p className="text-white/80 text-base mb-8">Join 70,000+ CSP partners and help us bring banking to every corner of India.</p>
          <Link href="/become-partner" className="bg-white text-orange-DEFAULT font-bold text-base px-8 py-4 rounded-lg hover:bg-orange-50 transition-colors">
            Become a Partner Today →
          </Link>
        </div>
      </section>
    </>
  )
}
