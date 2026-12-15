import { useEffect } from 'react'
import { brand } from './ironworks-content'
import './index.css'

// Simple router that reads the current URL path/hash and renders the appropriate page
function readRoute() {
  const hash = window.location.hash.slice(1)
  const path = window.location.pathname.replace(/+$/, '')
  const normalized = hash || path.replace(/^/, '') || 'home'

  // Special cases
  if (normalized === 'admin/reviews') return { page: 'admin', detail: '' }
  const [page, detail = ''] = normalized.split('/')
  if (page === 'projects' && detail && !projects.some(p => p.id === detail)) return { page: '404', detail: '' }
  return { page: pages.some(([id]) => id === page) || ['design-system', 'privacy', 'thank-you', '404'].includes(page) ? page : '404', detail }
}

// Page component mapping
const pageComponents: Record<string, React.ComponentType> = {
  home: import('./pages/Home').then(m => m.default),
  about: import('./pages/About').then(m => m.default),
  services: import('./pages/Services').then(m => m.default),
  products: import('./pages/Products').then(m => m.default),
  projects: import('./pages/Projects').then(m => m.default),
  export: import('./pages/BulkExport').then(m => m.default),
  contact: import('./pages/Contact').then(m => m.default),
  design_system: import('./pages/Home').then(m => m.default), // reuse home as design system is embedded
  privacy: import('./pages/Home').then(m => m.default),
  'thank-you': import('./pages/ThankYou').then(m => m.default),
  404: import('./pages/NotFound').then(m => m.default),
}

export default function App() {
  const [{ page, detail }, setRoute] = useState(readRoute)
  const [whatsApp, setWhatsApp] = useState<string | null>(null)
  const [call, setCall] = useState(false)
  const [theme, setTheme] = useState(() => localStorage.getItem('forge-theme') === 'dark' ? 'dark' : 'light')
  const [scrolled, setScrolled] = useState(false)
  const [showTop, setShowTop] = useState(false)
  const [entries, setEntries] = useState<any[]>([])
  const [unlocked, setUnlocked] = useState(false)
  const [navigated, setNavigated] = useState(false)
  const progress = useRef<HTMLDivElement>(null)
  const main = useRef<HTMLElement>(null)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('forge-theme', theme)
  }, [theme])

  useEffect(() => {
    let frame = 0
    function measure() {
      const y = Math.max(0, window.scrollY)
      const span = document.documentElement.scrollHeight - window.innerHeight
      if (progress.current) progress.current.style.transform = `scaleX(${span > 0 ? Math.min(1, y / span) : 0})`
      setScrolled(before => before ? y > 28 : y > 86)
      setShowTop(y > 560)
    }
    const sync = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(measure) }
    window.addEventListener('scroll', sync, { passive: true })
    window.addEventListener('resize', sync)
    const resizeObserver = new ResizeObserver(sync)
    resizeObserver.observe(document.body)
    measure()
    return () => {
      window.removeEventListener('scroll', sync)
      window.removeEventListener('resize', sync)
      resizeObserver.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [page, detail])

  useEffect(() => {
    const extra: Record<string, string> = {
      admin: 'Review Moderation',
      privacy: 'Privacy Policy',
      'thank-you': 'Thank You',
      '404': 'Page Not Found',
      design_system: 'Design System'
    }
    document.title = page === 'home' ? brand.name : `${pages.find(([id]) => id === page)?.[1] || extra[page]} | ${brand.name}`
    const frame = requestAnimationFrame(() => {
      const target = (page === 'services' || page === 'export' || page === 'privacy') && detail ? document.getElementById(detail) : null
      if (target) {
        target.scrollIntoView({ behavior: shouldReduce() ? 'auto' : 'smooth' })
        if (navigated.current) {
          target.tabIndex = -1
          target.focus({ preventScroll: true })
        }
      } else {
        window.scrollTo({ top: 0, behavior: shouldReduce() ? 'instant' : 'smooth' })
        if (navigated.current) main.current?.focus({ preventScroll: true })
      }
    })
    return () => cancelAnimationFrame(frame)
  }, [page, detail])

  const open = (topic?: string) => setWhatsApp(typeof topic === 'string' ? topic : 'a custom ironwork project')
  const openCall = () => business.phoneHref ? window.location.assign(`tel:${business.phoneHref}`) : setCall(true)
  const message = `Salam, I found your website and would like to ask about ${whatsApp}.`
  const canChat = business.phoneType === 'mobile' && !!business.whatsappNumber
  const project = page === 'projects' ? projects.find(p => p.id === detail) : undefined
  const update = (id: string, status: any) => {
    if (status === 'delete') {
      const photo = entries.find(r => r.id === id)?.photo
      if (photo) URL.revokeObjectURL(photo)
      setEntries(old => old.filter(r => r.id !== id))
    } else setEntries(old => old.map(r => r.id === id ? { ...r, status } : r))
  }

  // Hashchange and popstate handling for SPA-style navigation
  useEffect(() => {
    const handler = () => {
      navigated.current = true
      const route = readRoute()
      if (window.location.hash && window.location.pathname !== '/') {
        history.replaceState(null, '', `/${window.location.hash}`)
      }
      setRoute(route)
    }
    window.addEventListener('hashchange', handler)
    window.addEventListener('popstate', handler)
    return () => {
      window.removeEventListener('hashchange', handler)
      window.removeEventListener('popstate', handler)
    }
  }, [])

  // Load page component dynamically
  const PageComponent = pageComponents[page] || pageComponents['404']

  useEffect(() => {
    import('./pages/Home').then(m => {
      // Home is loaded by default
    })
  }, [])

  return (
    <div>
      <WhatsAppContext.Provider value={open}>
        <ReviewContext.Provider value={{ entries, add: () => setEntries(old => [...old, ...entries]), update, unlocked, setUnlocked }}>
          <div className="pb-[calc(68px+env(safe-area-inset-bottom))] lg:pb-0">
            <Cursor/>
            <div aria-hidden="true" ref={progress} className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px] origin-left scale-x-0 bg-ember"/>
            <a href="#main-content" onClick={e => { e.preventDefault(); main.current?.focus(); main.current?.scrollIntoView() }} className="fixed top-2 left-2 z-50 -translate-y-[150%] rounded-tool bg-panel px-4 py-3 font-semibold focus:translate-y-0">Skip to content</a>
            <Header page={page} theme={theme} toggleTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')} scrolled={scrolled} onCall={openCall}/>
            <main ref={main} id="main-content" tabIndex={-1} className={`scroll-mt-20 focus:outline-none ${page === 'home' ? '' : 'motion-safe:animate-[arrive_.32s_ease-out]'}`} key={page === 'projects' ? `${page}/${detail}` : page}>
              {page === 'home' && <Home onWhatsApp={open}/>}
              {page === 'about' && <About onWhatsApp={open}/>}
              {page === 'services' && <ServicesPage/>}
              {page === 'projects' && (project ? <ProjectDetail project={project}/> : <><PageHero label="Projects" title="See what steel can do." copy="Browse sample projects by category to see the kinds of work our Hetauda workshop can produce." image="gates"/><Gallery/><Cta onWhatsApp={open}/></>)}
              {page === 'export' && <ExportPage/>}
              {page === 'reviews' && <ReviewsPage/>}
              {page === 'contact' && <Contact initial={services.some(s => s.id === detail) ? detail : ''}/>}
              {page === 'design-system' && <DesignSystem/>}
              {page === 'privacy' && <PrivacyPage/>}
              {page === 'thank-you' && <ResultPage thanks/>}
              {page === '404' && <ResultPage/>}
              {page === 'admin' && <AdminReviews/>}
              {['services', 'projects', 'export', 'reviews', 'contact'].includes(page) && <RelatedLinks page={page}/>}
            </main>
            <Footer onWhatsApp={open}/>
            <div className="border-t border-white/15 bg-coal text-sm text-slate-200">
              <div className={`${container} flex flex-wrap gap-x-6`}>
                <a className="inline-flex min-h-11 items-center hover:underline" href="#privacy">Privacy Policy</a>
                <AdminLink/>
              </div>
            </div>
            <nav aria-label="Quick contact actions" className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-3 border-t border-rule bg-panel pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_18px_#11182715] lg:hidden">
              <button type="button" onClick={openCall} className="grid min-h-16 place-content-center justify-items-center gap-1 text-sm font-bold hover:bg-muted-panel"><Icon name="phone" size={19}/>Call</button>
              <button type="button" onClick={() => open()} className="grid min-h-16 place-content-center justify-items-center gap-1 border-x border-rule text-sm font-bold hover:bg-muted-panel"><Icon name="wa" size={20}/>WhatsApp</button>
              <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="grid min-h-16 place-content-center justify-items-center gap-1 text-sm font-bold hover:bg-muted-panel"><Icon name="pin" size={20}/>Directions</a>
            </nav>
            <button type="button" onClick={() => open()} aria-label="WhatsApp contact options" aria-haspopup="dialog" className="fixed right-6 bottom-6 z-30 hidden size-[52px] place-items-center rounded-full border border-white/60 bg-[#087648] text-white shadow-lg transition-colors hover:bg-[#075e3b] lg:grid"><Icon name="wa" size={25}/></button>
            {call && <Dialog title="Workshop phone" onClose={() => setCall(false)}><div className="p-7 pt-12"><Eyebrow>Workshop contact</Eyebrow><h2 className="mt-3 text-3xl font-bold">Call the workshop</h2><p className="mt-3 flex items-center gap-2 font-semibold">{business.phone}<Copy value={business.phone} label="phone number"/></p><p className="leading-7 text-steel">This number is a placeholder. Calling is available once a real workshop number is confirmed.</p><div className="mt-5"><Button to="#contact" onClick={() => setCall(false)}>Open the Quote Form</Button></div></div></Dialog>}
            {whatsApp !== null && <Dialog title="WhatsApp contact options" onClose={() => setWhatsApp(null)}><div className="p-7 pt-12"><Eyebrow>Workshop contact</Eyebrow><h2 className="mt-3 text-3xl font-bold">Chat on WhatsApp</h2><p className="mt-3 text-sm leading-6 text-steel">This is the message we'll prefill when WhatsApp is connected. You can edit it before sending.</p><div className="my-4 flex items-center gap-2 rounded-tool border border-rule bg-panel p-3"><p className="text-sm leading-6">{message}</p><Copy value={message} label="WhatsApp message"/></div><div className="flex flex-wrap gap-3"><Button to={canChat ? `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(message)}` : undefined} newTab disabled={!canChat} icon="wa">{canChat ? 'Open WhatsApp' : 'WhatsApp pending — confirm on call'}</Button>{!canChat && <Button variant="outline" icon="phone" onClick={() => { setWhatsApp(null); openCall() }}>Call Details</Button>}</div></div></Dialog>}
          </div>
        </ReviewContext.Provider>
      </WhatsAppContext.Provider>
    </div>
  )
}

// Shared constants and types - these would normally be in separate files
const pages = [['home', 'Home'], ['about', 'About'], ['services', 'Services'], ['projects', 'Projects'], ['export', 'Export'], ['reviews', 'Reviews'], ['contact', 'Contact']] as const
const section = 'py-12 md:py-20 lg:py-24 xl:py-32'
const h2 = 'text-[clamp(2.25rem,5.3vw,4.25rem)] leading-[.99] font-bold tracking-[-.065em] text-balance'

// Shared component stubs - in production these would be imported from their respective files
function Header({ page, theme, toggleTheme, scrolled, onCall }) {
  const [menu, setMenu] = useState(false)
  const [lang, setLang] = useState(false)
  const [banner, setBanner] = useState(() => sessionStorage.getItem('forge-banner') !== 'hidden')

  useEffect(() => {
    const preference = window.matchMedia('(min-width: 1024px) and (prefers-reduced-motion: no-preference)')
    const update = () => { setCanRotate(preference.matches); if (!preference.matches) setFrame(staticHeroFrame) }
    update()
    preference.addEventListener('change', update)
    return () => preference.removeEventListener('change', update)
  }, [])

  return (
    <>
      {banner && <aside aria-label="Workshop announcement" className="border-b border-ember/30 bg-[#301d15] text-orange-100">
        <div className={`${container} flex items-center justify-between gap-2`}>
          <div className="flex flex-wrap items-center gap-x-3 py-1 text-sm">
            <span><strong>Workshop offer:</strong> Free quote and initial consultation.</span>
            <span className="inline-flex items-center gap-1"><span className="font-semibold text-orange-300">{business.promo}</span><Copy label="promo code" value={business.promo}/></span>
          </div>
          <button type="button" aria-label="Dismiss announcement" onClick={() => { setBanner(false); sessionStorage.setItem('forge-banner', 'hidden') }} className="grid size-11 shrink-0 place-items-center rounded-tool hover:bg-white/15"><Icon name="close" size={17}/></button>
        </aside>
      }

      <div className="bg-coal text-white">
        <div className={`${container} flex min-h-10 items-center justify-between gap-2 text-sm`}>
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5">
              <Icon name="phone" size={14}/>{business.phone}
              <Copy value={business.phone} label="phone number"/>
            </span>
            <span className="hidden items-center gap-1.5 lg:inline-flex">
              <a href={`mailto:${business.email}`} className="inline-flex min-h-11 items-center gap-2 hover:underline">
                <Icon name="mail" size={15}/>{business.email}
              </a>
              <Copy value={business.email} label="email address"/>
            </span>
            <span className="hidden items-center gap-2 xl:inline-flex">
              <Icon name="pin" size={16}/>Hetauda, Nepal
            </span>
          </div>
          <div className="flex items-center gap-4">
            <button type="button" aria-haspopup="dialog" onClick={() => setLang(true)} className="inline-flex min-h-11 items-center gap-1.5 hover:underline">
              <Icon name="globe" size={15}/>English
              <Icon name="down" size={14}/></button>
              <a href="#export/inquiry" className="hidden min-h-11 items-center gap-2 border-l border-white/20 pl-4 font-semibold text-orange-300 hover:underline sm:inline-flex">Export Inquiry<Icon name="diagonal" size={14}/></a>
            </button>
          </div>
        </div>
      </div>

      <header className={`sticky top-0 z-30 border-b border-coal/10 transition-colors ${scrolled ? 'bg-paper/95 shadow-sm backdrop-blur' : 'bg-paper'}`}>
        <div className={`${container} flex items-center justify-between gap-2 motion-safe:transition-[min-height] ${scrolled ? 'min-h-[58px]' : 'min-h-[72px] lg:min-h-20'}`}>
          <Logo/>
          <nav aria-label="Main navigation" className="hidden items-center gap-4 xl:flex xl:gap-5">
            {pages.map(([id, label]) => (
              <a key={id} href={`#${id}`} aria-current={page === id ? 'page' : undefined} className={`relative grid min-h-11 place-items-center text-sm font-semibold whitespace-nowrap hover:text-coal ${page === id ? 'text-coal' : 'text-steel'}`}>
                {label}
              </a>
            ))}
          </nav>
          <div className="flex shrink-0 items-center gap-2">
            <button type="button" onClick={toggleTheme} aria-pressed={theme === 'dark'} aria-label="Dark mode" title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'} className="grid size-11 place-items-center rounded-tool border border-rule hover:bg-muted-panel">
              <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={18}/>
            </button>
            <div className="hidden items-center gap-2 lg:flex">
              <button type="button" onClick={onCall} className={`${control} ${buttonStyles.outline} px-3 py-1.5`}>
                <Icon name="phone" size={16}/>Call
              </button>
              <WhatsAppButton compact/>
              <div className="hidden xl:block">
                <Button to="#contact" icon="">Get a Quote</Button>
              </div>
            </div>
            <button onClick={() => setMenu(true)} type="button" aria-haspopup="dialog" aria-expanded={menu} aria-label="Open navigation" className="grid size-11 place-items-center rounded-tool border border-rule hover:bg-rule xl:hidden">
              <Icon name="menu"/>
            </button>
          </div>
        </div>
      </header>

      {menu && <Dialog title="Navigation" onClose={() => setMenu(false)} className="top-0 right-0 bottom-0 left-auto m-0 ml-auto h-dvh max-h-dvh max-w-sm motion-safe:animate-[drawer_.2s_ease-out]">
        <div className="px-6 pt-5 pb-8">
          <div onClick={() => setMenu(false)}><Logo/></div>
          <nav aria-label="Mobile navigation" className="my-5 grid">
            {pages.map(([id, label]) => (
              <a key={id} href={`#${id}`} onClick={() => setMenu(false)} aria-current={page === id ? 'page' : undefined} className="flex min-h-12 items-center justify-between border-b border-line font-semibold aria-[current=page]:border-b-ember">
                <label>{label}<Icon name="right" size={16}/></a>
            ))}
          </nav>
          <div onClick={() => setMenu(false)}>
            <Button to="#contact">Get a Quote</Button>
          </div>
        </div>
      </Dialog>}

      {lang && <Dialog title="Language options" onClose={() => setLang(false)}>
        <div className="p-7 pt-12">
          <h2 className="text-2xl font-bold">Website language</h2>
          <p className="mt-3 text-steel">This prototype is available in English. A Nepali edition is not included.</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <button className={`${control} bg-coal text-white}` onClick={() => setLang(false)}>English <Icon name="check" size={16}/></button>
            <button disabled lang="ne" className={`${control} bg-rule text-steel`}>नेपाली</button>
          </div>
        </div>
      </Dialog>}
    </>
  )
}

// Keep the rest of the shared components as stubs for now
// In a full implementation, these would be imported from their respective files

function Logo() {
  return (
    <a href="#home" aria-label={`${brand.name} home`} className="inline-flex min-h-11 shrink-0 items-center gap-3">
      <span className="grid size-10 place-items-center rounded-tool bg-coal text-ember ring-1 ring-white/15">
        <svg aria-hidden="true" width="27" height="27" viewBox="0 0 28 28" fill="none">
          <path d="M5 22V7h5v6l8-6h5v15h-5v-7l-8 7H5Z" fill="currentColor"/>
          <path d="M4 25h20" stroke="currentColor"/>
        </svg>
      </span>
      <span className="leading-none">
        <strong className="block font-display text-[21px] font-bold tracking-[-.06em]">HETAUDA</strong>
        <span className="mt-1 block font-display text-[12px] font-bold tracking-[.055em]">IRONWORKS & FABRICATION</span>
      </span>
    </a>
  )
}

function Cursor() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const media = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
    const el = ref.current
    if (!el) return
    const hide = () => { el.style.opacity = '0'; delete document.documentElement.dataset.forgeCursor }
    const move = (e: globalThis.PointerEvent) => {
      const target = e.target instanceof Element ? e.target : null
      if (!media.matches || e.pointerType !== 'mouse' || !target || target.closest('input, textarea, select, dialog, iframe')) { hide(); return }
      const size = target.closest('a, button:not(:disabled), summary, label[for]') ? 1.5 : 0.6
      el.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%) scale(${size})`
      el.style.opacity = '1'
      document.documentElement.dataset.forgeCursor = 'on'
    }
    window.addEventListener('pointermove', move, { passive: true })
    document.documentElement.addEventListener('pointerleave', hide)
    window.addEventListener('blur', hide)
    media.addEventListener('change', hide)
    return () => {
      window.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('pointerleave', hide)
      window.removeEventListener('blur', hide)
      media.removeEventListener('change', hide)
      hide()
    }
  }, [])
  return <div aria-hidden="true" ref={ref} className="pointer-events-none fixed top-0 left-0 z-[90] size-5 rounded-full border-2 border-ember opacity-0 shadow-[0_0_0_1px_#111827,inset_0_0_0_1px_#111827]"/>
}

// Keep stub definitions for shared components used in the app
// Photo, Picture, Eyebrow, SectionHeading, Button, WhatsAppButton, Rating, Stars,
// Faqs, Process, ExportBand, Cta, Trust, ServicesPreview, Gallery, FAQ,
// InquiryForm, ExportPage, PageHero, DesignSystem, Footer would be imported
