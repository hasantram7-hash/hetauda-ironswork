import { useEffect } from 'react'
import { brand } from '../ironworks-content'

useEffect(() => {
  const existing = document.querySelector('.figma-bypass-link')
  if (existing) existing.remove()
  const existingStyle = document.querySelector('#figma-robotstxt')
  if (existingStyle) existingStyle.remove()
}, [])

// Shared constants
const container = 'mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-[72px]'
const section = 'py-16 md:py-[88px]'

export default function About() {
  return (
    <div className="bg-white min-h-screen">
      {/* ===================== HEADER ===================== */}
      <header className="sticky top-0 z-30 border-b border-coal/10 transition-colors bg-paper">
        <div className={`${container} flex min-h-10 items-center justify-between gap-2 motion-safe:transition-[min-height]`}>
          <div className="flex items-center gap-3">
            <a href="#home" aria-label={`${brand.name} home`} className="inline-flex min-h-11 shrink-0 items-center gap-3">
              <span className="grid size-10 place-items-center rounded-tool bg-coal text-ember ring-1 ring-white/15">
                <svg aria-hidden="true" width="27" height="27" viewBox="0 0 28 28" fill="none"><path d="M5 22V7h5v6l8-6h5v15h-5v-7l-8 7H5Z" fill="currentColor"/><path d="M4 25h20" stroke="currentColor"/></svg>
              </span>
              <span className="leading-none"><strong className="block font-display text-[21px] font-bold tracking-[-.06em]">HETAUDA</strong><span className="mt-1 block font-display text-[12px] font-bold tracking-[.055em]">IRONWORKS & FABRICATION</span></span>
            </a>
            <nav aria-label="Main navigation" className="hidden items-center gap-4 xl:flex xl:gap-5">
              {[['home','Home'],['about','About'],['services','Services'],['projects','Projects'],['export','Export'],['reviews','Reviews'],['contact','Contact']].map(([id,label])=><a key={id} href={`#${id}`} aria-current={false} className={`relative grid min-h-11 place-items-center text-sm font-semibold whitespace-nowrap hover:text-coal ${window.location.hash=== '#'+id?'text-coal':'text-steel'}`}>{label}</a>)}
            </nav>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <a href="#contact" className="inline-flex min-h-11 items-center justify-center gap-2.5 rounded-tool px-5 py-3 text-sm font-bold transition-colors bg-ember text-white hover:bg-orange-300 active:bg-orange-400">Get a Quote</a>
          </div>
        </div>
      </header>

      {/* ===================== PAGE HERO ===================== */}
      <section id="about" className="relative isolate overflow-hidden bg-coal text-white">
        <img src="/images/workshop.webp" alt="Fabrication workshop" className="absolute inset-y-0 right-0 -z-20 h-full object-center hidden w-[min(48%,510px)] sm:block" loading="eager"/>
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#111827_35%,rgba(17,24,39,.96)_54%,rgba(17,24,39,.58))]"/>
        <div className={`${container} py-14 md:py-[84px]`}>
          <nav aria-label="Breadcrumbs" className="mb-4 flex flex-wrap items-center gap-2 text-sm text-slate-200">
            <a href="#home" className="inline-flex min-h-11 items-center hover:underline">Home</a>
            <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" className="shrink-0"><path d="M5 19 19 5M8 5h11v11"/></svg>
            <span aria-current="page">About</span>
          </nav>
          <div className="flex items-center gap-2.5 font-display text-sm font-bold tracking-[.15em] uppercase text-orange-300">
            <span className="h-[2px] w-6 bg-ember" aria-hidden="true"/>About us
          </div>
          <h1 className="mt-4 max-w-[780px] text-[44px] leading-[1.01] font-bold tracking-[-.05em] md:text-[68px]">A family workshop. A lasting standard.</h1>
          <p className="mt-5 max-w-[560px] leading-7 text-slate-200">Forged in Hetauda. Built for the world.</p>
        </div>
      </section>

      {/* ===================== COMPANY INTRODUCTION ===================== */}
      <section className={`${container} ${section} grid items-center gap-8 md:grid-cols-[1fr_1fr] lg:gap-16 xl:gap-24`}>
        <figure>
          <img src="/images/workshop.webp" alt="Welding workbench" className="foundry-reveal aspect-[1.18] w-full rounded-tool md:aspect-[1.05] xl:aspect-[1.28]"/>
          <figcaption className="mt-3 flex justify-between gap-2 border-t border-line pt-2 text-sm text-coal">
            <span>Fabrication workshop</span>
            <span>Reference image</span>
          </figcaption>
        </figure>
        <div>
          <div className="flex items-center gap-2.5 font-display text-sm font-bold tracking-[.15em] uppercase text-steel">
            <span className="h-[2px] w-6 bg-ember" aria-hidden="true"/>Our story
          </div>
          <h2 className="mt-3 text-4xl leading-[1.03] font-bold tracking-[-.045em] md:text-[48px]">Two decades at the workbench.</h2>
          <p className="mt-4 leading-7 text-coal">Hetauda Ironworks & Fabrication began as a family workshop making practical ironwork for our neighbors. Builders and designers came to us for bigger, more detailed work. Today, we make for customers in Nepal and prepare orders for buyers abroad.</p>
          <p className="mt-4 leading-7 text-coal">In our Hetauda workshop, the same team handles measurement, cutting, welding, assembly, and fit checks. That continuity makes it easier to spot problems early and take responsibility for the result.</p>
          <ul className="mt-5 grid gap-3 border-t border-line pt-4 text-sm font-semibold">
            <li className="flex items-start gap-2"><span className="grid size-6 place-items-center rounded-tool bg-ember text-white"><svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m4 12 5 5L20 6"/></svg></span>Metalwork planned around the site and intended use</li>
            <li className="flex items-start gap-2"><span className="grid size-6 place-items-center rounded-tool bg-ember text-white"><svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m4 12 5 5L20 6"/></svg></span>Materials and finishes discussed before fabrication</li>
            <li className="flex items-start gap-2"><span className="grid size-6 place-items-center rounded-tool bg-ember text-white"><svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m4 12 5 5L20 6"/></svg></span>Drawings and measurements welcome</li>
          </ul>
          <a href="#contact" className="inline-flex min-h-11 items-center justify-center gap-2.5 rounded-tool px-5 py-3 text-sm font-bold transition-colors border border-rule bg-transparent text-coal hover:bg-muted-panel active:bg-rule mt-6">Discover Our Approach <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" className="shrink-0"><path d="M3 12h17m-6-6 6 6-6 6"/></svg></a>
        </div>
      </section>

      {/* ===================== COMPANY IMAGES ===================== */}
      <section className={`${container} ${section} grid items-center gap-8 lg:grid-cols-2`}>
        <div>
          <div className="flex items-center gap-2.5 font-display text-sm font-bold tracking-[.15em] uppercase text-steel">
            <span className="h-[2px] w-6 bg-ember" aria-hidden="true"/>From the founder
          </div>
          <blockquote className="mt-4 font-display text-3xl font-bold">"If a detail matters to the customer, it matters on the workshop floor."</blockquote>
          <p className="mt-4 text-sm text-coal">Founder's message · Demo copy</p>
        </div>
        <div>
          <div className="flex items-center gap-2.5 font-display text-sm font-bold tracking-[.15em] uppercase text-steel">
            <span className="h-[2px] w-6 bg-ember" aria-hidden="true"/>Our mission
          </div>
          <h2 className="mt-4 text-3xl font-bold">Make dependable steelwork and stand behind it.</h2>
          <p className="mt-4 leading-7 text-coal">We take pride in Nepali craftsmanship: clear specifications, honest timelines, and finishes we're happy to put our name on.</p>
        </div>
      </section>

      {/* ===================== WORKSHOP IMAGES GRID ===================== */}
      <section className={`${container} ${section}`}>
        <div className="grid gap-3">
          <img src="/images/workshop.webp" alt="Welding workbench" className="foundry-reveal aspect-[1.9] w-full rounded-tool"/>
          <img src="/images/structural.webp" alt="Steel structure" className="col-span-2 aspect-[1.9] w-full rounded-tool md:col-span-2"/>
          <img src="/images/decorative.webp" alt="Decorative ironwork" className="h-full w-full rounded-tool"/>
        </div>
      </section>

      {/* ===================== MISSION & VALUES ===================== */}
      <section className="border-y border-line bg-white">
        <div className={`${container} ${section} grid gap-8 md:grid-cols-2`}>
          <div>
            <div className="flex items-center gap-2.5 font-display text-sm font-bold tracking-[.15em] uppercase text-steel">
              <span className="h-[2px] w-6 bg-ember" aria-hidden="true"/>Our mission
            </div>
            <h2 className="mt-4 text-3xl font-bold">Make dependable steelwork and stand behind it.</h2>
            <p className="mt-4 leading-7 text-coal">We take pride in Nepali craftsmanship: clear specifications, honest timelines, and finishes we're happy to put our name on.</p>
          </div>
          <div>
            <div className="flex items-center gap-2.5 font-display text-sm font-bold tracking-[.15em] uppercase text-steel">
              <span className="h-[2px] w-6 bg-ember" aria-hidden="true"/>Quality & workmanship
            </div>
            <h2 className="mt-4 text-3xl font-bold">Every piece reflects our standard.</h2>
            <p className="mt-4 leading-7 text-coal">We specify steel and finishes to suit where and how the work is used. Each project is measured, cut, welded, and assembled by the same team — continuity that catches issues early and delivers results we're proud to put our name on.</p>
          </div>
        </div>
      </section>

      {/* ===================== MANUFACTURING APPROACH ===================== */}
      <section className={`${container} ${section}`}>
        <div className="flex flex-col gap-3 md:mb-10">
          <div className="flex items-center gap-2.5 font-display text-sm font-bold tracking-[.15em] uppercase text-steel">
            <span className="h-[2px] w-6 bg-ember" aria-hidden="true"/>Manufacturing approach
          </div>
          <h2 className="text-4xl leading-[1.03] font-bold tracking-[-.045em] md:text-[48px]">Straightforward, start to finish.</h2>
        </div>
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[['Consultation','Tell us what you need, where it will go, and when you need it.'],['Design & Measurement','We confirm dimensions, materials, and details before making anything.'],['Fabrication','We cut, weld, finish, and inspect the work in our Hetauda workshop.'],['Delivery & Installation','We coordinate local fitting or prepare your order for onward shipping.']].map(([title,copy],i)=>
            <li key={title} className="relative border-t border-coal/20 pt-5">
              <span className="inline-grid size-10 place-items-center rounded-tool border border-rule bg-white font-display text-sm font-bold">0{i+1}</span>
              <h3 className="mt-4 text-xl font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-coal">{copy}</p>
            </li>
          )}
        </ol>
      </section>

      {/* ===================== WORKSHOP TIMELINE ===================== */}
      <section className={`${container} ${section}`}>
        <div className="flex flex-col gap-3 md:mb-10">
          <div className="flex items-center gap-2.5 font-display text-sm font-bold tracking-[.15em] uppercase text-steel">
            <span className="h-[2px] w-6 bg-ember" aria-hidden="true"/>Workshop timeline
          </div>
          <h2 className="text-4xl leading-[1.03] font-bold tracking-[-.045em] md:text-[48px]">How the workshop grew.</h2>
        </div>
        <ol className="grid gap-4 md:grid-cols-3">
          {[['01','Local roots','We began with gates, grills, and practical repairs for homes and shops.'],['02','Broader capability','We took on architectural railings and structural assemblies for builders.'],['03','Export-ready today','We now support packing, quality checks, and freight handover for international orders.']].map(([num,t,c])=>
            <li key={num} className="border-t-2 border-line pt-5">
              <span className="text-sm font-bold">{num}</span>
              <h3 className="mt-2 text-xl font-bold">{t}</h3>
              <p className="mt-2 leading-6 text-coal">{c}</p>
            </li>
          )}
        </ol>
      </section>

      {/* ===================== CONTACT CTA ===================== */}
      <section className="border-y border-coal/15 bg-white py-10 md:py-12">
        <div className={`${container} flex flex-wrap items-center justify-between gap-6`}>
          <div>
            <div className="flex items-center gap-2.5 font-display text-sm font-bold tracking-[.15em] uppercase text-steel">
              <span className="h-[2px] w-6 bg-ember" aria-hidden="true"/>Let's get to work
            </div>
            <h2 className="mt-2 text-3xl font-bold tracking-[-.04em] md:text-4xl">Have a custom iron project in mind?</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href="#contact" className="inline-flex min-h-11 items-center justify-center gap-2.5 rounded-tool px-5 py-3 text-sm font-bold transition-colors bg-ember text-white hover:bg-orange-300 active:bg-orange-400 mt-5">Get a Free Quote</a>
            <button type="button" className="inline-flex min-h-11 items-center justify-center gap-2.5 rounded-tool px-5 py-3 text-sm font-bold transition-colors border border-rule bg-transparent text-coal hover:bg-muted-panel active:bg-rule"><svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" className="shrink-0"><path d="M21 11.5a9 9 0 0 1-13.3 8L3 21l1.5-4.7A9 9 0 1 1 21 11.5Z M8 7l2 3-1 1a7 7 0 0 0 4 4l1-1 3 2m-9-9c-3 4 4 11 8 9"/></svg> WhatsApp</button>
          </div>
        </div>
      </section>

      {/* ===================== FOOTER ===================== */}
      <footer className="bg-coal text-white">
        <div className={`${container} grid gap-8 pb-10 sm:grid-cols-2 lg:grid-cols-[1.15fr_.65fr_1fr_1fr]`}>
          <div>
            <a href="#home" aria-label={`${brand.name} home`} className="inline-flex min-h-11 shrink-0 items-center gap-3">
              <span className="grid size-10 place-items-center rounded-tool bg-coal text-ember ring-1 ring-white/15">
                <svg aria-hidden="true" width="27" height="27" viewBox="0 0 28 28" fill="none"><path d="M5 22V7h5v6l8-6h5v15h-5v-7l-8 7H5Z" fill="currentColor"/><path d="M4 25h20" stroke="currentColor"/></svg>
              </span>
              <span className="leading-none"><strong className="block font-display text-[21px] font-bold tracking-[-.06em]">HETAUDA</strong><span className="mt-1 block font-display text-[12px] font-bold tracking-[.055em]">IRONWORKS & FABRICATION</span></span>
            </a>
            <p className="mt-4 max-w-64 text-sm leading-6 text-slate-300">Forged in Hetauda. Built for the world. Family-run fabrication with over two decades of workshop experience.</p>
            <a href="#reviews" className="flex w-fit items-center gap-3 rounded-tool border border-white/20 bg-[#171c24] text-white px-4 py-3">
              <span className="theme-fixed grid size-9 shrink-0 place-items-center rounded-full bg-white text-xl font-bold text-[#245fc1]" aria-hidden="true">G</span>
              <span><span className="flex items-center gap-2"><strong className="text-[17px]">Google rating pending</strong></span><span className="block text-sm text-slate-300">Verified listing not connected</span></span>
            </a>
          </div>
          <div>
            <h2 className="mb-2 text-lg font-bold">Explore</h2>
            <nav aria-label="Footer navigation" className="mt-1 grid">{[['home','Home'],['about','About'],['services','Services'],['projects','Projects'],['export','Export'],['reviews','Reviews'],['contact','Contact']].slice(1).map(([id,label])=><a key={id} href={`#${id}`} className="inline-flex min-h-11 items-center text-sm text-slate-200 hover:underline">{label}</a>)}</nav>
          </div>
          <div>
            <h2 className="mb-2 text-lg font-bold">Services</h2>
            <div className="grid">{[
              {id:'gates',title:'Custom Iron Gates'},
              {id:'grills',title:'Window Grills & Security Doors'},
              {id:'railings',title:'Stair & Balcony Railings'},
              {id:'structural',title:'Structural Steel Fabrication'},
              {id:'welding',title:'Welding & Repair'},
              {id:'decorative',title:'Decorative Ironwork'}
            ].map(s=><a key={s.id} href={`#services/${s.id}`} className="inline-flex min-h-11 items-center text-sm text-slate-200 hover:underline">{s.title}</a>)}</div>
          </div>
          <div>
            <h2 className="mb-2 text-lg font-bold">Get in touch</h2>
            <div className="grid text-sm text-slate-200">
              <a href={`mailto:${brand.email}`} className="inline-flex min-h-11 items-center gap-2 break-all hover:underline"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"><path d="M3 5h18v14H3z m0 1 9 7 9-7"/></svg>{brand.email}</a>
              <div className="mt-3 flex gap-2">
                <button aria-label="WhatsApp details" className="grid size-11 place-items-center rounded-tool border border-white/35 hover:bg-white/15"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a9 9 0 0 1-13.3 8L3 21l1.5-4.7A9 9 0 1 1 21 11.5Z M8 7l2 3-1 1a7 7 0 0 0 4 4l1-1 3 2m-9-9c-3 4 4 11 8 9"/></svg></button>
                <a href={`https://www.google.com/maps/search/?api=1&query=Hetauda%20Ironworks%20%26%20Fabrication%2C%20Hetauda%2C%20Nepal`} aria-label="Google Maps business search" className="grid size-11 place-items-center rounded-tool border border-white/35 hover:bg-white/15"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"><path d="m2 5 6-2 8 2 6-2v16l-6 2-8-2-6 2Zm6-2v16m8-14v16"/></svg></a>
              </div>
              <p className="mt-2">Social profiles not linked.</p>
            </div>
          </div>
        </div>
        <div className="border-t border-white/15">
          <div className={`${container} flex flex-wrap items-center justify-between gap-x-4 py-3 text-sm text-slate-200`}>
            <p>© {new Date().getFullYear()} {brand.name}. Demo website.</p>
            <a className="inline-flex min-h-11 items-center hover:underline" href="#design-system">Design System <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"><path d="M5 19 19 5M8 5h11v11"/></svg></a>
          </div>
        </div>
      </footer>
    </div>
  )
}

// Shared SVG icons
function Arrow({size=20}) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.65} strokeLinecap="round" strokeLinejoin="round" className="shrink-0"><path d="M3 12h17m-6-6 6 6-6 6"/></svg>
}
function Diagonal({size=20}) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.65} strokeLinecap="round" strokeLinejoin="round" className="shrink-0"><path d="M5 19 19 5M8 5h11v11"/></svg>
}
function WaIcon({size=20}) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.65} strokeLinecap="round" strokeLinejoin="round" className="shrink-0"><path d="M21 11.5a9 9 0 0 1-13.3 8L3 21l1.5-4.7A9 9 0 1 1 21 11.5Z M8 7l2 3-1 1a7 7 0 0 0 4 4l1-1 3 2m-9-9c-3 4 4 11 8 9"/></svg>
}
function MapIcon({size=20}) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.65} strokeLinecap="round" strokeLinejoin="round" className="shrink-0"><path d="m2 5 6-2 8 2 6-2v16l-6 2-8-2-6 2Zm6-2v16m8-14v16"/></svg>
}
function MailIcon({size=20}) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.65} strokeLinecap="round" strokeLinejoin="round" className="shrink-0"><path d="M3 5h18v14H3z m0 1 9 7 9-7"/></svg>
}
function CheckIcon({size=20}) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="shrink-0"><path d="m4 12 5 5L20 6"/></svg>
}
function LogoMark({size=27}) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 28 28" fill="none"><path d="M5 22V7h5v6l8-6h5v15h-5v-7l-8 7H5Z" fill="currentColor"/><path d="M4 25h20" stroke="currentColor"/></svg>
}