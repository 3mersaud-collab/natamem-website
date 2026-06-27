import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

const WA = 'https://wa.me/966500000000?text=أريد الاستفسار عن خدمة السيولة'

const navLinks = [
  { href: '/#services', label: 'الخدمات' },
  { href: '/#how', label: 'كيف تعمل' },
  { href: '/#trust', label: 'لماذا نتمم' },
  { href: '/articles', label: 'المقالات' },
  { href: '/#faq', label: 'الأسئلة' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <header style={{
      position: 'fixed', top: 0, right: 0, left: 0, zIndex: 100,
      borderBottom: scrolled ? '1px solid #DDE2EC' : '1px solid rgba(221,226,236,0.5)',
      background: scrolled ? 'rgba(255,255,255,0.97)' : 'rgba(255,255,255,0.92)',
      backdropFilter: 'blur(20px)',
      transition: 'all 0.25s ease',
      boxShadow: scrolled ? '0 2px 12px rgba(13,34,64,0.06)' : 'none',
    }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 68 }}>
        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{
            width: 32, height: 32,
            background: 'var(--navy)',
            borderRadius: 6,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0,
          }}>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              {/* Chart-up icon — trust & growth */}
              <path d="M2 13 L6 8 L10 10.5 L16 4" stroke="#B8962E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <circle cx="16" cy="4" r="1.5" fill="#B8962E"/>
            </svg>
          </span>
          <span style={{ fontSize: 20, fontWeight: 700, color: 'var(--navy)', letterSpacing: '-0.01em' }}>
            نتمم
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hdr-nav" style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
          {navLinks.map(l => (
            <a key={l.href} href={l.href} style={{ fontSize: 14, color: 'var(--text-secondary)', fontWeight: 400 }}>
              {l.label}
            </a>
          ))}
        </nav>

        {/* CTA + Mobile */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <a href={WA} className="btn-primary" style={{ padding: '9px 20px', fontSize: 14 }}>
            تواصل معنا
          </a>
          <button
            onClick={() => setOpen(!open)}
            className="hdr-mob-btn"
            style={{ display: 'none', background: 'none', border: 'none', color: 'var(--navy)', padding: 4 }}
            aria-label="القائمة"
          >
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
              {open
                ? <><line x1="4" y1="4" x2="18" y2="18" stroke="currentColor" strokeWidth="1.5"/><line x1="18" y1="4" x2="4" y2="18" stroke="currentColor" strokeWidth="1.5"/></>
                : <><line x1="3" y1="7" x2="19" y2="7" stroke="currentColor" strokeWidth="1.5"/><line x1="3" y1="11" x2="19" y2="11" stroke="currentColor" strokeWidth="1.5"/><line x1="3" y1="15" x2="19" y2="15" stroke="currentColor" strokeWidth="1.5"/></>
              }
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div style={{ background: '#FFFFFF', borderTop: '1px solid #DDE2EC', padding: '16px 24px 24px', boxShadow: '0 8px 24px rgba(13,34,64,0.08)' }}>
          {navLinks.map(l => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} style={{
              display: 'block', padding: '12px 0', fontSize: 15,
              color: 'var(--text-secondary)', borderBottom: '1px solid #EEF1F6',
            }}>{l.label}</a>
          ))}
          <a href={WA} className="btn-primary" style={{ marginTop: 16, width: '100%', justifyContent: 'center' }}>
            تواصل معنا
          </a>
        </div>
      )}
    </header>
  )
}
