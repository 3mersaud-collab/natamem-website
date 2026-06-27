import { useState } from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'

const WA = 'https://wa.me/966500000000?text=أريد الاستفسار عن خدمة السيولة'

// ─── Data ────────────────────────────────────────────────────────────────────

const services = [
  {
    id: '01',
    name: 'سيولة تابي',
    desc: 'حوّل رصيد تابي غير المستخدم إلى كاش نقدي فوري. نقبل جميع أنواع رصيد تابي.',
    time: '< 60 دقيقة',
  },
  {
    id: '02',
    name: 'سيولة تمارا',
    desc: 'استفد من رصيد تمارا المتاح وحوّله إلى سيولة نقدية بدون تعقيدات.',
    time: '< 60 دقيقة',
  },
  {
    id: '03',
    name: 'سيولة مدفوع',
    desc: 'خدمة تحويل رصيد مدفوع إلى كاش. سريع وآمن وبدون بنك.',
    time: '< 60 دقيقة',
  },
]

const steps = [
  { n: '01', title: 'تواصل معنا', desc: 'أرسل لنا رسالة على واتساب وأخبرنا بالمبلغ والتطبيق.' },
  { n: '02', title: 'نتحقق ونؤكد', desc: 'نراجع طلبك ونرسل لك تأكيداً بالتفاصيل والسعر.' },
  { n: '03', title: 'تستلم كاشك', desc: 'تحويل فوري خلال أقل من ساعة. مضمون أو نعوضك.' },
]

const stats = [
  { num: '+600', label: 'عميل راضٍ' },
  { num: '4.8★', label: 'تقييم Google' },
  { num: '<1hr', label: 'وقت التحويل' },
  { num: '24/7', label: 'دعم واتساب' },
]

const trust = [
  { title: 'مضمون أو نعوضك', desc: 'إذا لم يتم التحويل خلال الوقت المحدد، نعوضك كاملاً.' },
  { title: 'بدون بيانات بنكية', desc: 'لا نطلب أي بيانات حساسة. التواصل فقط عبر واتساب.' },
  { title: 'سعر واضح مسبقاً', desc: 'تعرف على السعر قبل الموافقة. لا رسوم مخفية.' },
  { title: 'خبرة 3+ سنوات', desc: 'نخدم عملاء المملكة منذ 2021 بسمعة لا تشوبها شائبة.' },
]

const faqs = [
  { q: 'كيف أطلب السيولة؟', a: 'تواصل معنا عبر واتساب مباشرة. أخبرنا بالمبلغ والتطبيق (تابي/تمارا/مدفوع) وسنرد عليك فوراً.' },
  { q: 'ما الحد الأدنى والأقصى للمبلغ؟', a: 'الحد الأدنى 200 ريال والحد الأقصى يعتمد على رصيدك المتاح في التطبيق.' },
  { q: 'كم يستغرق التحويل؟', a: 'عادةً أقل من 60 دقيقة بعد تأكيد الطلب. في أوقات الذروة قد يصل إلى ساعتين.' },
  { q: 'هل الخدمة آمنة؟', a: 'نعم. لا نطلب كلمات مرور أو بيانات بنكية. التواصل فقط عبر واتساب الرسمي.' },
  { q: 'ما نسبة الخصم؟', a: 'تتراوح بين 5% و12% حسب المبلغ والتطبيق. نخبرك بالسعر قبل الموافقة.' },
]

const articles = [
  { slug: 'siyola-tabby-2026', title: 'دليل سيولة تابي 2026: كيف تحوّل رصيدك لكاش فوري', date: 'يونيو 2026' },
  { slug: 'cash-tamara-2026', title: 'كاش تمارا 2026: الدليل الشامل خطوة بخطوة', date: 'يونيو 2026' },
  { slug: 'siyola-mdfoo3-2026', title: 'سيولة مدفوع 2026: كل ما تحتاج معرفته', date: 'مايو 2026' },
  { slug: 'tabby-vs-tamara', title: 'تابي أم تمارا؟ مقارنة شاملة لخدمات السيولة', date: 'مايو 2026' },
]

// ─── FAQ Item ─────────────────────────────────────────────────────────────────

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="faq-item">
      <button className="faq-btn" onClick={() => setOpen(!open)}>
        <span>{q}</span>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ flexShrink: 0, transition: 'transform 0.2s', transform: open ? 'rotate(180deg)' : 'none' }}>
          <path d="M3 6l5 5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>
      {open && <div className="faq-answer">{a}</div>}
    </div>
  )
}

// ─── Home Page ────────────────────────────────────────────────────────────────

export default function Home() {
  return (
    <>
      <Header />

      {/* Hero — clean white with subtle navy gradient */}
      <section style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        paddingTop: 68,
        background: 'linear-gradient(160deg, #F7F8FA 0%, #FFFFFF 50%, #EEF1F6 100%)',
        borderBottom: '1px solid var(--border)',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Subtle geometric accent — top-left decorative element */}
        <div style={{
          position: 'absolute', top: 0, left: 0,
          width: 400, height: 400,
          background: 'radial-gradient(circle, rgba(13,34,64,0.04) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />
        {/* Gold accent line — right side */}
        <div style={{
          position: 'absolute', top: '20%', left: 0,
          width: 4, height: 120,
          background: 'linear-gradient(to bottom, transparent, var(--gold), transparent)',
          borderRadius: 2,
        }} />

        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ maxWidth: 680 }}>
            <div className="tag">سيولة فورية — تابي · تمارا · مدفوع</div>
            <h1 style={{
              fontSize: 'clamp(36px, 6vw, 62px)',
              fontWeight: 700,
              lineHeight: 1.2,
              color: 'var(--navy)',
              marginBottom: 24,
              letterSpacing: '-0.02em',
            }}>
              حوّل رصيدك إلى{' '}
              <span style={{ color: 'var(--gold)', position: 'relative' }}>كاش فوري</span>
              {' '}خلال ساعة
            </h1>
            <p style={{ fontSize: 18, color: 'var(--text-secondary)', marginBottom: 40, lineHeight: 1.8, maxWidth: 520 }}>
              نتمم تحوّل رصيد تابي وتمارا ومدفوع إلى سيولة نقدية. بدون بنك، بدون تعقيد، مضمون أو نعوضك.
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <a href={WA} className="btn-primary" style={{ fontSize: 16, padding: '14px 32px' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
                اطلب السيولة الآن
              </a>
              <a href="#how" className="btn-ghost" style={{ fontSize: 16, padding: '14px 32px' }}>
                كيف تعمل؟
              </a>
            </div>

            {/* Stats bar */}
            <div style={{
              display: 'flex', gap: 0, marginTop: 56, flexWrap: 'wrap',
              background: 'var(--bg-2)',
              border: '1px solid var(--border)',
              borderRadius: 8,
              overflow: 'hidden',
              maxWidth: 520,
            }}>
              {stats.map((s, i) => (
                <div key={s.num} style={{
                  flex: '1 1 100px',
                  padding: '16px 20px',
                  borderLeft: i > 0 ? '1px solid var(--border)' : 'none',
                  textAlign: 'center',
                }}>
                  <div style={{ fontSize: 20, fontWeight: 700, color: 'var(--navy)', lineHeight: 1 }}>{s.num}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="section" style={{ background: 'var(--bg)', borderBottom: '1px solid var(--border)' }}>
        <div className="container">
          <div className="divider" />
          <div className="tag">الخدمات</div>
          <h2 style={{ fontSize: 'clamp(24px, 4vw, 36px)', fontWeight: 700, marginBottom: 48, color: 'var(--navy)' }}>
            ثلاث خدمات، سيولة واحدة
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
            {services.map(s => (
              <div key={s.id} className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
                  <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-muted)' }}>{s.id}</span>
                  <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--navy-mid)', background: 'var(--navy-dim)', padding: '4px 10px', borderRadius: 3, letterSpacing: '0.05em' }}>
                    {s.time}
                  </span>
                </div>
                <h3 style={{ fontSize: 20, fontWeight: 700, color: 'var(--navy)', marginBottom: 10 }}>{s.name}</h3>
                <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7 }}>{s.desc}</p>
                <a href={WA} style={{
                  display: 'inline-flex', alignItems: 'center', gap: 6,
                  marginTop: 24, fontSize: 13, fontWeight: 600,
                  color: 'var(--navy-mid)',
                  borderBottom: '1px solid var(--navy-mid)',
                  paddingBottom: 2,
                }}>
                  اطلب الآن ←
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="section" style={{ background: 'var(--bg-2)', borderBottom: '1px solid var(--border)' }}>
        <div className="container">
          <div className="divider" />
          <div className="tag">الآلية</div>
          <h2 style={{ fontSize: 'clamp(24px, 4vw, 36px)', fontWeight: 700, marginBottom: 56, color: 'var(--navy)' }}>
            3 خطوات فقط
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 40 }}>
            {steps.map((s) => (
              <div key={s.n} style={{ position: 'relative' }}>
                {/* Step number circle */}
                <div style={{
                  width: 48, height: 48,
                  background: 'var(--navy)',
                  borderRadius: '50%',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  marginBottom: 20,
                  boxShadow: '0 4px 12px rgba(13,34,64,0.15)',
                }}>
                  <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--gold)' }}>{s.n}</span>
                </div>
                <h3 style={{ fontSize: 18, fontWeight: 700, color: 'var(--navy)', marginBottom: 10 }}>{s.title}</h3>
                <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust */}
      <section id="trust" className="section" style={{ background: 'var(--bg)', borderBottom: '1px solid var(--border)' }}>
        <div className="container">
          <div className="divider" />
          <div className="tag">لماذا نتمم</div>
          <h2 style={{ fontSize: 'clamp(24px, 4vw, 36px)', fontWeight: 700, marginBottom: 48, color: 'var(--navy)' }}>
            ثقة مبنية على النتائج
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 20 }}>
            {trust.map(t => (
              <div key={t.title} style={{
                padding: '28px',
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius-lg)',
                boxShadow: 'var(--shadow-sm)',
                transition: 'box-shadow 0.2s, border-color 0.2s',
              }}>
                {/* Gold checkmark */}
                <div style={{
                  width: 36, height: 36,
                  background: 'var(--gold-dim)',
                  borderRadius: 6,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  marginBottom: 16,
                  border: '1px solid rgba(184,150,46,0.2)',
                }}>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M3 8l3.5 3.5L13 4" stroke="var(--gold)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--navy)', marginBottom: 8 }}>{t.title}</h3>
                <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7 }}>{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Articles */}
      <section className="section" style={{ background: 'var(--bg-2)', borderBottom: '1px solid var(--border)' }}>
        <div className="container">
          <div className="divider" />
          <div className="tag">المقالات</div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 40, flexWrap: 'wrap', gap: 16 }}>
            <h2 style={{ fontSize: 'clamp(22px, 3.5vw, 32px)', fontWeight: 700, color: 'var(--navy)' }}>
              دليل السيولة الشامل
            </h2>
            <Link to="/articles" style={{ fontSize: 13, fontWeight: 600, color: 'var(--navy-mid)', borderBottom: '1px solid var(--navy-mid)', paddingBottom: 1 }}>
              جميع المقالات ←
            </Link>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {articles.map(a => (
              <Link key={a.slug} to={`/articles/${a.slug}`} className="article-card">
                <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-muted)', marginBottom: 12, letterSpacing: '0.06em', textTransform: 'uppercase' }}>{a.date}</div>
                <h3 style={{ fontSize: 16, fontWeight: 600, color: 'var(--navy)', lineHeight: 1.5, marginBottom: 16 }}>{a.title}</h3>
                <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--navy-mid)', borderBottom: '1px solid var(--navy-mid)', paddingBottom: 1 }}>اقرأ المقال ←</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="section" style={{ background: 'var(--bg)', borderBottom: '1px solid var(--border)' }}>
        <div className="container" style={{ maxWidth: 720 }}>
          <div className="divider" />
          <div className="tag">الأسئلة الشائعة</div>
          <h2 style={{ fontSize: 'clamp(22px, 3.5vw, 32px)', fontWeight: 700, marginBottom: 40, color: 'var(--navy)' }}>
            أسئلة يسألها عملاؤنا
          </h2>
          <div>
            {faqs.map(f => <FaqItem key={f.q} q={f.q} a={f.a} />)}
          </div>
        </div>
      </section>

      {/* CTA — Navy background for contrast */}
      <section className="section-sm" style={{ background: 'var(--navy)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--gold)', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 16 }}>
            ابدأ الآن
          </div>
          <h2 style={{ fontSize: 'clamp(24px, 4vw, 40px)', fontWeight: 700, color: '#FFFFFF', marginBottom: 16 }}>
            جاهز تحصل على سيولتك؟
          </h2>
          <p style={{ fontSize: 16, color: 'rgba(255,255,255,0.65)', marginBottom: 36 }}>
            تواصل معنا الآن عبر واتساب. الرد فوري، التحويل خلال ساعة.
          </p>
          <a href={WA} style={{
            display: 'inline-flex', alignItems: 'center', gap: 10,
            padding: '14px 40px', fontSize: 16, fontWeight: 600,
            background: 'var(--gold)', color: '#FFFFFF',
            borderRadius: 4, border: 'none',
            boxShadow: '0 4px 16px rgba(184,150,46,0.3)',
            transition: 'background 0.18s, box-shadow 0.18s',
            textDecoration: 'none',
          }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
            </svg>
            تواصل عبر واتساب
          </a>
        </div>
      </section>

      <Footer />
    </>
  )
}
