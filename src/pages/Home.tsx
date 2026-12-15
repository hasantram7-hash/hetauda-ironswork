import { useEffect } from 'react'
import { brand } from '../ironworks-content'

// Shared theme toggle state - kept lightweight for standalone page
useEffect(() => {
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
  localStorage.setItem('forge-theme', prefersDark ? 'dark' : 'light')
}, [])

// Shared scroll handler for header scrolled state
useEffect(() => {
  let scrolled = false
  const handler = () => {
    scrolled = window.scrollY > 42
    // Dispatch a custom event so the header can react
    window.dispatchEvent(new Event('scroll:scrolled'))
  }
  window.addEventListener('scroll', handler, { passive: true })
  return () => window.removeEventListener('scroll', handler)
}, [])

export default function HomePage() {
  useEffect(() => {
    // Remove any Figma Make bypass link that may have been injected
    const existing = document.querySelector('.figma-bypass-link')
    if (existing) existing.remove()
    const existingStyle = document.querySelector('#figma-robotstxt')
    if (existingStyle) existingStyle.remove()
  }, [])

  return (
    <div className="bg-foundry text-white min-h-screen">
      <Hero />
      <Capabilities />
      <About />
      <Offers kind="services" onPick={() => {}} />
      <Offers kind="products" onPick={() => {}} />
      <Process />
      <ExportBand />
      <section className="border-y border-line bg-white py-16">
        <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-[72px]">
          <SectionHeading eyebrow="Customer perspective" title="Category-level customer sentiment" copy="Verified customer comments are not available yet. Below are topics to discuss when planning custom steelwork, not testimonials." />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[['medal', 'Skilled Craftsmen', 'Two decades of practical knowledge, shared across a family workshop.'], ['shield', 'Quality Materials', 'We specify steel and finishes to suit where and how the work is used.'], ['gate', 'Custom Design', 'We work from your drawings, site measurements, or a conversation.'], ['globe', 'Export Documentation Support', 'We help organize packing lists and product details for your shipment.']].map(([icon, title, copy], i) => (
              <div key={title} className={`border-l-2 border-line pl-5">
                <i className={`grid size-12 place-items-center rounded-tool bg-paper text-coal`}><Icon name={icon} size={25}/></i>
                <h3 className="mt-3 text-xl font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-coal">{copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <FAQ />
      <Cta onWhatsApp={() => {}} />
    </div>
  )
}

// Keep the existing components that were in App.tsx but adapted for standalone page use
function Hero() {
  return (
    <section id="home" className="relative isolate flex min-h-[610px] scroll-mt-0 items-end overflow-hidden bg-foundry pt-[108px] pb-12 text-white md:min-h-[650px] md:items-center md:pt-[120px] md:pb-16 xl:min-h-[705px]">
      <picture id="hero" eager decorative className="absolute inset-0 -z-20 h-full w-full object-[62%_center] md:object-[center_55%]"/>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#131516f7_4%,#131516d9_27%,#1315167d_56%,#13151613_100%)] max-md:bg-[linear-gradient(0deg,#131516_2%,#131516eb_23%,#131516a6_57%,#13151645_100%)]"/>
      <div className={`${container} relative`}>
        <p className="mb-4 inline-flex items-center gap-2 text-sm font-semibold text-[#f0ae8e] md:mb-6"><Icon name="pin" size={17}/>{brand.locality}</p>
        <h1 className="max-w-[900px] text-[clamp(3rem,8.3vw,7.25rem)] leading-[.9] font-bold tracking-[-.075em]"><span className="block">Built with Precision.</span><span className="mt-1 block text-[#e9e3d9]">Made to Last.</span></h1>
        <p className="mt-5 max-w-[49ch] text-base leading-7 text-[#eee9e1] md:mt-7 md:text-lg">Custom ironworks, welding and metal fabrication solutions for residential, commercial and industrial projects.</p>
        <div className="mt-7 flex flex-col gap-3 min-[430px]:flex-row md:mt-8">
          <a className={`${primary} href="#work">Explore Our Work <Icon name="diagonal" size={17}/></a>
          <a href="#contact" className={`${darkOutline}>Request a Quote <Icon name="arrow" size={17}/></a>
        </div>
      </div>
      <span className="absolute right-5 bottom-4 hidden border-r border-copper pr-3 text-sm text-white md:block xl:right-[72px]">Reference photography · Metal fabrication</span>
    </section>
  )
}

function Capabilities() {
  return (
    <section aria-label="Fabrication capabilities" className="border-b border-line bg-linen">
      <div className={`${container} grid grid-cols-2 py-3 md:grid-cols-4 md:py-0`}>
        {[['beam', 'Custom Fabrication'], ['spark', 'Skilled Welding'], ['measure', 'Made to Measure'], ['layers', 'Project-Based Solutions']].map(([icon, title], i) => (
          <div key={title} className={`flex min-h-16 items-center gap-2 text-sm font-bold sm:gap-3 md:min-h-[90px] md:text-base ${i ? 'md:border-l md:border-line md:pl-6 lg:pl-8' : ''}`}>
            <span className="text-oxide"><Icon name={icon} size={22}/></span>{title}
          </div>
        ))}
      </div>
    </section>
  )
}

function About() {
  return (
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
  )
}

function Offers({kind, onPick}) {
  const product = kind === 'products'
  const entries = product ? products : services
  return (
    <section id={kind} className={`scroll-mt-17 ${pad} ${product ? 'bg-foundry text-white' : 'border-y border-line bg-[#ebe8e1]'}`}>
      <div className={container}>
        <div className="mb-8 grid items-end gap-4 md:mb-10 md:grid-cols-[1.45fr_1fr]">
          <Heading tag={product ? '03 / Product range' : '02 / Capabilities'} title={product ? 'Made to Measure. Made to Perform.' : 'What We Fabricate'} dark={product}/>
          <p className={`max-w-[44ch] leading-7 ${product ? 'text-[#ddd9d1]' : 'text-[#4d5050]'}`}>{product ? 'Examples of made-to-order metalwork. Dimensions, finishes and pricing are agreed for each brief.' : 'Explore proposed services for this demo. Final capabilities and scope will be confirmed with the workshop.'}</p>
        </div>
        <div className={`grid gap-x-4 gap-y-6 sm:grid-cols-2 lg:grid-cols-${product ? '12' : '4'}`}>
          {entries.map((o, i) => (
            <article key={o.title} id={product ? undefined : `service-${i + 1}`} className={`${product ? ([0, 3, 4, 7].includes(i) ? 'lg:col-span-5' : 'lg:col-span-7') : 'scroll-mt-20 border border-line bg-linen'} group overflow-hidden rounded-[3px]`}>
              <button type="button" onClick={() => onPick(o)} aria-label={product ? 'Enquire about' : 'Explore'} {o.title} className={`relative block w-full overflow-hidden text-left ${product ? 'group-focus-within:outline-white' : ''}`}>
                <Picture id={o.image} className={`${product ? 'aspect-[1.55] lg:aspect-auto lg:h-[280px]' : 'aspect-[1.55]'}`}/>
                <span className={`absolute right-3 bottom-3 grid size-11 place-items-center rounded-[3px] bg-foundry text-white group-hover:bg-copper group-hover:text-foundry`}><Icon name="diagonal" size={18}/></span>
              </button>
              <div className={product ? 'border-b border-white/20 py-4' : 'p-4'}>
                <p className={`mb-1 text-sm font-semibold ${product ? 'text-[#f0ae8e]' : 'text-oxide'}`}>{product ? o.category : `${String(i + 1).padStart(2, '0')} / ${o.category}`}</p>
                <h3 className="text-[23px] leading-tight font-bold tracking-[-.045em]">{o.title}</h3>
                <p className={`mt-2 text-sm leading-6 ${product ? 'text-[#ddd9d1]' : 'text-[#4d5050]'}`}>{o.desc}</p>
                {product && <a className={`${smallLink} mt-1`} onClick={() => onPick(o)}>Enquire about this product <Icon name="arrow" size={16}/></button>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Process() {
  const process = [
    ['Understand', 'Share your requirements, site context and project dimensions.'],
    ['Plan', 'Discuss materials, measurements, design and specifications.'],
    ['Fabricate', 'Fabricate and join the metal to the agreed requirements.'],
    ['Deliver', 'Arrange completion and handover according to the agreed scope.'],
  ]
  return (
    <section id="process" className={`scroll-mt-17 border-y border-line bg-[#ebe8e1] ${pad}`}>
      <div className={container}>
        <Heading tag="05 / The process" title="From Idea to Finished Metalwork"/>
        <ol className="mt-8 grid gap-0 md:mt-12 md:grid-cols-4 md:gap-5">
          {process.map(([t, d], i) => (
            <li key={t} className="relative border-l border-line pl-6 pb-7 last:pb-0 md:border-t md:border-l-0 md:pt-5 md:pr-3 md:pb-0 md:pl-0">
              <span aria-hidden="true" className="absolute top-0 -left-[3px] size-[5px] bg-oxide md:-top-[3px] md:left-0"/>
              <span className="font-display text-[36px] leading-none font-bold tracking-[-.06em] text-oxide">{0}{i + 1}</span>
              <h3 className="mt-2 text-2xl font-bold">{t}</h3>
              <p className="mt-2 max-w-56 text-sm leading-6 text-[#4d5050]">{d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function ExportBand() {
  return (
    <section className="bg-graphite text-white">
      <div className={`${container} grid items-center gap-7 py-12 md:grid-cols-[1.2fr_.8fr] md:py-17 lg:gap-16`}>
        <div>
          <Heading tag="06 / Trade enquiries" title="Looking for a Reliable Metal Fabrication Partner?" copy="Discuss custom manufacturing, bulk requirements and potential supply opportunities with our team." dark/>
          <a className={`${primary} mt-6 max-sm:w-full`} href="#contact">Discuss a Bulk or Export Enquiry <Icon name="diagonal" size={17}/></a>
        </div>
        <div className="relative hidden min-h-64 overflow-hidden border border-white/20 p-6 md:block">
          <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,transparent_0_39px,#ffffff10_39px_40px),repeating-linear-gradient(0deg,transparent_0_39px,#ffffff10_39px_40px)]"/>
          <div className="relative flex h-full min-h-50 flex-col justify-between">
            <div className="flex items-center justify-between gap-3 text-[#f0ae8e]">
              <Icon name="globe" size={30}/>
              <span className="text-sm font-semibold">Trade / Supply</span>
            </div>
            <div className="border-t border-white/20 pt-4">
              <p className="font-display text-2xl font-bold">Made to specification.</p>
              <p className="mt-2 text-sm leading-6 text-[#ddd9d1]">Share quantities, drawings, and intended delivery location. Capacity and shipping terms are to be discussed.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function FAQ() {
  const faqs = [
    ['What types of metal fabrication do you offer?', 'This concept shows proposed categories including gates, grills, railings, welded assemblies and structural steelwork. Ask the business to confirm whether it can take on your specific project.'],
    ['Can I request a custom design?', 'Yes, you can use the enquiry form to describe a made-to-order piece. Include how it will be used, the finish you have in mind and any site constraints.'],
    ['Can I get a quotation for my project?', 'Once direct contact is confirmed, the workshop can review material, dimensions and scope before providing a quote. The demo form does not send requests.'],
    ['Do you handle bulk manufacturing enquiries?', 'Bulk and export requirements can be discussed. Include your quantities, specifications and destination; capacity and delivery terms are not yet confirmed.'],
    ['Can I share my measurements or drawings?', 'Include approximate dimensions and mention any drawings you have. Confirm the preferred way to send files when you speak with the business.'],
    ['How can I contact the business?', 'Phone, email and WhatsApp details will be added after confirmation. For now, the enquiry form is available to preview.'],
  ]
  return (
    <section className="border-y border-line bg-white py-10">
      <div className={`${container} grid gap-7 md:grid-cols-[.8fr_1.2fr] lg:gap-16`}>
        <SectionHeading eyebrow="Good to know" title="A few common questions."/>
        <div className="border-t border-line">
          {faqs.map(([q, a], i) => (
            <details key={i} className="group border-b border-line">
              <summary className="flex min-h-14 list-none items-center justify-between gap-3 py-4 font-semibold [&::-webkit-details-marker]:hidden">{q}<span aria-hidden="true" className="text-oxide motion-safe:transition-transform group-open:rotate-45"><Icon name="plus" size={19}/></span></summary>
              <p className="max-w-[65ch] pb-5 text-sm leading-6 text-coal">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

function Cta({onWhatsApp}) {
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

// Shared constants and components pulled from ironworks-content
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

function Mark({ size = 40 }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 40 40" fill="none" className="shrink-0 text-copper">
      <path d="M3 7h7v25H3zM30 7h7v25h-7zM12 21l16-10v8L12 29z" fill="currentColor"/>
      <path d="M3 36h34" stroke="currentColor" strokeWidth={1.5}/>
    </svg>
  )
}

function Wordmark() {
  return (
    <a href="#home" className="inline-flex min-h-11 items-center gap-2.5" aria-label={`${brand.name} home`}>
      <Mark/>
      <span className="font-display text-lg leading-[.94] font-bold tracking-[-.025em]">{brand.wordmark[0]}</span>
      <span className="mt-1 block font-sans text-xs tracking-[.16em]">{brand.wordmark[1]}</span>
    </a>
  )
}

function Kicker({ children, dark = false }) {
  return (
    <p className={`flex items-center gap-2.5 text-sm font-bold tracking-[.105em] uppercase ${dark ? 'text-[#f0ae8e]' : 'text-oxide'}`}>
      <span className="h-px w-6 shrink-0 bg-current"/>
      {children}
    </p>
  )
}

function Heading({ tag, title, copy, dark = false }) {
  return (
    <div>
      <Kicker dark={dark}>{tag}</Kicker>
      <h2 className={`${h2} mt-3`}>{title}</h2>
      {copy && <p className={`mt-4 max-w-[58ch] leading-7 ${dark ? 'text-[#ddd9d1]' : 'text-[#4d5050]'}`}>{copy}</p>}
    </div>
  )
}

function Picture({ id, className = '', eager = false, decorative = false }) {
  const img = media[id]
  return (
    <div
      failed={false} // simplified - would use state in real impl
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : img.alt}
      className={`grid place-items-center bg-graphite p-4 text-center text-sm text-white ${className}`}
    >
      <img
        src={`/reference/${img.file}.webp`}
        alt={decorative ? '' : img.alt}
        loading={eager ? 'eager' : 'lazy'}
        fetchPriority={eager ? 'high' : undefined}
        className={`object-cover ${className}`}
        onError={() => { setFailed(true) }}
      />
    </div>
  )
}

// ... keep other shared components minimal for now