import { useEffect, useRef, useState } from 'react'
import { FaGithub, FaLinkedin, FaEnvelope, FaWhatsapp, FaPhone, FaLocationDot, FaMoon, FaSun, FaGlobe, FaBars, FaXmark, FaUser, FaWrench, FaFlask, FaFolderOpen, FaGraduationCap, FaShieldHalved, FaFileLines, FaNetworkWired, FaCode, FaBuildingColumns, FaReact, FaDownload, FaChevronDown, FaRobot } from 'react-icons/fa6'
import { SiTailwindcss } from 'react-icons/si'
import { profile, ui, skills, alerts, techniques, projects, education } from './data.js'
import { ToolIcon } from './icons.jsx'

const icons = { about: FaUser, skills: FaWrench, lab: FaFlask, projects: FaFolderOpen, education: FaGraduationCap, contact: FaEnvelope }
const skillIcons = { shield: FaShieldHalved, logs: FaFileLines, network: FaNetworkWired, code: FaCode, robot: FaRobot }
const wrap = 'mx-auto w-full max-w-5xl px-5'
const card = 'rounded-3xl border-2 border-line bg-panel p-6 md:p-8'
const pill = 'rounded-full border border-line px-4 py-2 text-sm'
const socials = [
  ['GitHub', profile.github, FaGithub], ['LinkedIn', profile.linkedin, FaLinkedin],
  ['E-mail', `mailto:${profile.email}`, FaEnvelope], ['WhatsApp', profile.whatsapp, FaWhatsapp],
]

function usePref(key, fallback) {
  const [value, set] = useState(() => { try { return localStorage.getItem(key) || fallback() } catch { return fallback() } })
  useEffect(() => { try { localStorage.setItem(key, value) } catch { /* stockage indisponible */ } }, [key, value])
  return [value, set]
}

function go(e, id) { e.preventDefault(); document.getElementById(id)?.scrollIntoView() }

// Défilement calculé sous l'en-tête, après la fermeture du menu
function goTo(id) {
  requestAnimationFrame(() => {
    const target = document.getElementById(id)
    const header = document.querySelector('header')
    if (!target || !header) return
    window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - header.offsetHeight, behavior: 'smooth' })
  })
}

const Socials = ({ spread }) => (
  <div className={spread ? 'flex justify-around' : 'flex justify-center gap-8'}>
    {socials.map(([label, href, Icon]) => (
      <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className="text-3xl text-accent hover:text-paper"><Icon /></a>
    ))}
  </div>
)

function Loader() {
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-ink" role="status" aria-label="Chargement">
      <div className="relative grid h-24 w-24 place-items-center">
        <div className="absolute inset-0 animate-spin rounded-full border-4 border-line border-t-accent" />
        <FaShieldHalved className="text-4xl text-accent" />
      </div>
    </div>
  )
}

function CvMenu({ t }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  useEffect(() => {
    if (!open) return
    const close = (e) => { if (e.key === 'Escape' || (e.type === 'pointerdown' && !ref.current.contains(e.target))) setOpen(false) }
    document.addEventListener('pointerdown', close)
    document.addEventListener('keydown', close)
    return () => { document.removeEventListener('pointerdown', close); document.removeEventListener('keydown', close) }
  }, [open])
  return (
    <div ref={ref} className="relative">
      <button onClick={() => setOpen(!open)} aria-expanded={open} className="flex items-center gap-2 rounded-2xl border-2 border-violet px-6 py-3 font-semibold text-accent">
        <FaDownload />{t.cvBtn}<FaChevronDown className={`text-xs transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="absolute left-1/2 top-full z-10 mt-2 w-full min-w-52 -translate-x-1/2 overflow-hidden rounded-2xl border-2 border-line bg-panel">
          {[['fr', 'FR', t.cvFr], ['en', 'EN', t.cvEn]].map(([key, code, label]) => (
            <a key={key} href={profile.cv[key]} download={`CV-Fanambinantsoa-Haja-${code}.pdf`} onClick={() => setOpen(false)} className="flex items-center justify-center gap-2 px-4 py-3 hover:bg-violet hover:text-white">
              <FaFileLines />{label}
            </a>
          ))}
        </div>
      )}
    </div>
  )
}

function Header({ t, lang, setLang, theme, setTheme }) {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-20 border-b-4 border-line bg-ink">
      <div className={`${wrap} flex items-center justify-between gap-3 py-4`}>
        <a href="#home" onClick={(e) => go(e, 'home')} aria-label="Accueil" className="text-4xl text-accent"><FaShieldHalved /></a>
        <div className="flex items-center gap-4">
          <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label={t.theme} className="p-2 text-2xl text-accent">{theme === 'dark' ? <FaMoon /> : <FaSun />}</button>
          <div className="flex items-center gap-1 rounded-full border border-line p-1">
            <FaGlobe className="mx-2 text-xl text-accent" aria-hidden />
            {['en', 'fr'].map((l) => (
              <button key={l} onClick={() => setLang(l)} aria-pressed={lang === l} className={`rounded-full px-3 py-1 text-sm font-semibold uppercase ${lang === l ? 'bg-violet text-white' : ''}`}>{l}</button>
            ))}
          </div>
          <button onClick={() => setOpen(!open)} aria-expanded={open} aria-label={t.menu} className="p-2 text-2xl text-accent md:hidden">{open ? <FaXmark /> : <FaBars />}</button>
        </div>
      </div>
      <nav className={`${open ? 'flex' : 'hidden'} absolute inset-x-0 top-full flex-col items-center gap-1 border-b-4 border-line bg-ink py-5 md:static md:flex md:flex-row md:justify-center md:gap-7 md:border-0 md:pb-3 md:pt-0`}>
        {Object.entries(t.nav).map(([id, label]) => {
          const Icon = icons[id]
          return <button key={id} type="button" data-target={id} onClick={() => { setOpen(false); goTo(id) }} className="flex w-full cursor-pointer items-center justify-center gap-2 py-2 hover:text-accent md:w-auto md:py-0"><Icon className="text-accent" />{label}</button>
        })}
      </nav>
    </header>
  )
}

function Section({ id, title, intro, children }) {
  return (
    <section id={id} className="py-16">
      <div className={wrap}>
        <h2 className="text-center text-3xl font-bold">{title}</h2>
        {intro && <p className="mx-auto mt-3 max-w-2xl text-center text-mute">{intro}</p>}
        <div className="mt-10">{children}</div>
      </div>
    </section>
  )
}

function Lab({ t, lang }) {
  const [id, setId] = useState(alerts[0].id)
  const a = alerts.find((x) => x.id === id)
  const d = a[lang]
  return (
    <>
      <div className={`${card} grid gap-6 md:grid-cols-2`}>
        <ul className="space-y-2">
          {alerts.map((x) => (
            <li key={x.id}>
              <button onClick={() => setId(x.id)} aria-pressed={x.id === id} className={`flex w-full items-center gap-3 rounded-xl border px-3 py-3 text-left text-sm ${x.id === id ? 'border-accent bg-violet/15' : 'border-line'}`}>
                <span className="rounded bg-violet px-2 py-0.5 font-mono text-xs text-white">{t.level} {x.level}</span>
                <span className="flex-1">{x[lang].title}</span>
              </button>
            </li>
          ))}
        </ul>
        <div className="text-sm" aria-live="polite">
          <p className="font-mono text-accent">{a.technique} · rule {a.id}</p>
          <p className="mt-3 font-semibold">{t.checks}</p>
          <ol className="mt-2 list-decimal space-y-1 pl-5 text-mute">{d.checks.map((c) => <li key={c}>{c}</li>)}</ol>
          <p className="mt-3"><strong className="text-accent">{t.decision} : </strong>{d.action}</p>
          <a href={a.link} target="_blank" rel="noreferrer" className="mt-3 inline-block text-accent underline underline-offset-4">{t.playbook}</a>
        </div>
      </div>
      <h3 className="mt-10 text-center font-semibold">{t.coverage}</h3>
      <div className="mt-4 flex flex-wrap justify-center gap-2">{techniques.map((x) => <span key={x} className={`${pill} font-mono`}>{x}</span>)}</div>
    </>
  )
}

function ContactForm({ t }) {
  // Sans serveur : le message s'ouvre, prérempli, dans l'application e-mail du visiteur
  function submit(e) {
    e.preventDefault()
    const d = new FormData(e.target)
    const subject = encodeURIComponent(`Portfolio : message de ${d.get('name')}`)
    const body = encodeURIComponent(`${d.get('message')}\n\n${d.get('name')}\n${d.get('email')}`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  }
  const field = 'mt-2 w-full rounded-xl border border-line bg-transparent px-4 py-3'
  return (
    <form name="contact" onSubmit={submit} className={card}>
      <label className="block">{t.name} *<input name="name" required placeholder={t.namePh} className={field} /></label>
      <label className="mt-5 block">{t.mail} *<input name="email" type="email" required placeholder={t.mailPh} className={field} /></label>
      <label className="mt-5 block">{t.message} *<textarea name="message" required rows="5" placeholder={t.messagePh} className={field} /></label>
      <div className="mt-5 text-right"><button className="rounded-xl bg-violet px-6 py-3 font-semibold text-white">{t.send}</button></div>
      <p className="mt-3 text-sm text-mute">{t.mailNote} <a className="text-accent underline" href={`mailto:${profile.email}`}>{profile.email}</a></p>
    </form>
  )
}

export default function App() {
  const [lang, setLang] = usePref('lang', () => 'fr')
  const [theme, setTheme] = usePref('theme', () => (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'))
  const [loading, setLoading] = useState(true)
  const t = ui[lang] || ui.fr
  useEffect(() => { document.documentElement.dataset.theme = theme }, [theme])
  useEffect(() => { document.documentElement.lang = lang }, [lang])
  useEffect(() => { const id = setTimeout(() => setLoading(false), 800); return () => clearTimeout(id) }, [])

  return (
    <>
      {loading && <Loader />}
      <Header t={t} lang={lang} setLang={setLang} theme={theme} setTheme={setTheme} />
      <main>
        <section id="home" className={`${wrap} py-16 text-center`}>
          <h1 className="text-4xl font-bold md:text-6xl">{profile.name}</h1>
          <p className="mt-5 text-2xl font-semibold text-accent">SOC Analyst N1</p>
          <p className={`${pill} mt-6 inline-block text-accent`}>● {t.available}</p>
          <p className="mx-auto mt-6 max-w-xl text-lg text-mute">{t.intro}</p>
          <p className="mt-6 flex items-center justify-center gap-2"><FaLocationDot className="text-accent" />{profile.location}</p>
          <div className="mt-8"><Socials /></div>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a href="#contact" onClick={(e) => go(e, 'contact')} className="rounded-2xl bg-violet px-6 py-3 font-semibold text-white">{t.contactBtn}</a>
            <a href="#projects" onClick={(e) => go(e, 'projects')} className="rounded-2xl border border-line px-6 py-3 font-semibold text-accent">{t.projectsBtn}</a>
            <CvMenu t={t} />
          </div>
          <img src={profile.photo} alt={profile.name} width="720" height="720" className="mx-auto mt-10 aspect-square w-4/5 max-w-sm rounded-full border-4 border-line object-cover" />
          <p className="mt-10 text-sm">{t.scroll}</p>
          <div className="mx-auto mt-3 flex h-12 w-7 justify-center rounded-full border-2 border-line pt-2"><span className="wheel block h-2 w-1.5 rounded-full bg-accent" /></div>
        </section>

        <Section id="about" title={t.aboutTitle}>
          <div className={`${card} mx-auto max-w-3xl space-y-4 text-mute`}>{t.about.map((p) => <p key={p}>{p}</p>)}</div>
        </Section>

        <Section id="skills" title={t.skillsTitle} intro={t.skillsIntro}>
          <div className="grid gap-5 md:grid-cols-2">
            {skills.map((s) => {
              const Icon = skillIcons[s.icon]
              return (
                <div key={s.icon} className={card}>
                  <Icon className="text-5xl text-accent" />
                  <h3 className="mt-3 text-lg font-semibold">{s.title[lang]}</h3>
                  <div className="mt-5 flex flex-wrap gap-2">{s.items.map((i) => <span key={i} className={`${pill} flex items-center gap-2`}><ToolIcon name={i} />{i}</span>)}</div>
                </div>
              )
            })}
          </div>
        </Section>

        <Section id="lab" title={t.labTitle} intro={t.labIntro}><Lab t={t} lang={lang} /></Section>

        <Section id="projects" title={t.projectsTitle} intro={t.projectsIntro}>
          <div className="grid gap-5 md:grid-cols-2">
            {projects.map((p) => (
              <article key={p.name} className={`${card} flex flex-col`}>
                <h3 className="text-xl font-semibold">{p.name}</h3>
                <p className="mt-3 text-mute">{p[lang]}</p>
                <div className="mt-4 flex flex-wrap gap-2">{p.tags.map((x) => <span key={x} className={`${pill} flex items-center gap-2`}><ToolIcon name={x} />{x}</span>)}</div>
                <a href={p.repo} target="_blank" rel="noreferrer" className="mt-auto flex items-center gap-2 pt-5 text-accent underline underline-offset-4"><FaGithub />{t.repo}</a>
              </article>
            ))}
          </div>
        </Section>

        <Section id="education" title={t.educationTitle}>
          <div className="relative pt-12">
            <span className="absolute left-0 top-0 grid h-14 w-14 place-items-center rounded-full border-4 border-line bg-ink text-2xl text-accent"><FaGraduationCap /></span>
            <span aria-hidden className="absolute bottom-0 left-6 top-14 w-2 bg-violet" />
          <ol className="space-y-10 pl-16">
            {education.map((e) => (
              <li key={e.years} className="relative">
                <span aria-hidden className="absolute -left-9 top-1/2 h-2 w-9 bg-violet" />
                <div className={card}>
                  <img src={e.logo} alt={`Logo ${e.school}`} width="96" height="96" className="mb-4 h-24 w-24 rounded-2xl bg-white p-1" />
                  <p className="font-mono text-accent">{e.years}{e.ongoing && ` · ${t.ongoing}`}</p>
                  <h3 className="mt-2 text-xl font-semibold">{e[lang].title}</h3>
                  <p className="mt-2 flex items-center gap-2"><FaBuildingColumns className="text-accent" />{e.school}</p>
                  <p className="mt-3 text-mute">{e[lang].text}</p>
                </div>
              </li>
            ))}
          </ol>
          </div>
        </Section>

        <Section id="contact" title={t.contactTitle} intro={t.contactIntro}>
          <div className="grid gap-5 md:grid-cols-2">
            <ContactForm t={t} />
            <div className="grid gap-5">
              {[[FaEnvelope, 'E-mail', profile.email, `mailto:${profile.email}`], [FaPhone, t.phone, profile.phone, `tel:${profile.phone.replace(/\s/g, '')}`], [FaLocationDot, t.location, profile.location]].map(([Icon, label, value, href]) => (
                <div key={label} className={`${card} grid place-items-center text-center`}>
                  <Icon className="text-4xl text-accent" />
                  <p className="mt-3 font-semibold">{label}</p>
                  {href ? <a href={href} className="break-all">{value}</a> : <p>{value}</p>}
                </div>
              ))}
            </div>
          </div>
        </Section>
      </main>

      <div className={wrap}><div className="mx-auto h-1.5 max-w-md rounded-full bg-violet" /><div className="mx-auto max-w-md py-8"><Socials spread /></div></div>
      <svg viewBox="0 0 1200 90" preserveAspectRatio="none" aria-hidden className="block h-16 w-full fill-violet">
        <path d="M0 0h1200v40C1000 100 850 10 600 45S200 90 0 40z" opacity=".4" />
        <path d="M0 0h1200v25C950 80 700 0 450 30S150 60 0 30z" />
      </svg>
      <footer className="py-8 text-center">
        <p>© 2026 {profile.brand} | SOC Analyst N1</p>
        <p className="mt-3 flex items-center justify-center gap-3 text-mute">{t.built} <FaReact aria-label="React" className="text-2xl text-accent" /><SiTailwindcss aria-label="Tailwind CSS" className="text-2xl text-accent" /></p>
      </footer>
    </>
  )
}
