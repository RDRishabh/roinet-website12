'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const NAV_LINKS = [
  { label: 'Home',            href: '/' },
  { label: 'Our Services',    href: '/services' },
  { label: 'About Us',        href: '/about' },
  { label: 'Become a Partner',href: '/become-partner' },
  { label: 'Contact',         href: '/contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const isHome = pathname === '/'

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || !isHome
          ? 'bg-white shadow-[0_2px_24px_rgba(15,45,107,0.10)] py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-5 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <div className={`w-9 h-9 rounded-lg flex items-center justify-center text-white font-bold text-sm ${scrolled || !isHome ? 'bg-navy-DEFAULT' : 'bg-white/20 backdrop-blur'}`}>
            <span className={scrolled || !isHome ? 'text-white' : 'text-white'} style={{ fontFamily: 'Sora, sans-serif', fontWeight: 800, fontSize: '13px', letterSpacing: '-0.5px' }}>ROI</span>
          </div>
          <span
            className={`font-display font-800 text-xl tracking-tight transition-colors ${scrolled || !isHome ? 'text-navy-DEFAULT' : 'text-white'}`}
            style={{ fontFamily: 'Sora, sans-serif', fontWeight: 700 }}
          >
            ROINET
          </span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`px-3.5 py-2 rounded-md text-[0.85rem] font-semibold transition-all duration-200 ${
                    active
                      ? 'text-orange-DEFAULT'
                      : scrolled || !isHome
                        ? 'text-slate-600 hover:text-navy-DEFAULT'
                        : 'text-white/80 hover:text-white'
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            )
          })}
        </ul>

        {/* Right CTAs */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href="https://adhikari.spicemoney.com/login"
            target="_blank"
            rel="noopener noreferrer"
            className={`text-[0.83rem] font-semibold transition-colors ${scrolled || !isHome ? 'text-navy-DEFAULT hover:text-orange-DEFAULT' : 'text-white/80 hover:text-white'}`}
          >
            Partner Login
          </a>
          <Link href="/become-partner" className="btn-primary text-[0.83rem] py-2.5 px-5">
            Join Our Network →
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className={`lg:hidden p-2 rounded-md transition-colors ${scrolled || !isHome ? 'text-navy-DEFAULT' : 'text-white'}`}
          aria-label="Menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {menuOpen
              ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            }
          </svg>
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="lg:hidden bg-white border-t border-slate-100 shadow-xl">
          <ul className="px-5 py-4 flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`block px-3 py-3 rounded-lg text-[0.9rem] font-semibold transition-colors ${
                    pathname === link.href ? 'bg-navy-50 text-navy-DEFAULT' : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="pt-2">
              <Link href="/become-partner" onClick={() => setMenuOpen(false)} className="btn-primary w-full justify-center">
                Join Our Network →
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
