import type { WorkProject } from "@/types/work";

export const workProjects: WorkProject[] = [
  {
    "id": "teloscart",
    "title": "Telos Cart — Next-Gen Digital & Retail E-Commerce Ecosystem",
    "client": "Telos Digital (In-House Flagship Product)",
    "category": "E-Commerce & Marketplaces",
    "year": "2026",
    "tagline": "Modern high-speed retail marketplace with automated COD logistics, real-time catalog indexing, and sub-second checkout across 64 districts",
    "summary": "Conceived, architected, and operated in-house by Telos Digital as our flagship commerce product. Telos Cart combines low-latency product indexing, verified multi-vendor fulfillment, instant search, and automated Cash-on-Delivery routing across Bangladesh.",
    "architectureHighlight": "Full-stack Next.js App Router · Real-time Cart Hydration · Edge-optimized Image Delivery",
    "challenge": "Fragmented logistics across nationwide districts, high mobile bounce rates on unoptimized networks, and complex inventory synchronizations across varied merchant categories.",
    "solution": "Built a lightning-fast commerce platform utilizing Next.js, Framer Motion, dynamic catalog indexing, zero-friction COD checkout pipelines, and mobile-first micro-interactions.",
    "liveUrl": "https://www.teloscart.website/",
    "image": "/assets/images/teloscart_mockup.jpg",
    "metrics": [
      {
        "label": "District Coverage",
        "value": "64 Districts"
      },
      {
        "label": "Catalog Speed",
        "value": "<140ms"
      },
      {
        "label": "Mobile PageScore",
        "value": "99/100"
      },
      {
        "label": "Product Architecture",
        "value": "In-House"
      }
    ],
    "techStack": [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Vercel Edge"
    ],
    "deliverables": [
      "Flagship Web Platform",
      "Nationwide COD Funnel",
      "Interactive Category Navigation",
      "Dynamic Cart & Wishlist"
    ],
    "status": "Live Production",
    "inHouseProduct": true
  },
  {
    "id": "hawkeri",
    "title": "Hawkeri — Hyperlocal Multi-Vendor Commerce Ecosystem",
    "client": "Hawkeri Bangladesh",
    "category": "E-Commerce & Marketplaces",
    "year": "2026",
    "tagline": "Real-time inventory sync, COD logistics telemetry, and sub-second checkout across Bangladesh",
    "summary": "Engineered an end-to-end multi-vendor marketplace tailored for Bangladesh's dynamic retail fabric, combining low-latency product indexing, Cash-on-Delivery fulfillment tracking, and bilingual search.",
    "architectureHighlight": "Edge cached product search · Real-time order dispatch · Optimistic cart state",
    "challenge": "High mobile traffic with volatile cellular connectivity, complex district courier logistics, and concurrent vendor catalog updates causing inventory race conditions.",
    "solution": "Built a high-performance Next.js storefront backed by edge data caching, local-first cart persistence, and microservice order processing with automated courier routing.",
    "liveUrl": "https://www.hawkeri.com/",
    "image": "/assets/images/hawkeri_mockup.jpg",
    "metrics": [
      {
        "label": "Search Latency",
        "value": "<120ms"
      },
      {
        "label": "SKU Concurrency",
        "value": "50k+ Live"
      },
      {
        "label": "Checkout Drop-off",
        "value": "-38%"
      },
      {
        "label": "Mobile PageScore",
        "value": "98/100"
      }
    ],
    "techStack": [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Redis",
      "PostgreSQL"
    ],
    "deliverables": [
      "Storefront Web App",
      "Vendor Portal",
      "Order Dispatch Pipeline",
      "Courier API Sync"
    ],
    "status": "Live Production"
  },
  {
    "id": "andgatebos",
    "title": "AndgateBOS — Cloud SME Business Operating System & POS",
    "client": "Andgate Technologies",
    "category": "Enterprise SaaS & POS",
    "year": "2026",
    "tagline": "All-in-one business OS covering offline-capable POS billing, inventory, cash closing, and bKash/Nagad payments",
    "summary": "Engineered a robust business operating system for retail SMEs in Bangladesh, unifying POS checkout, multi-branch stock reconciliation, double-entry bookkeeping, and automated digital wallet reconciliation.",
    "architectureHighlight": "Offline POS synchronization · Sub-100ms receipt generation · bKash/Nagad MFS gateway",
    "challenge": "SMEs face frequent cellular dropouts, fragmented manual ledger books (khata), and payment reconciliation discrepancies across cash and mobile financial services.",
    "solution": "Built a resilient Next.js Progressive Web App with IndexedDB offline-first sales caching, automatic background ledger synchronization, and real-time BI analytics.",
    "liveUrl": "https://www.andgatebos.com/",
    "image": "/assets/images/andgatebos_mockup.jpg",
    "metrics": [
      {
        "label": "Active Stores",
        "value": "100+"
      },
      {
        "label": "Sales Processed",
        "value": "৳1M+"
      },
      {
        "label": "Offline Resilience",
        "value": "100%"
      },
      {
        "label": "Uptime SLA",
        "value": "99.9%"
      }
    ],
    "techStack": [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "IndexedDB",
      "Node.js",
      "PostgreSQL"
    ],
    "deliverables": [
      "Cloud POS Terminal",
      "Inventory & Stock Transfer",
      "Owner BI Dashboard",
      "MFS Payment Reconciliation"
    ],
    "status": "Live Production"
  },
  {
    "id": "adskill-consultancy",
    "title": "AdSkill Consultancy — US Immigration & Visa Guidance Platform",
    "client": "AdSkill Consultancy",
    "category": "Growth & Performance SaaS",
    "year": "2025",
    "tagline": "Specialized guidance platform across US visa & Green Card pathways with 98% success rate",
    "summary": "Engineered a high-trust digital intake and consultation scheduling platform for NYC-based US immigration consultancy, featuring automated client triage, 30-min consultation booking, and trust metrics.",
    "challenge": "Complex visa assessment forms and lack of trust proof points caused prospective applicants to abandon inquiries before booking initial consultations.",
    "architectureHighlight": "Frictionless intake funnels · WhatsApp live triage · Zero-CLS editorial layout",
    "solution": "Architected an ultra-fast, data-driven web portal with embedded interactive consultation pipelines, live case success telemetry, and seamless appointment booking.",
    "liveUrl": "https://adskill-consultancy-web.vercel.app/",
    "image": "/assets/images/adskill_mockup.jpg",
    "metrics": [
      {
        "label": "Visas Approved",
        "value": "2.5k+"
      },
      {
        "label": "Success Rate",
        "value": "98%"
      },
      {
        "label": "Happy Clients",
        "value": "5,000+"
      },
      {
        "label": "Consult Intake Rate",
        "value": "+140%"
      }
    ],
    "techStack": [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Vercel Edge"
    ],
    "deliverables": [
      "Consultancy Web App",
      "Intake Pipeline Engine",
      "Case Tracking UI",
      "Appointment Integration"
    ],
    "status": "Live Production"
  },
  {
    "id": "artisane-client",
    "title": "Artisane — Handmade Craft & Atelier Marketplace",
    "client": "Artisane Studio",
    "category": "Luxury Editorial & Brand",
    "year": "2025",
    "tagline": "Curated marketplace for stocked craft kits, jewelry making, metalwork, and atelier supplies",
    "summary": "Designed and deployed a bespoke e-commerce experience for handmade artisanal crafts, stocked tools, craft storage, and creative studio materials.",
    "challenge": "Standard e-commerce frameworks lacked the dark-mode atelier editorial mood while maintaining rapid multi-category search across niche craft inventories.",
    "architectureHighlight": "Atelier mood aesthetics · Real-time voucher engine · Instant search telemetry",
    "solution": "Crafted an immersive dark editorial marketplace with streamlined category filtering, instant voucher application, and responsive checkout flows.",
    "liveUrl": "https://artisane-client.vercel.app/",
    "image": "/assets/images/artisane_mockup.jpg",
    "metrics": [
      {
        "label": "Session Duration",
        "value": "+210%"
      },
      {
        "label": "Catalog Engagement",
        "value": "4.6 min"
      },
      {
        "label": "Voucher Conversion",
        "value": "+34%"
      },
      {
        "label": "Mobile Speed Score",
        "value": "99/100"
      }
    ],
    "techStack": [
      "Next.js",
      "React",
      "Tailwind CSS",
      "Framer Motion",
      "Vercel"
    ],
    "deliverables": [
      "Handmade Marketplace UI",
      "Atelier Lookbook",
      "Voucher Deal Engine",
      "Category Navigation"
    ],
    "status": "Live Production"
  }
];
