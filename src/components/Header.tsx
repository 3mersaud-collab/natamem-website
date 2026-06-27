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
      borderBottom: scrolled ? '1px solid #2A2A2A' : '1px solid transparent',
      background: scrolled ? 'rgba(10,10,10,0.97)' : 'transparent',
      backdropFilter: scrolled ? 'blur(20px)' : 'none',
      transition: 'all 0.25s ease',
    }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64 }}>
        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{
            width: 28, height: 28,
            background: 'var(--accent)',
            borderRadius: 4,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M2 12 L6 6 L10 9 L14 3" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </span>
          <span style={{ fontFamily: 'var(--mono)', fontSize: 18, fontWeight: 400, color: 'var(--text)', letterSpacing: '0.05em' }}>
            نتمم
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hdr-nav" style={{ display: 'flex', alignItems: 'center', gap: 32 }}>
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
            style={{ display: 'none', background: 'none', border: 'none', color: 'var(--text)', padding: 4 }}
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
        <div style={{ background: '#111', borderTop: '1px solid #222', padding: '16px 24px 24px' }}>
          {navLinks.map(l => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} style={{
              display: 'block', padding: '12px 0', fontSize: 15,
              color: 'var(--text-secondary)', borderBottom: '1px solid #1a1a1a',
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
