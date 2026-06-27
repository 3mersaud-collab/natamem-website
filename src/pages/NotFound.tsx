import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'

export default function NotFound() {
  return (
    <>
      <Header />
      <main style={{ paddingTop: 80, minHeight: '80vh', display: 'flex', alignItems: 'center' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <div style={{ fontFamily: 'var(--mono)', fontSize: 80, color: 'var(--text-muted)', marginBottom: 16, lineHeight: 1 }}>404</div>
          <h1 style={{ fontSize: 24, fontWeight: 600, color: 'var(--text)', marginBottom: 12 }}>الصفحة غير موجودة</h1>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 32 }}>الصفحة التي تبحث عنها غير موجودة أو تم نقلها.</p>
          <Link to="/" className="btn-primary">العودة للرئيسية</Link>
        </div>
      </main>
      <Footer />
    </>
  )
}
