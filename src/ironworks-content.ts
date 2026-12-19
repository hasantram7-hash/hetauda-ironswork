// VERIFIED BUSINESS INFORMATION — DO NOT REPLACE WITH PLACEHOLDERS
// Business Name: Radheshyam Kreeshi Aujar
// Owner: Dhiraj Sharma
// Contact Number: +977 982-2796839
// Established: 2055 BS
// Business Hours: 7:00 AM - 7:00 PM
export const brand = {
  name: "RADHESHYAM KREESHI AUJAR",
  wordmark: ["RADHESHYAM", "KREESHI AUJAR"],
  announcement: "Custom Metal Fabrication & Welding | Hetauda, Nepal",
  locality: "Hetauda, Nepal",
  established: "2055 BS",
  hours: "7:00 AM - 7:00 PM",
  contacts: [
    { label: "Phone", value: "+977 982-2796839", href: "tel:+9779822796839" },
    { label: "WhatsApp", value: "+977 982-2796839", href: "https://wa.me/9779822796839" },
    { label: "Email", value: "Email to be confirmed", href: "" },
    { label: "Address", value: "Workshop address to be confirmed", href: "" },
  ],
  google: {
    url: "",
    verified: false,
    score: null as number | null,
    count: null as number | null,
    reviews: [] as { name: string; rating: number; date: string; text: string }[],
  },
};
export const media = {
  hero: {
    file: "hero",
    alt: "Masked metalworker cutting steel with sparks flying across a workbench",
  },
  workshop: {
    file: "workshop",
    alt: "Metal fabrication workshop with worktables and welded pieces under a steel roof",
  },
  fabrication: {
    file: "fabrication",
    alt: "Craftsman joining a rectangular steel gate frame on the workshop floor",
  },
  welding: {
    file: "welding",
    alt: "Metalworker welding a steel plate with a bright shower of sparks",
  },
  gates: { file: "gates", alt: "Finished iron entrance gate fitted between brick posts" },
  grills: { file: "grills", alt: "Black metal window grille set in a stone wall" },
  railings: { file: "railings", alt: "Steel staircase with metal side railings" },
  structure: {
    file: "structure",
    alt: "Exposed steel structural frame around an industrial staircase",
  },
  industrial: {
    file: "industrial",
    alt: "Workshop technician drilling a hole into a fabricated metal part",
  },
  custom: {
    file: "custom",
    alt: "Custom rectangular steel workbench frame in a fabrication workshop",
  },
  decorative: {
    file: "decorative",
    alt: "Decorative iron entrance gate with hand-shaped scrollwork",
  },
  security: { file: "security", alt: "Straight-bar steel gate mounted between masonry pillars" },
  staircase: { file: "staircase", alt: "Outdoor fabricated steel staircase with handrails" },
  components: { file: "components", alt: "Metalworking lathe with steel parts and tooling" },
  frames: { file: "frames", alt: "Black welded rectangular steel frame resting on a work table" },
  grilleDetail: {
    file: "grille-detail",
    alt: "Close-up of a decorative window grille with curved iron bars",
  },
  commercial: {
    file: "commercial",
    alt: "Stainless-steel entrance handrails and bollards at a commercial building",
  },
  industrialWork: {
    file: "industrial-work",
    alt: "Industrial steel stair tower with structural bracing and metal landings",
  },
  shopWork: {
    file: "shop-work",
    alt: "Sheet metal equipment and fabrication benches in an industrial workshop",
  },
  weldWork: { file: "weld-work", alt: "Welder guiding a torch over a metal part at a workbench" },
  railingDetail: {
    file: "railing-detail",
    alt: "Fabricated steel railings lining a wide outdoor stone stair",
  },
  customGate: {
    file: "custom-gate",
    alt: "Large ornamental iron gate set into an arched stone opening",
  },
  steelShop: {
    file: "steel-shop",
    alt: "Fabricator working beside upright steel framing inside a workshop",
  },
};
type Entry = { title: string; category: string; image: keyof typeof media; desc: string };
export const services: Entry[] = [
  {
    title: "Custom Iron Fabrication",
    category: "Made to measure",
    image: "fabrication",
    desc: "Cut, formed and welded pieces built around your dimensions and intended use.",
  },
  {
    title: "Welding Services",
    category: "Metal joining",
    image: "welding",
    desc: "Discuss welds, joints and repairs for steel parts, frames and assemblies.",
  },
  {
    title: "Gates & Entrance Systems",
    category: "Architectural",
    image: "gates",
    desc: "Entrance gates planned around opening width, access and the character of the property.",
  },
  {
    title: "Metal Grills & Doors",
    category: "Architectural",
    image: "grills",
    desc: "Window protection, steel doors and frames made to fit individual openings.",
  },
  {
    title: "Staircases & Railings",
    category: "Architectural",
    image: "railings",
    desc: "Stair, balcony and safety railings configured to suit the space and drawings.",
  },
  {
    title: "Steel Structures & Sheds",
    category: "Structural",
    image: "structure",
    desc: "Discuss frames, sheds and roof support assemblies against your project specifications.",
  },
  {
    title: "Industrial Fabrication",
    category: "Manufacturing",
    image: "industrial",
    desc: "Components and assemblies made from agreed drawings, dimensions and quantities.",
  },
  {
    title: "Custom Metal Products",
    category: "Made to order",
    image: "custom",
    desc: "Made-to-order furniture frames, fixtures and other project-specific metalwork.",
  },
];
export const products: Entry[] = [
  {
    title: "Decorative Iron Gates",
    category: "Entrances",
    image: "decorative",
    desc: "Custom patterning and ornamental detailing for garden and property entrances.",
  },
  {
    title: "Steel Security Gates",
    category: "Entrances",
    image: "security",
    desc: "Straight-bar gate formats with a choice of opening styles and finishes.",
  },
  {
    title: "Metal Railings",
    category: "Access & safety",
    image: "railingDetail",
    desc: "Rail and infill designs to match stairs, balconies or other level changes.",
  },
  {
    title: "Window Grills",
    category: "Architectural detail",
    image: "grilleDetail",
    desc: "Protective grilles proportioned to the opening and the building design.",
  },
  {
    title: "Steel Staircases",
    category: "Access & safety",
    image: "staircase",
    desc: "Explore stair layout, landings and interface details for your project.",
  },
  {
    title: "Metal Frames",
    category: "Made-to-order parts",
    image: "frames",
    desc: "Rectangular and bespoke welded frames for fixtures, doors and other assemblies.",
  },
  {
    title: "Industrial Components",
    category: "Made-to-order parts",
    image: "components",
    desc: "Discuss brackets, mounts and metal parts defined by drawings and intended use.",
  },
  {
    title: "Custom Fabricated Structures",
    category: "Structural",
    image: "steelShop",
    desc: "Project-specific fabricated structures planned around the supplied scope and drawings.",
  },
];
export const projects: Entry[] = [
  {
    title: "Ornamental Entrance",
    category: "Residential",
    image: "customGate",
    desc: "A decorative iron gate illustrates how a repeated motif can follow an arched opening.",
  },
  {
    title: "Commercial Entry Railings",
    category: "Commercial",
    image: "commercial",
    desc: "Stainless steel rails and posts create an orderly approach to a building entrance.",
  },
  {
    title: "Industrial Stair Tower",
    category: "Industrial",
    image: "industrialWork",
    desc: "Steel landings, railings and bracing shown in a multi-level industrial setting.",
  },
  {
    title: "Workshop Metal Joining",
    category: "Custom Fabrication",
    image: "weldWork",
    desc: "A workshop reference for discussing welded assemblies and finish requirements.",
  },
  {
    title: "Sheet Metal Production",
    category: "Industrial",
    image: "shopWork",
    desc: "A work-floor reference showing tools and benches used in sheet-metal fabrication.",
  },
];
export const photography = [
  [
    "Workshop hero",
    "Airman 1st Class David Owsianka",
    "Public domain",
    "Sparks_fly_at_metal_tech_150623-F-CB366-073.jpg",
  ],
  [
    "Fabrication workshop",
    "Owobusingye",
    "CC BY 4.0",
    "Metal_fabrication_room_at_the_Nile_Vocational_Institute,_Jinja.jpg",
  ],
  ["Custom iron fabrication", "Johnnybam", "CC BY-SA 4.0", "Man_Welding_a_Metal_Gate.jpg"],
  ["Welding services", "Brian Shore", "CC BY 3.0", "The_Welder_(23019581).jpeg"],
  ["Entrance systems", "DeFacto", "CC BY-SA 4.0", "Hanbury_Hall_Gardens_-_wrought_iron_gate.jpg"],
  [
    "Metal grills",
    "Minja Klarić",
    "CC BY-SA 4.0",
    "Window_of_%C4%86ejvan-%C4%86ehajina_Mosque_in_Mostar,_Bosnia_and_Herzegovina_(2026)-bs.jpg",
  ],
  ["Stair railings", "Andrew Bossi", "CC BY-SA 2.5", "2911_-_Hall_in_Tirol_-_M%C3%BCnzerturm.JPG"],
  [
    "Steel structures",
    "Dietmar Rabich",
    "CC BY-SA 4.0",
    "Duisburg,_Landschaftspark_Duisburg-Nord_--_2025_--_7369.jpg",
  ],
  [
    "Industrial fabrication",
    "Peter Taylor / U.S. Navy",
    "Public domain",
    "US_Navy_040701-N-0246T-044_Aviation_Structural_Mechanic_3rd_Class_Dustin_Grob,_of_Pinckney,_Mich.,_drills_a_hole_in_a_sheet_metal_fabrication_aboard_USS_George_Washington_CVN_73.jpg",
  ],
  [
    "Custom workbench",
    "Owobusingye",
    "CC BY 4.0",
    "Metal_fabrication_desk_at_the_Nile_Vocational_Institute,_Jinja.jpg",
  ],
  ["Decorative gates", "MauraWen", "CC BY 4.0", "Wrought_iron_gate_St_Michael%27s_church.jpg"],
  ["Steel gates", "A.-K. D.", "CC BY-SA 4.0", "Wrought_iron_gate_in_Inchmore.jpg"],
  [
    "Steel staircases",
    "PortlandAppraisalBlog",
    "CC BY-SA 4.0",
    "Staircase_from_Eastbank_Esplanade_to_Steel_Bridge_lower_deck,_Portland,_Oregon,_2025.jpg",
  ],
  [
    "Industrial components",
    "Clem Rutter",
    "CC BY-SA 3.0",
    "Leeds_Industrial_Museum_machine_tools_turret_lathe_7178.JPG",
  ],
  [
    "Metal frames",
    "Owobusingye",
    "CC BY 4.0",
    "Metal_fabrication_equipment_at_the_Nile_Vocational_Institute,_Jinja.jpg",
  ],
  [
    "Window grilles",
    "Ernst Melaun / Wikimedia Commons",
    "Public domain",
    "Ornamental_Window_Grille_by_Ernst_Melaun.jpg",
  ],
  [
    "Commercial handrails",
    "Snatewittru",
    "CC BY-SA 3.0",
    "HK_Central_Murray_Road_Hutchison_House_entrance_stairs_stainless_steel_fences_Nov-2012.jpg",
  ],
  [
    "Industrial stair tower",
    "Dietmar Rabich",
    "CC BY-SA 4.0",
    "Duisburg,_Landschaftspark_Duisburg-Nord_--_2025_--_7372.jpg",
  ],
  ["Sheet metal production", "Jokkx", "CC BY-SA 4.0", "Sheet_metal_fabrication.jpg"],
  ["Workshop metal joining", "Wilfredo Rodríguez", "CC0", "Welding_Work_in_Isla_Margarita.jpg"],
  ["Metal railing detail", "Editorq35", "CC BY 4.0", "Stainless_steel_railing.jpg"],
  ["Ornamental entrance", "Yair-haklai", "CC BY-SA 4.0", "Wrought_iron_gate-Gresham_Palace.jpg"],
  [
    "Custom fabricated structures",
    "U.S. Air Force",
    "Public domain",
    "Let_the_sparks_fly_(13313009905).jpg",
  ],
].map(([label, author, license, file]) => ({
  label,
  credit: `${author} · ${license}`,
  url: `https://commons.wikimedia.org/wiki/File:${file}`,
}));
