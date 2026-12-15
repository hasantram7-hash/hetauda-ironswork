import { useEffect } from 'react'
import { services, media, imageNotes } from '../ironworks-content'
import type { Entry } from '../ironworks-content'

useEffect(() => {
  const existing = document.querySelector('.figma-bypass-link')
  if (existing) existing.remove()
  const existingStyle = document.querySelector('#figma-robotstxt')
  if (existingStyle) existingStyle.remove()
}, [])

export default function ServicesPage() {
  return (
    <div className="bg-white min-h-screen">
      <PageHero
        label="Services"
        title="Steelwork shaped around your project."
        copy="From secure entrances to structural assemblies, choose a service and tell us what you're building."
        image="railings"
      />
      <div className={`${container} py-7`}>
        <nav aria-label="Service shortcuts" className="flex flex-wrap gap-2">
          {services.map(s => (
            <a href={`#services/${s.id}`} key={s.id} className="inline-flex min-h-11 items-center rounded-tool border border-rule bg-white px-3 text-sm font-semibold hover:border-coal">
              {s.title}
            </a>
          ))}
        </nav>
      </div>

      <div className={`${container} pb-16`}>
        {services.map((s, i) => (
          <section key={s.id} id={s.id} className={`grid scroll-mt-24 items-center gap-6 border-t border-line py-9 md:grid-cols-2 md:gap-10 ${i % 2 ? 'md:[&>figure]:order-2' : ''}`}>
            <figure>
              <Photo name={s.id === 'welding' ? 'workshop' : s.id} alt={imageNotes[s.id === 'welding' ? 'workshop' : s.id]} className="aspect-[1.6] w-full rounded-tool"/>
              <figcaption className="mt-2 text-sm text-steel">Illustrative category image</figcaption>
            </figure>
            <div>
              <Eyebrow>Service {i + 1}</Eyebrow>
              <h2 className="mt-3 text-3xl font-bold tracking-[-.035em] md:text-4xl">{s.title}</h2>
              <p className="mt-3 text-steel">{s.short}</p>
              <dl className="my-5 grid gap-3 text-sm leading-6">
                <div>
                  <dt className="font-bold">Materials</dt>
                  <dd className="text-steel">{s.material}</dd>
                </div>
                <div>
                  <dt className="font-bold">Customization</dt>
                  <dd className="text-steel">{s.options}</dd>
                </div>
              </dl>
              <div className="flex flex-wrap gap-3">
                <Button to={`#contact/${s.id}`}>Request a Quote</Button>
                <WhatsAppButton topic={s.title} compact/>
                <Button to="#projects" variant="outline">Browse Projects</Button>
              </div>
            </div>
          </section>
        ))}
      </div>

      <section className="border-t border-line pt-9">
        <SectionHeading eyebrow="Gate options" title="Choose how your gate opens."/>
        <table className="w-full table-fixed border-collapse text-left text-sm">
          <thead className="bg-coal text-white">
            <tr>
              {['Style', 'Good for', 'Plan for'].map(t => (
                <th className="p-2 sm:p-4" scope="col" key={t}>{t}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[['Swing', 'Open driveways', 'Space for the gate arc'], ['Sliding', 'Shallow driveways', 'Clear space along the fence'], ['Pedestrian', 'Daily foot access', 'Latch and threshold details']].map(([t, a, b]) => (
              <tr key={t} className="border-b border-line bg-white">
                <th scope="row" className="p-2 sm:p-4">{t}</th>
                <td className="p-2 sm:p-4">{a}</td>
                <td className="p-2 sm:p-4">{b}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <FAQ/>
    </div>
  )
}

// Reuse shared components - Photo, Eyebrow, SectionHeading, Button, WhatsAppButton,
// SectionHeading, Eyebrow need to be imported or defined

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

function Eyebrow({ children, dark = false }) {
  return (
    <div className={`flex items-center gap-2.5 font-display text-sm font-bold tracking-[.15em] uppercase ${dark ? 'text-orange-300' : 'text-steel'}`}>
      <span className="h-[2px] w-6 bg-ember" aria-hidden="true"/>
      {children}
    </div>
  )
}

function SectionHeading({ eyebrow, title, copy, center = false }) {
  return (
    <div className={`mb-9 flex flex-col gap-3 md:mb-10 ${center ? 'items-center text-center' : ''}`}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="text-4xl leading-[1.03] font-bold tracking-[-.045em] md:text-[48px]">{title}</h2>
      {copy && <p className="max-w-[590px] leading-7 text-steel">{copy}</p>}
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

// Shared constants from the original code
const control = 'inline-flex min-h-11 items-center justify-center gap-2.5 rounded-tool px-5 py-3 text-sm font-bold transition-colors'
const buttonStyles = {
  primary: 'bg-ember text-[#111827] hover:bg-orange-300 active:bg-orange-400',
  outline: 'border border-rule bg-transparent text-ink hover:bg-muted-panel active:bg-rule',
  light: 'border border-white/55 bg-black/40 text-white hover:bg-black/70 active:bg-black',
}

// Dummy WhatsAppContext for standalone use - in real app this would be provided
const createContext = (initial: any) => ({ get: () => initial })
const useContext = (ctx: any) => ctx.get()

// Dummy services data - using imported services from ironworks-content
// The services array is imported at the top