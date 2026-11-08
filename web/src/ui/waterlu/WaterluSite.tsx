import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { AnimatePresence, motion, useInView, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import legal from '../../content/waterluLegal.json'
import {
  HERO_BADGES, MARQUEE_BADGES, WATERLU_APP_STORE_URL, WATERLU_EMAIL, waterluAsset, waterluSite,
  type WaterluCopy, type WaterluLanguage,
} from '../../content/waterluSite'
import { useWaterluLanguage } from './useWaterluLanguage'
import './waterlu.css'

export type WaterluPage = 'app' | 'support' | 'privacy' | 'terms'

const BASE = `${import.meta.env.BASE_URL}waterlu`
const href = (page: WaterluPage) => `${BASE}/${page}`
const badge = (id: string) => waterluAsset(`badges/${id}@2x.png`)
const badgeSet = (id: string) => `${waterluAsset(`badges/${id}@2x.png`)} 2x, ${waterluAsset(`badges/${id}@3x.png`)} 3x`

// ---------- 像素露露 ----------
const LULU = ['.....KK.....', '....KWCK....', '...KWCCBK...', '..KCWCBBBK..', '.KCWCBBBBBK.', '.KCCeBBBeBK.', 'KCCBeBBBeBBK', 'KCpBBmmBBpAK', 'KCBBBBBBBBAK', '.KBBBBBBBAK.', '..KAABBAAK..', '...KKKKKK...']
const PAL: Record<string, string> = { K: '#1F3A66', A: '#79C7EE', B: '#BDEBFF', C: '#E6F8FF', W: '#FFFFFF', e: '#1F3A66', p: '#F28FB1', m: '#C2557E' }
function Lulu({ size, className = '' }: { size: number; className?: string }) {
  const rects = useMemo(() => LULU.flatMap((row, y) => [...row].map((c, x) => (PAL[c] ? <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill={PAL[c]} /> : null))), [])
  return <svg className={className} width={size} height={size} viewBox="0 0 12 12" shapeRendering="crispEdges" aria-hidden="true">{rects}</svg>
}

function AppIcon({ size }: { size: number }) {
  return <img className="wl-appicon" src={waterluAsset('icon-256.png')} width={size} height={size} alt="" />
}

// ---------- 进入视野时淡入上浮 ----------
function Reveal({ children, delay = 0, className = '', as = 'div' }: { children: ReactNode; delay?: number; className?: string; as?: 'div' | 'section' | 'li' | 'article' }) {
  const ref = useRef<HTMLDivElement>(null)
  const seen = useInView(ref, { once: true, margin: '0px 0px -10% 0px' })
  const reduce = useReducedMotion()
  const Tag = motion[as] as typeof motion.div
  return (
    <Tag ref={ref} className={className}
      initial={reduce ? false : { opacity: 0, y: 36 }}
      animate={seen || reduce ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.6, delay, ease: [0.2, 0.8, 0.2, 1] }}>
      {children}
    </Tag>
  )
}

// ---------- 数字从 0 滚到目标 ----------
function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const seen = useInView(ref, { once: true })
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!seen) return
    const start = performance.now()
    let raf = 0
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / 1400)
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [seen, to])
  return <span ref={ref}>{n}</span>
}

// ---------- 右下角的滚动水杯：页面滚多少，水就满多少 ----------
function ScrollCup() {
  const { scrollYProgress } = useScroll()
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 24 })
  const height = useTransform(fill, [0, 1], ['6%', '100%'])
  const luluY = useTransform(fill, [0, 1], [34, 0])
  const [pct, setPct] = useState(0)
  // 刚开始滚动才出现，回到顶部就隐藏
  const opacity = useTransform(scrollYProgress, [0, 0.03], [0, 1])
  useMotionValueEvent(scrollYProgress, 'change', (v) => setPct(Math.round(v * 100)))
  return (
    <motion.button type="button" className="wl-scrollcup" style={{ opacity }} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top">
      <div className="wl-scrollcup-glass">
        <motion.div className="wl-scrollcup-water" style={{ height }} />
        <motion.div className="wl-scrollcup-lulu" style={{ y: luluY }}><Lulu size={22} /></motion.div>
      </div>
      <span className="wl-px">{pct}%</span>
    </motion.button>
  )
}

function ProgressBar() {
  const { scrollYProgress } = useScroll()
  const x = useSpring(scrollYProgress, { stiffness: 160, damping: 28 })
  return <motion.div className="wl-progress" style={{ scaleX: x }} />
}

// ---------- 页眉 / 页脚 ----------
function Header({ page, copy, language, setLanguage }: { page: WaterluPage; copy: WaterluCopy; language: WaterluLanguage; setLanguage: (l: WaterluLanguage) => void }) {
  const [open, setOpen] = useState(false)
  const items: [WaterluPage, string][] = [['app', copy.nav.features], ['support', copy.nav.support], ['privacy', copy.nav.privacy], ['terms', copy.nav.terms]]
  return (
    <header className="wl-header">
      <div className="wl-wrap wl-nav">
        <a className="wl-brand" href={href('app')}><AppIcon size={34} /><span className="wl-px">WATER LU</span></a>
        <nav className={`wl-links ${open ? 'is-open' : ''}`}>
          {items.map(([p, label]) => <a key={p} href={href(p)} className={page === p ? 'is-on' : ''}>{label}</a>)}
        </nav>
        <div className="wl-lang" role="group" aria-label="Language">
          <button type="button" aria-pressed={language === 'zh'} onClick={() => setLanguage('zh')}>中</button>
          <button type="button" aria-pressed={language === 'en'} onClick={() => setLanguage('en')}>EN</button>
        </div>
        <button type="button" className="wl-menu" aria-expanded={open} aria-label="Menu" onClick={() => setOpen(!open)}>☰</button>
      </div>
    </header>
  )
}

function Footer({ copy }: { copy: WaterluCopy }) {
  return (
    <footer className="wl-footer">
      <div className="wl-wrap wl-footer-inner">
        <div className="wl-footer-brand">
          <a className="wl-brand" href={href('app')}><AppIcon size={28} /><span className="wl-px">WATER LU</span></a>
          <p>{copy.footerTagline}<br />© 2026 Water Lu. All rights reserved.</p>
        </div>
        <div className="wl-footer-col">
          <a href={href('support')}>{copy.footerSupport}</a>
          <a href={href('privacy')}>{copy.nav.privacy}</a>
          <a href={href('terms')}>{copy.nav.terms}</a>
        </div>
        <div className="wl-footer-col">
          <span>{copy.footerContact}</span>
          <a href={`mailto:${WATERLU_EMAIL}`}>{WATERLU_EMAIL}</a>
        </div>
      </div>
    </footer>
  )
}

function DownloadButton({ copy, wide = false }: { copy: WaterluCopy; wide?: boolean }) {
  const apple = <svg width="18" height="18" viewBox="0 0 8 8" shapeRendering="crispEdges" aria-hidden="true"><path d="M4 0h1v1H4zM2 2h2v1h1V2h2v1h1v3H7v1H6v1H5V7H3v1H2V7H1V6H0V3h1V2h1z" fill="currentColor" /></svg>
  if (!WATERLU_APP_STORE_URL) return <span className={`wl-btn is-soon ${wide ? 'is-wide' : ''}`}>{apple}{copy.comingSoon}</span>
  return <a className={`wl-btn ${wide ? 'is-wide' : ''}`} href={WATERLU_APP_STORE_URL} target="_blank" rel="noreferrer">{apple}{copy.download}</a>
}

// ---------- 首页 ----------
function Home({ copy, language }: { copy: WaterluCopy; language: WaterluLanguage }) {
  const heroRef = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const [compact, setCompact] = useState(() => window.matchMedia('(max-width: 860px)').matches)
  useEffect(() => {
    const media = window.matchMedia('(max-width: 860px)')
    const update = () => setCompact(media.matches)
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])
  const parallax = !reduce && !compact
  const { scrollYProgress: hero } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const phoneY = useTransform(hero, [0, 1], [0, parallax ? 120 : 0])
  const phoneR = useTransform(hero, [0, 1], [0, parallax ? -4 : 0])
  const textY = useTransform(hero, [0, 1], [0, parallax ? -60 : 0])
  const orbit = [useTransform(hero, [0, 1], [0, parallax ? -220 : 0]), useTransform(hero, [0, 1], [0, parallax ? -140 : 0]), useTransform(hero, [0, 1], [0, parallax ? -300 : 0])]

  const stepsRef = useRef<HTMLElement>(null)
  const { scrollYProgress: steps } = useScroll({ target: stepsRef, offset: ['start 75%', 'end 55%'] })
  const line = useSpring(steps, { stiffness: 90, damping: 22 })

  return (
    <>
      <section ref={heroRef} className="wl-wrap wl-hero">
        <motion.div className="wl-hero-text" style={{ y: textY }}>
          <Reveal><span className="wl-tag">{copy.heroTag}</span></Reveal>
          <Reveal delay={0.08}><h1>{copy.heroTitle[0]}<br /><span className="wl-hero-accent">{copy.heroTitle[1]}</span></h1></Reveal>
          <Reveal delay={0.16}><p className="wl-lead">{copy.heroBody}</p></Reveal>
          <Reveal delay={0.24} className="wl-actions"><DownloadButton copy={copy} /><a className="wl-btn is-ghost" href={href('support')}>{copy.faqButton}</a></Reveal>
          <Reveal delay={0.32}><ul className="wl-checks">{copy.checks.map((c) => <li key={c}>✓ {c}</li>)}</ul></Reveal>
        </motion.div>
        <div className="wl-hero-art">
          <motion.div className="wl-phone" style={{ y: phoneY, rotate: phoneR }} initial={reduce ? false : { opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}>
            <img src={waterluAsset(language === 'zh' ? 'shot-zh.jpg' : 'shot-en.jpg')} alt={copy.shotAlt} />
          </motion.div>
          {HERO_BADGES.slice(0, 3).map((id, i) => (
            <motion.img key={id} className={`wl-orbit wl-orbit-${i}`} src={badge(id)} srcSet={badgeSet(id)} alt="" style={{ y: orbit[i] }} />
          ))}
          <motion.div className="wl-legend-card" initial={reduce ? false : { opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6, duration: 0.6 }}>
            <img src={badge('oce_whaleking')} srcSet={badgeSet('oce_whaleking')} width={52} height={52} alt="" />
            <div><small>{copy.legendTag}</small><b>{copy.legendName}</b></div>
          </motion.div>
        </div>
      </section>

      <section className="wl-marquee" aria-hidden="true">
        {[0, 1].map((row) => (
          <div key={row} className={`wl-marquee-row ${row ? 'is-reverse' : ''}`}>
            {[...MARQUEE_BADGES, ...MARQUEE_BADGES].map((id, i) => <span key={`${id}-${i}`} className="wl-marquee-tile"><img src={badge(id)} alt="" loading="lazy" /></span>)}
          </div>
        ))}
      </section>

      <section className="wl-wrap wl-section">
        <Reveal><h2>{copy.featuresTitle}</h2></Reveal>
        <div className="wl-features">
          {copy.features.map((f, i) => (
            <Reveal key={f.title} delay={(i % 2) * 0.1} className="wl-card wl-feature">
              <div className="wl-feature-art">
                {f.badges.length ? f.badges.map((id, j) => <img key={id} src={badge(id)} srcSet={badgeSet(id)} width={68} height={68} alt="" style={{ animationDelay: `${j * 0.35}s` }} />) : <Lulu size={76} className="wl-bob" />}
              </div>
              <span className="wl-kicker">{f.kicker}</span>
              <h3>{f.title}</h3>
              <p>{f.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section ref={stepsRef} className="wl-wrap wl-section">
        <Reveal><h2>{copy.stepsTitle}</h2></Reveal>
        <div className="wl-steps">
          <div className="wl-steps-track"><motion.div className="wl-steps-water" style={{ scaleX: line }} /></div>
          {copy.steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.12} className="wl-step">
              <span className="wl-step-dot wl-px">{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="wl-wrap wl-section">
        <Reveal className="wl-collection">
          <div className="wl-collection-text">
            <span className="wl-px wl-collection-kicker"><CountUp to={194} /> COLLECTIBLES</span>
            <h2>{copy.collectionTitle}</h2>
            <p>{copy.collectionBody}</p>
          </div>
          <div className="wl-collection-grid">
            {MARQUEE_BADGES.slice(0, 12).map((id, i) => (
              <Reveal key={id} delay={0.05 * i} className="wl-collection-tile"><img src={badge(id)} srcSet={badgeSet(id)} width={60} height={60} alt="" /></Reveal>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="wl-wrap wl-section wl-promises">
        {copy.promises.map((p, i) => (
          <Reveal key={p.kicker} delay={i * 0.1} className="wl-card wl-promise">
            <span className="wl-px wl-promise-kicker">{p.kicker}</span>
            <h3>{p.title}</h3>
            <p>{p.body}{p.kicker === 'PRIVACY' && <> <a href={href('privacy')}>{copy.privacyLink}</a></>}</p>
          </Reveal>
        ))}
      </section>

      <section className="wl-final">
        <div className="wl-bubbles" aria-hidden="true">{Array.from({ length: 14 }, (_, i) => <span key={i} style={{ left: `${(i * 37) % 100}%`, animationDelay: `${(i * 0.7) % 6}s`, animationDuration: `${6 + (i % 5)}s` }} />)}</div>
        <Reveal className="wl-final-inner">
          <Lulu size={104} className="wl-bob" />
          <h2>{copy.finalTitle}</h2>
          <DownloadButton copy={copy} />
        </Reveal>
        <svg className="wl-wave" viewBox="0 0 1200 40" preserveAspectRatio="none" aria-hidden="true"><path d="M0 20 Q 150 0 300 20 T 600 20 T 900 20 T 1200 20 V40 H0 Z" fill="#2F68C9" /></svg>
      </section>
    </>
  )
}

// ---------- 支持页 ----------
function Support({ copy }: { copy: WaterluCopy }) {
  const [open, setOpen] = useState(0)
  return (
    <section className="wl-wrap wl-page wl-support">
      <div className="wl-support-main">
        <Reveal><h1>{copy.supportTitle}</h1></Reveal>
        <Reveal delay={0.08}><p className="wl-lead">{copy.supportLead}</p></Reveal>
        <div className="wl-faqs">
          {copy.faqs.map((f, i) => (
            <Reveal key={f.q} delay={0.04 * i} className={`wl-faq ${open === i ? 'is-open' : ''}`}>
              <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
                <span>{f.q}</span><span className="wl-px wl-faq-sign">{open === i ? '−' : '+'}</span>
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div key="a" className="wl-faq-a" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.28, ease: [0.2, 0.8, 0.2, 1] }}>
                    <p>{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </Reveal>
          ))}
        </div>
      </div>
      <aside className="wl-support-side">
        <Reveal delay={0.15} className="wl-card wl-contact">
          <div className="wl-contact-head"><Lulu size={40} className="wl-bob" /><h3>{copy.contactTitle}</h3></div>
          <p>{copy.contactBody}</p>
          <a className="wl-btn is-wide" href={`mailto:${WATERLU_EMAIL}`}>{copy.contactButton}</a>
          <span className="wl-mail">{WATERLU_EMAIL}</span>
        </Reveal>
        <Reveal delay={0.25} className="wl-card wl-attach">
          <h3>{copy.attachTitle}</h3>
          <ul>{copy.attachBody.map((t) => <li key={t}>{t}</li>)}</ul>
        </Reveal>
      </aside>
    </section>
  )
}

// ---------- 隐私政策 / 使用条款 ----------
type LegalSection = { t: string; b: string }
type LegalFile = { updated: string; effective: string; privacy: Record<string, LegalSection[]>; terms: Record<string, LegalSection[]> }
function formatDate(iso: string, language: WaterluLanguage) {
  const d = new Date(`${iso}T12:00:00`)
  return d.toLocaleDateString(language === 'zh' ? 'zh-CN' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric' })
}
function Legal({ kind, copy, language }: { kind: 'privacy' | 'terms'; copy: WaterluCopy; language: WaterluLanguage }) {
  const file = legal as LegalFile
  const sections = file[kind][language] ?? file[kind].en
  const [active, setActive] = useState(0)
  useEffect(() => {
    const nodes = sections.map((_, i) => document.getElementById(`s-${i}`)).filter((n): n is HTMLElement => n !== null)
    const io = new IntersectionObserver((entries) => {
      const v = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]
      if (v) setActive(Number(v.target.id.slice(2)))
    }, { rootMargin: '-20% 0px -65% 0px' })
    nodes.forEach((n) => io.observe(n))
    return () => io.disconnect()
  }, [sections])
  return (
    <section className="wl-wrap wl-page">
      <Reveal className="wl-tabs">
        <a href={href('privacy')} className={kind === 'privacy' ? 'is-on' : ''}>{copy.nav.privacy}</a>
        <a href={href('terms')} className={kind === 'terms' ? 'is-on' : ''}>{copy.nav.terms}</a>
      </Reveal>
      <Reveal delay={0.06}><h1>{kind === 'privacy' ? copy.nav.privacy : copy.nav.terms}</h1></Reveal>
      <Reveal delay={0.12}><p className="wl-dates">{copy.legalUpdated}{language === 'zh' ? '：' : ': '}{formatDate(file.updated, language)} · {copy.legalEffective}{language === 'zh' ? '：' : ': '}{formatDate(file.effective, language)}</p></Reveal>
      <div className="wl-legal">
        <nav className="wl-toc" aria-label={copy.legalToc}>
          {sections.map((s, i) => (
            <a key={s.t} href={`#s-${i}`} className={active === i ? 'is-on' : ''} onClick={(e) => { e.preventDefault(); document.getElementById(`s-${i}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }}>{s.t}</a>
          ))}
        </nav>
        <article className="wl-legal-body">
          {sections.map((s, i) => (
            <Reveal key={s.t} as="section" className="wl-legal-section">
              <h2 id={`s-${i}`}>{s.t}</h2>
              {s.b.split('\n').map((line, j) => <p key={j}>{line}</p>)}
            </Reveal>
          ))}
          <div className="wl-card wl-legal-contact"><b>{copy.legalQuestion}</b><a href={`mailto:${WATERLU_EMAIL}`}>{WATERLU_EMAIL}</a></div>
        </article>
      </div>
    </section>
  )
}

export default function WaterluSite({ page }: { page: WaterluPage }) {
  const { language, setLanguage } = useWaterluLanguage()
  const copy = waterluSite[language]

  useEffect(() => {
    const titles: Record<WaterluPage, string> = { app: copy.documentTitle, support: `${copy.nav.support} · Water Lu`, privacy: `${copy.nav.privacy} · Water Lu`, terms: `${copy.nav.terms} · Water Lu` }
    document.title = titles[page]
    document.documentElement.lang = language === 'zh' ? 'zh-Hans' : 'en'
    let description = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    if (!description) { description = document.createElement('meta'); description.name = 'description'; document.head.append(description) }
    description.content = copy.description
  }, [copy, language, page])

  return (
    <div className="wl-site" lang={language === 'zh' ? 'zh-Hans' : 'en'}>
      <ProgressBar />
      <Header page={page} copy={copy} language={language} setLanguage={setLanguage} />
      <main>
        {page === 'app' && <Home copy={copy} language={language} />}
        {page === 'support' && <Support copy={copy} />}
        {(page === 'privacy' || page === 'terms') && <Legal kind={page} copy={copy} language={language} />}
      </main>
      <Footer copy={copy} />
      <ScrollCup />
    </div>
  )
}
