import { useEffect } from 'react'
import { products, media } from '../ironworks-content'
import type { Entry } from '../ironworks-content'

useEffect(() => {
  const existing = document.querySelector('.figma-bypass-link')
  if (existing) existing.remove()
  const existingStyle = document.querySelector('#figma-robotstxt')
  if (existingStyle) existingStyle.remove()
}, [])

export default function ProductsPage() {
  return (
    <div className="bg-white min-h-screen">
      <PageHero
        label="Products"
        title="Professional product catalogue."
        copy="Made-to-order iron products and steel assemblies for residential, commercial, and industrial projects."
        image="decorative"
      />
      <section className={`${container} ${section}`}>
        <SectionHeading eyebrow="Product catalogue" title="Built to your specifications." copy="We review your drawings, tolerances, finish, quantity, and packing needs before confirming the order."/>
        <div className="grid gap-4 md:grid-cols-3">
          {products.map((p, i) => (
            <article key={p.title} className={`rounded-tool border border-rule bg-white p-6 ${[0, 3, 4, 7].includes(i) ? 'lg:col-span-5' : 'lg:col-span-7'}`}>
              <Picture id={p.image} className={`w-full motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.025] ${[0, 3, 4, 7].includes(i) ? 'aspect-[1.55] lg:aspect-auto lg:h-[280px]' : 'aspect-[1.55]'}`}/>
              <span className={`absolute right-3 bottom-3 grid size-11 place-items-center rounded-tool bg-foundry text-white group-hover:bg-copper group-hover:text-foundry`}><Icon name="diagonal" size={18}/></span>
              <div className="border-b border-white/20 py-4">
                <p className="mb-1 text-sm font-semibold text-[#f0ae8e]">{p.category}</p>
                <h3 className="text-[23px] leading-tight font-bold tracking-[-.045em]">{p.title}</h3>
                <p className="mt-2 text-sm leading-6 text-coal">{p.desc}</p>
              </div>
              {p.id !== 'components' && p.id !== 'frames' && (
                <a className={`${smallLink} mt-1`} onClick={() => {}}>Enquire about this product <Icon name="arrow" size={16}/></a>
              )}
            </article>
          ))}
        </div>
      </section>

      <Process exportMode/>
      <FAQ/>

      <section className="border-y border-line bg-muted-panel py-12">
        <div className={`${container} grid items-center gap-8 lg:grid-cols-2`}>
          <SectionHeading eyebrow="Trade enquiries" title="Tell us what you need."/>
          <div className="space-y-5 text-steel">
            <p>
              <strong className="text-coal">Documentation support:</strong> We can prepare packing lists and product details and coordinate required paperwork with your freight partner.
            </p>
            <p>
              <strong className="text-coal">Minimum order:</strong> MOQ is a placeholder, confirmed by product and destination.
            </p>
            <p>
              <strong className="text-coal">Shipping:</strong> Freight terms, lead time, and handover are agreed before production.
            </p>
          </div>
        </div>
        <div className="rounded-tool border border-rule bg-white p-5 md:p-8">
          <InquiryForm mode="export"/>
        </div>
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

function Process({ exportMode = false }) {
  const steps = [
    ['Consultation', 'Tell us what you need, where it will go, and when you need it.'],
    ['Design & Measurement', 'We confirm dimensions, materials, and details before making anything.'],
    ['Fabrication', 'We cut, weld, finish, and inspect the work in our Hetauda workshop.'],
    ['Delivery & Installation', 'We coordinate local fitting or prepare your order for onward shipping.'],
  ]
  const items = exportMode ? [
    ['Send your brief', 'Include drawings, target quantity, finish, and destination.'],
    ['Confirm specifications', 'We agree on dimensions, tolerances, finishes, and commercial terms.'],
    ['Inspect & pack', 'Pieces are checked, grouped, protected, and labeled for handover.'],
    ['Coordinate dispatch', 'We share packing details and coordinate with your freight partner.'],
  ] : steps

  return (
    <section className={`${container} ${section}`}>
      <SectionHeading eyebrow={exportMode ? 'The export process' : 'How we work'} title={exportMode ? 'From your drawings to dispatch.' : 'Straightforward, start to finish.'}/>
      <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {items.map(([title, copy], i) => (
          <li key={title} className="relative border-t border-line/20 pt-5">
            <span className="inline-grid size-10 place-items-center rounded-tool border border-rule bg-white font-display text-sm font-bold">0{i + 1}</span>
            <h3 className="mt-4 text-xl font-bold">{title}</h3>
            <p className="mt-2 text-sm leading-6 text-coal">{copy}</p>
          </li>
        ))}
      </ol>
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

// Shared constants
const container = 'mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-[72px]'
const section = 'py-16 md:py-[88px]'
const h2 = 'text-[clamp(2.25rem,5.3vw,4.25rem)] leading-[.99] font-bold tracking-[-.065em] text-balance'
const button = 'inline-flex min-h-12 items-center justify-center gap-3 rounded-[3px] px-5 py-3 text-sm font-bold transition-colors'
const primary = `${button} bg-copper text-[#111827] hover:bg-orange-300 active:bg-orange-400`
const outline = `${button} border border-rule bg-transparent text-coal hover:bg-muted-panel active:bg-rule`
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