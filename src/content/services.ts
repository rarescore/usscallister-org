export type ServiceSection = { h2: string; p?: string[]; list?: string[] };
export type ServiceFaq = { q: string; a: string };
export type Service = {
  path: string;
  label: string;
  blurb: string;
  crumb: string;
  title: string;
  description: string;
  serviceName: string;
  h1: string;
  stand: string;
  intro: string[];
  sections: ServiceSection[];
  projects: string[];
  journal: { slug: string; label: string }[];
  faqs: ServiceFaq[];
};

export const SERVICES: Service[] = [
  {
    path: "/web-design-los-angeles",
    label: "Los Angeles web design",
    blurb: "Custom websites for businesses across Los Angeles.",
    crumb: "Los Angeles",
    title: "Website Design for Los Angeles Businesses | USSCALLISTER",
    description:
      "Custom website design and development for Los Angeles businesses: clinics, contractors, cleaning companies, and brands. See real projects and send a brief.",
    serviceName: "Website design and development for Los Angeles businesses",
    h1: "Website design for Los Angeles businesses.",
    stand: "A clear offer, a considered visual direction, and a website built around what your customers need to do next.",
    intro: [
      "USSCALLISTER is an independent website design and development studio in Los Angeles. For businesses serving Los Angeles and the San Fernando Valley, the work starts with the audience, the offer, and the path to an inquiry.",
    ],
    sections: [
      {
        h2: "What the work covers",
        list: [
          "Content structure and page priorities based on the questions customers ask.",
          "Visual direction, typography, image treatment, and reusable components.",
          "Responsive interfaces, purposeful motion, and inquiry paths that work on a phone.",
          "Search foundations: page topics, titles, metadata, structured data, internal links, and crawlable content.",
        ],
      },
      {
        h2: "Industries we build for",
        list: [
          "[Medical clinic websites](/web-design-medical-clinics), including [Canby Community Clinic](/projects/canby) in Reseda.",
          "[Roofing contractor websites](/web-design-roofing-contractors), including [Citium Roofing](/projects/citium) in Glendale.",
          "[Plumber websites](/web-design-plumbing-contractors), including [Extreme Plumbing & Rooter](/projects/rooter).",
          "[General contractor websites](/web-design-general-contractors), including [My Plumbing Inc](/projects/plumbing) in North Hills.",
          "[Airbnb cleaning websites](/web-design-airbnb-cleaning), including [Extreme Quality Clean](/projects/clean).",
          "[Ecommerce sites for consumer brands](/web-design-ecommerce-brands), including the [Mr. Martin](/projects/mrmartin) store.",
        ],
      },
      {
        h2: "How a project starts",
        p: [
          "We start with the audience and the action the site has to earn: a call, a booking, an order, or a brief. Research comes before layout. Then we plan the pages, write or edit the copy, design the system, and build it. [Send a brief](/contact) to start.",
        ],
      },
      {
        h2: "Cost and a rebuild",
        p: [
          "Read the [website cost note](/journal/what-makes-a-50000-website-worth-it) and [what makes a website look expensive](/journal/why-websites-look-expensive). A new site does not guarantee local rankings; it gives search engines and customers a clearer site to judge.",
        ],
      },
    ],
    projects: ["mrmartin", "canby", "citium", "clean", "rarescore", "plumbing", "rooter"],
    journal: [
      { slug: "what-makes-a-50000-website-worth-it", label: "Is a $50,000 website worth it?" },
      { slug: "psychology-of-memorable-websites", label: "What makes a website memorable" },
    ],
    faqs: [
      {
        q: "Where is USSCALLISTER based?",
        a: "Los Angeles. The studio works with businesses across the city and the San Fernando Valley.",
      },
      {
        q: "Can you promise first-page rankings?",
        a: "No. Nobody can promise a ranking. Each build includes clean titles, metadata, structured data, and internal links, which give search engines clear pages to index.",
      },
    ],
  },
  {
    path: "/web-design-san-fernando-valley",
    label: "San Fernando Valley web design",
    blurb: "Sites for Valley businesses, from Reseda to North Hills.",
    crumb: "San Fernando Valley",
    title: "San Fernando Valley Web Design Studio | USSCALLISTER",
    description:
      "Custom websites for San Fernando Valley businesses in Reseda, Sherman Oaks, North Hills, and beyond. Local search foundations, real projects, no templates.",
    serviceName: "Website design and development for San Fernando Valley businesses",
    h1: "Website design for San Fernando Valley businesses.",
    stand: "Custom websites for clinics, contractors, and service companies in Reseda, Sherman Oaks, North Hills, and the rest of the Valley.",
    intro: [
      "Several of the studio's projects serve the Valley directly. [Canby Community Clinic](/projects/canby) is in Reseda. [Extreme Quality Clean](/projects/clean) works out of Sherman Oaks. [My Plumbing Inc](/projects/plumbing) builds in North Hills and across the San Fernando Valley. Each site is written for the people who search from those neighborhoods.",
    ],
    sections: [
      {
        h2: "What a Valley site needs",
        list: [
          "The service area in plain words: the neighborhoods and cities you cover, written into page copy and metadata.",
          "A phone number and inquiry path that work with one thumb, because most local searches happen on a phone.",
          "Service pages that match how people search, such as a clinic visit, a roof repair, or a drain cleaning.",
          "The same business name, address, and phone on the site and on your Google Business Profile.",
          "Fast pages and your own photos instead of stock imagery.",
        ],
      },
      {
        h2: "How we work",
        p: [
          "Every project starts with a brief: who the customers are, what they search for, and what the site has to earn. From there we plan the pages, write or edit the copy, design the visual system, and build the site. Titles, descriptions, structured data, internal links, and a clean sitemap are part of the build, not an add-on.",
        ],
      },
    ],
    projects: ["canby", "clean", "plumbing"],
    journal: [
      { slug: "web-design-for-plumbing-contractors-san-fernando-valley", label: "Plumber website design in the San Fernando Valley" },
    ],
    faqs: [
      {
        q: "Do you work only in the San Fernando Valley?",
        a: "No. The studio is based in Los Angeles and works with businesses across the city and the Valley. Several current projects are Valley businesses.",
      },
      {
        q: "Will a new website put us at the top of Google?",
        a: "No studio can promise that. A well-built site gives search engines clear pages to index. Reviews, links, and your Google Business Profile matter too.",
      },
    ],
  },
  {
    path: "/web-design-medical-clinics",
    label: "Medical clinic websites",
    blurb: "Clear services, hours, and contact paths for patients.",
    crumb: "Medical clinics",
    title: "Medical Clinic Website Design Los Angeles | USSCALLISTER",
    description:
      "Website design for medical clinics in Los Angeles: plain-language service pages, hours and location, accessible forms. See the Canby Community Clinic site.",
    serviceName: "Website design and development for medical clinics",
    h1: "Website design for medical clinics.",
    stand: "A clinic site that answers patient questions before they call, works on any phone, and makes the next step obvious.",
    intro: [
      "Patients look up a clinic with practical questions: where it is, what it treats, when it is open, and how to make an appointment. A clinic website should answer those in plain language near the top of each page.",
    ],
    sections: [
      {
        h2: "What the work covers",
        list: [
          "Service pages for checkups, screenings, and follow-up care, written in plain language.",
          "Address, hours, and phone placed where a patient on a phone finds them first.",
          "Appointment and contact paths with only the fields a front desk needs.",
          "Accessible structure: readable type, real headings, image alt text, and keyboard-friendly forms.",
          "Search foundations: local metadata, structured data, internal links, and crawlable content.",
        ],
      },
      {
        h2: "Proof of work",
        p: [
          "[Canby Community Clinic](/projects/canby) at 7601 Canby Ave in Reseda offers checkups, screenings, and follow-up care. Its site puts the address, the services, and the way to reach the clinic up front, in a calm visual system that suits a neighborhood clinic.",
        ],
      },
      {
        h2: "Accuracy comes first",
        p: [
          "Clinic copy has to be correct. We write from what the clinic actually offers, avoid promises about outcomes, and never publish testimonials a patient did not give.",
        ],
      },
    ],
    projects: ["canby"],
    journal: [{ slug: "web-design-for-medical-clinics-los-angeles", label: "Web design for medical clinics in Los Angeles" }],
    faqs: [
      {
        q: "Can the site work with our booking tool or patient portal?",
        a: "Yes. The site can link to the booking or portal system you already use, so patients reach it from every page.",
      },
      {
        q: "What should a clinic homepage show first?",
        a: "Location, hours, phone, and the main services. Those are the questions most patients arrive with.",
      },
    ],
  },
  {
    path: "/web-design-roofing-contractors",
    label: "Roofing contractor websites",
    blurb: "Service pages, real job photos, and estimate requests.",
    crumb: "Roofing contractors",
    title: "Roofing Contractor Website Design Los Angeles | USSCALLISTER",
    description:
      "Website design for roofing contractors in Los Angeles: service pages for repair and replacement, real job photos, and simple estimate forms. See Citium Roofing.",
    serviceName: "Website design and development for roofing contractors",
    h1: "Website design for roofing contractors.",
    stand: "A roofing site that shows real work, explains each service, and makes requesting an estimate easy from a phone.",
    intro: [
      "Homeowners usually look for a roofer after a leak, a failed inspection, or a quote they don't trust. They want to know three things fast: whether you do this kind of roof, whether you work in their city, and how to get someone out to look. A roofing site should answer all three on the first screen.",
    ],
    sections: [
      {
        h2: "What the work covers",
        list: [
          "Separate pages for repair, replacement, and new roofs, each written for the search behind it.",
          "City pages only where you actually work, with copy specific to that area.",
          "Photos from your own jobs, compressed so they load on a phone.",
          "A short estimate form: name, phone, address, and what is wrong with the roof.",
          "Phone and estimate buttons visible on every page.",
        ],
      },
      {
        h2: "Proof of work",
        p: [
          "[Citium Roofing Solutions](/projects/citium) is a Glendale roofing company that handles roof repair, replacement, and new roofs in Burbank, Pasadena, and nearby cities. Its site leads with those services and a free estimate request.",
        ],
      },
      {
        h2: "Templates versus a custom build",
        p: [
          "Many roofing sites run on the same few themes, with the same stock photos and the same copy. A custom build gives you pages written for your services and your cities, faster pages, and a look that belongs to your company.",
        ],
      },
    ],
    projects: ["citium"],
    journal: [{ slug: "web-design-for-roofing-contractors-los-angeles", label: "Roofing website design in Los Angeles" }],
    faqs: [
      {
        q: "Should every city we serve get its own page?",
        a: "Only cities you actually serve, and only with copy written for that city. Pages that just swap the city name do little for search.",
      },
      {
        q: "Do we need professional photos?",
        a: "Clear photos from your own jobs work better than stock images. Before and after shots of real roofs show homeowners what you do.",
      },
    ],
  },
  {
    path: "/web-design-plumbing-contractors",
    label: "Plumber websites",
    blurb: "Call-first sites for plumbing and rooter companies.",
    crumb: "Plumbing contractors",
    title: "Plumber Website Design in Los Angeles | USSCALLISTER",
    description:
      "Website design for plumbers in Los Angeles and the San Fernando Valley: tap-to-call layouts, service pages, and service areas. See Extreme Plumbing & Rooter.",
    serviceName: "Website design and development for plumbing contractors",
    h1: "Website design for plumbing contractors.",
    stand: "A site where the call button is the first thing a homeowner with a leak sees, not something buried under three menus.",
    intro: [
      "Plumbing searches are urgent. Someone looking for a plumber at night with water on the floor is choosing, not browsing. The site has to show the phone number, the services, and the area you cover without making them scroll, and it has to load on a weak mobile signal.",
    ],
    sections: [
      {
        h2: "What the work covers",
        list: [
          "Tap-to-call placement above the fold on every page.",
          "Service pages for drain cleaning, sewer repair, water heaters, and camera inspections, each mapped to its own search.",
          "The service area in plain words, so a visitor knows right away whether you cover them.",
          "License number and hours where homeowners look for them.",
          "Fast pages with no pop-ups between the visitor and the phone number.",
        ],
      },
      {
        h2: "Proof of work",
        p: [
          "[Extreme Plumbing & Rooter](/projects/rooter) provides plumbing and rooter service across Los Angeles, including camera inspections, drain cleaning, sewer repair, and water heaters. Its site is direct and built to be called. [My Plumbing Inc](/projects/plumbing), a licensed general contractor in North Hills, shows the construction side of the trade.",
        ],
      },
    ],
    projects: ["rooter", "plumbing"],
    journal: [
      { slug: "web-design-for-plumbing-contractors-san-fernando-valley", label: "Plumber website design in the San Fernando Valley" },
    ],
    faqs: [
      {
        q: "Should our license number be on the website?",
        a: "Yes. California requires licensed contractors to include their license number in advertising, and homeowners often check it before they call.",
      },
      {
        q: "Do we need a page for each service?",
        a: "For your main services, yes. A page about water heater repair answers that search better than a single list of everything you do.",
      },
    ],
  },
  {
    path: "/web-design-general-contractors",
    label: "General contractor websites",
    blurb: "ADU, remodel, and construction sites that earn the consult.",
    crumb: "General contractors",
    title: "General Contractor Website Design Los Angeles | USSCALLISTER",
    description:
      "Website design for general contractors in Los Angeles: project-type pages for ADUs and remodels, real job photos, license details, and a clear consult request.",
    serviceName: "Website design and development for general contractors",
    h1: "Website design for general contractors.",
    stand: "A contractor site that explains what you build, shows the work, and gives homeowners a clear way to start a project.",
    intro: [
      "People hiring a general contractor are planning a large project: an ADU, a remodel, an addition. They research for weeks, compare builders, and check licenses. A contractor website has to hold up under that kind of reading.",
    ],
    sections: [
      {
        h2: "What the work covers",
        list: [
          "Pages for each project type you take on, such as ADUs, kitchen and bath remodels, and additions.",
          "Photos of your own projects, with the scope and the neighborhood where it helps.",
          "License and insurance details shown plainly.",
          "A consultation form that asks for project type, address, and timing, and nothing more.",
          "Service-area copy that names the cities and neighborhoods you build in.",
        ],
      },
      {
        h2: "Proof of work",
        p: [
          "[My Plumbing Inc](/projects/plumbing) is a licensed general contractor in North Hills that builds ADUs, remodels, and plumbing-connected construction across Los Angeles and the San Fernando Valley. Its site uses a high-contrast design and puts the license, the services, and the service area up front.",
        ],
      },
    ],
    projects: ["plumbing"],
    journal: [{ slug: "what-makes-a-50000-website-worth-it", label: "Is a $50,000 website worth it?" }],
    faqs: [
      {
        q: "What should a contractor website show first?",
        a: "What you build, where you build it, and how to reach you. License details and recent projects come next, because homeowners check those before they call.",
      },
      {
        q: "Is a gallery enough, or do we need written pages?",
        a: "Both. Photos show the quality of the work; written pages for each project type are what search engines can read and rank.",
      },
    ],
  },
  {
    path: "/web-design-airbnb-cleaning",
    label: "Airbnb cleaning websites",
    blurb: "Turnover and home cleaning sites hosts can book from.",
    crumb: "Airbnb cleaning",
    title: "Airbnb Cleaning Website Design Los Angeles | USSCALLISTER",
    description:
      "Website design for Airbnb turnover and house cleaning companies in Los Angeles: clear services, service areas, and booking paths. See Extreme Quality Clean.",
    serviceName: "Website design and development for Airbnb and house cleaning companies",
    h1: "Website design for Airbnb cleaning services.",
    stand: "A site that shows hosts you can turn a unit around between check-out and check-in, and makes booking a cleaning simple.",
    intro: [
      "Short-term rental hosts hire cleaners on trust and timing. They want to know you cover their area, that you can work inside a same-day turnover window, and how to book. The site has to answer those quickly, with real photos of real work.",
    ],
    sections: [
      {
        h2: "What the work covers",
        list: [
          "Separate pages for Airbnb turnovers, residential cleaning, and commercial cleaning.",
          "A plain list of what a turnover includes, so hosts know what they are booking.",
          "The neighborhoods and cities you cover, written into the copy.",
          "A short booking or contact path that works from a phone.",
          "Your own photos of finished rooms instead of stock images.",
        ],
      },
      {
        h2: "Proof of work",
        p: [
          "[Extreme Quality Clean](/projects/clean) is a Sherman Oaks company that handles Airbnb turnovers plus residential and commercial cleaning across Los Angeles. Its site is built around the turnover window: check-out at 11, guest-ready at 3.",
        ],
      },
    ],
    projects: ["clean"],
    journal: [{ slug: "web-design-for-airbnb-cleaning-los-angeles", label: "Cleaning company website design guide" }],
    faqs: [
      {
        q: "Do hosts and homeowners need separate pages?",
        a: "Usually, yes. A host cares about turnover timing, linens, and restocking. A homeowner cares about a regular schedule and trust in the home. Separate pages answer each one.",
      },
      {
        q: "What makes hosts trust a cleaning company online?",
        a: "Real photos, a clear list of what is included, the areas you cover, and a fast way to reach a person.",
      },
    ],
  },
  {
    path: "/web-design-ecommerce-brands",
    label: "Ecommerce for consumer brands",
    blurb: "Product stores where the brand and the path to buy are clear.",
    crumb: "Ecommerce brands",
    title: "Ecommerce Website Design for Consumer Brands | USSCALLISTER",
    description:
      "Ecommerce website design for consumer brands: product pages with varieties and sizes, photography, and a short path to checkout. See the Mr. Martin store.",
    serviceName: "Ecommerce website design and development for consumer brands",
    h1: "Ecommerce website design for consumer brands.",
    stand: "A product site where the brand, the product details, and the path to buy are clear on the first visit.",
    intro: [
      "A direct-to-consumer site does the job of the shelf, the packaging, and the salesperson at once. Shoppers want to see the product up close, understand the varieties and sizes, check ingredients and certifications, and buy without friction.",
    ],
    sections: [
      {
        h2: "What the work covers",
        list: [
          "Product pages that state variety, size, ingredients, and certifications plainly.",
          "Photography and layout that make the product look the way it does in the hand.",
          "A short path from product page to cart to checkout.",
          "Product structured data, clean titles, and fast mobile pages.",
          "Copy that sounds like the brand, not like a marketplace listing.",
        ],
      },
      {
        h2: "Proof of work",
        p: [
          "[Mr. Martin](/projects/mrmartin) sells premium non-GMO roasted in-shell sunflower seeds in salted, unsalted, jumbo, Alpine, and seasoned varieties, plus pumpkin seeds. The mrmartin.com store presents the range in single bags and multi-packs under one premium brand system.",
          "For a web product rather than a physical one, see [RareScore](/projects/rarescore), a set of free online tests.",
        ],
      },
    ],
    projects: ["mrmartin", "rarescore"],
    journal: [
      { slug: "why-websites-look-expensive", label: "What makes a website look expensive" },
      { slug: "psychology-of-memorable-websites", label: "What makes a website memorable" },
    ],
    faqs: [
      {
        q: "Which ecommerce platform do you build on?",
        a: "We choose after the brief, based on the size of the catalog, how you take payment, and who will update the store.",
      },
      {
        q: "What matters most on a product page?",
        a: "Clear photos, the exact variety and size, ingredients or materials, and a visible way to add it to the cart.",
      },
    ],
  },
];

export function getService(path: string): Service {
  const service = SERVICES.find((item) => item.path === path);
  if (!service) throw new Error("Unknown service " + path);
  return service;
}
