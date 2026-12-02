export function slugify(text = '') {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export const ITEM_EXTRAS = {
  'smart-inventory': {
    badge: 'Flagship Product',
    tagline: 'Precision barcode & real-time stock control built for fast-moving SMEs.',
    chips: ['Barcode Scanning', 'Role-Based Access', 'Live Stock Alerts', 'Multi-Warehouse'],
    videoSrc: '/videos/smart-inventory.mp4',
    highlights: [
      {
        title: 'Instant Barcode & QR Tracking',
        desc: 'Scan inward, outward, and audit stock movements in seconds from mobile or handheld scanners.',
      },
      {
        title: 'Role-Based Team Permissions',
        desc: 'Separate views and approval controls for store managers, operators, and finance admins.',
      },
      {
        title: 'Low-Stock & Expiry Alerts',
        desc: 'Automated reorder thresholds prevent stockouts and reduce dead inventory.',
      },
      {
        title: 'Audit-Ready Reports',
        desc: 'Export GST-ready stock summaries, valuation logs, and movement history anytime.',
      },
    ],
  },
  docsmart: {
    badge: 'Smart Automation',
    tagline: 'Organize, digitize, and automate business documents with zero clutter.',
    chips: ['Smart OCR', 'Secure Vault', 'Approval Flows', 'Instant Search'],
    highlights: [
      {
        title: 'AI-Assisted Document Capture',
        desc: 'Extract key fields from invoices, receipts, and contracts automatically.',
      },
      {
        title: 'Centralized Encrypted Repository',
        desc: 'Keep every agreement, KYC file, and compliance record structured and searchable.',
      },
      {
        title: 'Multi-Step Approvals',
        desc: 'Route documents to the right stakeholders with full version history and audit trails.',
      },
      {
        title: 'Seamless Sharing',
        desc: 'Share controlled, expiring links with clients, auditors, and internal teams.',
      },
    ],
  },
  'crown-comfort': {
    badge: 'Lifestyle & Quality',
    tagline: 'Engineered for everyday comfort, durability, and refined modern living.',
    chips: ['Premium Build', 'Ergonomic Design', 'Trusted Quality', 'Direct Support'],
    highlights: [
      {
        title: 'Thoughtful Ergonomics',
        desc: 'Designed around real-world comfort and long-lasting structural support.',
      },
      {
        title: 'Certified Materials',
        desc: 'Crafted with high-grade, tested components for consistent daily performance.',
      },
      {
        title: 'Modern Aesthetic',
        desc: 'Clean finishes that blend effortlessly into homes, offices, and hospitality spaces.',
      },
      {
        title: 'Dedicated After-Sales Care',
        desc: 'Backed by responsive support and streamlined warranty assistance.',
      },
    ],
  },
  'app-development': {
    badge: 'Mobile Engineering',
    tagline: 'High-performance iOS, Android, and cross-platform apps users love.',
    chips: ['React Native', 'Flutter', 'iOS & Android', 'Push & Offline'],
    highlights: [
      {
        title: 'Native-Grade Performance',
        desc: 'Smooth 60fps animations, fast startup times, and responsive gestures across devices.',
      },
      {
        title: 'User-First UI/UX',
        desc: 'Intuitive mobile journeys designed from wireframes to polished interactive prototypes.',
      },
      {
        title: 'Secure API & Auth Integration',
        desc: 'Biometric login, encrypted storage, payment gateways, and real-time sync.',
      },
      {
        title: 'App Store & Play Store Launch',
        desc: 'End-to-end release management, analytics setup, and post-launch maintenance.',
      },
    ],
  },
  'web-development': {
    badge: 'Full-Stack Web',
    tagline: 'Fast, scalable web applications, SaaS portals, and high-converting sites.',
    chips: ['React / Next.js', 'Node.js', 'REST & GraphQL', 'SEO Optimized'],
    highlights: [
      {
        title: 'Modern Frontend Architecture',
        desc: 'Clean, accessible, mobile-first interfaces built with React, Next.js, and Vite.',
      },
      {
        title: 'Custom Admin & SaaS Dashboards',
        desc: 'Role-based portals, analytics views, and real-time operational control panels.',
      },
      {
        title: 'Scalable Backend Systems',
        desc: 'Robust Node.js/Express APIs, database modeling, and secure authentication.',
      },
      {
        title: 'Speed & Core Web Vitals',
        desc: 'Optimized assets, clean semantic markup, and production-ready deployments.',
      },
    ],
  },
  'all-tech-works': {
    badge: 'End-to-End Tech',
    tagline: 'Cloud setup, integrations, automation, and dedicated tech consulting.',
    chips: ['Cloud & DevOps', 'API Integrations', 'Automation', 'Tech Advisory'],
    highlights: [
      {
        title: 'System & Payment Integrations',
        desc: 'Connect ERPs, CRMs, payment gateways, and WhatsApp/email workflows seamlessly.',
      },
      {
        title: 'Cloud Infrastructure & Hosting',
        desc: 'Reliable deployments, SSL, backups, monitoring, and performance tuning.',
      },
      {
        title: 'Workflow Automation',
        desc: 'Eliminate repetitive manual tasks with custom scripts, bots, and internal tools.',
      },
      {
        title: 'Ongoing Tech Partnership',
        desc: 'Dedicated engineering support to keep your systems secure, updated, and growing.',
      },
    ],
  },
};

export function getItemExtras(item) {
  const slug = slugify(item?.title || '');
  return (
    ITEM_EXTRAS[slug] || {
      badge: item?.category || 'Solution',
      tagline: item?.description || '',
      chips: [item?.category || 'Synvaan', 'Tailored Solution', 'Dedicated Support'],
      highlights: [
        {
          title: 'Built Around Your Workflow',
          desc: 'Configured to match your exact operational and business goals.',
        },
        {
          title: 'Scalable & Reliable',
          desc: 'Engineered to grow smoothly as your team and customer base expand.',
        },
      ],
    }
  );
}
