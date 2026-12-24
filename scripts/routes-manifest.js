/**
 * Single source of truth for every public route's SEO head + sitemap entry.
 * Consumed by generate-routes.js (static head swap), generate-sitemap.js
 * (public/sitemap.xml) and prerender.js (headless body rendering).
 * Keep titles/descriptions in sync with src/App.tsx ROUTE_SEO + src/data/routeMeta.ts.
 */
export const SITE = 'https://agenerativeslice.com';
export const LASTMOD = '2026-12-24';

export const ROUTES = [
  {
    path: '/',
    title: 'Dedicated AI & Tech Wing for Businesses | A Generative Slice',
    description: 'A Generative Slice plugs into your company as your dedicated monthly AI & Tech Wing in Chennai — handling AI content, client pitching, lead conversion, and multi-team automation.',
    priority: '1.0', changefreq: 'weekly', sitemap: true
  },
  {
    path: '/services',
    title: 'Dedicated Monthly AI Wing Services — A Generative Slice',
    description: 'Your outsourced AI & Tech Wing covering daily AI video content, client pitching, WhatsApp lead conversion, websites, SEO, Meta Ads, and multi-team internal automation.',
    priority: '0.9', changefreq: 'weekly', sitemap: true
  },
  {
    path: '/projects',
    title: 'Active AI Wing Partners & Client Work — A Generative Slice',
    description: 'See our active monthly AI Wing partners — LiteLab Design Consultants, NAS Design & Construction, and Your Huckleberry — plus production systems built in Chennai.',
    priority: '0.9', changefreq: 'weekly', sitemap: true
  },
  {
    path: '/products',
    title: 'Slice Suite In-House AI Engines — A Generative Slice',
    description: 'Explore the seven proprietary automation engines powering our clients’ AI Wings: Slice3D, SliceLeads, SliceMail, SliceInbox, SlicePPT, SliceDAM, and SliceClass.',
    priority: '0.8', changefreq: 'monthly', sitemap: true
  },
  {
    path: '/about',
    title: 'About Our Chennai AI Wing Studio — A Generative Slice',
    description: 'Led by Mohammed Hussain in Nungambakkam, Chennai — MSME-registered studio operating as an embedded AI & Tech Wing for growing businesses.',
    priority: '0.8', changefreq: 'monthly', sitemap: true
  },
  {
    path: '/contact',
    title: 'Book a Free Business AI Audit — A Generative Slice',
    description: 'Schedule a free Business AI Audit with our Chennai studio. We map your company’s bottlenecks and propose a tailored monthly AI Wing partnership.',
    priority: '0.9', changefreq: 'monthly', sitemap: true
  },
  {
    path: '/careers',
    title: 'Careers at Our Chennai AI Studio — A Generative Slice',
    description: 'Join our high-agency team of AI automation engineers, full-stack builders, and creative technologists embedded inside real client companies.',
    priority: '0.7', changefreq: 'monthly', sitemap: true
  },
  {
    path: '/chennai',
    title: 'Dedicated AI Automation & Tech Wing in Chennai | A Generative Slice',
    description: 'A Generative Slice is Chennai’s dedicated AI & Tech Wing: embedded monthly partners, six core engineering services, and a free initial Business AI Audit.',
    priority: '0.9', changefreq: 'weekly', sitemap: true
  },
  {
    path: '/chennai/ai-automation',
    title: 'AI Automation Agency in Chennai | A Generative Slice',
    description: 'Chennai AI automation studio building multi-team workflows, document OCR, daily AI content pipelines, and WhatsApp automation. Start with a free Business AI Audit.',
    priority: '0.9', changefreq: 'weekly', sitemap: true
  },
  {
    path: '/chennai/custom-software',
    title: 'Custom Software Development Company in Chennai | A Generative Slice',
    description: 'Custom software development in Chennai: internal portals, dashboards, PWAs, and multi-team AI systems engineered end-to-end with ongoing embedded support.',
    priority: '0.9', changefreq: 'weekly', sitemap: true
  },
  {
    path: '/chennai/web-development',
    title: 'Web Development Company in Chennai | A Generative Slice',
    description: 'Web development studio in Chennai crafting fast, conversion-focused websites, 3D showcases, and ordering stores powered by React, Vite, and TypeScript.',
    priority: '0.9', changefreq: 'weekly', sitemap: true
  },
  {
    path: '/chennai/erp-crm',
    title: 'ERP & CRM Development Company in Chennai | A Generative Slice',
    description: 'Chennai ERP & CRM development: trading ERPs with vision-OCR invoicing, multi-currency FX, inventory, and automated credit recovery tailored to your operations.',
    priority: '0.9', changefreq: 'weekly', sitemap: true
  },
  {
    path: '/chennai/whatsapp-automation',
    title: 'WhatsApp Business API Integration in Chennai | A Generative Slice',
    description: 'WhatsApp Business API integration in Chennai: conversational ordering, automated lead follow-up, and support bots in Tamil and English.',
    priority: '0.9', changefreq: 'weekly', sitemap: true
  },
  {
    path: '/chennai/ai-chatbots',
    title: 'AI Chatbot Development Company in Chennai | A Generative Slice',
    description: 'AI chatbot development in Chennai: document-grounded assistants for websites, WhatsApp, and internal divisions built with Gemini, LangChain, and Ollama.',
    priority: '0.9', changefreq: 'weekly', sitemap: true
  },
  {
    path: '/insights',
    title: 'Insights — Chennai AI Playbooks & Case Studies | A Generative Slice',
    description: 'Practical AI automation playbooks, scoping frameworks, and production case studies from A Generative Slice, Chennai.',
    priority: '0.8', changefreq: 'weekly', sitemap: true
  },
  {
    path: '/insights/custom-software-cost-chennai',
    title: 'How to Scope & Evaluate an AI or Software Partner in Chennai',
    description: 'A practical framework for Chennai business owners: what drives software and AI automation scope, how to read proposals, and how embedded monthly AI Wings compare to one-off builds.',
    priority: '0.7', changefreq: 'monthly', sitemap: true
  },
  {
    path: '/insights/ai-automation-real-estate-chennai',
    title: 'AI Automation for Chennai Real Estate: Leads & Site Visits',
    description: 'A practical playbook for Chennai real estate: stop portal lead leakage, instant WhatsApp follow-up, Tamil AI qualification, and automated site-visit booking.',
    priority: '0.7', changefreq: 'monthly', sitemap: true
  },
  {
    path: '/insights/sree-ambal-catering',
    title: 'Case Study: Offline-First Banquet Inventory | Sree Ambal Catering',
    description: 'How A Generative Slice built an offline-first PWA banquet inventory and Tamil/English catalog for Sree Ambal Catering’s remote venues across Chennai.',
    priority: '0.7', changefreq: 'monthly', sitemap: true
  },
  {
    path: '/insights/rose-chemicals',
    title: 'Case Study: WhatsApp Ordering for Rose Chemicals | A Generative Slice',
    description: 'How Rose Chemicals replaced phone-order transcription with a B2B distribution portal and Sarvam AI conversational WhatsApp ordering in the local language.',
    priority: '0.7', changefreq: 'monthly', sitemap: true
  },
  {
    path: '/ai-for-humans',
    title: 'AI Is Not Your Competition — Free Student AI Workshops | A Generative Slice',
    description: 'Why AI is a tool for human advancement, not a replacement — plus free hands-on AI workshops in Chennai for freshers and college students, taught by our founder.',
    priority: '0.7', changefreq: 'monthly', sitemap: true
  },
  {
    path: '/privacy',
    title: 'Privacy Policy — A Generative Slice',
    description: 'How A Generative Slice collects, uses, and protects your data across contact forms, active AI Wing partnerships, and authorized OAuth integrations.',
    priority: '0.3', changefreq: 'yearly', sitemap: true
  },
  {
    path: '/terms',
    title: 'Terms of Service — A Generative Slice',
    description: 'The terms governing A Generative Slice AI Wing engagements, Slice Suite engines, and API-driven automations under the laws of Chennai, Tamil Nadu, India.',
    priority: '0.3', changefreq: 'yearly', sitemap: true
  },
  {
    path: '/data-deletion',
    title: 'Data Deletion Instructions — A Generative Slice',
    description: 'Request immediate deletion of your data or revoke OAuth app permissions from A Generative Slice within a 48-hour processing SLA.',
    priority: '0.3', changefreq: 'yearly', sitemap: true
  },
  {
    path: '/callback',
    title: 'OAuth 2.0 Redirect Endpoint — A Generative Slice',
    description: 'Universal OAuth 2.0 redirect and webhook receiver endpoint for A Generative Slice integrations.',
    priority: '0.1', changefreq: 'yearly', sitemap: false
  }
];

/** Canonical URL form: trailing slash, matching GitHub Pages' 301 target. */
export const canonicalUrl = (p) => `${SITE}${p === '/' ? '/' : `${p}/`}`;

/** Escape text for safe injection into HTML titles and attribute values. */
export const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
