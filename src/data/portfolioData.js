import digitalHeroesImage from '../../images/digitalheroes-preview.png';
import jayabheriImage from '../../images/jayabheri-preview.png';
import shopSphereImage from '../../images/shopsphere-preview.png';
import travelTripImage from '../../images/traveltrip.png';
import streamingPortfolioImage from '../../images/streaming-portfolio-preview.png';

export const email = 'aakashreddy025@gmail.com';
export const emailUrl = `mailto:${email}`;
export const githubUrl = 'https://github.com/aakashreddy-ui';
export const linkedinUrl = 'https://www.linkedin.com/in/aakash-reddy-b048a1223/';
export const whatsappUrl =
  'https://wa.me/916301612731?text=Hi%20Aakash%20Reddy!%20I%20saw%20your%20portfolio.';

// TODO: Place your resume PDF in /public/resume.pdf and set this to '/resume.pdf' to display the Resume link in the hero.
export const resumeUrl = '';

export const navItems = [
  { label: 'Work', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'Stack', href: '#stack' },
  { label: 'Contact', href: '#contact' },
];

export const heroEyebrow = 'Aakash Reddy · Hyderabad';
export const heroHeadline = 'Full\u2011stack developer building fast web apps & clean interfaces.';
export const heroSubtext =
  'Working across React, TypeScript, Node.js, and Express—shipping full-stack platforms, checkout and booking flows, and responsive client sites.';

export const featuredProjects = [
  {
    id: 'digital-heroes',
    index: '01',
    lead: true,
    title: 'Digital Heroes',
    category: 'Full-Stack Web App',
    domain: 'digitalheroes.app',
    viewportBg: '#090d14',
    summary:
      'Full-stack charity prize-draw platform with authenticated member accounts, Stripe membership checkout, and automated 5-score tracking.',
    image: digitalHeroesImage,
    imageAlt: 'Digital Heroes homepage showing subscription charity draw flow and prize pool breakdown',
    problem:
      'Charity prize draws need verified member accounts, accurate score entry, transparent charity splits, and reliable recurring billing in one place.',
    built:
      'Built the full-stack platform with a React and TypeScript frontend connected to Node.js and Express APIs. Added user authentication, Stripe membership payments, 5-score tracking, and interactive charity contribution controls.',
    highlights: [
      'Full-stack React and TypeScript frontend wired to Node.js and Express REST endpoints for accounts and score management.',
      'Authenticated member sessions paired with Stripe subscription checkout and adjustable charity contribution splits.',
      'Latest-5 Stableford score tracking with range and duplicate-date validation to keep draw entries consistent.',
    ],
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'Stripe'],
    liveUrl: 'https://digital-heroes1.netlify.app/',
    // TODO: Replace with exact Digital Heroes GitHub repository URL
    githubUrl: 'https://github.com/aakashreddy-ui?tab=repositories',
  },
  {
    id: 'jayabheri-pinnacle',
    index: '02',
    title: 'Jayabheri — The Pinnacle',
    category: 'Real-Estate Showcase',
    domain: 'jayabheri-pinnacle.in',
    viewportBg: '#0a0c0f',
    summary:
      'Responsive residential showcase for Kokapet towers with fast media delivery, floor-plan layouts, and direct private-tour enquiry.',
    image: jayabheriImage,
    imageAlt: 'Jayabheri — The Pinnacle landing page hero for residences in Kokapet, Hyderabad',
    problem:
      'Property showcase sites frequently lose buyers to heavy photography that stalls on mobile and enquiry forms buried beneath marketing copy.',
    built:
      'Built a responsive residential showcase for the Kokapet, Hyderabad towers with fast-loading media, clear floor-plan and amenity presentation, and a low-friction private-tour enquiry flow.',
    highlights: [
      'Responsive layout engineered for fast loading across high-resolution architectural photography on mobile and desktop.',
      'Structured residence, floor-plan, amenity, and Kokapet location sections built for fast buyer scanning.',
      'Direct private-tour and callback enquiry flows positioned cleanly at key decision points.',
    ],
    stack: ['HTML', 'CSS', 'JavaScript'],
    liveUrl: 'https://jayabheri-the-pinnacle.netlify.app/',
    // TODO: Replace with exact Jayabheri — The Pinnacle GitHub repository URL
    githubUrl: 'https://github.com/aakashreddy-ui?tab=repositories',
  },
  {
    id: 'shopsphere',
    index: '03',
    title: 'ShopSphere',
    category: 'E-Commerce Storefront',
    domain: 'shopsphere.app',
    viewportBg: '#ffffff',
    summary:
      'React e-commerce storefront with synchronized category filtering, saved items, and live cart quantity and subtotal updates.',
    image: shopSphereImage,
    imageAlt: 'ShopSphere storefront displaying featured products with wishlist and cart counters',
    problem:
      'Catalog storefronts break down when category filters, saved items, and cart totals fall out of sync as users browse across views.',
    built:
      'Built a React storefront with centralized cart and wishlist state, instant category filtering, product browsing, and quantity/subtotal updates from catalog to checkout.',
    highlights: [
      'Centralized React state keeping catalog items, active category filters, wishlist counts, and cart totals in sync.',
      'Instant client-side category filtering and saved-item toggles with zero page reloads.',
      'Interactive cart flow supporting live quantity adjustments, item removal, and subtotal updates.',
    ],
    stack: ['React', 'Vite', 'CSS'],
    liveUrl: 'https://shopsphere-by-aakash.netlify.app/',
    // TODO: Replace with exact ShopSphere GitHub repository URL
    githubUrl: 'https://github.com/aakashreddy-ui?tab=repositories',
  },
  {
    id: 'travel-trip',
    index: '04',
    title: 'Travel Trip',
    category: 'Multi-Step Booking Flow',
    domain: 'traveltrip.app',
    viewportBg: '#f2f5f9',
    summary:
      'Five-step React booking workflow covering traveller details, dates, guest counts, assistance options, validation, and confirmation.',
    image: travelTripImage,
    imageAlt: 'Travel Trip multi-step booking interface showing the Your Details step and sidebar progress',
    problem:
      'Long single-page trip forms lead to drop-offs and validation errors when travellers juggle personal info, dates, guest counts, and assistance options.',
    built:
      'Built a five-step React booking workflow managing traveller details, date selection, guest counters, travel assistance toggles, per-step form validation, and a final booking confirmation summary.',
    highlights: [
      'Five-step React booking workflow covering traveller details, date selection, guests, travel assistance, and confirmation.',
      'Per-step form validation that blocks incomplete progression while preserving state when stepping back.',
      'Responsive step indicator adapting cleanly from a desktop sidebar to a compact mobile progress view.',
    ],
    stack: ['React', 'JavaScript', 'CSS'],
    liveUrl: 'https://traveltrip-app.netlify.app/',
    // TODO: Verify exact Travel Trip GitHub repository URL is public
    githubUrl: 'https://github.com/aakashreddy-ui/Travel-Trip-Project',
  },
];

export const experiments = [
  {
    title: 'Aakash Streaming Portfolio',
    domain: 'aakash-streaming.app',
    viewportBg: '#07090e',
    note: 'An experimental dark-mode portfolio prototype exploring streaming-style layout pacing and bold display typography.',
    stack: ['React', 'CSS'],
    image: streamingPortfolioImage,
    imageAlt: 'Aakash Streaming Portfolio dark-mode prototype cover screen',
    liveUrl: 'https://aakash-streaming-portfolio.netlify.app/',
    // TODO: Replace with exact Aakash Streaming Portfolio GitHub repository URL
    githubUrl: 'https://github.com/aakashreddy-ui?tab=repositories',
  },
];

export const experience = [
  {
    period: '2026 — Present',
    role: 'Independent Full-Stack Projects',
    org: 'Hyderabad',
    body: 'Building and shipping full-stack web applications end-to-end with React, TypeScript, Node.js, Express, and relational/NoSQL databases—covering authentication, Stripe checkout flows, REST APIs, and production deployment.',
  },
  {
    period: '2025',
    role: 'Junior Web Developer Intern',
    org: 'CheckBox · Hyderabad',
    body: 'Built and maintained responsive client interfaces using HTML, CSS, JavaScript, and Bootstrap. Customized WordPress and Wix sites and collaborated directly with designers to ship client change requests.',
  },
  {
    period: '2021 — 2025',
    role: 'B.Tech in Computer Science & Engineering',
    org: 'CSI-Wesley Institute of Technology & Sciences (JNTUH)',
    body: 'Undergraduate degree in Computer Science and Engineering, focused on web development, data structures, databases, and software engineering fundamentals.',
  },
];

export const stackIndex = [
  {
    group: 'Frontend',
    items: ['React', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Bootstrap'],
  },
  {
    group: 'Backend & Data',
    items: ['Node.js', 'Express', 'REST APIs', 'MongoDB', 'MySQL', 'PHP', 'Supabase'],
  },
  {
    group: 'Shipping & CMS',
    items: ['Git & GitHub', 'Stripe', 'Netlify', 'Vercel', 'Render', 'WordPress', 'Wix'],
  },
];

// Writing section is hidden in App.jsx until full code-backed walkthrough posts are ready.
export const blogPosts = [];
