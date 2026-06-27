import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'

const articles = [
  { slug: 'siyola-tabby-2026', title: 'دليل سيولة تابي 2026: كيف تحوّل رصيدك لكاش فوري', excerpt: 'كل ما تحتاج معرفته عن خدمة تحويل رصيد تابي إلى سيولة نقدية في السعودية.', date: 'يونيو 2026', readTime: '7 دقائق' },
  { slug: 'cash-tamara-2026', title: 'كاش تمارا 2026: الدليل الشامل خطوة بخطوة', excerpt: 'كيف تحصل على كاش من رصيد تمارا؟ دليل مفصل بالخطوات والأسعار والشروط.', date: 'يونيو 2026', readTime: '8 دقائق' },
  { slug: 'siyola-mdfoo3-2026', title: 'سيولة مدفوع 2026: كل ما تحتاج معرفته', excerpt: 'خدمة تحويل رصيد مدفوع إلى كاش — الشروط والأسعار والمدة الزمنية.', date: 'مايو 2026', readTime: '6 دقائق' },
  { slug: 'tabby-vs-tamara', title: 'تابي أم تمارا؟ مقارنة شاملة لخدمات السيولة', excerpt: 'مقارنة تفصيلية بين تابي وتمارا من حيث الرسوم والسرعة وسهولة الاستخدام.', date: 'مايو 2026', readTime: '9 دقائق' },
]

export default function Articles() {
  return (
    <>
      <Header />
      <main style={{ paddingTop: 80 }}>
        <section className="section">
          <div className="container">
            <div className="tag">المقالات</div>
            <h1 style={{ fontSize: 'clamp(28px, 5vw, 48px)', fontWeight: 700, color: 'var(--navy)', marginBottom: 12 }}>
              دليل السيولة الشامل
            </h1>
            <p style={{ fontSize: 16, color: 'var(--text-secondary)', marginBottom: 48 }}>
              مقالات متخصصة في خدمات تحويل رصيد تابي وتمارا ومدفوع إلى كاش.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 20 }}>
              {articles.map(a => (
                <Link key={a.slug} to={`/articles/${a.slug}`} className="article-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
                    <span style={{ fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--text-muted)' }}>{a.date}</span>
                    <span style={{ fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--text-muted)' }}>{a.readTime}</span>
                  </div>
                  <h2 style={{ fontSize: 17, fontWeight: 600, color: 'var(--navy)', lineHeight: 1.5, marginBottom: 10 }}>{a.title}</h2>
                  <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: 16 }}>{a.excerpt}</p>
                  <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--navy-mid)', borderBottom: '1px solid var(--navy-mid)', paddingBottom: 1 }}>اقرأ المقال ←</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
