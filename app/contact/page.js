'use client'
import { useState } from 'react'
import Link from 'next/link'

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', subject: '', message: '', type: 'general' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    await new Promise(r => setTimeout(r, 1000))
    setLoading(false)
    setSubmitted(true)
  }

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
          <span className="section-eyebrow text-orange-300">Get in Touch</span>
          <h1 className="section-title-white mb-4">We're Here to Help</h1>
          <p className="text-slate-300 text-lg max-w-xl mx-auto">
            Whether you want to become a partner, have a service enquiry, or are a bank or institution looking to collaborate — reach out and we'll respond within 24 hours.
          </p>
        </div>
      </section>

      {/* Contact channels */}
      <section className="py-16 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-5">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
            {[
              { icon: '📞', title: 'Toll-Free Helpline', val: '1800-30-9999', sub: 'Mon–Sun, 8 AM–10 PM', link: 'tel:+911800309999' },
              { icon: '✉️', title: 'Partner Support', val: 'partners@roinetsolution.com', sub: 'Response within 24 hours', link: 'mailto:partners@roinetsolution.com' },
              { icon: '🏢', title: 'Head Office', val: 'Emaar Digital Greens, Gurugram', sub: 'Tower-B, 8th Floor, Golf Course Extn.', link: '#' },
              { icon: '💬', title: 'Chatbot Support', val: 'ROINET Xpresso', sub: 'Instant answers, 24/7', link: 'https://www.roinetsolution.com' },
            ].map((c) => (
              <a
                key={c.title}
                href={c.link}
                className="card-lift rounded-2xl bg-white border border-slate-100 shadow-sm p-6 block"
              >
                <div className="text-3xl mb-3">{c.icon}</div>
                <h3 className="font-bold text-navy-DEFAULT text-sm mb-1">{c.title}</h3>
                <p className="text-orange-DEFAULT text-xs font-semibold mb-1 break-all">{c.val}</p>
                <p className="text-slate-400 text-xs">{c.sub}</p>
              </a>
            ))}
          </div>

          {/* Form + map */}
          <div className="grid lg:grid-cols-5 gap-10">
            {/* Form */}
            <div className="lg:col-span-3">
              <h2 className="section-title mb-2" style={{ fontSize: '1.75rem' }}>Send Us a Message</h2>
              <p className="text-slate-500 text-sm mb-6">Our team typically responds within 4 business hours.</p>

              {submitted ? (
                <div className="rounded-2xl bg-white border border-slate-100 shadow-sm p-10 text-center">
                  <div className="text-5xl mb-4">✅</div>
                  <h3 className="font-bold text-navy-DEFAULT text-xl mb-2">Message Sent!</h3>
                  <p className="text-slate-600 text-sm mb-4">Thank you for reaching out. We'll get back to you within 24 hours.</p>
                  <p className="text-orange-DEFAULT font-semibold text-sm">Toll-Free: 1800-30-9999</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="rounded-2xl bg-white border border-slate-100 shadow-sm p-8">
                  {/* Inquiry type */}
                  <div className="mb-6">
                    <label className="form-label">Enquiry Type</label>
                    <div className="flex flex-wrap gap-2">
                      {[
                        { val: 'general', label: 'General' },
                        { val: 'partner', label: 'Become a Partner' },
                        { val: 'institutional', label: 'Institutional / Bank' },
                        { val: 'support', label: 'Technical Support' },
                        { val: 'careers', label: 'Careers' },
                      ].map((t) => (
                        <button
                          key={t.val}
                          type="button"
                          onClick={() => setForm({ ...form, type: t.val })}
                          className={`px-4 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                            form.type === t.val
                              ? 'bg-navy-DEFAULT text-white border-navy-DEFAULT'
                              : 'bg-white text-slate-600 border-slate-200 hover:border-navy-DEFAULT hover:text-navy-DEFAULT'
                          }`}
                        >
                          {t.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5 mb-5">
                    <div>
                      <label className="form-label">Full Name *</label>
                      <input className="form-input" type="text" name="name" value={form.name} onChange={handleChange} placeholder="Your name" required />
                    </div>
                    <div>
                      <label className="form-label">Mobile Number *</label>
                      <input className="form-input" type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder="+91 XXXXXXXXXX" required />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="form-label">Email Address</label>
                      <input className="form-input" type="email" name="email" value={form.email} onChange={handleChange} placeholder="your@email.com" />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="form-label">Subject *</label>
                      <input className="form-input" type="text" name="subject" value={form.subject} onChange={handleChange} placeholder="How can we help you?" required />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="form-label">Message *</label>
                      <textarea className="form-input" name="message" value={form.message} onChange={handleChange} rows={4} placeholder="Please describe your query in detail..." required />
                    </div>
                  </div>

                  <button type="submit" disabled={loading} className="btn-primary w-full justify-center text-base py-3.5">
                    {loading ? 'Sending...' : 'Send Message →'}
                  </button>
                </form>
              )}
            </div>

            {/* Right panel */}
            <div className="lg:col-span-2 flex flex-col gap-5">
              {/* Office details */}
              <div className="rounded-2xl bg-navy-DEFAULT text-white p-7">
                <h3 className="font-bold text-white text-base mb-4">Head Office</h3>
                <p className="text-slate-300 text-sm leading-relaxed mb-4">
                  Unit No. 806–811, 8th Floor, Tower-B<br />
                  Emaar Digital Greens Building<br />
                  Golf Course Extension Road<br />
                  Gurugram, Haryana – 122002
                </p>
                <div className="space-y-2">
                  <a href="tel:+911800309999" className="flex items-center gap-2 text-orange-300 text-sm font-semibold hover:text-orange-200">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    1800-30-9999 (Toll Free)
                  </a>
                  <a href="mailto:support@roinetsolution.com" className="flex items-center gap-2 text-slate-400 text-sm hover:text-white">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    support@roinetsolution.com
                  </a>
                </div>
              </div>

              {/* Quick CTA */}
              <div className="rounded-2xl bg-orange-DEFAULT p-7 text-white">
                <h3 className="font-bold text-white text-base mb-2">Ready to Partner with Us?</h3>
                <p className="text-white/80 text-sm mb-5 leading-relaxed">
                  Skip the form and go straight to the partner registration page.
                </p>
                <Link href="/become-partner" className="block bg-white text-orange-DEFAULT font-bold text-sm text-center px-5 py-3 rounded-lg hover:bg-orange-50 transition-colors">
                  Become a Partner →
                </Link>
              </div>

              {/* Social */}
              <div className="rounded-2xl bg-white border border-slate-100 shadow-sm p-6">
                <h3 className="font-bold text-navy-DEFAULT text-sm mb-4">Follow Us</h3>
                <div className="flex gap-3">
                  {[
                    { name: 'LinkedIn', url: 'https://in.linkedin.com/company/roi-net-solution', icon: '💼' },
                    { name: 'Facebook', url: '#', icon: '👥' },
                    { name: 'Twitter / X', url: '#', icon: '🐦' },
                    { name: 'YouTube', url: '#', icon: '▶️' },
                  ].map((s) => (
                    <a
                      key={s.name}
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center text-base hover:bg-navy-DEFAULT transition-colors"
                      title={s.name}
                    >
                      {s.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
