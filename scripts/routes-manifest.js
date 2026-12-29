/**
 * Single source of truth for every public route's SEO head + sitemap entry.
 * Consumed by generate-routes.js (static head swap), generate-sitemap.js
 * (public/sitemap.xml) and prerender.js (headless body rendering).
 * Keep titles/descriptions in sync with src/App.tsx ROUTE_SEO + src/data/routeMeta.ts.
 */
export const SITE = 'https://agenerativeslice.com';
export const LASTMOD = '2026-12-29';

export const ROUTES = [
  {
    path: '/',
    title: 'Dedicated AI & Tech Wing for Businesses in Chennai | A Generative Slice',
    description: 'A Generative Slice plugs into your company as your dedicated monthly AI & Tech Wing in Chennai — covering daily AI videos, websites, client pitching, WhatsApp sales, and multi-team automation.',
    priority: '1.0', changefreq: 'weekly', sitemap: true
  },
  {
    path: '/services',
    title: 'Dedicated AI & Tech Wing Services — A Generative Slice',
    description: 'Explore the three core pillars of our monthly AI & Tech Wing: websites & daily AI content, client pitching & WhatsApp sales, and multi-team internal automation.',
    priority: '0.9', changefreq: 'weekly', sitemap: true
  },
  {
    path: '/services/content-web',
    title: 'Websites, Daily AI Video & Local Growth | A Generative Slice',
    description: 'Fast company websites, ordering stores, daily AI video pipelines, local SEO, and Meta Ads managed as part of your monthly AI & Tech Wing in Chennai.',
    priority: '0.9', changefreq: 'weekly', sitemap: true
  },
  {
    path: '/services/leads-sales',
    title: 'Client Pitching, Leads & WhatsApp Sales | A Generative Slice',
    description: 'Verified buyer research, personalized client pitching, Tamil and English WhatsApp Business API replies, and automatic follow-ups built for growing businesses.',
    priority: '0.9', changefreq: 'weekly', sitemap: true
  },
  {
    path: '/services/team-automation',
    title: 'Multi-Team Ops & Internal AI Automation | A Generative Slice',
    description: 'Hands-on audits and internal AI tools across Planning, Design, BOQ, Accounts, HR, and Operations — replacing repetitive spreadsheet work for 5 to 50+ person teams.',
    priority: '0.9', changefreq: 'weekly', sitemap: true
  },
  {
    path: '/projects',
    title: 'Active Partners & Earlier Client Systems — A Generative Slice',
    description: 'Meet our active monthly AI Wing partners — LiteLab Design Consultants, NAS Design & Construction, and Your Huckleberry — plus six production systems built in Chennai.',
    priority: '0.9', changefreq: 'weekly', sitemap: true
  },
  {
    path: '/products',
    title: 'Slice Suite In-House Engines — A Generative Slice',
    description: 'The seven internal automation engines behind our clients’ AI Wings: Slice3D, SliceLeads, SliceMail, SliceInbox, SlicePPT, SliceDAM, and SliceClass.',
    priority: '0.7', changefreq: 'monthly', sitemap: true
  },
  {
    path: '/about',
    title: 'Our Story & Chennai Headquarters — A Generative Slice',
    description: 'Led by Mohammed Hussain in Nungambakkam, Chennai — an MSME-registered studio operating as an embedded AI & Tech Wing for growing businesses.',
    priority: '0.8', changefreq: 'monthly', sitemap: true
  },
  {
    path: '/contact',
    title: 'Book a Free Business AI Audit — A Generative Slice',
    description: 'Schedule a free Business AI Audit with our Chennai studio. We map your team’s bottlenecks and propose a tailored monthly AI Wing scope privately.',
    priority: '0.9', changefreq: 'monthly', sitemap: true
  },
  {
    path: '/careers',
    title: 'Careers at Our Chennai AI Studio — A Generative Slice',
    description: 'Join our team of AI automation engineers, full-stack builders, and creative technologists working directly inside growing client companies.',
    priority: '0.7', changefreq: 'monthly', sitemap: true
  },
  {
    path: '/chennai',
    title: 'AI Automation & Dedicated Tech Wing in Chennai | A Generative Slice',
    description: 'A Generative Slice is a Nungambakkam, Chennai studio operating as an embedded AI & Tech Wing for businesses across six local specialties. Free initial walk-through.',
    priority: '0.9', changefreq: 'weekly', sitemap: true
  },
  {
    path: '/chennai/ai-automation',
    title: 'AI Automation in Chennai | A Generative Slice',
    description: 'Chennai AI automation built around your actual workflow: document reading, daily content pipelines, and follow-up systems. Free Business AI Audit first.',
    priority: '0.8', changefreq: 'monthly', sitemap: true
  },
  {
    path: '/chennai/custom-software',
    title: 'Custom Software Development in Chennai | A Generative Slice',
    description: 'Custom software development in Chennai: internal portals, dashboards, PWAs, and multi-team AI tools built end-to-end with ongoing embedded support.',
    priority: '0.8', changefreq: 'monthly', sitemap: true
  },
  {
    path: '/chennai/web-development',
    title: 'Web Development in Chennai | A Generative Slice',
    description: 'Web development in Chennai crafting fast, conversion-focused websites, 3D showcases, and ordering stores powered by React, Vite, and TypeScript.',
    priority: '0.8', changefreq: 'monthly', sitemap: true
  },
  {
    path: '/chennai/erp-crm',
    title: 'ERP & CRM Development in Chennai | A Generative Slice',
    description: 'Chennai ERP & CRM development: trading ERPs with vision-OCR invoicing, multi-currency FX, inventory, and automated credit recovery tailored to your operations.',
    priority: '0.8', changefreq: 'monthly', sitemap: true
  },
  {
    path: '/chennai/whatsapp-automation',
    title: 'WhatsApp Business API Integration in Chennai | A Generative Slice',
    description: 'WhatsApp Business API integration in Chennai: conversational ordering, automated lead follow-up, and support bots in Tamil and English.',
    priority: '0.8', changefreq: 'monthly', sitemap: true
  },
  {
    path: '/chennai/ai-chatbots',
    title: 'AI Chatbot Development in Chennai | A Generative Slice',
    description: 'AI chatbot development in Chennai: document-grounded assistants for websites, WhatsApp, and internal divisions built with Gemini, LangChain, and Ollama.',
    priority: '0.8', changefreq: 'monthly', sitemap: true
  },
  {
    path: '/insights',
    title: 'Insights — AI Case Studies & Playbooks | A Generative Slice',
    description: 'Deep case studies from LiteLab, NAS Design & Construction, and Your Huckleberry, plus practical AI playbooks written in plain language.',
    priority: '0.8', changefreq: 'weekly', sitemap: true
  },
  {
    path: '/insights/litelab-ppt-tally-autocad-ai',
    title: 'LiteLab Case Study: PPT Decks, Tally & AutoCAD BOQ Automation',
    description: 'Six months embedded inside LiteLab Design Consultants LLP: turning 3 people’s full-day PPT work into 20 minutes, compressing 15 days of Tally entry into one prompt, and linking AI prompting to AutoCAD BOQs.',
    priority: '0.9', changefreq: 'monthly', sitemap: true
  },
  {
    path: '/insights/nas-design-3-audience-reel-system',
    title: 'NAS Design Case Study: 20,000 Reach in Month 1 With 3-Audience Reels',
    description: 'How A Generative Slice built NAS Design & Construction’s website, SEO, social channels, and daily 3-audience animation framework to hit 20,000 reach in Month 1 without generic AI video templates.',
    priority: '0.9', changefreq: 'monthly', sitemap: true
  },
  {
    path: '/insights/your-huckleberry-ordering-crm-pitching',
    title: 'Your Huckleberry Case Study: 3D Ordering Website, Kitchen CRM & 80 Daily Pitches',
    description: 'How A Generative Slice built a 3D-animated ordering website with scan-and-verify checkout, a kitchen CRM, local SEO, and ~80 daily corporate pitch emails for a 10-person cake kitchen.',
    priority: '0.9', changefreq: 'monthly', sitemap: true
  },
  {
    path: '/insights/custom-software-cost-chennai',
    title: 'How to Scope & Evaluate an AI or Software Partner in Chennai',
    description: 'A practical framework for Chennai business owners: what drives software and AI scope, how to read proposals, and how embedded monthly AI Wings compare to one-off builds.',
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
    priority: '0.8', changefreq: 'monthly', sitemap: true
  },
  {
    path: '/privacy',
    title: 'Privacy Policy — A Generative Slice',
    description: 'How A Generative Slice collects, uses, and protects your data across contact forms, internal tools, and authorized OAuth integrations.',
    priority: '0.3', changefreq: 'yearly', sitemap: true
  },
  {
    path: '/terms',
    title: 'Terms of Service — A Generative Slice',
    description: 'The terms governing A Generative Slice AI & Tech Wing services, internal software, and API-driven automations under the laws of Chennai, Tamil Nadu, India.',
    priority: '0.3', changefreq: 'yearly', sitemap: true
  },
  {
    path: '/data-deletion',
    title: 'Data Deletion Instructions — A Generative Slice',
    description: 'Request immediate deletion of your data or revoke OAuth app permissions from A Generative Slice. Step-by-step instructions with a 48-hour processing SLA.',
    priority: '0.3', changefreq: 'yearly', sitemap: true
  },
  {
    path: '/callback',
    title: 'OAuth 2.0 Redirect Endpoint — A Generative Slice',
    description: 'Universal OAuth 2.0 redirect and webhook receiver endpoint for A Generative Slice integrations with Meta, X, LinkedIn, Reddit, and Google Cloud.',
    priority: '0.1', changefreq: 'yearly', sitemap: false
  }
];

/** Canonical URL form: trailing slash, matching GitHub Pages' 301 target. */
export const canonicalUrl = (p) => `${SITE}${p === '/' ? '/' : `${p}/`}`;

/** Escape text for safe injection into HTML titles and attribute values. */
export const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
