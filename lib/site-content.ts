/** Shared content — first-launch studio, personal project portfolio. */

export const SITE = {
  name: "Vgen Studio",
  domain: "https://vgen.studio",
  email: "support@vgen.studio",
  whatsapp: "918421012788",
  whatsappDisplay: "+91 84210 12788",
  location: "Goa, India",
  youtube: "https://youtube.com/@vgenstudio",
  social: {
    linkedin: "#", // add company LinkedIn URL when ready
    instagram: "#", // add Instagram URL when ready
    x: "#", // add X URL when ready
  },
  tagline: "Web · AI Automation · Content",
  definition:
    "Vgen is a newly launched digital production studio in Goa, India. We specialize in web development, AI agent automation, and content creation—and we’re opening for our first client partnerships.",
  launchNote:
    "This is our studio launch. The projects you see are personal builds from our team—proof of craft while we take on our first clients.",
} as const;

export type ServiceSlug = "web" | "ai" | "content";

export const SERVICES: Record<
  ServiceSlug,
  {
    slug: ServiceSlug;
    title: string;
    shortTitle: string;
    href: string;
    eyebrow: string;
    description: string;
    metaDescription: string;
    keywords: string[];
    pillars: { title: string; body: string }[];
    outcomes: string[];
    process: { step: string; title: string; body: string }[];
    faqs: { q: string; a: string }[];
    color: string;
  }
> = {
  web: {
    slug: "web",
    title: "Web Development in Goa",
    shortTitle: "Web Development",
    href: "/services/web",
    eyebrow: "01 · Web",
    description:
      "We design and ship high-performance websites and web apps with modern stacks—Next.js, React, and conversion-focused design—so startups and brands can launch clean, fast products.",
    metaDescription:
      "Vgen web development in Goa, India. Next.js and React builds for startups and brands—performance and SEO-first. Newly launched studio.",
    keywords: [
      "web development agency Goa",
      "Next.js development agency",
      "React agency India",
    ],
    color: "#06b6d4",
    pillars: [
      {
        title: "Performance-first builds",
        body: "Core Web Vitals, lean bundles, and production-ready architecture—not template bloat.",
      },
      {
        title: "SEO-ready structure",
        body: "Semantic HTML, metadata, and crawlable content so marketing can grow with the product.",
      },
      {
        title: "Design that converts",
        body: "Interfaces that feel premium and guide users to clear actions—contact, book, buy.",
      },
    ],
    outcomes: [
      "Marketing sites & product landing pages",
      "Next.js / React web applications",
      "Design systems & component libraries",
      "Performance & technical SEO improvements",
    ],
    process: [
      {
        step: "01",
        title: "Discover",
        body: "Goals, audience, stack constraints, and what success looks like.",
      },
      {
        step: "02",
        title: "Design & architecture",
        body: "UX flows, visual direction, and a technical plan that can scale.",
      },
      {
        step: "03",
        title: "Build & ship",
        body: "Iterative delivery with QA, analytics hooks, and a launch checklist.",
      },
      {
        step: "04",
        title: "Optimize",
        body: "Measure, refine Core Web Vitals, and improve conversion over time.",
      },
    ],
    faqs: [
      {
        q: "Are you taking clients yet?",
        a: "Yes—we’re a newly launched studio in Goa and actively looking for our first partners. Personal portfolio work shows how we build.",
      },
      {
        q: "What stack do you use?",
        a: "We specialize in Next.js and React for modern product and marketing surfaces. We match the stack to your goals and timeline.",
      },
      {
        q: "Can you improve an existing site?",
        a: "Yes—performance audits, SEO foundations, redesigns, and re-platforms are all on the table.",
      },
    ],
  },
  ai: {
    slug: "ai",
    title: "AI Agent Automation",
    shortTitle: "AI Agent Automation",
    href: "/services/ai",
    eyebrow: "02 · AI",
    description:
      "We design AI agents and automation workflows that cut busywork, connect your tools, and turn operations into reliable systems—not one-off demos.",
    metaDescription:
      "AI agent automation from Vgen in Goa, India. Custom LLM workflows and process automation for startups. Newly launched studio.",
    keywords: [
      "AI automation agency India",
      "AI agent services",
      "LLM automation agency",
    ],
    color: "#ef4444",
    pillars: [
      {
        title: "Agents that ship",
        body: "Production workflows with clear handoffs, logging, and human-in-the-loop where it matters.",
      },
      {
        title: "Tool integration",
        body: "Connect CRMs, inboxes, docs, and internal APIs so agents act inside your real stack.",
      },
      {
        title: "Safe by design",
        body: "Guardrails, scoped permissions, and failure modes you can actually operate.",
      },
    ],
    outcomes: [
      "Customer support & intake agents",
      "Internal ops copilots",
      "Lead qualification & routing",
      "Document / research automation",
      "Custom tool-using agents",
    ],
    process: [
      {
        step: "01",
        title: "Map the workflow",
        body: "Identify high-ROI tasks, data sources, and risk boundaries.",
      },
      {
        step: "02",
        title: "Prototype",
        body: "A thin agent loop with real tools and measurable success criteria.",
      },
      {
        step: "03",
        title: "Harden",
        body: "Edge cases, monitoring, and handoff so your team can run it.",
      },
      {
        step: "04",
        title: "Scale",
        body: "Expand coverage and iterate on quality as usage grows.",
      },
    ],
    faqs: [
      {
        q: "Is this just a ChatGPT wrapper?",
        a: "No. We build agent systems with tools, boundaries, and operational reliability—not only a chat UI.",
      },
      {
        q: "Do we need our own model accounts?",
        a: "We can work with your preferred providers and help you choose a cost-efficient setup.",
      },
      {
        q: "How do we start?",
        a: `Message us on WhatsApp or email ${SITE.email} with one process you want automated.`,
      },
    ],
  },
  content: {
    slug: "content",
    title: "Content Creation",
    shortTitle: "Content Creation",
    href: "/services/content",
    eyebrow: "03 · Content",
    description:
      "We produce brand films, social ads, and visual storytelling with premium craft—built to earn attention and turn it into trust.",
    metaDescription:
      "Content creation with Vgen in Goa—ads, brand films, and campaign creatives. Newly launched studio with personal production work in the portfolio.",
    keywords: [
      "content creation agency",
      "brand video production India",
      "digital content agency Goa",
    ],
    color: "#22c55e",
    pillars: [
      {
        title: "Story first",
        body: "Clear narrative and positioning before polish—so creative work sells, not just looks good.",
      },
      {
        title: "Production quality",
        body: "Ads, reels, and campaign assets with polish that matches ambitious brands.",
      },
      {
        title: "Channel-aware",
        body: "Formats and cuts tailored for web, social, and paid placements.",
      },
    ],
    outcomes: [
      "Brand films & launch videos",
      "Product ads & social cuts",
      "Campaign concepts & scripts",
      "Visual identity support for digital",
    ],
    process: [
      {
        step: "01",
        title: "Brief",
        body: "Audience, offer, tone, and distribution plan.",
      },
      {
        step: "02",
        title: "Concept",
        body: "Creative directions, scripts, and shot planning.",
      },
      {
        step: "03",
        title: "Produce",
        body: "Shoot / design / edit with clear review checkpoints.",
      },
      {
        step: "04",
        title: "Deliver",
        body: "Platform-ready exports and simple usage guidance.",
      },
    ],
    faqs: [
      {
        q: "Is the portfolio client work?",
        a: "Not yet. Content pieces on our site are personal production projects that show how we work. Client work will appear as we ship real engagements.",
      },
      {
        q: "Can content pair with a web build?",
        a: "Yes—launch pages plus campaign films are a strong combo for go-to-market.",
      },
      {
        q: "Where do I watch the films?",
        a: "Browse /work — personal production pieces embed from YouTube, with titles and project notes on each case study.",
      },
    ],
  },
};

export type CaseStudy = {
  slug: string;
  title: string;
  /** Always personal for launch portfolio */
  projectType: "Personal project";
  category: "web" | "content" | "ai";
  summary: string;
  challenge: string;
  solution: string;
  /** Skills / outcomes demonstrated — not client KPIs */
  highlights: string[];
  stack: string[];
  youtubeId: string | null;
  liveUrl: string | null;
  year: string;
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "sony-earphones",
    title: "Sony Earphones",
    projectType: "Personal project",
    category: "web",
    summary:
      "A personal product-marketing web experience exploring premium industrial design, scroll storytelling, and high-impact UI for consumer audio.",
    challenge:
      "How do you present a product with presence—materials, form, and desire—without a heavy CMS or bloated template? The goal was a fast, cinematic product page that feels flagship-grade in the browser.",
    solution:
      "Built a custom Next.js experience with strong visual hierarchy, motion, and focused product narrative. Emphasis on performance, immersion, and a conversion-oriented structure brands can reuse as a pattern.",
    highlights: [
      "Personal build — not a client commission",
      "Product storytelling + interactive presentation",
      "Live demo available for review",
    ],
    stack: ["Next.js", "React", "Modern CSS / motion"],
    youtubeId: "bqM2tFsPUBc",
    liveUrl: "https://sony-headphone-ochre.vercel.app/",
    year: "2025",
  },
  {
    slug: "military-project",
    title: "Military Project",
    projectType: "Personal project",
    category: "web",
    summary:
      "A personal digital product concept focused on clarity, structure, and operational polish for dense information and mission-style UI.",
    challenge:
      "Dense domains need interfaces that reduce cognitive load—clear hierarchy, disciplined typography, and navigation that still feels modern.",
    solution:
      "Implemented a focused web application surface in Next.js with structured content areas and a visual system tuned for seriousness and legibility.",
    highlights: [
      "Personal build — product/UI exploration",
      "Information architecture practice for complex content",
      "Live demo available for review",
    ],
    stack: ["Next.js", "React"],
    youtubeId: "rCx5wnBtZFQ",
    liveUrl: "https://military-project.vercel.app/",
    year: "2025",
  },
  {
    slug: "dam-good-fish",
    title: "Fish Brand",
    projectType: "Personal project",
    category: "content",
    summary:
      "Personal short-form ad practice exploring appetite, product energy, and scroll-stopping cuts for food and lifestyle campaigns.",
    challenge:
      "Food content has to stop the scroll in seconds—strong hook, appetite cues, and a clear brand feeling.",
    solution:
      "Produced a concept-led short as personal production work: hook, product, and recall for social-style delivery.",
    highlights: [
      "Personal production — not a client campaign",
      "Short-form social cut",
      "Watch on YouTube",
    ],
    stack: ["Video production", "Edit / grade"],
    youtubeId: "wME7FUtewrg",
    liveUrl: null,
    year: "2025",
  },
  {
    slug: "sock-street-showdown",
    title: "Sock Brand ShowDown",
    projectType: "Personal project",
    category: "content",
    summary:
      "Personal lifestyle product short exploring brand personality, product close-ups, and competitive energy for Sock Company.",
    challenge:
      "Lifestyle product ads need personality without losing product clarity—especially in short-form social formats.",
    solution:
      "Shot and edited a showdown-style short as personal practice: tone, product focus, and platform-ready pacing.",
    highlights: [
      "Personal production — campaign-style practice",
      "Short-form social cut",
      "Watch on YouTube",
    ],
    stack: ["Video production", "Edit / grade"],
    youtubeId: "1KNRna0HNfY",
    liveUrl: null,
    year: "2025",
  },
  {
    slug: "sock-street-sports",
    title: "Sock Brand Sports",
    projectType: "Personal project",
    category: "content",
    summary:
      "Personal sports-toned product short for Sock Company —motion, energy, and product clarity in a compact social cut.",
    challenge:
      "Sports lifestyle spots need kinetic pacing while still selling the product in a few seconds.",
    solution:
      "Edited a sports-forward short as personal practice: rhythm, product focus, and platform-ready delivery.",
    highlights: [
      "Personal production — sports lifestyle practice",
      "Short-form social cut",
      "Watch on YouTube",
    ],
    stack: ["Video production", "Edit / grade"],
    youtubeId: "Q0TbUa2ioRY",
    liveUrl: null,
    year: "2025",
  },
  {
    slug: "walnut-journey",
    title: "Walnut Journey",
    projectType: "Personal project",
    category: "content",
    summary:
      "A personal cinematic brand-journey short exploring slower storytelling, atmosphere, and emotional pacing for premium narratives.",
    challenge:
      "Not every film should feel like a hard sell. Some stories need space—rhythm, imagery, and a journey arc that builds feeling before the ask.",
    solution:
      "Crafted a personal film experiment focused on mood, sequencing, and polish suitable for brand films and launch films.",
    highlights: [
      "Personal production — brand-film craft study",
      "Short-form social cut",
      "Watch on YouTube",
    ],
    stack: ["Video production", "Edit / grade / sound"],
    youtubeId: "kvsfyhB-Nzg",
    liveUrl: null,
    year: "2025",
  },
];

export type TeamMember = {
  id: string;
  name: string;
  role: string;
  desc: string;
  image: string;
  social: { instagram?: string; linkedin?: string };
};

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "jared",
    name: "Jared Furtado",
    role: "Founder & SEO GEO Strategist",
    desc: "Building the studio, partnerships, and the first client relationships as Vgen launches.",
    image: "/Jared1.webp",
    social: { linkedin: "https://www.linkedin.com/in/jared-furtado/" },
  },
  {
    id: "piyush",
    name: "Piyush Prajapat",
    role: "Co-Founder & Content Designer",
    desc: "Bridging creative storytelling with high-impact sales strategies.",
    image: "/Piyush.webp",
    social: {
      instagram: "https://www.instagram.com/piyush.ing19/",
      linkedin: "https://www.linkedin.com/in/piyush-prajapat/",
    },
  },
  {
    id: "noah",
    name: "Noah Menezes",
    role: "Automation Expert & Developer",
    desc: "Architecting high-performance applications and writing pristine, robust code.",
    image: "/Noah.webp",
    social: {
      instagram: "https://www.instagram.com/noah_menezes09/",
      linkedin: "https://www.linkedin.com/in/noah-menezes-26066a351/",
    },
  },
  {
    id: "vibhu",
    name: "Vibhu Porobo",
    role: "Developer",
    desc: "Driving organic growth, search visibility, and strategic content optimization.",
    image: "/Vibhu.webp",
    social: {
      instagram: "https://www.instagram.com/vibhuporobo/",
      linkedin: "https://www.linkedin.com/in/vibhu-porobo-a26521338/",
    },
  },
  {
    id: "karrtikeya",
    name: "Gangavarapu Kaarthikeya",
    role: "Developer",
    desc: "Designing scalable, secure, and cost-effective digital architectures.",
    image: "/Kaarthikeya.webp",
    social: {
      instagram: "https://www.instagram.com/kaarthikeya_450/",
      linkedin:
        "https://www.linkedin.com/in/gangavarapu-kaarthikeya-836790324/",
    },
  },
];

/** @deprecated use TEAM_MEMBERS */
export const TEAM = TEAM_MEMBERS.map((m) => ({
  name: m.name,
  role: m.role,
  bio: m.desc,
  image: m.image,
  linkedin: m.social.linkedin,
}));

export const GLOBAL_FAQS = [
  {
    q: "What is Vgen?",
    a: "Vgen is a newly launched digital production studio in Goa specializing in web development, AI agent automation, and content creation.",
  },
  {
    q: "Do you have client case studies yet?",
    a: "Not yet. We are launching for the first time. The portfolio shows personal projects from our team so you can evaluate craft and approach. Client work will be published as we ship real engagements.",
  },
  {
    q: "Where is Vgen based?",
    a: "Goa, India. We work remotely with partners across India and worldwide.",
  },
  {
    q: "How do I start a project?",
    a: `Message us on WhatsApp at ${SITE.whatsappDisplay} or email ${SITE.email}. We’re actively taking on first clients.`,
  },
  {
    q: "How do you price work?",
    a: "Scopes are quoted per project after a short discovery chat—fixed packages will be published later. Tell us goals, timeline, and budget range and we’ll propose a clear path.",
  },
];

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
] as const;

export const AGENCY_PILLARS = [
  {
    num: "01",
    title: "Web Development",
    content:
      "We believe in building digital architectures that are blazing fast, accessible, and designed to convert.",
    color: "#06b6d4",
    href: "/services/web",
  },
  {
    num: "02",
    title: "AI Agent Automation",
    content:
      "Deploying intelligent systems, LLMs, and custom automation workflows to enhance operations.",
    color: "#ef4444",
    href: "/services/ai",
  },
  {
    num: "03",
    title: "Content Creation",
    content:
      "Crafting compelling narratives and high-quality visuals to elevate your brand identity.",
    color: "#22c55e",
    href: "/services/content",
  },
] as const;
