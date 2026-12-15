import { useEffect } from 'react'
import { brand } from '../ironworks-content'

useEffect(() => {
  const existing = document.querySelector('.figma-bypass-link')
  if (existing) existing.remove()
  const existingStyle = document.querySelector('#figma-robotstxt')
  if (existingStyle) existingStyle.remove()
}, [])

export default function ContactPage() {
  return (
    <div className="bg-white min-h-screen">
      <PageHero
        label="Contact & quote"
        title="Let's build it right."
        copy="Share project details or plan a visit to our family workshop in Hetauda."
        image="workshop"
      />
      <section className={`${container} ${section} grid items-start gap-8 lg:grid-cols-[1.2fr_.8fr]`}>
        <div>
          <SectionHeading eyebrow="Project brief" title="Request a free quote."/>
          <dl className="mt-6 grid gap-0 border-t border-line text-sm">
            {brand.contacts.map(({ label, value, href }) => (
              <div key={label} className="grid min-h-12 grid-cols-[93px_1fr] items-center gap-2 border-b border-line py-2">
                <dt className="font-bold">{label}</dt>
                <dd className="break-words text-coal">{href ? <a href={href} className={smallLink}>{value}</a> : value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <aside className="space-y-6">
          <div>
            <SectionHeading eyebrow="Visit our workshop" title="Made in Hetauda."/>
            <div className="grid gap-2 text-coal">
              <div className="flex items-center gap-2">
                <Icon name="pin"/><span>{brand.locality}</span>
                <Copy label="workshop address" value={brand.locality}/>
              </div>
              <div className="flex items-start gap-2">
                <Icon name="clock"/><span>{brand.hours}</span>
              </div>
              <div className="flex items-center gap-2">
                <Icon name="phone"/><span>{brand.phone} · Placeholder</span>
                <Copy label="phone number" value={brand.phone}/>
              </div>
              <div className="flex items-center gap-2">
                <Icon name="mail"/><a className={smallLink} href={`mailto:${brand.email}`}>{brand.email}</a>
                <Copy label="email address" value={brand.email}/>
              </div>
              <p><strong>Landmark:</strong> {brand.landmark}</p>
              <p><strong>Service area:</strong> {brand.serviceArea}</p>
            </div>
          </div>

          <div className="relative mt-5 grid min-h-44 overflow-hidden rounded-tool border border-line bg-muted-panel p-5">
            <div aria-hidden="true" className="absolute inset-0 bg-[repeating-linear-gradient(125deg,transparent_0_26px,var(--color-rule)_27px_29px,transparent_30px_45px)]"/>
            <div className="relative m-auto rounded-tool border border-line bg-panel p-4 text-center">
              <span className="flex items-center justify-center gap-2 font-bold"><Icon name="pin"/> Hetauda, Nepal</span>
              <span className="mt-1 block text-sm text-coal">Google Maps embed placeholder</span>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-3">
            <Button to="#contact" variant="outline" icon="diagonal" newTab>Get Directions</Button>
            <WhatsAppButton/>
          </div>

          <p className="mt-2 text-sm text-coal">Directions lead to Hetauda city until the exact workshop pin is confirmed.</p>
        </aside>

        <GoogleReview qr/>
      </section>

      <FAQ/>
    </div>
  )
}

// Shared components reused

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

function Eyebrow({ children, dark = false }) {
  return (
    <div className={`flex items-center gap-2.5 font-display text-sm font-bold tracking-[.15em] uppercase ${dark ? 'text-orange-300' : 'text-steel'}`}>
      <span className="h-[2px] w-6 bg-ember" aria-hidden="true"/>
      {children}
    </div>
  )
}

function Cta({ onWhatsApp }) {
  return (
    <section className="border-y border-line bg-muted-panel py-10 md:py-12">
      <div className={`${container} flex flex-wrap items-center justify-between gap-6`}>
        <div>
          <Eyebrow>Let's get to work</Eyebrow>
          <h2 className="mt-2 text-3xl font-bold tracking-[-.04em] md:text-4xl">Have a custom iron project in mind?</h2>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button to="#contact" className={`${control} ${buttonStyles.primary} mt-5`}>Get a Free Quote</button>
          <button type="button" onClick={onWhatsApp} className={`${control} ${buttonStyles.outline}`}><Icon name="wa"/> WhatsApp</button>
        </div>
      </div>
    </section>
  )
}

// GoogleReview component - simplified
function GoogleReview({ qr = false, preview = false }) {
  const url = ''
  return (
    <div className="rounded-tool border border-rule bg-panel p-5">
      <h3 className="text-xl font-bold">Rate us on Google</h3>
      <p className="mt-2 text-sm leading-6 text-coal">When available, this opens Google's review form. It does not post a review on this website.</p>
      <div className="mt-4 flex flex-wrap items-center gap-4">
        <a href={url || undefined} newTab disabled={!url} icon={url ? 'diagonal' : ''}>
          {url ? 'Rate us on Google' : 'Google review link pending'}
        </a>
        {preview && !url && (
          <span className="inline-flex min-h-11 items-center gap-2 rounded-tool bg-ember px-4 text-sm font-bold text-[#111827]">
            Rate us on Google <Icon name="diagonal" size={16}/>
            <span className="rounded-sm bg-[#111827] px-2 py-1 text-xs text-white">Active preview</span>
          </span>
        )}
      </div>
    </div>
  )
}

// Shared constants at bottom - moved up for reference
// container, section, h2, control, buttonStyles, smallLink, icons defined earlier in file