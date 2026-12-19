import { useEffect, useRef, useState } from "react";
import type { FormEvent, MouseEvent, ReactNode } from "react";
import { brand, media, services, products, projects, photography } from "./ironworks-content";

const nav = [
  ["/", "Home"],
  ["/about", "About"],
  ["/services", "Services"],
  ["/products", "Products"],
  ["/projects", "Projects"],
  ["/bulk-export", "Bulk & Export"],
  ["/contact", "Contact"],
];
const routeTitles: Record<string, string> = {
  "/": "Radheshyam Kreeshi Aujar | Custom Metal Fabrication & Welding | Hetauda, Nepal",
  "/about": "About | Radheshyam Kreeshi Aujar",
  "/services": "Services | Radheshyam Kreeshi Aujar",
  "/products": "Products | Radheshyam Kreeshi Aujar",
  "/projects": "Projects | Radheshyam Kreeshi Aujar",
  "/bulk-export": "Bulk & Export | Radheshyam Kreeshi Aujar",
  "/contact": "Contact | Radheshyam Kreeshi Aujar",
};
const routeDescriptions: Record<string, string> = {
  "/": "Custom metal fabrication, welding and architectural ironwork in Hetauda, Nepal. Established 2055 BS.",
  "/about": "About Radheshyam Kreeshi Aujar and the metalwork approach presented on this website.",
  "/services": "Explore proposed metal fabrication and welding service categories.",
  "/products": "Browse illustrative made-to-order ironwork and metal product categories.",
  "/projects":
    "Browse reference photography for metalwork project types, not company installations.",
  "/bulk-export": "Discuss bulk or export requirements; capacity and terms require confirmation.",
  "/contact":
    "Contact Radheshyam Kreeshi Aujar. Phone: +977 982-2796839. Business hours: 7:00 AM – 7:00 PM.",
};
type HomeReturn = { scrollY: number; sectionId: string };
function normalizePath(path: string) {
  const clean = path.replace(/\/+$/, "") || "/";
  if (clean === "/home") return "/";
  return clean === "/export" ? "/bulk-export" : clean;
}
const container = "mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-[72px]";
const pad = "py-15 md:py-22 xl:py-27";
const h2 =
  "text-[clamp(2.25rem,5.3vw,4.25rem)] leading-[.99] font-bold tracking-[-.065em] text-balance";
const button =
  "inline-flex min-h-12 items-center justify-center gap-3 rounded-[3px] px-5 py-3 text-sm font-bold transition-colors";
const primary = `${button} bg-copper text-foundry hover:bg-[#dd875c] active:bg-[#ed976b]`;
const outline = `${button} border border-foundry/30 text-foundry hover:bg-foundry hover:text-white`;
const darkOutline = `${button} border border-white/45 text-white hover:bg-white hover:text-foundry`;
const smallLink =
  "inline-flex min-h-11 items-center gap-2 text-sm font-bold hover:underline underline-offset-4";
const icons: Record<string, string> = {
  arrow: "M3 12h17m-6-6 6 6-6 6",
  diagonal: "M5 19 19 5M8 5h11v11",
  down: "M12 3v17m-6-6 6 6 6-6",
  pin: "M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 0-6 0 3 3 0 0 0 6 0Z",
  menu: "M3 6h18M3 12h18M3 18h18",
  close: "m5 5 14 14M19 5 5 19",
  left: "m15 5-7 7 7 7",
  right: "m9 5 7 7-7 7",
  plus: "M12 5v14M5 12h14",
  check: "m4 12 5 5L20 6",
  beam: "M3 3h18v4h-7v10h7v4H3v-4h7V7H3z",
  spark: "m12 2-1 7 4 2-3 11 1-8-5-2 4-10ZM4 5l2 3m14-3-2 3M3 15l3-1m12 0 3 1",
  measure: "m3 16 13-13 5 5L8 21Zm6-6 2 2m1-5 2 2m1-5 2 2",
  layers: "m2 7 10-5 10 5-10 5Zm0 5 10 5 10-5M2 17l10 5 10-5",
  globe: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM2 12h20M12 2c5 5 5 15 0 20-5-5-5-15 0-20Z",
  photo: "M3 6h5l2-3h4l2 3h5v14H3zm13 7a4 4 0 1 0-8 0 4 4 0 0 0 8 0Z",
  mail: "M3 5h18v14H3z m0 1 9 7 9-7",
  phone: "M6 3h4l2 5-3 2c1 3 3 5 6 6l2-3 5 2v4a2 2 0 0 1-2 2A18 18 0 0 1 3 4a1 1 0 0 1 1-1z",
};
function Icon({ name, size = 20 }: { name: string; size?: number }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="shrink-0"
    >
      <path d={icons[name]} />
    </svg>
  );
}
function Mark({ size = 40 }: { size?: number }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      className="shrink-0 text-copper"
    >
      <path d="M3 7h7v25H3zM30 7h7v25h-7zM12 21l16-10v8L12 29z" fill="currentColor" />
      <path d="M3 36h34" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
function Wordmark() {
  return (
    <a
      href="/"
      className="inline-flex min-h-11 items-center gap-2.5"
      aria-label={`${brand.name} home`}
    >
      <Mark />
      <span className="font-display text-lg leading-[.94] font-bold tracking-[-.025em]">
        {brand.wordmark[0]}
        <span className="mt-1 block font-sans text-xs tracking-[.16em]">{brand.wordmark[1]}</span>
      </span>
    </a>
  );
}
function Kicker({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <p
      className={`flex items-center gap-2.5 text-sm font-bold tracking-[.105em] uppercase ${dark ? "text-[#f0ae8e]" : "text-oxide"}`}
    >
      <span className="h-px w-6 shrink-0 bg-current" />
      {children}
    </p>
  );
}
function Heading({
  tag,
  title,
  copy,
  dark = false,
}: {
  tag: string;
  title: string;
  copy?: string;
  dark?: boolean;
}) {
  return (
    <div>
      <Kicker dark={dark}>{tag}</Kicker>
      <h2 className={`${h2} mt-3`}>{title}</h2>
      {copy && (
        <p className={`mt-4 max-w-[58ch] leading-7 ${dark ? "text-[#ddd9d1]" : "text-[#4d5050]"}`}>
          {copy}
        </p>
      )}
    </div>
  );
}
function Picture({
  id,
  className = "",
  eager = false,
  decorative = false,
}: {
  id: keyof typeof media;
  className?: string;
  eager?: boolean;
  decorative?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const img = media[id];
  return failed ? (
    <div
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : img.alt}
      className={`grid place-items-center bg-graphite p-4 text-center text-sm text-white ${className}`}
    >
      <span className="grid justify-items-center gap-2">
        <Icon name="photo" />
        Reference image unavailable
      </span>
    </div>
  ) : (
    <img
      src={`/reference/${img.file}.webp`}
      alt={decorative ? "" : img.alt}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  );
}
function Modal({
  label,
  onClose,
  children,
  drawer = false,
}: {
  label: string;
  onClose: () => void;
  children: ReactNode;
  drawer?: boolean;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    const active = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    dialog?.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      dialog?.close();
      document.body.style.overflow = overflow;
      active?.focus({ preventScroll: true });
    };
  }, []);
  return (
    <dialog
      ref={ref}
      aria-label={label}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className={`fixed max-h-[94dvh] overflow-auto rounded-[3px] bg-linen text-foundry backdrop:bg-foundry/75 ${drawer ? "inset-y-0 right-0 left-auto ml-auto h-dvh max-h-dvh w-[min(88vw,390px)]" : "m-auto w-[calc(100%-24px)] max-w-4xl"}`}
    >
      <div className="relative">
        <button
          autoFocus
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="absolute top-3 right-3 z-10 grid size-11 place-items-center rounded-[3px] bg-foundry text-white hover:bg-graphite"
        >
          <Icon name="close" />
        </button>
        {children}
      </div>
    </dialog>
  );
}
function Header({ scrolled, active }: { scrolled: boolean; active: string }) {
  const [menu, setMenu] = useState(false);
  return (
    <>
      {brand.announcement && (
        <div className="bg-[#101112] text-[#e6e2d9]">
          <div
            className={`${container} flex min-h-9 items-center justify-center text-center text-sm`}
          >
            <span>{brand.announcement}</span>
          </div>
        </div>
      )}
      <header
        className={`sticky top-0 z-30 -mb-[68px] border-b text-white motion-safe:transition-colors ${scrolled ? "border-white/15 bg-foundry" : "border-white/20 bg-[#17191bd9]"}`}
      >
        <div className={`${container} flex h-[68px] items-center justify-between gap-3`}>
          <Wordmark />
          <nav aria-label="Main navigation" className="hidden items-center gap-5 lg:flex xl:gap-7">
            {nav.map(([path, title]) => (
              <a
                key={path}
                href={path}
                aria-current={path === active ? "page" : undefined}
                className={`relative inline-flex min-h-11 items-center text-sm font-semibold whitespace-nowrap hover:text-[#f0ae8e] ${path === active ? "after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-copper" : ""}`}
              >
                {title}
              </a>
            ))}
          </nav>
          <div className="hidden shrink-0 sm:block">
            <a href="/contact#quote" className={primary}>
              Request a Quote <Icon name="diagonal" size={16} />
            </a>
          </div>
          <button
            aria-label="Open navigation"
            aria-haspopup="dialog"
            aria-expanded={menu}
            type="button"
            className="grid size-11 shrink-0 place-items-center rounded-[3px] border border-white/35 hover:bg-white/15 lg:hidden"
            onClick={() => setMenu(true)}
          >
            <Icon name="menu" />
          </button>
        </div>
      </header>
      {menu && (
        <Modal label="Navigation" drawer onClose={() => setMenu(false)}>
          <div className="p-6 pt-16">
            <Wordmark />
            <nav aria-label="Mobile navigation" className="mt-5 grid">
              {nav.map(([path, title]) => (
                <a
                  key={path}
                  onClick={() => setMenu(false)}
                  href={path}
                  aria-current={path === active ? "page" : undefined}
                  className="flex min-h-12 items-center justify-between border-b border-line font-semibold hover:underline"
                >
                  {title}
                  <Icon name="right" size={16} />
                </a>
              ))}
            </nav>
            <a
              onClick={() => setMenu(false)}
              href="/contact#quote"
              className={`${primary} mt-5 w-full`}
            >
              Request a Quote <Icon name="diagonal" size={16} />
            </a>
          </div>
        </Modal>
      )}
    </>
  );
}
function Hero() {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-[610px] scroll-mt-0 items-end overflow-hidden bg-foundry pt-[108px] pb-12 text-white md:min-h-[650px] md:items-center md:pt-[120px] md:pb-16 xl:min-h-[705px]"
    >
      <Picture
        id="hero"
        eager
        decorative
        className="absolute inset-0 -z-20 h-full w-full object-[62%_center] md:object-[center_55%]"
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#131516f7_4%,#131516d9_27%,#1315167d_56%,#13151613_100%)] max-md:bg-[linear-gradient(0deg,#131516_2%,#131516eb_23%,#131516a6_57%,#13151645_100%)]" />
      <div className={`${container} relative`}>
        <p className="mb-4 inline-flex items-center gap-2 text-sm font-semibold text-[#f0ae8e] md:mb-6">
          <Icon name="pin" size={17} />
          {brand.locality}
        </p>
        <h1 className="max-w-[900px] text-[clamp(3rem,8.3vw,7.25rem)] leading-[.9] font-bold tracking-[-.075em]">
          <span className="block">Built with Precision.</span>
          <span className="mt-1 block text-[#e9e3d9]">Made to Last.</span>
        </h1>
        <p className="mt-5 max-w-[49ch] text-base leading-7 text-[#eee9e1] md:mt-7 md:text-lg">
          Custom metal fabrication, welding and architectural ironwork solutions for residential,
          commercial and industrial projects. Established 2055 BS.
        </p>
        <div className="mt-7 flex flex-col gap-3 min-[430px]:flex-row md:mt-8">
          <a className={primary} href="#work">
            Explore Our Work <Icon name="diagonal" size={17} />
          </a>
          <a href="#contact" className={darkOutline}>
            Request a Quote <Icon name="arrow" size={17} />
          </a>
        </div>
      </div>
      <span className="absolute right-5 bottom-4 hidden border-r border-copper pr-3 text-sm text-white md:block xl:right-[72px]">
        Reference photography · Metal fabrication
      </span>
    </section>
  );
}
function Capabilities() {
  return (
    <section aria-label="Fabrication capabilities" className="border-b border-line bg-linen">
      <div className={`${container} grid grid-cols-2 py-3 md:grid-cols-4 md:py-0`}>
        {[
          ["beam", "Custom Fabrication"],
          ["spark", "Skilled Welding"],
          ["measure", "Made to Measure"],
          ["layers", "Project-Based Solutions"],
        ].map(([icon, title], i) => (
          <div
            key={title}
            className={`flex min-h-16 items-center gap-2 text-sm font-bold sm:gap-3 md:min-h-[90px] md:text-base ${i ? "md:border-l md:border-line md:pl-6 lg:pl-8" : ""}`}
          >
            <span className="text-oxide">
              <Icon name={icon} size={22} />
            </span>
            {title}
          </div>
        ))}
      </div>
    </section>
  );
}
function AboutPreview() {
  return (
    <section
      id="about"
      className={`${container} ${pad} grid scroll-mt-17 items-center gap-8 md:grid-cols-[1fr_1fr] lg:gap-16 xl:gap-24`}
    >
      <figure>
        <Picture
          id="workshop"
          className="foundry-reveal aspect-[1.18] w-full rounded-[3px] md:aspect-[1.05] xl:aspect-[1.28]"
        />
        <figcaption className="mt-3 flex justify-between gap-2 border-t border-line pt-2 text-sm text-[#4d5050]">
          <span>Workshop reference</span>
          <span>Illustrative image</span>
        </figcaption>
      </figure>
      <div>
        <Heading
          tag="01 / About Radheshyam Kreeshi Aujar"
          title="Metalwork shaped around your brief."
          copy="This site presents custom ironwork, welding and fabrication in Hetauda. Share the intended use, measurements and drawings so the workshop can confirm the right scope."
        />
        <ul className="mt-5 grid gap-3 border-t border-line pt-4 text-sm font-semibold">
          {[
            "Start with the intended use and site requirements",
            "Discuss materials and finishes before fabrication",
            "Share drawings or measurements when available",
          ].map((t) => (
            <li key={t} className="flex items-start gap-2">
              <span className="text-oxide">
                <Icon name="check" size={17} />
              </span>
              {t}
            </li>
          ))}
        </ul>
        <a href="/about" data-home-section="about" className={`${primary} mt-6`}>
          Explore About Us <Icon name="arrow" size={16} />
        </a>
      </div>
    </section>
  );
}
type Offer = { title: string; image: keyof typeof media; desc: string; category: string };
function Offers({
  kind,
  onPick,
  preview = false,
}: {
  kind: "services" | "products";
  onPick: (offer: Offer) => void;
  preview?: boolean;
}) {
  const product = kind === "products";
  const allEntries = product ? products : services;
  const entries = preview ? allEntries.slice(0, 4) : allEntries;
  return (
    <section
      id={kind}
      className={`scroll-mt-17 ${pad} ${product ? "bg-foundry text-white" : "border-y border-line bg-[#ebe8e1]"}`}
    >
      <div className={container}>
        <div className="mb-8 grid items-end gap-4 md:mb-10 md:grid-cols-[1.45fr_1fr]">
          <Heading
            tag={product ? "03 / Product range" : "02 / Capabilities"}
            title={product ? "Made to Measure. Made to Perform." : "What We Fabricate"}
            dark={product}
          />
          <p className={`max-w-[44ch] leading-7 ${product ? "text-[#ddd9d1]" : "text-[#4d5050]"}`}>
            {product
              ? "Examples of made-to-order metalwork. Dimensions, finishes and pricing are agreed for each brief."
              : "Explore proposed services for this demo. Final capabilities and scope will be confirmed with the workshop."}
          </p>
        </div>
        <div
          className={`grid gap-x-4 gap-y-6 sm:grid-cols-2 lg:gap-x-5 ${product ? "lg:grid-cols-12" : "lg:grid-cols-4"}`}
        >
          {entries.map((o, i) => (
            <article
              key={o.title}
              id={product ? undefined : `service-${i + 1}`}
              className={`${product ? ([0, 3, 4, 7].includes(i) ? "lg:col-span-5" : "lg:col-span-7") : "scroll-mt-20 border border-line bg-linen"} group overflow-hidden rounded-[3px]`}
            >
              <button
                type="button"
                onClick={() => onPick(o)}
                aria-label={`${product ? "Enquire about" : "Explore"} ${o.title}`}
                className={`relative block w-full overflow-hidden text-left ${product ? "group-focus-within:outline-white" : ""}`}
              >
                <Picture
                  id={o.image}
                  className={`w-full motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.025] ${product ? "aspect-[1.55] lg:aspect-auto lg:h-[280px]" : "aspect-[1.55]"}`}
                />
                <span
                  className={`absolute right-3 bottom-3 grid size-11 place-items-center rounded-[3px] bg-foundry text-white group-hover:bg-copper group-hover:text-foundry`}
                >
                  <Icon name="diagonal" size={18} />
                </span>
              </button>
              <div className={product ? "border-b border-white/20 py-4" : "p-4"}>
                <p
                  className={`mb-1 text-sm font-semibold ${product ? "text-[#f0ae8e]" : "text-oxide"}`}
                >
                  {product ? o.category : `${String(i + 1).padStart(2, "0")} / ${o.category}`}
                </p>
                <h3 className="text-[23px] leading-tight font-bold tracking-[-.045em]">
                  {o.title}
                </h3>
                <p
                  className={`mt-2 text-sm leading-6 ${product ? "text-[#ddd9d1]" : "text-[#4d5050]"}`}
                >
                  {o.desc}
                </p>
                {product && (
                  <button className={`${smallLink} mt-1`} onClick={() => onPick(o)}>
                    Enquire about this product <Icon name="arrow" size={16} />
                  </button>
                )}
              </div>
            </article>
          ))}{" "}
        </div>
        {preview && (
          <div className="mt-8">
            <a
              href={product ? "/products" : "/services"}
              data-home-section={kind}
              className={product ? darkOutline : primary}
            >
              {product ? "View All Products" : "Explore All Services"}{" "}
              <Icon name="arrow" size={16} />
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
const categories = ["All Work", "Residential", "Commercial", "Industrial", "Custom Fabrication"];
function Work({
  onEnquire,
  preview = false,
}: {
  onEnquire: (title: string) => void;
  preview?: boolean;
}) {
  const [filter, setFilter] = useState("All Work");
  const [selected, setSelected] = useState<string | null>(null);
  const visible = projects.filter((p) => filter === "All Work" || filter === p.category);
  const displayed = preview ? visible.slice(0, 3) : visible;
  const current = displayed.find((p) => p.title === selected);
  const move = (step: number) => {
    const i = displayed.findIndex((p) => p.title === selected);
    setSelected(displayed[(i + step + displayed.length) % displayed.length].title);
  };
  return (
    <section id="work" className={`${container} ${pad} scroll-mt-17`}>
      <Heading
        tag="04 / Project references"
        title="Work That Speaks for Itself."
        copy="Reference photography shows the kinds of metalwork a project might call for. These are not Radheshyam Kreeshi Aujar installations."
      />
      <div className="mt-6 mb-5 flex flex-wrap gap-2" aria-label="Filter work">
        {categories.map((c) => (
          <button
            type="button"
            key={c}
            aria-pressed={filter === c}
            onClick={() => setFilter(c)}
            className={`min-h-11 rounded-[3px] border px-3 text-sm font-semibold ${filter === c ? "border-foundry bg-foundry text-white" : "border-line hover:border-foundry"}`}
          >
            {c}
          </button>
        ))}
      </div>
      <span className="sr-only" role="status">
        {visible.length} examples
      </span>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-12">
        {displayed.map((p, i) => (
          <button
            type="button"
            key={p.title}
            onClick={() => setSelected(p.title)}
            className={`group relative isolate overflow-hidden rounded-[3px] bg-foundry text-left text-white ${filter === "All Work" && i % 3 === 0 ? "lg:col-span-6" : "lg:col-span-3"}`}
            aria-label={`Preview ${p.title}`}
          >
            <Picture
              id={p.image}
              className="aspect-[1.4] h-full min-h-60 w-full lg:h-[310px] motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.025]"
            />
            <span className="absolute inset-x-0 bottom-0 bg-[linear-gradient(transparent,#17191bf5)] px-4 pt-14 pb-4">
              <span className="block text-sm font-semibold text-[#f3bd9f]">
                {p.category} · Reference
              </span>
              <strong className="mt-1 block font-display text-xl tracking-[-.03em]">
                {p.title}
              </strong>
            </span>
            <span className="absolute top-3 right-3 grid size-10 place-items-center rounded-[3px] bg-foundry">
              <Icon name="diagonal" size={16} />
            </span>
          </button>
        ))}
      </div>
      {preview && (
        <div className="mt-8">
          <a href="/projects" data-home-section="work" className={primary}>
            View All Projects <Icon name="arrow" size={16} />
          </a>
        </div>
      )}
      {current && (
        <Modal label="Project reference preview" onClose={() => setSelected(null)}>
          <div
            onKeyDown={(e) => {
              if (displayed.length > 1 && ["ArrowLeft", "ArrowRight"].includes(e.key)) {
                e.preventDefault();
                move(e.key === "ArrowLeft" ? -1 : 1);
              }
            }}
          >
            <Picture
              id={current.image}
              key={current.image}
              className="max-h-[49dvh] min-h-40 w-full object-contain! bg-foundry"
            />
            <div className="p-5 md:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Kicker>{current.category} / Reference image</Kicker>
                {displayed.length > 1 && (
                  <div className="flex gap-2">
                    {[
                      [-1, "left", "Previous"],
                      [1, "right", "Next"],
                    ].map(([step, icon, label]) => (
                      <button
                        type="button"
                        key={label}
                        aria-label={`${label} example`}
                        onClick={() => move(Number(step))}
                        className="grid size-11 place-items-center rounded-[3px] border border-line hover:bg-[#ebe8e1]"
                      >
                        <Icon name={String(icon)} />
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <h2 aria-live="polite" className="mt-2 text-3xl font-bold">
                {current.title}
              </h2>
              <p className="mt-2 mb-4 text-[#4d5050]">{current.desc}</p>
              <a
                className={primary}
                href={preview ? "#contact" : "/contact#quote"}
                onClick={() => {
                  onEnquire(current.title);
                  setSelected(null);
                }}
              >
                Discuss Similar Work <Icon name="arrow" size={17} />
              </a>
            </div>
          </div>
        </Modal>
      )}
    </section>
  );
}
const process = [
  ["Understand", "Share your requirements, site context and project dimensions."],
  ["Plan", "Discuss materials, measurements, design and specifications."],
  ["Fabricate", "Fabricate and join the metal to the agreed requirements."],
  ["Deliver", "Arrange completion and handover according to the agreed scope."],
];
function Process() {
  return (
    <section id="process" className={`scroll-mt-17 border-y border-line bg-[#ebe8e1] ${pad}`}>
      <div className={container}>
        <Heading tag="05 / The process" title="From Idea to Finished Metalwork" />
        <ol className="mt-8 grid gap-0 md:mt-12 md:grid-cols-4 md:gap-5">
          {process.map(([t, d], i) => (
            <li
              key={t}
              className="relative border-l border-line pl-6 pb-7 last:pb-0 md:border-t md:border-l-0 md:pt-5 md:pr-3 md:pb-0 md:pl-0"
            >
              <span
                aria-hidden="true"
                className="absolute top-0 -left-[3px] size-[5px] bg-oxide md:-top-[3px] md:left-0"
              />
              <span className="font-display text-[36px] leading-none font-bold tracking-[-.06em] text-oxide">
                0{i + 1}
              </span>
              <h3 className="mt-2 text-2xl font-bold">{t}</h3>
              <p className="mt-2 max-w-56 text-sm leading-6 text-[#4d5050]">{d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
function Bulk({ onEnquire }: { onEnquire: () => void }) {
  return (
    <section id="bulk-export" className="scroll-mt-17 bg-graphite text-white">
      <div
        className={`${container} grid items-center gap-7 py-12 md:grid-cols-[1.2fr_.8fr] md:py-17 lg:gap-16`}
      >
        <div>
          <Heading
            tag="05 / Bulk & export"
            title="A clear starting point for trade enquiries."
            copy="Share your product requirements, approximate quantities, drawings and destination. The workshop can confirm which requests it can support."
            dark
          />
          <div className="mt-6 flex flex-wrap gap-3">
            <a className={primary} href="/bulk-export" data-home-section="bulk-export">
              Explore Bulk & Export <Icon name="diagonal" size={17} />
            </a>
            <a className={darkOutline} href="/contact#quote" onClick={onEnquire}>
              Make an Enquiry <Icon name="arrow" size={17} />
            </a>
          </div>
        </div>
        <div className="relative hidden min-h-64 overflow-hidden border border-white/20 p-6 md:block">
          <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,transparent_0_39px,#ffffff10_39px_40px),repeating-linear-gradient(0deg,transparent_0_39px,#ffffff10_39px_40px)]" />
          <div className="relative flex h-full min-h-50 flex-col justify-between">
            <div className="flex items-center justify-between gap-3 text-[#f0ae8e]">
              <Icon name="globe" size={30} />
              <span className="text-sm font-semibold">Trade / Supply</span>
            </div>
            <div className="border-t border-white/20 pt-4">
              <p className="font-display text-2xl font-bold">Made to specification.</p>
              <p className="mt-2 text-sm leading-6 text-[#ddd9d1]">
                Capacity, documentation, packaging and shipping terms require confirmation for each
                enquiry.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
const faqs = [
  [
    "What types of metal fabrication do you offer?",
    "This concept shows proposed categories including gates, grills, railings, welded assemblies and structural steelwork. Ask the business to confirm whether it can take on your specific project.",
  ],
  [
    "Can I request a custom design?",
    "Yes, you can use the enquiry form to describe a made-to-order piece. Include how it will be used, the finish you have in mind and any site constraints.",
  ],
  [
    "Can I get a quotation for my project?",
    "Once direct contact is confirmed, the workshop can review material, dimensions and scope before providing a quote. The demo form does not send requests.",
  ],
  [
    "Do you handle bulk manufacturing enquiries?",
    "Bulk and export requirements can be discussed. Include your quantities, specifications and destination; capacity and delivery terms are not yet confirmed.",
  ],
  [
    "Can I share my measurements or drawings?",
    "Include approximate dimensions and mention any drawings you have. Confirm the preferred way to send files when you speak with the business.",
  ],
  [
    "How can I contact the business?",
    "Phone, email and WhatsApp details will be added after confirmation. For now, the enquiry form is available to preview.",
  ],
];
function GooglePanel() {
  const { google } = brand;
  const live = google.verified && !!google.url;
  return (
    <div className="grid gap-4">
      <div className="flex items-start gap-4 rounded-[3px] border border-line bg-white p-5 sm:p-7">
        <span
          aria-hidden="true"
          className="grid size-11 shrink-0 place-items-center border border-line font-display text-xl font-bold"
        >
          G
        </span>
        <div>
          <h3 className="text-xl leading-tight font-bold">
            {live ? "Verified Google Business Profile" : "Google reviews will appear here"}
          </h3>
          {live ? (
            <>
              {google.score !== null && google.count !== null && (
                <p className="mt-2 font-semibold">
                  {google.score} out of 5 · {google.count} Google reviews
                </p>
              )}
              <a className={smallLink} href={google.url} target="_blank" rel="noopener noreferrer">
                View all Google reviews <Icon name="diagonal" size={16} />
              </a>
            </>
          ) : (
            <p className="mt-2 text-sm leading-6 text-[#4d5050]">
              Business profile not connected. Ratings, review text and the link to all Google
              reviews are pending.
            </p>
          )}
        </div>
      </div>
      {live &&
        google.reviews.map((r, i) => (
          <article key={i} className="rounded-[3px] border border-line bg-white p-5">
            <h3 className="text-lg font-bold">{r.name}</h3>
            <p className="mt-1 text-sm text-[#4d5050]">
              {r.rating} out of 5 · <time dateTime={r.date}>{r.date}</time> · Google
            </p>
            <p className="mt-3 leading-6">{r.text}</p>
          </article>
        ))}
    </div>
  );
}
function TrustAndFAQ() {
  return (
    <section
      id="reviews"
      className={`${container} ${pad} grid scroll-mt-17 items-start gap-6 md:grid-cols-2`}
    >
      <Heading
        tag="06 / Customer reviews"
        title="What Customers Say"
        copy="Only reviews from the business’s verified Google profile will appear here. No customer reviews have been supplied yet."
      />
      <GooglePanel />
    </section>
  );
}
function ContactPreview() {
  return (
    <section id="contact" className={`scroll-mt-17 border-y border-line bg-[#ebe8e1] ${pad}`}>
      <div className={`${container} grid items-center gap-8 md:grid-cols-2 lg:gap-14`}>
        <div>
          <Heading
            tag="07 / Contact"
            title="Tell us what you have in mind."
            copy="Share your project type, location and any measurements or drawings. Confirmed phone, email and workshop address details will be added when supplied."
          />
          <div className="mt-6 flex flex-wrap gap-3">
            <a className={primary} href="/contact" data-home-section="contact">
              Contact Us <Icon name="arrow" size={16} />
            </a>
            <a className={outline} href="/contact#quote" data-home-section="contact">
              Request a Quote <Icon name="diagonal" size={16} />
            </a>
          </div>
        </div>
        <figure>
          <Picture id="workshop" className="aspect-[1.45] w-full rounded-[3px]" />
          <figcaption className="mt-3 border-t border-line pt-2 text-sm text-[#4d5050]">
            Workshop reference · Illustrative photography
          </figcaption>
        </figure>
      </div>
      <div className={`${container} mt-12 grid gap-7 md:grid-cols-[.8fr_1.2fr] lg:gap-16`}>
        <Heading tag="Before you enquire" title="A few common questions." />
        <div className="border-t border-line">
          {faqs.slice(0, 3).map(([q, a]) => (
            <details key={q} className="group border-b border-line">
              <summary className="flex min-h-14 list-none items-center justify-between gap-3 py-4 font-semibold [&::-webkit-details-marker]:hidden">
                {q}
                <span
                  aria-hidden="true"
                  className="text-oxide motion-safe:transition-transform group-open:rotate-45"
                >
                  <Icon name="plus" size={19} />
                </span>
              </summary>
              <p className="max-w-[65ch] pb-5 text-sm leading-6 text-[#4d5050]">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
const field =
  "min-h-12 w-full rounded-[3px] border border-[#aaa59b] bg-white px-3 py-3 text-sm text-foundry placeholder:text-[#555958] hover:border-foundry aria-invalid:border-[#aa361e]";
const types = ["Residential", "Commercial", "Industrial", "Bulk or Export"];
const formFields = [
  { id: "name", label: "Full name", placeholder: "Your name", required: true },
  {
    id: "phone",
    label: "Phone number",
    placeholder: "Your phone number",
    required: true,
    type: "tel",
  },
  { id: "email", label: "Email address (optional)", placeholder: "you@example.com", type: "email" },
  { id: "type", label: "Project type", options: types, required: true },
  {
    id: "location",
    label: "Location",
    placeholder: "Town, district or project site",
    required: true,
  },
  {
    id: "method",
    label: "Preferred contact method",
    options: ["Phone", "Email", "WhatsApp"],
    required: true,
  },
  {
    id: "description",
    label: "Project description",
    placeholder: "Tell us what you want to make, approximate dimensions and how it will be used.",
    required: true,
    type: "textarea",
  },
];
type Brief = { topic: string; type: string };
function EnquiryForm({ brief }: { brief: Brief }) {
  const [values, setValues] = useState<Record<string, string>>({
    description: brief.topic ? `Enquiry about: ${brief.topic}\n` : "",
    type: brief.type,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);
  const status = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (done) status.current?.focus();
  }, [done]);
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const next: Record<string, string> = {};
    formFields.forEach((f) => {
      const v = (values[f.id] || "").trim();
      if (f.required && !v) next[f.id] = "This field is required.";
      else if (v && f.type === "tel" && v.replace(/\D/g, "").length < 7)
        next[f.id] = "Enter a phone number with at least 7 digits.";
      else if (v && f.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v))
        next[f.id] = "Enter a valid email address.";
    });
    if (values.method === "Email" && !values.email?.trim())
      next.email = "Enter an email address for this contact method.";
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) {
      (e.currentTarget.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }
    setDone(true);
  }
  if (done)
    return (
      <div
        tabIndex={-1}
        ref={status}
        role="status"
        className="rounded-[3px] border border-[#527461] bg-[#e5eee7] p-6"
      >
        <div className="flex items-center gap-2 font-semibold text-[#28503c]">
          <Icon name="check" /> Demo form complete
        </div>
        <h3 className="mt-3 text-3xl font-bold">Your details passed validation.</h3>
        <p className="mt-2 leading-7">
          Nothing was sent or stored. This preview only checks how the enquiry form works.
        </p>
        <button
          className={`${outline} mt-5`}
          onClick={() => {
            setDone(false);
            setValues({});
            setErrors({});
            requestAnimationFrame(() => document.getElementById("quote-name")?.focus());
          }}
        >
          Start a New Enquiry
        </button>
      </div>
    );
  return (
    <form
      id="quote"
      onSubmit={submit}
      noValidate
      className="grid gap-4 rounded-[3px] border border-line bg-white p-4 sm:grid-cols-2 sm:p-6"
    >
      <p className="text-sm leading-6 text-[#4d5050] sm:col-span-2">
        Demo only. Your details are not sent or saved. Fields marked * are required.
      </p>
      {formFields.map((f) => {
        const id = `quote-${f.id}`,
          props = {
            id,
            name: f.id,
            required: f.required,
            value: values[f.id] || "",
            className: field,
            "aria-invalid": !!errors[f.id],
            "aria-describedby": errors[f.id] ? `${id}-error` : undefined,
            onChange: (e: { target: { value: string } }) => {
              setValues((old) => ({ ...old, [f.id]: e.target.value }));
              if (errors[f.id]) setErrors((old) => ({ ...old, [f.id]: "" }));
            },
          };
        return (
          <div key={f.id} className={f.type === "textarea" ? "sm:col-span-2" : ""}>
            <label htmlFor={id} className="mb-2 block text-sm font-bold">
              {f.label}
              {f.required ? " *" : ""}
            </label>
            {f.options ? (
              <select {...props}>
                <option value="">Select an option</option>
                {f.options.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            ) : f.type === "textarea" ? (
              <textarea {...props} rows={4} placeholder={f.placeholder} />
            ) : (
              <input
                {...props}
                type={f.type || "text"}
                placeholder={f.placeholder}
                autoComplete={
                  ["name", "tel", "email"].includes(f.type || f.id) ? f.type || f.id : undefined
                }
              />
            )}
            {errors[f.id] && (
              <p id={`${id}-error`} className="mt-1 text-sm font-semibold text-[#983519]">
                {errors[f.id]}
              </p>
            )}
          </div>
        );
      })}
      <div className="sm:col-span-2">
        <button className={`${primary} w-full sm:w-auto`} type="submit">
          Submit Enquiry <Icon name="arrow" size={17} />
        </button>
      </div>
    </form>
  );
}
function Contact({ brief, version }: { brief: Brief; version: number }) {
  return (
    <section
      id="contact"
      className={`${container} ${pad} grid scroll-mt-17 items-start gap-7 lg:grid-cols-[.88fr_1.12fr] lg:gap-13`}
    >
      <div>
        <Heading
          tag="09 / Request a quote"
          title="Let’s Build Something Strong."
          copy="Tell us what you want to make. Dimensions, intended use and location help define the right scope."
        />
        <dl className="mt-6 grid gap-0 border-t border-line text-sm">
          {brand.contacts.map(({ label, value, href }) => (
            <div
              key={label}
              className="grid min-h-12 grid-cols-[93px_1fr] items-center gap-2 border-b border-line py-2"
            >
              <dt className="font-bold">{label}</dt>
              <dd className="break-words text-[#4d5050]">
                {href ? (
                  <a href={href} className={smallLink}>
                    {value}
                  </a>
                ) : (
                  value
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <EnquiryForm key={version} brief={brief} />
    </section>
  );
}
function Location() {
  return (
    <section id="location" className="scroll-mt-17 border-t border-line bg-[#ebe8e1]">
      <div
        className={`${container} grid items-center gap-6 py-12 md:grid-cols-[.8fr_1.2fr] md:py-16`}
      >
        <Heading
          tag="10 / Location"
          title="Find Us in Hetauda"
          copy={`${brand.locality}. The exact workshop address and directions will be shared once confirmed.`}
        />
        <div className="relative grid min-h-44 place-items-center overflow-hidden rounded-[3px] border border-line bg-[#dedbd2] p-4">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[repeating-linear-gradient(90deg,transparent_0_32px,#ffffff7d_32px_33px),repeating-linear-gradient(0deg,transparent_0_32px,#ffffff7d_32px_33px)]"
          />
          <div className="relative flex max-w-full items-center gap-3 border border-line bg-linen p-4">
            <span className="text-oxide">
              <Icon name="pin" size={25} />
            </span>
            <div>
              <p className="font-bold">{brand.locality}</p>
              <p className="text-sm text-[#4d5050]">Google Maps embed pending</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
function DetailHero({
  label,
  title,
  copy,
  image,
}: {
  label: string;
  title: string;
  copy: string;
  image: keyof typeof media;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-foundry text-white">
      <Picture id={image} eager className="absolute inset-0 -z-20 h-full w-full object-center" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#131516f2_5%,#131516cf_54%,#13151672_100%)]" />
      <div className={`${container} py-14 md:py-20`}>
        <nav
          aria-label="Breadcrumbs"
          className="mb-5 flex items-center gap-2 text-sm text-[#ddd9d1]"
        >
          <a href="/" className="inline-flex min-h-11 items-center hover:underline">
            Home
          </a>
          <Icon name="right" size={14} />
          <span aria-current="page">{label}</span>
        </nav>
        <Kicker dark>{label}</Kicker>
        <h1 className="mt-4 max-w-[860px] text-[clamp(2.75rem,7vw,5.5rem)] leading-[.94] font-bold tracking-[-.065em]">
          {title}
        </h1>
        <p className="mt-5 max-w-[58ch] text-base leading-7 text-[#eee9e1] md:text-lg">{copy}</p>
        <div className="mt-7 flex flex-wrap items-center gap-4">
          <a href="/" data-return-home="true" className={darkOutline}>
            Back to Home <Icon name="arrow" size={16} />
          </a>
          <span className="text-sm text-[#ddd9d1]">Illustrative reference photography</span>
        </div>
      </div>
    </section>
  );
}
function HomePage({
  onPick,
  onEnquire,
}: {
  onPick: (offer: Offer) => void;
  onEnquire: (topic: string, type?: string) => void;
}) {
  return (
    <>
      <Hero />
      <AboutPreview />
      <Offers kind="services" onPick={onPick} preview />
      <Offers kind="products" onPick={onPick} preview />
      <Work onEnquire={onEnquire} preview />
      <Bulk onEnquire={() => onEnquire("Bulk or export enquiry", "Bulk or Export")} />
      <TrustAndFAQ />
      <ContactPreview />
    </>
  );
}
function AboutPage() {
  return (
    <>
      <DetailHero
        label="About Us"
        title="Metalwork shaped around your brief."
        copy="A closer look at the workshop context and practical details behind the metalwork categories on this site."
        image="workshop"
      />
      <section className={`${container} ${pad} grid items-center gap-8 md:grid-cols-2 lg:gap-16`}>
        <figure>
          <Picture id="fabrication" className="aspect-[1.25] w-full rounded-[3px]" />
          <figcaption className="mt-3 border-t border-line pt-2 text-sm text-[#4d5050]">
            Fabrication reference · Illustrative photography
          </figcaption>
        </figure>
        <div>
          <Heading
            tag="The workshop"
            title="A practical approach to fabrication."
            copy="Radheshyam Kreeshi Aujar is presented as a metalwork business based in Hetauda, Nepal. This site outlines custom ironwork, welding and fabrication categories to discuss with the workshop."
          />
          <p className="mt-4 leading-7 text-[#4d5050]">
            Project history, team details, equipment, production capacity and service area have not
            been independently confirmed, so they are not represented here as established facts.
          </p>
        </div>
      </section>
      <section className="border-y border-line bg-[#ebe8e1]">
        <div className={`${container} ${pad}`}>
          <Heading
            tag="Starting a project"
            title="Clear details make a useful brief."
            copy="Share the context needed to discuss a suitable solution; the workshop can confirm feasibility and scope."
          />
          <ol className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Use", "Explain what the finished metalwork needs to do."],
              ["Site", "Include the opening, dimensions or installation context."],
              ["Specification", "Share drawings, material preferences and finish requirements."],
              ["Scope", "Confirm quantities, timing and delivery only after review."],
            ].map(([title, copy], i) => (
              <li key={title} className="border-t border-line pt-5">
                <span className="font-display text-3xl font-bold text-oxide">0{i + 1}</span>
                <h2 className="mt-2 text-xl font-bold">{title}</h2>
                <p className="mt-2 text-sm leading-6 text-[#4d5050]">{copy}</p>
              </li>
            ))}
          </ol>
          <a className={`${primary} mt-8`} href="/contact">
            Contact the Workshop <Icon name="arrow" size={16} />
          </a>
        </div>
      </section>
    </>
  );
}
function ServicesPage({ onEnquire }: { onEnquire: (topic: string, type?: string) => void }) {
  return (
    <>
      <DetailHero
        label="Services"
        title="Explore metalwork categories."
        copy="Review proposed service categories and share a project brief so the workshop can confirm which requests it can support."
        image="welding"
      />
      <section className={`${container} ${pad}`}>
        <Heading
          tag="Service categories"
          title="What would you like to make?"
          copy="The examples below describe potential types of work, not a guarantee of current availability or capacity."
        />
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {services.map((service, i) => (
            <article
              id={`service-${i + 1}`}
              key={service.title}
              className="scroll-mt-24 overflow-hidden rounded-[3px] border border-line bg-white md:grid md:grid-cols-[.9fr_1.1fr]"
            >
              <Picture id={service.image} className="aspect-[1.4] h-full min-h-56 w-full" />
              <div className="p-5">
                <p className="text-sm font-bold text-oxide">{service.category}</p>
                <h2 className="mt-2 text-2xl font-bold">{service.title}</h2>
                <p className="mt-3 text-sm leading-6 text-[#4d5050]">{service.desc}</p>
                <a
                  className={`${smallLink} mt-4`}
                  href="/contact#quote"
                  onClick={() => onEnquire(service.title)}
                >
                  Discuss this service <Icon name="arrow" size={16} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
      <Process />
      <div className={`${container} pb-16`}>
        <a className={primary} href="/contact#quote">
          Request a Quote <Icon name="arrow" size={16} />
        </a>
      </div>
    </>
  );
}
function ProductsPage({ onEnquire }: { onEnquire: (topic: string, type?: string) => void }) {
  return (
    <>
      <DetailHero
        label="Products"
        title="Made-to-order product examples."
        copy="Browse illustrative product categories. Dimensions, materials, finishes, pricing and availability must be confirmed for each brief."
        image="decorative"
      />
      <section className={`${container} ${pad}`}>
        <Heading
          tag="Product catalogue"
          title="Products to discuss with the workshop."
          copy="These examples help describe the kinds of ironwork a customer may be looking for; they are not a confirmed catalogue or stock list."
        />
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <article
              key={product.title}
              className="overflow-hidden rounded-[3px] border border-line bg-white"
            >
              <Picture id={product.image} className="aspect-[1.45] w-full" />
              <div className="p-5">
                <p className="text-sm font-bold text-oxide">{product.category}</p>
                <h2 className="mt-2 text-2xl font-bold">{product.title}</h2>
                <p className="mt-2 text-sm leading-6 text-[#4d5050]">{product.desc}</p>
                <a
                  className={`${smallLink} mt-3`}
                  href="/contact#quote"
                  onClick={() => onEnquire(product.title)}
                >
                  Ask about this item <Icon name="arrow" size={16} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
      <Process />
      <div className={`${container} pb-16`}>
        <a className={primary} href="/contact#quote">
          Discuss a Product <Icon name="arrow" size={16} />
        </a>
      </div>
    </>
  );
}
function ProjectsPage({ onEnquire }: { onEnquire: (topic: string, type?: string) => void }) {
  return (
    <>
      <DetailHero
        label="Projects"
        title="Reference photography, not a project portfolio."
        copy="Use these images to explore categories and discuss ideas. They are illustrative references and are not represented as Radheshyam Kreeshi Aujar installations."
        image="industrialWork"
      />
      <Work onEnquire={onEnquire} />
      <section className="border-t border-line bg-[#ebe8e1]">
        <div className={`${container} ${pad} flex flex-wrap items-center justify-between gap-6`}>
          <Heading
            tag="Plan a similar brief"
            title="Have a project in mind?"
            copy="Share drawings, measurements and intended use for an initial discussion."
          />
          <a className={primary} href="/contact#quote">
            Contact the Workshop <Icon name="arrow" size={16} />
          </a>
        </div>
      </section>
    </>
  );
}
function BulkExportPage({ onEnquire }: { onEnquire: (topic: string, type?: string) => void }) {
  return (
    <>
      <DetailHero
        label="Bulk & Export"
        title="Start with the specification."
        copy="For larger quantities or overseas requirements, share product details and destination so the workshop can assess the enquiry."
        image="industrial"
      />
      <section className={`${container} ${pad} grid gap-8 md:grid-cols-2`}>
        <div>
          <Heading
            tag="Bulk enquiries"
            title="Information that helps define the scope."
            copy="Each order is different. No minimum quantity, production capacity, export readiness or shipping terms are assumed on this page."
          />
          <ul className="mt-5 grid gap-3 text-sm leading-6 text-[#4d5050]">
            {[
              "Product type, drawings and dimensions",
              "Approximate quantities and required finish",
              "Destination and any packing requirements",
              "Target dates and delivery expectations",
            ].map((item) => (
              <li key={item} className="flex gap-2">
                <span className="text-oxide">
                  <Icon name="check" size={17} />
                </span>
                {item}
              </li>
            ))}
          </ul>
          <a
            href="/contact#quote"
            onClick={() => onEnquire("Bulk or export enquiry", "Bulk or Export")}
            className={`${primary} mt-6`}
          >
            Make a Bulk / Export Enquiry <Icon name="arrow" size={16} />
          </a>
        </div>
        <figure>
          <Picture id="components" className="aspect-[1.35] w-full rounded-[3px]" />
          <figcaption className="mt-3 border-t border-line pt-2 text-sm text-[#4d5050]">
            Industrial reference · Illustrative photography
          </figcaption>
        </figure>
      </section>
      <Process />
      <section className="border-t border-line bg-[#ebe8e1]">
        <div className={`${container} ${pad}`}>
          <Heading
            tag="Before dispatch"
            title="Confirm terms before proceeding."
            copy="Quantities, quality checks, packaging, documentation, freight arrangements, payment terms and lead times require direct confirmation for each order."
          />
        </div>
      </section>
    </>
  );
}
function ContactPage({ brief, version }: { brief: Brief; version: number }) {
  return (
    <>
      <DetailHero
        label="Contact"
        title="Tell us what you need."
        copy="Share your project type, location and any measurements or drawings. Business contact details are pending confirmation."
        image="workshop"
      />
      <Contact brief={brief} version={version} />
      <Location />
    </>
  );
}
function NotFoundPage() {
  return (
    <section className={`${container} ${pad} min-h-[50vh]`}>
      <Kicker>Page not found</Kicker>
      <h1 className={`${h2} mt-4`}>That page isn’t here.</h1>
      <p className="mt-4 max-w-[58ch] leading-7 text-[#4d5050]">
        Use the navigation to explore Radheshyam Kreeshi Aujar, or return to the Home Page.
      </p>
      <a className={`${primary} mt-6`} href="/">
        Back to Home <Icon name="arrow" size={16} />
      </a>
    </section>
  );
}
function Footer() {
  return (
    <footer className="bg-foundry text-white">
      <div
        className={`${container} grid gap-7 pt-11 pb-8 sm:grid-cols-2 lg:grid-cols-[1.35fr_.8fr_1fr_1fr]`}
      >
        <div>
          <Wordmark />
          <p className="mt-3 max-w-65 text-sm leading-6 text-[#ddd9d1]">
            Custom metal fabrication, welding and architectural ironwork. Website concept for
            Radheshyam Kreeshi Aujar.
          </p>
        </div>
        <div>
          <h2 className="text-lg font-bold">Explore</h2>
          <nav aria-label="Footer navigation" className="mt-1 grid">
            {nav.slice(1).map(([path, t]) => (
              <a className={smallLink} href={path} key={path}>
                {t}
              </a>
            ))}
          </nav>
        </div>
        <div>
          <h2 className="text-lg font-bold">Services</h2>
          <div className="mt-1 grid">
            {services.slice(0, 4).map((s, i) => (
              <a className={smallLink} href={`/services#service-${i + 1}`} key={s.title}>
                {s.title}
              </a>
            ))}
          </div>
        </div>
        <div>
          <h2 className="text-lg font-bold">Contact</h2>
          <div className="mt-2 space-y-2 text-sm leading-6 text-[#ddd9d1]">
            {brand.contacts.map((c) => (
              <p key={c.label}>
                <strong>{c.label}:</strong>{" "}
                {c.href ? (
                  <a className="inline-flex min-h-11 items-center underline" href={c.href}>
                    {c.value}
                  </a>
                ) : (
                  c.value
                )}
              </p>
            ))}
            <a href="/contact" className={smallLink}>
              Contact & location <Icon name="arrow" size={15} />
            </a>
            <p>Social profiles not linked.</p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/20">
        <div
          className={`${container} flex flex-wrap items-start justify-between gap-x-6 py-3 text-sm text-[#ddd9d1]`}
        >
          <p className="py-3">
            © {new Date().getFullYear()} {brand.name}. Website concept.
          </p>
          <details className="max-w-[650px]">
            <summary className="flex min-h-11 items-center gap-2 font-semibold">
              Photography credits <Icon name="plus" size={15} />
            </summary>
            <ul className="grid sm:grid-cols-2">
              {photography.map((c) => (
                <li key={c.url}>
                  <a
                    href={c.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center py-2 pr-3 underline"
                  >
                    {c.label} — {c.credit}
                  </a>
                </li>
              ))}
            </ul>
          </details>
        </div>
      </div>
    </footer>
  );
}
function homeSectionAtViewport() {
  const ids = [
    "home",
    "about",
    "services",
    "products",
    "work",
    "bulk-export",
    "reviews",
    "contact",
  ];
  let current = "home";
  for (const id of ids) {
    const section = document.getElementById(id);
    if (section && section.getBoundingClientRect().top <= 150) current = id;
  }
  return current;
}
type NavigationOptions = { hash?: string; sectionId?: string; returnHome?: boolean };
export default function Ironworks() {
  const [path, setPath] = useState(() => normalizePath(window.location.pathname));
  const [scrolled, setScrolled] = useState(false);
  const [offer, setOffer] = useState<Offer | null>(null);
  const [brief, setBrief] = useState<Brief>({ topic: "", type: "" });
  const [version, setVersion] = useState(0);
  const main = useRef<HTMLElement>(null);
  const routeRef = useRef(path);
  const homeReturnRef = useRef<HomeReturn | null>(null);

  function setEnquiry(topic = "", type = "") {
    setBrief({ topic, type });
    setVersion((v) => v + 1);
    setOffer(null);
  }
  function navigate(destination: string, options: NavigationOptions = {}) {
    const nextPath = normalizePath(destination);
    const currentPath = routeRef.current;
    const currentState = history.state && typeof history.state === "object" ? history.state : {};
    const returnContext: HomeReturn | null =
      currentPath === "/"
        ? {
            scrollY: Math.round(window.scrollY),
            sectionId: options.sectionId || homeSectionAtViewport(),
          }
        : currentState.homeReturn || homeReturnRef.current;
    history.replaceState(
      {
        ...currentState,
        routePath: currentPath,
        scrollY: Math.round(window.scrollY),
        homeReturn: currentState.homeReturn || returnContext,
        focusRoute: true,
      },
      "",
      window.location.href,
    );
    const scrollY = nextPath === "/" && options.returnHome ? returnContext?.scrollY || 0 : 0;
    history.pushState(
      {
        ironworksRoute: true,
        routePath: nextPath,
        scrollY,
        homeReturn: nextPath === "/" ? null : returnContext,
        focusRoute: true,
      },
      "",
      `${nextPath}${options.hash || ""}`,
    );
    routeRef.current = nextPath;
    homeReturnRef.current = nextPath === "/" ? null : returnContext;
    setOffer(null);
    setPath(nextPath);
  }

  useEffect(() => {
    const priorRestoration = history.scrollRestoration;
    history.scrollRestoration = "manual";
    const currentState = history.state && typeof history.state === "object" ? history.state : {};
    const currentPath = normalizePath(window.location.pathname);
    routeRef.current = currentPath;
    homeReturnRef.current = currentState.homeReturn || null;
    if (currentPath !== window.location.pathname || !currentState.ironworksRoute) {
      history.replaceState(
        {
          ...currentState,
          ironworksRoute: true,
          routePath: currentPath,
          scrollY: window.scrollY,
          homeReturn: currentState.homeReturn || null,
        },
        "",
        `${currentPath}${window.location.search}${window.location.hash}`,
      );
    }
    const handlePop = () => {
      const nextPath = normalizePath(window.location.pathname);
      const state = history.state && typeof history.state === "object" ? history.state : {};
      routeRef.current = nextPath;
      homeReturnRef.current = state.homeReturn || null;
      setPath(nextPath);
      requestAnimationFrame(() => {
        const restoreHome =
          nextPath === "/" && state.focusRoute && Number.isFinite(Number(state.scrollY));
        const target =
          window.location.hash && !restoreHome
            ? document.getElementById(window.location.hash.slice(1))
            : null;
        if (target) target.scrollIntoView({ behavior: "instant" });
        else
          window.scrollTo({
            top: nextPath === "/" ? Number(state.scrollY) || 0 : 0,
            behavior: "instant",
          });
      });
    };
    window.addEventListener("popstate", handlePop);
    return () => {
      window.removeEventListener("popstate", handlePop);
      history.scrollRestoration = priorRestoration;
    };
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 42);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const title = routeTitles[path] || "Page Not Found | Radheshyam Kreeshi Aujar";
    const description =
      routeDescriptions[path] || "Explore Radheshyam Kreeshi Aujar pages and contact the workshop.";
    document.title = title;
    document
      .querySelectorAll<HTMLMetaElement>('meta[name="description"]')
      .forEach((meta) => (meta.content = description));
    document
      .querySelectorAll<HTMLMetaElement>('meta[property="og:title"],meta[name="twitter:title"]')
      .forEach((meta) => (meta.content = title));
    document
      .querySelectorAll<HTMLMetaElement>(
        'meta[property="og:description"],meta[name="twitter:description"]',
      )
      .forEach((meta) => (meta.content = description));
    const frame = requestAnimationFrame(() => {
      const state = history.state && typeof history.state === "object" ? history.state : {};
      const restoreHome =
        path === "/" && state.focusRoute && Number.isFinite(Number(state.scrollY));
      const target =
        window.location.hash && !restoreHome
          ? document.getElementById(window.location.hash.slice(1))
          : null;
      if (target) {
        target.tabIndex = -1;
        target.focus({ preventScroll: true });
        target.scrollIntoView({ behavior: "instant" });
      } else {
        window.scrollTo({
          top: path === "/" ? Number(state.scrollY) || 0 : 0,
          behavior: "instant",
        });
      }
      if (history.state?.focusRoute) main.current?.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(frame);
  }, [path]);

  useEffect(() => {
    const handleRouteClick = (event: globalThis.MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      )
        return;
      const anchor =
        event.target instanceof Element
          ? event.target.closest<HTMLAnchorElement>('a[href^="/"]')
          : null;
      if (!anchor || anchor.target === "_blank") return;
      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      const nextPath = normalizePath(url.pathname);
      event.preventDefault();
      if (nextPath === routeRef.current) {
        if (url.hash) {
          const currentState =
            history.state && typeof history.state === "object" ? history.state : {};
          history.replaceState(
            { ...currentState, scrollY: Math.round(window.scrollY) },
            "",
            window.location.href,
          );
          history.pushState({ ...currentState, scrollY: 0 }, "", `${nextPath}${url.hash}`);
          requestAnimationFrame(() =>
            document.getElementById(url.hash.slice(1))?.scrollIntoView({ behavior: "smooth" }),
          );
        } else if (nextPath === "/") window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      navigate(nextPath, {
        hash: url.hash,
        sectionId: anchor.dataset.homeSection,
        returnHome: anchor.dataset.returnHome === "true",
      });
    };
    const handleHashClick = (event: globalThis.MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      )
        return;
      const anchor =
        event.target instanceof Element
          ? event.target.closest<HTMLAnchorElement>('a[href^="#"]')
          : null;
      const hash = anchor?.getAttribute("href");
      if (!hash) return;
      const target = document.getElementById(hash.slice(1));
      if (!target) return;
      event.preventDefault();
      if (window.location.hash !== hash)
        history.pushState({ ...history.state, scrollY: window.scrollY }, "", hash);
      requestAnimationFrame(() => {
        target.tabIndex = -1;
        target.focus({ preventScroll: true });
        target.scrollIntoView({
          behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
        });
      });
    };
    document.addEventListener("click", handleRouteClick);
    document.addEventListener("click", handleHashClick);
    return () => {
      document.removeEventListener("click", handleRouteClick);
      document.removeEventListener("click", handleHashClick);
    };
  }, [path]);

  const page =
    path === "/" ? (
      <HomePage onPick={setOffer} onEnquire={setEnquiry} />
    ) : path === "/about" ? (
      <AboutPage />
    ) : path === "/services" ? (
      <ServicesPage onEnquire={setEnquiry} />
    ) : path === "/products" ? (
      <ProductsPage onEnquire={setEnquiry} />
    ) : path === "/projects" ? (
      <ProjectsPage onEnquire={setEnquiry} />
    ) : path === "/bulk-export" ? (
      <BulkExportPage onEnquire={setEnquiry} />
    ) : path === "/contact" ? (
      <ContactPage brief={brief} version={version} />
    ) : (
      <NotFoundPage />
    );
  const offerClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey && offer)
      setEnquiry(offer.title);
  };
  return (
    <div className="bg-linen text-foundry">
      <a
        href="#main-content"
        className="fixed top-2 left-2 z-50 -translate-y-[150%] bg-white p-3 font-bold focus:translate-y-0"
      >
        Skip to content
      </a>
      <Header scrolled={scrolled} active={path} />
      <main id="main-content" ref={main} tabIndex={-1} className="focus:outline-none" key={path}>
        {page}
      </main>
      <Footer />
      {offer && (
        <Modal label={offer.title} onClose={() => setOffer(null)}>
          <Picture id={offer.image} className="max-h-[42dvh] w-full" />
          <div className="p-5 md:p-8">
            <Kicker>{offer.category} / Reference image</Kicker>
            <h2 className="mt-2 text-3xl font-bold md:text-4xl">{offer.title}</h2>
            <p className="mt-2 mb-5 max-w-[56ch] leading-7 text-[#4d5050]">
              {offer.desc} Exact scope, materials and availability are confirmed during enquiry.
            </p>
            <a
              href={path === "/" ? "#contact" : "/contact#quote"}
              className={primary}
              onClick={offerClick}
            >
              Enquire About {offer.title} <Icon name="arrow" size={17} />
            </a>
          </div>
        </Modal>
      )}
    </div>
  );
}
