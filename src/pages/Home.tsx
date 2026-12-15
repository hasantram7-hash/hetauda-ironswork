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

export default function Home() {
  return (
    <div className="bg-foundry text-white min-h-screen">
      {/* ===================== HEADER ===================== */}
      <header className="sticky top-0 z-30 border-b border-coal/10 transition-colors bg-paper">
        <div className={`${container} flex min-h-10 items-center justify-between gap-2 motion-safe:transition-[min-height] scrolled:'min-h-[58px]':'min-h-[72px] lg:min-h-20'`}>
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
            <button onClick={()=>window.scrollTo({top:0,behavior:'smooth'})} className={`${control} ${'bg-coal text-white text-coal hover:bg-orange-300 active:bg-orange-400'}}`>Top</button>
          </div>
        </div>
      </header>

      {/* ===================== HERO SECTION ===================== */}
      <section id="home" className="relative isolate flex min-h-[560px] items-center overflow-hidden bg-[#12171e] text-white lg:min-h-[560px]">
        <div className="absolute inset-0 -z-20">
          {heroPhotos.map((photo,i)=>
            <div key={photo.name} aria-hidden={true} className={`absolute inset-0 z-10 ${i===0?'':'invisible'} ${canRotate&&frame.previous!==null?'motion-safe:animate-[hero-dissolve_7s_ease-in-out_both]':''}`} style={fading&&paused&&!frame.manual?{animationPlayState:'paused'}:undefined}>
              <img className="h-full w-full object-cover" src={`/images/${photo.name}.webp`} alt={photo.alt} loading="eager"/>
            </div>
          )}
        </div>
        <div className="relative py-13 md:py-16">
          <div className="max-w-[720px]">
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-tool border border-orange-300/45 bg-black/20 px-3 py-2 font-display text-sm font-bold tracking-[.13em] text-orange-300 uppercase"><span className="size-1.5 rounded-full bg-ember"/> Forged in Hetauda, Nepal</div>
            <h1 className="font-display text-[43px] leading-[1.02] font-bold tracking-[-.055em] sm:text-[58px] lg:text-[76px]">Custom Ironwork,<br className="hidden sm:block"/> Built to Last<br className="hidden sm:block"/> Generations<span className="text-ember">.</span></h1>
            <p className="mt-5 max-w-[500px] text-base leading-7 text-slate-200 md:text-[17px]">Family-run iron fabrication in Hetauda, Nepal. Built to your specifications, ready for projects at home and around the world.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#contact" className={`${control} still bg-ember text-white hover:bg-orange-300 active:bg-orange-400`}>Request a Quote</a>
              <a href="#projects" className={`${control} light border border-white/55 bg-black/40 text-white hover:bg-black/70 active:bg-black` icon="diagonal">View Our Work</a>
            </div>
          </div>
        </div>
        <div className="mt-8 lg:absolute lg:right-12 lg:bottom-10">
          <Rating dark/>
          {canRotate&&<div role="group" aria-label="Hero photo controls" className="mt-3 hidden w-fit items-center rounded-tool border border-white/30 bg-coal/85 px-1 motion-safe:lg:flex">
            {heroPhotos.map((photo,i)=><button key={photo.name} type="button" aria-label={`Show photo ${i+1} of ${heroPhotos.length}: ${photo.title}`} aria-current={frame.current===i?'true':undefined} onClick={()=>{setPaused(true);setFrame(before=>i===before.current?before:{current:i,previous:before.current,manual:true})}} className="group grid size-11 place-items-center hover:bg-white/10"><span aria-hidden="true" className={`size-2 rounded-full ${frame.current===i?'bg-ember ring-1 ring-ember ring-offset-2 ring-offset-coal':'bg-white/65 group-hover:bg-white'}`}/></button>)}
            <button type="button" aria-label={paused?'Play photo rotation':'Pause photo rotation'} title={paused?'Play photo rotation':'Pause photo rotation'} onClick={()=>setPaused(v=>!v)} className="grid size-11 place-items-center border-l border-white/25 hover:bg-white/10"><svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="currentColor">{paused?<path d="M8 5v14l11-7z"/>:<path d="M7 5h3v14H7zm7 0h3v14h-3z"/>}</svg></button>
          </div>}
          <p className="mt-3 text-sm text-white">Illustrative workshop imagery</p>
        </div>
        <span aria-hidden="true" className="absolute right-5 bottom-0 hidden h-3 w-12 border-r border-b border-ember md:block xl:right-[max(48px,calc((100vw-1184px)/2))]"/>
      </section>

      {/* ===================== TRUST SECTION ===================== */}
      <section className="border-t border-white/10 bg-[#171e29] text-white">
        <div className={`${container} grid grid-cols-2 gap-y-6 py-6 sm:grid-cols-3 lg:grid-cols-5 lg:gap-0 lg:py-0`}>
          {[['medal','20+ Years','of experience'],['check','500+ Projects','delivered'],['globe','Export Ready','international supply'],['beam','Custom Fabrication','made to measure'],['clock','On-Time Delivery','planned around you']].map(([icon,title,desc],i)=>
            <div key={title} className={`flex items-center gap-3 lg:min-h-24 ${i?'lg:border-l lg:border-white/15 lg:pl-5':''}`}>
              <Icon name={icon} size={25}/>
              <div><strong className="block font-display text-[15px] font-bold sm:text-[17px]">{title}</strong><span className="text-sm text-slate-300">{desc}</span></div>
            </div>
          )}
        </div>
      </section>

      {/* ===================== SERVICES PREVIEW ===================== */}
      <section className={`${container} ${section}`}>
        <SectionHeading eyebrow="What we do" title="Built with skill. Made for you." copy="From the front gate to the steel frame, we fabricate ironwork that fits the job and stands up to daily use." center/>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[['Custom Iron Fabrication','Made-to-measure entry gates for homes, estates, and commercial properties.','Mild steel sections, solid bar, and steel sheet.','Swing or sliding openings, horizontal slats, ornamental scrolls, and finish samples.'],['Welding Services','Thoughtfully detailed protection without compromising the look of your space.','Solid mild steel bar and welded box-section frames.','Fixed or openable grills, geometric patterns, mesh, and lock-ready doors.'],['Gates and Entrance Systems','Precision-fit handrails and balustrades for safer, better-finished spaces.','Mild steel tube, flat bar, and solid infill.','Vertical pickets, slim horizontal lines, and scaled ornamental detailing.'],['Metal Grills and Doors','Window protection, steel doors and frames made to fit individual openings.','Solid mild steel bar and welded box-section frames.','Fixed or openable grills, geometric patterns, mesh, and lock-ready doors.'],['Staircases and Railings','Precision-fit handrails and balustrades for safer, better-finished spaces.','Mild steel tube, flat bar, and solid infill.','Vertical pickets, slim horizontal lines, and scaled ornamental detailing.'],['Structural Steel Fabrication','Steel frames, supports, and assemblies built to approved project drawings.','Structural steel sections, plates, and channels as specified.','Cutting, drilling, assembly, and staged handover for contractors.'],['Welding & Repair','Practical repairs and clean welds for gates, frames, and metal assemblies.','Compatible mild steel sections and welding consumables.','Workshop repairs, hinge replacement, reinforcement, and site assessment.'],['Decorative Ironwork','Distinctive metal details shaped to complement your architecture.','Formed mild steel, flat bar, and forged detailing.','Custom motifs, balcony panels, screens, and sample finishes.']].map(([id,title,short,options],i)=>
            <article key={id} className="group flex h-full flex-col rounded-tool border border-rule bg-white p-6 transition-colors hover:border-steel md:p-7">
              <div className="mb-5 flex items-start justify-between"><span className="grid size-12 place-items-center rounded-tool bg-paper text-coal"><Icon name={`gate${i<8?'':'deco'}`} size={26}/></span><span className="font-display text-sm font-semibold text-steel">0{i+1} /</span></div>
              <h3 className="text-[21px] leading-tight font-bold tracking-[-.025em]">{title}</h3><p className="mt-2 mb-4 text-sm leading-6 text-steel">{short}</p><div className="mt-auto flex flex-wrap items-center justify-between gap-2"><a href={`#services/${id}`} className="inline-flex min-h-11 items-center gap-2 text-sm font-bold hover:underline">Explore service <Icon name="arrow" size={16}/></a><WhatsAppButton topic={title} compact/></div>
            </article>
          )}
        </div>
        <div className="mt-8 text-center"><a href="#services" className="outline border border-coal/30 bg-transparent text-coal hover:bg-coal hover:text-white">View All Services</a></div>
      </section>

      {/* ===================== PRODUCTS PREVIEW ===================== */}
      <section className={`${container} ${section}`}>
        <SectionHeading eyebrow="Product catalogue" title="Made to measure. Made to perform." copy="Examples of made-to-order metalwork. Dimensions, finishes and pricing are agreed for each brief." center/>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[['Decorative Iron Gates','Entrances','Custom patterning and ornamental detailing for garden and property entrances.','decorative'],['Steel Security Gates','Entrances','Straight-bar gate formats with a choice of opening styles and finishes.','security'],['Metal Railings','Access & safety','Rail and infill designs to match stairs, balconies or other level changes.','railingDetail'],['Window Grills','Architectural detail','Protective grilles proportioned to the opening and the building's design.','grilleDetail'],['Steel Staircases','Access & safety','Explore stair layout, landings and interface details for your project.','staircase'],['Metal Frames','Made-to-order parts','Rectangular and bespoke welded frames for fixtures, doors and other assemblies.','frames'],['Industrial Components','Made-to-order parts','Discuss brackets, mounts and metal parts defined by drawings and intended use.','components'],['Custom Fabricated Structures','Structural','Project-specific fabricated structures planned around the supplied scope and drawings.','steelShop']].map(([title,category,desc,image],i)=>
            <article key={title} className="rounded-tool border border-rule bg-white p-6">
              <Picture name={image} alt={`${title} - illustrative`} className="w-full object-cover aspect-[1.55] lg:aspect-auto lg:h-[280px] mb-4"/>
              <h3 className="text-[23px] leading-tight font-bold tracking-[-.045em]">{title}</h3><p className="mt-2 text-sm leading-6 text-coal">{desc}</p>
              <a href="#contact" className="inline-flex min-h-11 items-center gap-1.5 px-1 text-sm font-bold hover:underline">Enquire about this product <Icon name="arrow" size={16}/></a>
            </article>
          )}
        </div>
      </section>

      {/* ===================== PROJECTS PREVIEW ===================== */}
      <section className={`${container} ${section}`}>
        <SectionHeading eyebrow="Selected work" title="Proof in the details." copy="Explore an illustrative portfolio of custom ironwork, structural fabrication, and export supply." center/>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[['Courtyard Driveway Gate','Gates','A charcoal sliding gate with horizontal steel slats pairs privacy with a clean entrance line.','gates'],['Oak & Steel Stair Railing','Railings','Slim black steel rails follow the angle of warm oak stair treads.','railings'],['Heritage Window Grills','Grills','Made-to-measure iron grills add security while echoing the character of the facade.','grills'],['Industrial Roof Framework','Structural','A coordinated steel roof assembly made to suit an open workshop floor.','structural'],['Palletized Steel Components','Export','Steel components grouped, protected, and staged for an international shipment.','export'],['Ornamental Balcony Ironwork','Railings','Curved steel balcony rails with hand-finished ornamental detailing.','decorative']].map(([title,category,desc,id],i)=>
            <article key={id} className="rounded-tool border border-rule bg-panel">
              <img src={`/images/${id}.webp`} alt={title} className="w-full object-cover aspect-[1.65] mb-4 rounded-t-tool"/>
              <div>
                <h3 className="text-xl font-bold">{title}</h3><p className="text-sm leading-6 text-coal">{desc}</p>
              </div>
              <div className="flex flex-wrap items-center justify-between p-3"><a href={`#projects/${id}`} className="inline-flex min-h-11 items-center gap-1.5 px-1 text-sm font-bold hover:underline">Project details <Icon name="right" size={15}/></a><WhatsAppButton topic={title} compact/></div>
            </article>
          )}
        </div>
        <div className="mt-6"><a href="#contact" className="outline border border-coal/30 bg-transparent text-coal hover:bg-coal hover:text-white">Contact Workshop</a></div>
      </section>

      {/* ===================== MANUFACTURING PROCESS ===================== */}
      <section className={`${container} ${section}`}>
        <SectionHeading eyebrow="The Hetauda difference" title="Built by people who care."/>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[['medal','Skilled Craftsmen','Two decades of practical knowledge, shared across a family workshop.'],['shield','Quality Materials','We specify steel and finishes to suit where and how the work is used.'],['gate','Custom Design','We work from your drawings, site measurements, or a conversation.'],['globe','Export Documentation Support','We help organize packing lists and product details for your shipment.']].map(([icon,title,copy])=>
            <div key={title} className="border-l-2 border-rule pl-5">
              <Icon name={icon} size={25}/>
              <h3 className="mt-3 text-xl font-bold">{title}</h3><p className="mt-2 text-sm leading-6 text-coal">{copy}</p>
            </div>
          )}
        </div>
      </section>

      {/* ===================== BULK/EXPORT CTA ===================== */}
      <section className="bg-coal py-14 text-white md:py-20">
        <div className={`${container} grid items-center gap-8 lg:grid-cols-2`}>
          <div>
            <Eyebrow dark>International supply</Eyebrow>
            <h2 className="mt-4 text-4xl leading-none font-bold tracking-[-.045em] md:text-[52px]">From Hetauda<br className="hidden lg:block"/> to the World.</h2>
            <p className="mt-5 max-w-[510px] leading-7 text-slate-200">Custom steelwork for importers, distributors, and project teams. We coordinate specifications, check every order, and prepare it for the journey.</p>
            <div className="mt-7"><a href="#contact" className={`${control} mt-6 max-sm:w-full`}>Start an Export Inquiry</a></div>
          </div>
          <div className="border border-white/20 p-2"><WorldMap/></div>
        </div>
      </section>

      {/* ===================== FAQ PREVIEW ===================== */}
      <section className={`${container} ${section} bg-white`}>
        <SectionHeading eyebrow="Good to know" title="A few common questions."/>
        <div className="border-t border-coal/20 py-9">
          {[['Do you take custom orders?','Yes. Share a sketch, dimensions, drawings, or reference images. We'll confirm the design and finish with you before fabrication.'],['How long does delivery take?','Timing depends on the design, finish, workshop schedule, and delivery address. We'll confirm a realistic lead time after reviewing your brief.'],['How are projects priced?','Quotes account for measurements, material, finish, and any delivery or installation requirements. Initial consultations and quotes are free.'],['How do I make an export inquiry?','Send drawings, quantities, and your destination through our export form. We'll discuss minimum quantities, packaging, documentation, and freight handover.'],['Can you install the finished ironwork?','We can arrange fitting in Hetauda and nearby areas. Include site access and your location in the request so we can confirm availability.']].map(([q,a],i)=>
            <details key={i} className="group border-b">
              <summary className="flex min-h-14 list-none items-center justify-between gap-3 py-4 font-semibold [&::-webkit-details-marker]:hidden">{q}<span aria-hidden="true" className="text-oxide motion-safe:transition-transform group-open:rotate-45"><Icon name="plus" size={19}/></span></summary><p className="pb-4 text-sm leading-6 text-coal">{a}</p>
            </details>
          )}
        </div>
      </section>

      {/* ===================== CONTACT CTA ===================== */}
      <section className="border-y border-coal/15 bg-white py-10 md:py-12">
        <div className={`${container} flex flex-wrap items-center justify-between gap-6`}>
          <div>
            <Eyebrow>Let's get to work</Eyebrow>
            <h2 className="mt-2 text-3xl font-bold tracking-[-.04em] md:text-4xl">Have a custom iron project in mind?</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href="#contact" className={`${control} bg-ember text-white hover:bg-orange-300 active:bg-orange-400 mt-5`}>Get a Free Quote</a>
            <button type="button" className={`${control} outline}`><Icon name="wa"/> WhatsApp</button>
          </div>
        </div>
      </section>

      {/* ===================== FOOTER ===================== */}
      <footer className="bg-coal text-white">
        <div className={`${container} grid gap-8 pb-10 sm:grid-cols-2 lg:grid-cols-[1.15fr_.65fr_1fr_1fr]`}>
          <div>
            <Logo/>
            <p className="mt-4 max-w-64 text-sm leading-6 text-slate-300">Forged in Hetauda. Built for the world. Family-run fabrication with over two decades of workshop experience.</p>
            <Rating dark/>
          </div>
          <div>
            <h2 className="mb-2 text-lg font-bold">Explore</h2>
            <nav aria-label="Footer navigation" className="mt-1 grid">{[['home','Home'],['about','About'],['services','Services'],['projects','Projects'],['export','Export'],['reviews','Reviews'],['contact','Contact']].slice(1).map(([id,label])=><a key={id} href={`#${id}`} className="inline-flex min-h-11 items-center text-sm text-slate-200 hover:underline">{label}</a>)}</nav>
          </div>
          <div>
            <h2 className="mb-2 text-lg font-bold">Services</h2>
            <div className="grid">{services.map(s=><a key={s.id} href={`#services/${s.id}`} className="inline-flex min-h-11 items-center text-sm text-slate-200 hover:underline">{s.title}</a>)}</div>
          </div>
          <div>
            <h2 className="mb-2 text-lg font-bold">Get in touch</h2>
            <div className="grid text-sm text-slate-200">
              <a href="mailto:{brand.email}" className="inline-flex min-h-11 items-center gap-2 break-all hover:underline"><Icon name="mail" size={16}>{brand.email}</a>
              <div className="mt-3 flex gap-2"><button aria-label="WhatsApp details" onClick={()=>window.open('https://wa.me/'+'977-98XXXXXXXX'.replace(/\D/g,''),'_blank')} className="grid size-11 place-items-center rounded-tool border border-white/35 hover:bg-white/15"><Icon name="wa"/></button><a href={`https://www.google.com/maps/search/?api=1&query=Hetauda%20Ironworks%20%26%20Fabrication%2C%20Hetauda%2C%20Nepal`} aria-label="Google Maps business search" className="grid size-11 place-items-center rounded-tool border border-white/35 hover:bg-white/15"><Icon name="map"/></a></div>
            </div>
          </div>
        </div>
        <div className="border-t border-white/15">
          <div className={`${container} flex flex-wrap items-center justify-between gap-x-4 py-3 text-sm text-slate-200`}>
            <p>© {new Date().getFullYear()} {brand.name}. Demo website.</p>
            <a className="inline-flex min-h-11 items-center hover:underline" href="#design-system">Design System <Icon name="diagonal" size={15}/></a>
          </div>
        </div>
      </footer>
    </div>
  )
}

// Reusable components
function Logo() {
  return (
    <a href="#home" aria-label={`${brand.name} home`} className="inline-flex min-h-11 shrink-0 items-center gap-3">
      <span className="grid size-10 place-items-center rounded-tool bg-coal text-ember ring-1 ring-white/15">
        <svg aria-hidden="true" width="27" height="27" viewBox="0 0 28 28" fill="none"><path d="M5 22V7h5v6l8-6h5v15h-5v-7l-8 7H5Z" fill="currentColor"/><path d="M4 25h20" stroke="currentColor"/></svg>
      </span>
      <span className="leading-none"><strong className="block font-display text-[21px] font-bold tracking-[-.06em]">HETAUDA</strong><span className="mt-1 block font-display text-[12px] font-bold tracking-[.055em]">IRONWORKS & FABRICATION</span></span>
    </a>
  )
}

function Rating({dark=false,preview=false}) {
  const data=preview==='verified'?{score:4.9,count:126,verified:true}:null
  const available=data?.verified&&data.count>0
  return <a href="#reviews" className={`flex w-fit items-center gap-3 rounded-tool border ${dark?'border-white/20 bg-[#171c24] text-white':'border-rule bg-white text-coal'} ${dark?'':'hover:border-steel'}`}>
    <span className="theme-fixed grid size-9 shrink-0 place-items-center rounded-full bg-white text-xl font-bold text-[#245fc1]" aria-hidden="true">G</span>
    <available&&<span><span className="flex items-center gap-2"><strong className="text-[17px]">{available?data.score:failed?'Rating unavailable':'Google rating pending'}</strong>{available&&<Stars value={data.score}/>}</span><span className={`block text-sm ${dark?'text-slate-300':'text-steel'}`}>{available?`${data.count} reviews · ${preview?'Placeholder data':'Verified Google rating'}`:failed?'Google API unavailable':'Verified listing not connected'}</span></span>
  </a>
}

function SectionHeading({eyebrow,title,copy,center=false}) {
  return <div className={`mb-9 flex flex-col gap-3 md:mb-10 ${center?'items-center text-center':''}`}><Eyebrow>{eyebrow}</Eyebrow><h2 className="text-4xl leading-[1.03] font-bold tracking-[-.045em] md:text-[48px]">{title}</h2>{copy&&<p className="max-w-[590px] leading-7 text-coal">{copy}</p>}</div>
}

function Eyebrow({children,dark=false}) {
  return <div className={`flex items-center gap-2.5 font-display text-sm font-bold tracking-[.15em] uppercase ${dark?'text-orange-300':'text-steel'}`}><span className="h-[2px] w-6 bg-ember" aria-hidden="true"/>{children}</div>
}

function Cta({onWhatsApp}) {
  return <section className="border-y border-coal/15 bg-white py-10 md:py-12"><div className={`${container} flex flex-wrap items-center justify-between gap-6`}><div><Eyebrow>Let's get to work</Eyebrow><h2 className="mt-2 text-3xl font-bold tracking-[-.04em] md:text-4xl">Have a custom iron project in mind?</h2></div><div className="flex flex-wrap gap-3"><a href="#contact" className={`${control} bg-ember text-white hover:bg-orange-300 active:bg-orange-400 mt-5`}>Get a Free Quote</a><button type="button" onClick={onWhatsApp} className={`${control} outline`}><Icon name="wa"/> WhatsApp</button></div></div></section>
}

function WhatsAppButton({topic,compact=false}) {
  return <button type="button" aria-haspopup="dialog" onClick={()=>window.open(`https://wa.me/977-98XXXXXXXX`.replace(/\D/g,'')+'?text=Salam+I+found+your+website+and+would+like+to+ask+about+${topic}','_blank')} className={`${control} ${compact?'px-3 py-1.5':''}`}><Icon name="wa" size={17}/> WhatsApp</button>
}

function Process() {
  const steps = [
    ['Consultation','Tell us what you need, where it will go, and when you need it.'],
    ['Design & Measurement','We confirm dimensions, materials, and details before making anything.'],
    ['Fabrication','We cut, weld, finish, and inspect the work in our Hetauda workshop.'],
    ['Delivery & Installation','We coordinate local fitting or prepare your order for onward shipping.'],
  ]
  return <section className={`${container} ${section}`}><SectionHeading eyebrow="How we work" title="Straightforward, start to finish."/><ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{steps.map(([title,copy],i)=><li key={title} className="relative border-t border-coal/20 pt-5"><span className="inline-grid size-10 place-items-center rounded-tool border border-rule bg-white font-display text-sm font-bold">0{i+1}</span><h3 className="mt-4 text-xl font-bold">{title}</h3><p className="mt-2 text-sm leading-6 text-coal">{copy}</p></li>)}</ol></section>
}

function WorldMap() {
  return <svg role="img" aria-label="Illustration of shipping routes from Nepal" viewBox="0 0 600 300" className="w-full"><defs><pattern id="map-grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0v24" fill="none" stroke="#536077" strokeWidth=".45"/></pattern></defs><rect width="600" height="300" fill="url(#map-grid)"/><g fill="#39475a" stroke="#65748a" strokeWidth="1.1" strokeLinejoin="round"><path d="m31 80 31-15 28 4 29-19 50 6 14 13 30 4-12 26-26 9-11 23-19 10-5 19-24-6-13-22-25-9-12-21-34-6Z"/><path d="m143 162 24 3 23 11 26 13-9 23-17 14-12 25-19 22-6-17 7-26-9-22-14-20Z"/><path d="m177 46 12-16 30 2 12 17-12 21-23-2Z"/><path d="m268 90 12-17 35-5 29-13 29 4 36-13 48 4 18-12 48 14 39 9 10 20-29 9-8 30-25 10-13 23-12-4-10 14-12-10-17 2-8 22-12-12-7-22-23-9-25 15-11-20-24 4-13-18-23 1-15-10Z"/><path d="m292 123 25 4 12 15 26 10-13 22-7 27-21 23-14-11-6-25-17-20 2-25Z"/><path d="m505 219 15-14 34-11 23 14 8 27-23 14-23-11-26 2Z"/><path d="m448 170 13 8 7 13 24 4 10 10-24-3-24-11Z"/></g><g stroke="#f97316" strokeWidth="1.5" strokeDasharray="5 5" fill="none"><path d="M409 134Q235 8 128 109M409 134q-42-62-111-34m111 34q93-30 140 94m-140-94q-24 10-55 45"/></g><g fill="#fb923c"><circle cx="128" cy="109" r="3"/><circle cx="298" cy="100" r="3"/><circle cx="549" cy="228" r="3"/><circle cx="354" cy="179" r="3"/><circle cx="409" cy="134" r="5"/></g><circle cx="409" cy="134" r="11" fill="none" stroke="#fb923c"/><text x="423" y="122" fill="#fff" fontSize="13" fontWeight="bold">HETAUDA, NP</text></svg>
}

const heroPhotos = [
  {name:'workshop', title:'Craftsman welding', alt:'Masked welder in a dark workshop with orange sparks at the workbench', position:'object-[70%_center] lg:object-[center_54%]'},
  {name:'hero-gate', title:'Finished custom iron gate', alt:'Dark horizontal-slat steel driveway gate between concrete walls', position:'object-[center_58%]'},
  {name:'export', title:'Export packaging', alt:'Protected metal sections stacked on shipping pallets', position:'object-[center_53%]'},
]
const [canRotate,setCanRotate]=useState(false)
const [paused,setPaused]=useState(false)
const [frame,setFrame]=useState({current:0,previous:null,manual:false})
useEffect(()=>{
  const preference=window.matchMedia('(min-width: 1024px) and (prefers-reduced-motion: no-preference)')
  const update=()=>{setCanRotate(preference.matches);if(!preference.matches)setFrame({current:0,previous:null,manual:false})}
  update()
  preference.addEventListener('change',update)
  return ()=>preference.removeEventListener('change',update)
},[])
useEffect(()=>{
  if(!canRotate||paused)return
  const timer=window.setTimeout(()=>setFrame(({current})=>({previous:current,current:(current+1)%heroPhotos.length,manual:false})),14000)
  return ()=>window.clearTimeout(timer)
},[canRotate,paused,frame.current])