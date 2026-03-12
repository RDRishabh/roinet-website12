import Link from 'next/link'

const SERVICES = [
  { label: 'AEPS (Aadhaar Banking)', href: '/services#aeps' },
  { label: 'Money Transfer (DMT)', href: '/services#dmt' },
  { label: 'Micro ATM', href: '/services#matm' },
  { label: 'Bill Payments', href: '/services#bills' },
  { label: 'Insurance', href: '/services#insurance' },
  { label: 'PAN Card Services', href: '/services#pan' },
  { label: 'IRCTC / Travel', href: '/services#travel' },
  { label: 'Lending Support', href: '/services#lending' },
]

const COMPANY = [
  { label: 'About ROINET', href: '/about' },
  { label: 'Our Mission', href: '/about#mission' },
  { label: 'Leadership Team', href: '/about#team' },
  { label: 'Recognitions', href: '/about#recognitions' },
  { label: 'Media & News', href: '/about#media' },
  { label: 'Careers', href: '/contact#careers' },
]

const PARTNERS = [
  { label: 'Become a CSP Partner', href: '/become-partner' },
  { label: 'Partner Benefits', href: '/become-partner#benefits' },
  { label: 'Partner Login', href: 'https://adhikari.spicemoney.com/login' },
  { label: 'Distributor Login', href: 'https://adhikari.spicemoney.com/login' },
]

export default function Footer() {
  return (
    <footer className="bg-[#060F28] text-white">
      {/* Top CTA strip */}
      <div className="bg-orange-DEFAULT">
        <div className="max-w-7xl mx-auto px-5 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <p className="font-display font-700 text-white text-lg" style={{ fontFamily: 'Sora,sans-serif', fontWeight: 700 }}>
              Ready to start earning with ROINET?
            </p>
            <p className="text-white/80 text-sm mt-0.5">Join 70,000+ active CSP partners across India.</p>
          </div>
          <Link href="/become-partner" className="shrink-0 bg-white text-orange-DEFAULT font-bold text-sm px-6 py-3 rounded-lg hover:bg-orange-50 transition-colors">
            Become a Partner →
          </Link>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-5 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-9 h-9 rounded-lg bg-orange-DEFAULT flex items-center justify-center">
                <span style={{ fontFamily: 'Sora,sans-serif', fontWeight: 800, fontSize: '12px', color: '#fff' }}>ROI</span>
              </div>
              <span style={{ fontFamily: 'Sora,sans-serif', fontWeight: 700, fontSize: '1.2rem', color: '#fff' }}>ROINET Solution</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-6 max-w-xs">
              India's trusted rural-focused fintech platform. Empowering underserved communities with accessible banking and digital financial services since 2012.
            </p>

            {/* Stats micro */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              {[
                { n: '4 Cr+', l: 'Customers Served' },
                { n: '70K+', l: 'Active CSP Partners' },
                { n: '773', l: 'Districts Covered' },
                { n: '$5B', l: 'GTV Processed' },
              ].map((s) => (
                <div key={s.l} className="bg-white/5 rounded-lg px-3 py-3">
                  <p style={{ fontFamily: 'Sora,sans-serif', fontWeight: 700, fontSize: '1.1rem', color: '#F97316' }}>{s.n}</p>
                  <p className="text-slate-500 text-xs mt-0.5">{s.l}</p>
                </div>
              ))}
            </div>

            {/* Compliance badges */}
            <div className="flex flex-wrap gap-2">
              {['RBI Certified', 'NPCI Enabled', 'PCI-DSS Secure', 'ISO Compliant'].map((b) => (
                <span key={b} className="text-xs font-semibold text-slate-400 border border-slate-700 rounded-full px-3 py-1">{b}</span>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-4">Services</h4>
            <ul className="space-y-2.5">
              {SERVICES.map((s) => (
                <li key={s.label}>
                  <Link href={s.href} className="text-slate-400 text-sm hover:text-white transition-colors">{s.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-4">Company</h4>
            <ul className="space-y-2.5">
              {COMPANY.map((c) => (
                <li key={c.label}>
                  <Link href={c.href} className="text-slate-400 text-sm hover:text-white transition-colors">{c.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Partners */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-4">Partner With Us</h4>
            <ul className="space-y-2.5">
              {PARTNERS.map((p) => (
                <li key={p.label}>
                  <Link href={p.href} className="text-slate-400 text-sm hover:text-white transition-colors">{p.label}</Link>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-3">Contact</h4>
              <p className="text-slate-400 text-sm">Unit 806-811, 8th Floor, Tower-B</p>
              <p className="text-slate-400 text-sm">Emaar Digital Greens, Gurugram</p>
              <a href="tel:+911800309999" className="text-orange-DEFAULT text-sm font-semibold mt-2 block hover:underline">1800-30-9999 (Toll Free)</a>
              <a href="mailto:support@roinetsolution.com" className="text-slate-400 text-sm mt-1 block hover:text-white transition-colors">support@roinetsolution.com</a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-600 text-xs">
            © {new Date().getFullYear()} ROINET Solution Pvt. Ltd. All rights reserved. Headquartered in Gurugram, India.
          </p>
          <div className="flex items-center gap-4">
            {['Privacy Policy', 'Terms of Use', 'Grievance'].map((l) => (
              <Link key={l} href="/contact" className="text-slate-600 text-xs hover:text-slate-400 transition-colors">{l}</Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
