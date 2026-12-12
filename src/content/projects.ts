export type Project = {
  id: string;
  name: string;
  short: string;
  cat: string;
  year: string;
  href: string;
  host: string;
  image: string;
  detail: string;
  note: string;
  tint: string;
  letter: string;
  seoTitle: string;
  seoDescription: string;
  summary: string;
  service: string;
};

export const PROJECTS: Project[] = [
  {
    id: "mrmartin",
    name: "Mr. Martin",
    short: "Mr. Martin",
    cat: "CPG",
    year: "2026",
    href: "https://mrmartin.com",
    host: "mrmartin.com",
    image: "/sites/mrmartin.jpg?v=2",
    detail: "/sites/mrmartin-detail.jpg?v=1",
    note: "A premium DTC site for jumbo in-shell sunflower seeds.",
    tint: "#fff5e0",
    letter: "M",
    seoTitle: "Mr. Martin Sunflower Seeds Store Website | USSCALLISTER",
    seoDescription: "Case study: the mrmartin.com store for Mr. Martin, Inc., a premium non-GMO in-shell sunflower seed brand. Ecommerce website design and build by USSCALLISTER.",
    summary: "Mr. Martin, Inc. sells premium non-GMO roasted in-shell sunflower seeds in salted, unsalted, jumbo, Alpine, and seasoned varieties, plus pumpkin seeds. The mrmartin.com store presents the range in single bags and multi-packs under one warm, premium brand system.",
    service: "/web-design-ecommerce-brands",
  },
  {
    id: "canby",
    name: "Canby Community Clinic",
    short: "Canby Clinic",
    cat: "Healthcare",
    year: "2026",
    href: "https://puravidacc.org",
    host: "puravidacc.org",
    image: "/sites/canby.jpg?v=3",
    detail: "/sites/canby-detail.jpg?v=2",
    note: "A patient site with the quiet of an early clinic.",
    tint: "#e7efe8",
    letter: "C",
    seoTitle: "Canby Community Clinic Website Design | USSCALLISTER",
    seoDescription: "Case study: the website for Canby Community Clinic in Reseda, offering checkups, screenings, and follow-up care. Medical clinic web design by USSCALLISTER.",
    summary: "Canby Community Clinic is a neighborhood clinic at 7601 Canby Ave, Suite 6B, in Reseda, offering checkups, screenings, and follow-up care. The site puts the location, the services, and the way to reach the clinic up front, in a calm visual system.",
    service: "/web-design-medical-clinics",
  },
  {
    id: "citium",
    name: "Citium Roofing",
    short: "Citium Roofing",
    cat: "Roofing",
    year: "2026",
    href: "https://citiumroofing.com",
    host: "citiumroofing.com",
    image: "/sites/citium.jpg?v=3",
    detail: "/sites/citium-detail.jpg?v=2",
    note: "A light, exact site for a roofing practice.",
    tint: "#ece7df",
    letter: "R",
    seoTitle: "Citium Roofing Website Design Case Study | USSCALLISTER",
    seoDescription: "Case study: the website for Citium Roofing Solutions, a Glendale roofing company for repair, replacement, and new roofs. Roofing web design by USSCALLISTER.",
    summary: "Citium Roofing Solutions is a Glendale roofing company that handles roof repair, replacement, and new roofs in Burbank, Pasadena, and nearby cities. The site leads with those services and a free estimate request, in a light, exact design.",
    service: "/web-design-roofing-contractors",
  },
  {
    id: "clean",
    name: "Extreme Quality Clean",
    short: "Extreme Quality Clean",
    cat: "Cleaning",
    year: "2026",
    href: "https://extremequalityclean.com",
    host: "extremequalityclean.com",
    image: "/sites/clean.jpg?v=3",
    detail: "/sites/clean-detail.jpg?v=2",
    note: "Service branding as considered as the rooms it leaves behind.",
    tint: "#e5eee9",
    letter: "E",
    seoTitle: "Extreme Quality Clean Website Case Study | USSCALLISTER",
    seoDescription: "Case study: the website for Extreme Quality Clean, a Sherman Oaks Airbnb turnover and house cleaning company in Los Angeles. Web design by USSCALLISTER.",
    summary: "Extreme Quality Clean handles Airbnb turnovers plus residential and commercial cleaning across Los Angeles from Sherman Oaks. The site is built around the turnover window, check-out at 11 and guest-ready at 3, and the services hosts and homeowners book.",
    service: "/web-design-airbnb-cleaning",
  },
  {
    id: "rarescore",
    name: "RareScore",
    short: "RareScore",
    cat: "Product",
    year: "2026",
    href: "https://myrarescore.com",
    host: "myrarescore.com",
    image: "/sites/rarescore.jpg?v=3",
    detail: "/sites/rarescore-detail.jpg?v=2",
    note: "A product instrument. Exact type, nothing past the mark.",
    tint: "#e6e9ef",
    letter: "S",
    seoTitle: "RareScore Product Website Design Case Study | USSCALLISTER",
    seoDescription: "Case study: RareScore, a web product offering free IQ, personality, rarity, morality, and career tests with instant results. Product design by USSCALLISTER.",
    summary: "RareScore offers free online IQ, personality, rarity, morality, and career-fit tests with instant results and a downloadable report. The site is a product interface first: exact type, clear test flows, and nothing extra on the page.",
    service: "/web-design-ecommerce-brands",
  },
  {
    id: "plumbing",
    name: "My Plumbing Inc",
    short: "My Plumbing Inc",
    cat: "Plumbing",
    year: "2026",
    href: "https://myplumbinginc.com",
    host: "myplumbinginc.com",
    image: "/sites/plumbing.jpg?v=3",
    detail: "/sites/plumbing-detail.jpg?v=2",
    note: "A high-contrast site for a working contractor.",
    tint: "#e6e8ef",
    letter: "P",
    seoTitle: "My Plumbing Inc Contractor Website Design | USSCALLISTER",
    seoDescription: "Case study: the website for My Plumbing Inc, a licensed Los Angeles general contractor building ADUs and remodels in North Hills and the San Fernando Valley.",
    summary: "My Plumbing Inc is a licensed Los Angeles general contractor that builds ADUs, remodels, and plumbing-connected construction in North Hills and across the San Fernando Valley. The site uses a high-contrast design that puts the license, the services, and the service area up front.",
    service: "/web-design-general-contractors",
  },
  {
    id: "rooter",
    name: "Extreme Plumbing & Rooter",
    short: "Extreme Plumbing",
    cat: "Plumbing",
    year: "2026",
    href: "https://rooter-plumber.com",
    host: "rooter-plumber.com",
    image: "/sites/rooter.jpg?v=3",
    detail: "/sites/rooter-detail.jpg?v=2",
    note: "A direct plumbing site, built to be called.",
    tint: "#f3e8e6",
    letter: "X",
    seoTitle: "Extreme Plumbing & Rooter Website Design | USSCALLISTER",
    seoDescription: "Case study: the website for Extreme Plumbing & Rooter, a Los Angeles plumbing and rooter company. Call-first plumber web design and build by USSCALLISTER.",
    summary: "Extreme Plumbing & Rooter provides plumbing and rooter service across Los Angeles, including camera inspections, drain cleaning, sewer repair, and water heaters. The site is direct and built to be called, with the services and the free estimate offer stated plainly.",
    service: "/web-design-plumbing-contractors",
  },
];

export function getProject(id: string) {
  return PROJECTS.find((project) => project.id === id);
}
