import { useEffect } from 'react'
import { projects, media, imageNotes } from '../ironworks-content'
import type { Entry } from '../ironworks-content'

useEffect(() => {
  const existing = document.querySelector('.figma-bypass-link')
  if (existing) existing.remove()
  const existingStyle = document.querySelector('#figma-robotstxt')
  if (existingStyle) existingStyle.remove()
}, [])

export default function ProjectsPage() {
  return (
    <div className="bg-white min-h-screen">
      <PageHero
        label="Projects"
        title="See what steel can do."
        copy="Browse sample projects by category to see the kinds of work our Hetauda workshop can produce."
        image="gates"
      />
      <section className={`${container} ${section}`}>
        <SectionHeading eyebrow="Selected work" title="Proof in the details." copy="Explore an illustrative portfolio of custom ironwork, structural fabrication, and export supply."/>
        <div aria-label="Filter projects" className="mb-5 flex flex-wrap gap-2">
          ['All', 'Gates', 'Railings', 'Grills', 'Structural', 'Export'].map(f => (
            <button key={f} type="button" aria-pressed={false} onClick={() => {}} className={`min-h-11 rounded-tool border px-4 text-sm font-semibold ${false ? 'border-coal bg-coal text-white' : 'border-coal/20 bg-paper text-coal hover:border-coal'}`}>{f}</button>
          ))
        </div>
        <p className="mb-5 text-sm text-coal" aria-live="polite">6 examples · Demo portfolio</p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <article key={p.id} className={`rounded-tool border border-rule bg-panel ${[0, 3, 4].includes(i) ? 'mb-4 break-inside-avoid' : ''}`}>
              <button type="button" className="group relative block w-full overflow-hidden rounded-t-tool bg-coal text-left text-white" aria-label={`View ${p.title}, ${p.location}`} onClick={() => {}}>
                <Picture name={p.id} alt={imageNotes[p.id]} className={`w-full motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.04] ${[0, 3, 4].includes(i) ? 'aspect-[1.3]' : 'aspect-[1.65]'}`}/><div className="absolute inset-x-0 bottom-0 bg-[linear-gradient(transparent,rgba(8,12,18,.97))] px-5 pt-12 pb-4">
                  <span className="text-sm font-semibold text-orange-300">{p.category} · Illustrative</span>
                  <h3 className="text-xl font-bold">{p.title}</h3>
                  <p className="mt-1 text-sm text-white">{p.location}</p>
                </div>
                <span className="absolute top-3 right-3 grid size-10 place-items-center rounded-tool border border-white/30 bg-coal/90 group-hover:bg-coal"><Icon name="diagonal" size={18}/></span>
              </button>
              {!home && <p className="px-4 pt-3 text-sm leading-6 text-coal">{p.desc}</p>}
              <div className="flex flex-wrap items-center justify-between gap-2 p-3">
                <a className="inline-flex min-h-11 items-center gap-1.5 px-1 text-sm font-bold hover:underline" href={`#projects/${p.id}`}>Project details <Icon name="right" size={15}/></a>
                <WhatsAppButton topic={p.title} compact/>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-6">
          <Button to="#contact" variant="outline">Explore All Projects</Button>
        </div>
      </section>

      <section className="border-y border-line bg-white">
        <PageHero label="Projects" title="See what steel can do." copy="Browse sample projects by category to see the kinds of work our Hetauda workshop can produce." image="gates"/>
        <Gallery home/>
      </section>
    </div>
  )
}

// Reuse shared components

function Photo({ name, alt, className = '', eager = false }) {
  const img = media[name]
  return (
    <img
      className={`object-cover ${className}`}
      src={`/images/${name}.webp`}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
    />
  )
}

function Picture({ id, className = '', eager = false, decorative = false }) {
  const img = media[id]
  return decorative ? (
    <div role={decorative ? undefined : 'img'} aria-label={decorative ? undefined : img.alt} className={`grid place-items-center bg-graphite p-4 text-center text-sm text-white ${className}`}>
      <span className="grid justify-items-center gap-2"><Icon name="photo"/>Reference image unavailable</span>
    </div>
  ) : (
    <img
      className={`object-cover ${className}`}
      src={`/reference/${img.file}.webp`}
      alt={decorative ? '' : img.alt}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
    />
  )
}

function SectionHeading({ eyebrow, title, copy, center = false }) {
  return (
    <div className={`mb-9 flex flex-col gap-3 md:mb-10 ${center ? 'items-center text-center' : ''}`}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="text-4xl leading-[1.03] font-bold tracking-[-.045em] md:text-[48px]">{title}</h2>
      {copy && <p className="max-w-[590px] leading-7 text-coal">{copy}</p>}
    </div>
  )
}

function Button({ children, to, variant = 'primary', icon = 'arrow', disabled = false, onClick, newTab = false, still = false }) {
  const magnetic = variant === 'primary' && !disabled && !still
  const cls = `${control} ${buttonStyles[variant]} disabled:cursor-not-allowed disabled:bg-rule disabled:text-steel ${magnetic ? 'magnetic relative isolate overflow-hidden motion-safe:transition-[transform,background-color] after:pointer-events-none after:absolute after:inset-y-0 after:left-0 after:w-1/2 after:-translate-x-[120%] after:bg-white/25 after:content-[""]' : ''}`
  const magnet = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mag-x', `${(e.clientX - r.left - r.width / 2) * 0.045}px`)
    e.currentTarget.style.setProperty('--mag-y', `${(e.clientY - r.top - r.height / 2) * 0.10}px`)
  }
  const content = <>{children}{icon && <Icon name={icon} size={17}/>}</>
  return to && !disabled ? (
    <a className={cls} href={to} onClick={onClick} onPointerMove={magnetic ? magnet : undefined} target={newTab ? '_blank' : undefined} rel={newTab ? 'noopener noreferrer' : undefined}>{content}</a>
  ) : (
    <button className={cls} disabled={disabled} onClick={onClick} onPointerMove={magnetic ? magnet : undefined} type={onClick ? 'button' : 'submit'}>
      {content}
    </button>
  )
}

function WhatsAppButton({ topic, compact = false }) {
  const WhatsAppContext = createContext<(topic?: string) => void>(() => {})
  const open = useContext(WhatsAppContext)
  return (
    <button type="button" aria-haspopup="dialog" onClick={() => open(topic)} className={`${control} ${buttonStyles.outline} ${compact ? 'px-3 py-1.5' : ''}`}>
      <Icon name="wa" size={17}/> WhatsApp
    </button>
  )
}

// Shared constants
const container = 'mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-[72px]'
const section = 'py-16 md:py-[88px]'
const h2 = 'text-[clamp(2.25rem,5.3vw,4.25rem)] leading-[.99] font-bold tracking-[-.065em] text-balance'
const control = 'inline-flex min-h-11 items-center justify-center gap-2.5 rounded-tool px-5 py-3 text-sm font-bold transition-colors'
const buttonStyles = {
  primary: 'bg-ember text-[#111827] hover:bg-orange-300 active:bg-orange-400',
  outline: 'border border-rule bg-transparent text-ink hover:bg-muted-panel active:bg-rule',
  light: 'border border-white/55 bg-black/40 text-white hover:bg-black/70 active:bg-black',
}
const smallLink = 'inline-flex min-h-11 items-center gap-2 text-sm font-bold hover:underline underline-offset-4'

const icons: Record<string, string> = {
  arrow: 'M3 12h17m-6-6 6 6-6 6', diagonal: 'M5 19 19 5M8 5h11v11', down: 'M12 3v17m-6-6 6 6 6-6', pin: 'M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 0-6 0 3 3 0 0 0 6 0Z', menu: 'M3 6h18M3 12h18M3 18h18', close: 'm5 5 14 14M19 5 5 19', left: 'm15 5-7 7 7 7', right: 'm9 5 7 7-7 7', plus: 'M12 5v14M5 12h14', check: 'm4 12 5 5L20 6', beam: 'M3 3h18v4h-7v10h7v4H3v-4h7V7H3z', spark: 'm12 2-1 7 4 2-3 11 1-8-5-2 4-10ZM4 5l2 3m14-3-2 3M3 15l3-1m12 0 3 1', measure: 'm3 16 13-13 5 5L8 21Zm6-6 2 2m1-5 2 2m1-5 2 2', layers: 'm2 7 10-5 10 5-10 5Zm0 5 10 5 10-5', globe: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM2 12h20M12 2c5 5 5 15 0 20-5-5-5-15 0-20Z', photo: 'M3 6h5l2-3h4l2 3h5v14H3zm13 7a4 4 0 1 0-8 0 4 4 0 0 0 8 0Z', mail: 'M3 5h18v14H3z m0 1 9 7 9-7', phone: 'M6 3h4l2 5-3 2c1 3 3 5 6 6l2-3 5 2v4a2 2 0 0 1-2 2A18 18 0 0 1 3 4a1 1 0 0 1 1-1z',
}

function Icon({ name, size = 20 }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.65} strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
      <path d={icons[name] || icons.check}/>
    </svg>
  )
}