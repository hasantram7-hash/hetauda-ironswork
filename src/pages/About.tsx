import { useEffect } from 'react'
import { brand } from '../ironworks-content'

useEffect(() => {
  const existing = document.querySelector('.figma-bypass-link')
  if (existing) existing.remove()
  const existingStyle = document.querySelector('#figma-robotstxt')
  if (existingStyle) existingStyle.remove()
}, [])

export default function AboutPage() {
  return (
    <div className="bg-white min-h-screen">
      <section id="about" className={`${container} ${pad} grid scroll-mt-17 items-center gap-8 md:grid-cols-[1fr_1fr] lg:gap-16 xl:gap-24`}>
        <figure>
          <Picture id="workshop" className="foundry-reveal aspect-[1.18] w-full rounded-[3px] md:aspect-[1.05] xl:aspect-[1.28]"/>
          <figcaption className="mt-3 flex justify-between gap-2 border-t border-line pt-2 text-sm text-[#4d5050]">
            <span>Fabrication workshop</span>
            <span>Reference image</span>
          </figcaption>
        </figure>
        <div>
          <Heading tag="01 / The workshop" title="Metalwork That Means Business." copy="We work with metal to create practical, durable and carefully fabricated solutions. From custom residential pieces to larger commercial and industrial requirements, every project starts with understanding the customer's needs."/>
          <ul className="mt-5 grid gap-3 border-t border-line pt-4 text-sm font-semibold">
            <li key="1" className="flex items-start gap-2"><span className="text-oxide"><Icon name="check" size={17}/></span>{'Metalwork planned around the site and intended use'}</li>
            <li key="2" className="flex items-start gap-2"><span className="text-oxide"><Icon name="check" size={17}/></span>{'Materials and finishes discussed before fabrication'}</li>
            <li key="3" className="flex items-start gap-2"><span className="text-oxide"><Icon name="check" size={17}/></span>{'Drawings and measurements welcome'}</li>
          </ul>
          <a href="#process" className={`${outline} mt-6}>Discover Our Approach <Icon name="arrow" size={16}/></a>
        </div>
      </section>

      <section className={`${container} ${pad} grid items-center gap-8 lg:grid-cols-2`}>
        <div>
          <Eyebrow>From the founder</Eyebrow>
          <blockquote className="mt-4 font-display text-3xl font-bold">“If a detail matters to the customer, it matters on the workshop floor.”</blockquote>
          <p className="mt-4 text-sm text-coal">Founder’s message · Demo copy</p>
        </div>
        <div>
          <Eyebrow>Our mission</Eyebrow>
          <h2 className="mt-4 text-3xl font-bold">Make dependable steelwork and stand behind it.</h2>
          <p className="mt-4 leading-7 text-coal">We take pride in Nepali craftsmanship: clear specifications, honest timelines, and finishes we’re happy to put our name on.</p>
        </div>
      </section>

      <section className={`${container} ${pad}`}>
        <SectionHeading eyebrow="Workshop timeline" title="How the workshop grew."/>
        <ol className="grid gap-4 md:grid-cols-3">
          {[['01', 'Local roots', 'We began with gates, grills, and practical repairs for homes and shops.'], ['02', 'Broader capability', 'We took on architectural railings and structural assemblies for builders.'], ['03', 'Export-ready today', 'We now support packing, quality checks, and freight handover for international orders.']].map(([num, t, c]) => (
            <li key={num} className="border-t-2 border-line pt-5">
              <span className="text-sm font-bold">{num}</span>
              <h3 className="mt-2 text-xl font-bold">{t}</h3>
              <p className="mt-2 leading-6 text-coal">{c}</p>
            </li>
          ))}
        </ol>
      </section>

      <Cta onWhatsApp={() => {}}/>
    </div>
  )
}

// Reuse shared components from the Home page import
// These would normally be imported, but for standalone pages we define minimal versions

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

function Cta({ onWhatsApp }) {
  return (
    <section className="border-y border-line bg-muted-panel py-10 md:py-12">
      <div className={`${container} flex flex-wrap items-center justify-between gap-6`}>
        <div>
          <Eyebrow>Let's get to work</Eyebrow>
          <h2 className="mt-2 text-3xl font-bold tracking-[-.04em] md:text-4xl">Have a custom iron project in mind?</h2>
        </div>
        <div className="flex flex-wrap gap-3">
          <button className={`${control} ${buttonStyles.primary} mt-5`}>Get a Free Quote</button>
          <button type="button" onClick={onWhatsApp} className={`${control} ${buttonStyles.outline}`}><Icon name="wa"/> WhatsApp</button>
        </div>
      </div>
    </section>
  )
}

// Shared constants
const container = 'mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-[72px]'
const pad = 'py-15 md:py-22 xl:py-27'
const h2 = 'text-[clamp(2.25rem,5.3vw,4.25rem)] leading-[.99] font-bold tracking-[-.065em] text-balance'
const button = 'inline-flex min-h-12 items-center justify-center gap-3 rounded-[3px] px-5 py-3 text-sm font-bold transition-colors'
const primary = `${button} bg-copper text-foundry hover:bg-[#dd875c] active:bg-[#ed976b]`
const outline = `${button} border border-foundry/30 text-foundry hover:bg-foundry hover:text-white`
const darkOutline = `${button} border border-white/45 text-white hover:bg-white hover:text-foundry`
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