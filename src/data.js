export const links = {
  email: 'amfshipl16@gmail.com',
  phone: '+201060558591',
  phoneText: '+20 106 055 8591',
  linkedin: 'https://www.linkedin.com/in/ahmed-shebl-803496257',
  github: 'https://github.com/AhmedShebl16',
}

export const stats = [
  ['3+', 'years shipping production software'],
  ['5', 'companies and teams'],
  ['2', 'languages, EN and AR, in most products'],
  ['AI', 'agents and LLMs in live systems'],
]

export const experience = [
  {
    company: 'Coccarohome', site: 'coccarohome.com', role: 'Full Stack Developer', period: 'Aug 2026 - Present', place: 'Cairo, Egypt',
    image: '/img/coccaro.jpg', tag: 'CH',
    points: [
      'Build and maintain the CRM that runs orders, products, stock, shipping, campaigns and loyalty for a WooCommerce home-goods store.',
      'Shipped AI catalogue enrichment, AI product photos, offline sales tills with barcode scanning, gift cards, bundles and a mobile-first account area.',
      'Built analytics (GA4, Search Console, Meta Ads, Clarity) and an AI Sales Agent that researches leads and drafts outreach for human approval.',
    ],
  },
  {
    company: 'CASTUS Technologies', site: 'castus.ai', role: 'Full Stack Engineer', period: 'Sep 2023 - Present', place: 'Wilmington, DE (Remote)',
    image: '/img/castus.jpg', tag: 'CT',
    points: [
      'Built El Nino Coastal Watch: Django REST backend over 12 live ocean feeds and a React/TypeScript map for 8 California sites.',
      'Rebuilt the Poseidon mission console in React on MapLibre with heat maps, analytics, roles and a demo simulation.',
      'Deployed with GitHub Actions to AWS and Vercel. Led sprints and mentored junior developers.',
    ],
  },
  {
    company: 'Orange Bay Hurghada', site: 'orangebayhurghada.com', role: 'Full Stack Developer', period: 'Mar 2026 - Jul 2026', place: 'Hurghada (Remote)', image: '/img/orangebay.jpg', tag: 'OB',
    points: [
      'Built a full-stack tourism booking system with Django and Next.js.',
      'Architected the backend of Omarine, a booking app for maritime trips and boat rentals.',
    ],
  },
  {
    company: 'Capital Agro', site: 'capitalagroholding.com', role: 'Full Stack Developer', period: 'Jun 2025 - Mar 2026', place: 'Cairo, Egypt', image: '/img/capitalagro.jpg', tag: 'CA',
    points: [
      'Built Tagrah, a B2B/B2C marketplace on Laravel and React with local LLMs (Ollama) for market insights.',
      'Integrated Shopbran ERP, Paymob payments and Foodics POS. Built a recommendation system for a bookstore.',
    ],
  },
  {
    company: 'Novay AI', site: 'novayai.com', role: 'Backend Developer', period: 'Jan 2025 - Jul 2025', place: 'Saudi Arabia', image: '/img/novay.jpg', tag: 'NA',
    points: [
      'Built backend services on OpenAI and Anthropic APIs with PostgreSQL.',
      'Developed posting and analytics engines for five social networks and Celery queues on AWS.',
    ],
  },
]

export const projects = [
  {
    title: 'El Nino Coastal Watch', role: 'Full stack engineer, CASTUS', image: '/img/elnino.jpg', href: 'https://elnino.castus.ai',
    text: 'A live coastal-warning system for 8 California sites. I built the Django REST backend over 12 government and commercial feeds, the React map with ECharts in English and Spanish, reviewer-gated alerts and AI briefings with every number checked against data.',
    stack: ['Django', 'React', 'TypeScript', 'MapLibre', 'AWS'],
  },
  {
    title: 'Coccaro CRM and storefront', role: 'Full stack developer, Coccarohome', image: '/img/coccaro.jpg', href: 'https://www.coccarohome.com',
    text: 'The CRM behind a home-goods store: orders, stock, shipping, loyalty, tills, analytics and AI tools, plus the WooCommerce plugins that power the storefront. I ship features end to end.',
    stack: ['Laravel 12', 'Filament', 'Livewire', 'WooCommerce', 'Redis'],
  },
  {
    title: 'Coccaro Studio', role: 'Developer, Coccarohome', image: '/img/studio.jpg', href: 'https://studio.coccarohome.com', live: true,
    text: 'A portal for interior designers and architects. They upload a villa\'s renders, photos or a design PDF and get a reviewed, priced product list back, with credit plans, phone OTP sign-up, staff review and Paymob payments. Live at studio.coccarohome.com.',
    stack: ['Laravel 12', 'Filament 3', 'MySQL', 'Redis', 'Docker', 'AWS'],
  },
  {
    title: 'AI Sales Agent', role: 'Developer, Coccarohome', tag: 'AI',
    text: 'LLM agents research hotels and businesses, score them and draft outreach that is sent only after a human approves. Includes Apollo lead sourcing under a credit ceiling and extensions that turn LinkedIn and Instagram pages into clean leads.',
    stack: ['Node.js', 'TypeScript', 'BullMQ', 'React 19', 'Bedrock'],
  },
  {
    title: 'Cliniarc', role: 'Solo developer', image: '/img/cliniarc.png', logo: true,
    text: 'Bilingual (English and Arabic RTL) clinic management and online booking: branches, booking stepper, dental chart, patient wallets, payroll with commissions, double-booking protection and role-based admin.',
    stack: ['Laravel 11', 'Filament', 'Tailwind', 'MySQL'],
  },
  {
    title: 'Eg Physio', role: 'Solo developer', image: '/img/egphysio.png', logo: true,
    text: 'A bilingual (Arabic RTL and English) physiotherapy clinic platform: marketing site, slot-based booking and a role-based admin panel.',
    stack: ['Laravel 13', 'Filament 5', 'Livewire 4', 'Tailwind v4'],
  },
  {
    title: 'Naseej (Cairo Class)', role: 'Developer', image: '/img/naseej.jpg', logo: true,
    text: 'A desktop ERP and POS for clothing factories and tailoring shops, built for the Cairo Class fashion store: role-based access, raw-material and product inventory, daily barcode generation with thermal printing, barcode scanning, sales, branches and reports. Works offline and online with Firebase sync.',
    stack: ['Electron', 'JavaScript', 'Firebase Firestore', 'Bootstrap 5'],
  },
  {
    title: 'Tagrah marketplace', role: 'Full stack developer, Capital Agro', tag: 'TG',
    text: 'A B2B and B2C marketplace with local-LLM market insights, an ERP integration, Paymob payments and POS inventory sync.',
    stack: ['Laravel', 'React', 'Ollama', 'Paymob'],
  },
  {
    title: 'Fanshy Eats', role: 'Full stack developer, Capital Agro', image: '/img/fanshyeats.jpg', href: 'https://www.fanshyeats.com', live: true,
    text: 'Online ordering site for the Fanshy sandwich restaurants, in Arabic and English. Delivery or branch pickup, delivery zones and Paymob payments, with Foodics sync for products, combos and branches.',
    stack: ['Laravel', 'Foodics API', 'Paymob'],
  },
  {
    title: 'Osta Rosto', role: 'Full stack developer, Capital Agro', image: '/img/ostarosto.jpg', href: 'https://ostarosto.com', live: true,
    text: 'Online ordering site for the Osta Rosto restaurants: menu, combos, delivery or branch pickup, checkout and payments, branches, careers and an admin panel, synced with Foodics.',
    stack: ['Laravel', 'Foodics API', 'Paymob'],
  },
  {
    title: 'Fanshy CRM', role: 'Full stack developer, Capital Agro', image: '/img/fanshycrm.png', logo: true,
    text: 'Internal system for the Fanshy restaurants, fed by Foodics: customers, orders, menu, tickets and inquiries, surveys and loyal-customer reports, with roles and permissions.',
    stack: ['Laravel 12', 'Blade', 'Tailwind', 'Foodics API'],
  },
  {
    title: 'HR system', role: 'Full stack developer, Capital Agro',
    text: 'Internal HR system: attendance and check-ins, shifts and rosters, leave, mission and work-permit requests, evaluations and KPIs, salary settings and documents, with roles and permissions.',
    stack: ['Laravel', 'Blade', 'MySQL'],
  },
  {
    title: 'IT asset management', role: 'Full stack developer, Capital Agro', image: '/img/itsystem.png', logo: true,
    text: 'Arabic RTL system for the IT asset lifecycle: registry, assignment and handover, maintenance, printable QR labels, reports with Excel and PDF export, audit log, and employee sync from the HR system.',
    stack: ['Laravel 12', 'Bootstrap 5 RTL', 'Spatie permissions'],
  },
  {
    title: 'Jungle Tours CRM', role: 'Freelance developer', image: '/img/junglecrm.jpg', logo: true,
    text: 'A CRM for a Red Sea tourism company: bookings, payments, transport, hotel contracts and accounting in one place.',
    stack: ['Laravel 11', 'Blade', 'Tailwind', 'MySQL'],
  },
  {
    title: 'Wasla', role: 'Freelance developer', image: '/img/wasla.png', logo: true,
    text: 'A multi-tenant e-commerce SaaS where independent businesses launch their own themed storefronts, with an Orchid admin, online payments and cash on delivery, coupons and Bosta shipping.',
    stack: ['Laravel 11', 'Orchid', 'Blade', 'MySQL'],
  },
  {
    title: 'ChatBridge', role: 'Developer, Shena Agency', image: '/img/chatbridge.jpg',
    text: 'A WhatsApp API gateway sold as SaaS. A customer links a number by QR code, gets an API key, then sends and receives messages over REST and webhooks.',
    stack: ['Node.js', 'Baileys', 'BullMQ', 'Redis', 'React'],
  },
  {
    title: 'Mixtape', role: 'Personal project', image: '/img/mixtape.png', logo: true,
    text: 'A local tool that turns a YouTube playlist into a folder of 320 kbps MP3s, with a plain HTML interface and clean cancellation.',
    stack: ['Python', 'FastAPI', 'yt-dlp', 'HTML'],
  },
  {
    title: 'GE Movies', role: 'Graduation project', image: '/img/gemovies.png', logo: true,
    text: 'An AI movie chatbot using ChromaDB vector search, with a Django backend, accounts and viewing statistics.',
    stack: ['Django', 'ChromaDB', 'Python'],
  },
  {
    title: 'EasyOrders Skills', role: 'Author, open source (MIT)', image: '/img/easyorders.jpg', tall: true, href: 'https://github.com/AhmedShebl16/easyorders-skills', linkLabel: 'View on GitHub',
    text: 'An open-source Agent Skill that teaches AI assistants such as Claude Code how to build and run a store on EasyOrders, the Egyptian store builder for cash-on-delivery sellers. It condenses 57 official tutorial videos into 10 reference guides, with Arabic UI labels next to English explanations. Unofficial community project.',
    stack: ['Claude Code', 'SKILL.md', 'AI agents', 'Markdown'],
  },
]

export const skills = {
  Languages: ['Python', 'PHP', 'TypeScript', 'JavaScript', 'Java', 'SQL'],
  Frameworks: ['Laravel', 'Django', 'React', 'Next.js', 'Node.js', 'FastAPI', 'Tailwind CSS', 'Electron'],
  'AI and data': ['AWS Bedrock', 'OpenAI', 'Ollama', 'DeepSeek', 'RAG', 'ChromaDB', 'AI agents'],
  'Cloud and tools': ['AWS', 'Docker', 'GitHub Actions', 'Vercel', 'Redis', 'PostgreSQL', 'Sentry'],
}
