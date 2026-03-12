'use client'
import { useState } from 'react'
import Link from 'next/link'

const BENEFITS = [
  { icon: '💰', title: 'Daily Commission Income', desc: 'Earn attractive commissions on every transaction — AEPS, DMT, bill payments, insurance, and more. Paid daily.' },
  { icon: '📱', title: 'Single App, All Services', desc: 'One platform, one login. Offer 25+ services from a smartphone. No complicated multi-app juggling.' },
  { icon: '🎓', title: 'Full Training & Support', desc: 'Dedicated onboarding, field support and 7-day customer helpline. We make sure you succeed from day one.' },
  { icon: '🔒', title: 'Secure & Certified Platform', desc: 'RBI-certified, PCI-DSS compliant. Your transactions and your customers\' data are always protected.' },
  { icon: '🌐', title: 'Multilingual Interface', desc: 'Use the platform in your preferred language. ROINET Xpresso is available in 10+ Indian languages.' },
  { icon: '📈', title: 'Grow Your Business', desc: 'More services = more customers = more commission. ROINET partners consistently grow their income month-on-month.' },
]

const STEPS = [
  { n: '01', title: 'Apply Online', desc: 'Fill the partner registration form. Basic KYC documents required. Takes under 5 minutes.' },
  { n: '02', title: 'Verification & Onboarding', desc: 'Our team reviews your application and activates your account. Usually done within 24–48 hours.' },
  { n: '03', title: 'Training & Setup', desc: 'Attend a short onboarding session. Receive your platform credentials and device configuration support.' },
  { n: '04', title: 'Start Earning', desc: 'Go live and start offering services. Commissions are credited to your account daily.' },
]

const FAQS = [
  { q: 'Is there any joining fee?', a: 'No. Becoming a ROINET CSP partner is completely free. There are no upfront joining fees or hidden charges.' },
  { q: 'What documents do I need to apply?', a: 'You need a valid Aadhaar card, PAN card, a bank account, and a photograph. All verification is done digitally.' },
  { q: 'How do I earn commissions?', a: 'You earn a commission on every successful transaction — AEPS withdrawals, money transfers, bill payments, insurance sales and more. Commissions vary by service and are credited daily.' },
  { q: 'What device do I need?', a: 'A smartphone (Android 7.0 or above) and a biometric fingerprint device. ROINET can help you source the biometric device.' },
  { q: 'Is training provided?', a: 'Yes. ROINET provides full onboarding training, ongoing field support, and a 7-day customer helpline for any queries.' },
  { q: 'How quickly can I start?', a: 'Most partners are onboarded and active within 24–48 hours of application submission, subject to document verification.' },
]

export default function BecomePartnerPage() {
  const [formData, setFormData] = useState({
    name: '', phone: '', email: '', state: '', city: '',
    shopType: '', currentBusiness: '', message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [openFaq, setOpenFaq] = useState(null)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    // Simulate API call
    await new Promise((r) => setTimeout(r, 1200))
    setLoading(false)
    setSubmitted(true)
  }

  const STATES = [
    'Andhra Pradesh','Assam','Bihar','Chhattisgarh','Delhi','Gujarat','Haryana',
    'Himachal Pradesh','Jharkhand','Karnataka','Kerala','Madhya Pradesh','Maharashtra',
    'Odisha','Punjab','Rajasthan','Tamil Nadu','Telangana','Uttar Pradesh',
    'Uttarakhand','West Bengal','Other',
  ]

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
        <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-orange-DEFAULT opacity-10 blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-5">
          <div className="max-w-3xl">
            <span className="section-eyebrow text-orange-300">Join Our Network</span>
            <h1 className="section-title-white mb-6">
              Become a ROINET CSP Partner.<br />
              <span style={{ color: '#F97316' }}>Start Earning from Day One.</span>
            </h1>
            <p className="text-slate-300 text-lg leading-relaxed mb-8">
              Turn your existing shop into a complete banking and digital services centre. Offer 25+ financial services and earn daily commissions — with zero upfront investment.
            </p>
            <div className="flex flex-wrap gap-6">
              {['Zero joining fee', '70,000+ active partners', 'Daily payouts', '7-day support'].map((b) => (
                <span key={b} className="flex items-center gap-2 text-white/80 text-sm font-medium">
                  <div className="w-4 h-4 rounded-full bg-orange-DEFAULT flex items-center justify-center shrink-0">
                    <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  {b}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section id="benefits" className="py-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-5">
          <div className="text-center mb-14">
            <span className="section-eyebrow">Why Join ROINET?</span>
            <h2 className="section-title">Everything You Need to Succeed</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {BENEFITS.map((b) => (
              <div key={b.title} className="card-lift rounded-2xl bg-white border border-slate-100 p-7 shadow-sm">
                <div className="text-3xl mb-4">{b.icon}</div>
                <h3 className="font-bold text-navy-DEFAULT text-base mb-2">{b.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-5">
          <div className="text-center mb-14">
            <span className="section-eyebrow">Process</span>
            <h2 className="section-title">How to Get Started</h2>
            <p className="text-slate-500 mt-4 text-base">From application to first transaction in as little as 48 hours.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            {/* Connector line */}
            <div className="hidden lg:block absolute top-12 left-[12.5%] right-[12.5%] h-px bg-slate-200" />
            {STEPS.map((step) => (
              <div key={step.n} className="relative text-center">
                <div className="w-24 h-24 rounded-full bg-navy-DEFAULT flex flex-col items-center justify-center mx-auto mb-5 relative z-10">
                  <span className="text-orange-DEFAULT text-xs font-bold uppercase tracking-widest">Step</span>
                  <span className="text-white font-display font-700 text-xl" style={{ fontFamily: 'Sora,sans-serif', fontWeight: 700 }}>{step.n}</span>
                </div>
                <h3 className="font-bold text-navy-DEFAULT text-base mb-2">{step.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Registration Form */}
      <section className="py-20 bg-[#F8FAFC]">
        <div className="max-w-6xl mx-auto px-5">
          <div className="grid lg:grid-cols-5 gap-10">
            {/* Left panel */}
            <div className="lg:col-span-2">
              <span className="section-eyebrow">Partner Registration</span>
              <h2 className="section-title mb-4">Apply to Join Our Network</h2>
              <p className="text-slate-600 text-base leading-relaxed mb-8">
                Fill in your details below and our team will get back to you within 24 hours to complete your onboarding.
              </p>
              <div className="rounded-2xl bg-navy-DEFAULT p-6 text-white">
                <p className="text-orange-300 font-bold text-sm uppercase tracking-widest mb-3">Our Support Promise</p>
                <ul className="space-y-3">
                  {[
                    'Response within 24 hours',
                    'Dedicated onboarding manager assigned',
                    'Field support in your district',
                    'Toll-free helpline: 1800-30-9999',
                  ].map((p) => (
                    <li key={p} className="flex items-start gap-2.5 text-slate-300 text-sm">
                      <svg className="w-4 h-4 text-orange-DEFAULT shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-3">
              {submitted ? (
                <div className="rounded-2xl bg-white border border-slate-100 shadow-sm p-10 text-center">
                  <div className="text-5xl mb-4">🎉</div>
                  <h3 className="font-display font-700 text-navy-DEFAULT text-2xl mb-3" style={{ fontFamily: 'Sora,sans-serif', fontWeight: 700 }}>
                    Application Received!
                  </h3>
                  <p className="text-slate-600 text-base mb-6">
                    Thank you for applying to become a ROINET partner. Our team will contact you within 24 hours to proceed with your onboarding.
                  </p>
                  <p className="text-orange-DEFAULT font-semibold text-sm">
                    For urgent queries: 1800-30-9999 (Toll Free)
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="rounded-2xl bg-white border border-slate-100 shadow-sm p-8"
                >
                  <h3 className="font-bold text-navy-DEFAULT text-lg mb-6">Partner Registration Form</h3>

                  <div className="grid sm:grid-cols-2 gap-5 mb-5">
                    <div>
                      <label className="form-label">Full Name *</label>
                      <input
                        className="form-input"
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        required
                      />
                    </div>
                    <div>
                      <label className="form-label">Mobile Number *</label>
                      <input
                        className="form-input"
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91 XXXXXXXXXX"
                        required
                      />
                    </div>
                    <div>
                      <label className="form-label">Email Address</label>
                      <input
                        className="form-input"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="your@email.com"
                      />
                    </div>
                    <div>
                      <label className="form-label">State *</label>
                      <select
                        className="form-input"
                        name="state"
                        value={formData.state}
                        onChange={handleChange}
                        required
                      >
                        <option value="">Select State</option>
                        {STATES.map((s) => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="form-label">City / District *</label>
                      <input
                        className="form-input"
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        placeholder="Your city or district"
                        required
                      />
                    </div>
                    <div>
                      <label className="form-label">Type of Establishment *</label>
                      <select
                        className="form-input"
                        name="shopType"
                        value={formData.shopType}
                        onChange={handleChange}
                        required
                      >
                        <option value="">Select type</option>
                        <option>Kirana / General Store</option>
                        <option>Mobile Recharge Shop</option>
                        <option>CSC Centre</option>
                        <option>Stationery / Photocopy Shop</option>
                        <option>Medical Store</option>
                        <option>Other Retail Shop</option>
                        <option>No Existing Shop</option>
                      </select>
                    </div>
                  </div>

                  <div className="mb-5">
                    <label className="form-label">Current Business / Any existing services offered?</label>
                    <textarea
                      className="form-input"
                      name="currentBusiness"
                      value={formData.currentBusiness}
                      onChange={handleChange}
                      rows={2}
                      placeholder="e.g. Currently offering mobile recharge, looking to add AEPS and DMT..."
                    />
                  </div>

                  <div className="mb-7">
                    <label className="form-label">Any specific services you're interested in?</label>
                    <textarea
                      className="form-input"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={2}
                      placeholder="e.g. AEPS, money transfer, insurance, PAN card..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-primary w-full justify-center text-base py-3.5"
                  >
                    {loading ? (
                      <span className="flex items-center gap-2">
                        <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        Submitting...
                      </span>
                    ) : 'Submit Application →'}
                  </button>

                  <p className="text-slate-400 text-xs mt-3 text-center">
                    By submitting, you agree to be contacted by our team. No fees will be charged.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-5">
          <div className="text-center mb-12">
            <span className="section-eyebrow">Partner FAQs</span>
            <h2 className="section-title">Common Questions Answered</h2>
          </div>
          <div className="space-y-3">
            {FAQS.map((faq, i) => (
              <div key={i} className="rounded-xl border border-slate-100 bg-white overflow-hidden shadow-sm">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left"
                >
                  <span className="font-semibold text-navy-DEFAULT text-sm">{faq.q}</span>
                  <svg
                    className={`w-5 h-5 text-slate-400 shrink-0 transition-transform ${openFaq === i ? 'rotate-180' : ''}`}
                    fill="none" stroke="currentColor" viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-5">
                    <p className="text-slate-600 text-sm leading-relaxed">{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
