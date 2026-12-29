import directorWebp from '../assets/characters/pose-director.webp';
import megaphoneWebp from '../assets/characters/pose-megaphone.webp';
import laptopOpsWebp from '../assets/characters/pose-laptop-ops.webp';
import auditClipboardWebp from '../assets/characters/pose-audit-clipboard.webp';

import litelabLogo from '../assets/clients/litelab-logo.webp';
import nasLogo from '../assets/clients/nas-design-logo.webp';
import huckleberryLogo from '../assets/clients/huckleberry-logo.webp';
import sreeAmbalLogo from '../assets/clients/sree-ambal-logo.webp';
import roseChemicalsLogo from '../assets/clients/rose-chemicals-logo.webp';

export const CHARACTER_ACCENTS = {
    director: {
        src: directorWebp,
        width: 431,
        height: 920,
        alt: '3D studio character holding a clapperboard for daily AI video and websites'
    },
    megaphone: {
        src: megaphoneWebp,
        width: 503,
        height: 920,
        alt: '3D studio character holding an orange megaphone for client pitching and outreach'
    },
    laptopOps: {
        src: laptopOpsWebp,
        width: 458,
        height: 920,
        alt: '3D studio character working on a laptop for team workflow automation'
    },
    audit: {
        src: auditClipboardWebp,
        width: 378,
        height: 920,
        alt: '3D studio character with a clipboard ready for a free business AI audit'
    }
} as const;

export interface ActivePartner {
    id: string;
    name: string;
    shortName: string;
    industry: string;
    location: string;
    tenure: string;
    logo: string;
    url: string;
    summary: string;
    whatWeRun: string[];
    scopeTags: string[];
}

export const ACTIVE_PARTNERS: ActivePartner[] = [
    {
        id: 'litelab',
        name: 'LiteLab Design Consultants LLP',
        shortName: 'LiteLab',
        industry: 'Architectural Lighting Consultancy (~35 people)',
        location: 'Chennai · Bengaluru · Hyderabad · Dubai · Milan · Colombo',
        tenure: '6+ Months Together',
        logo: litelabLogo,
        url: 'https://www.litelab.in/',
        summary:
            'We work directly inside their 35-person lighting practice — sitting with Planning, Design, BOQ, Content, Accounts, and HR to automate slow manual work across 3 teams.',
        whatWeRun: [
            'Automated day-to-day workflows across 3 separate project teams',
            'Built custom internal tools for BOQ, design handoffs, mail, accounts & HR',
            'Ongoing weekly tech support as their offices continue growing'
        ],
        scopeTags: ['Team Automation', 'Internal Tools', 'Multi-Division']
    },
    {
        id: 'nas-design',
        name: 'NAS Design & Construction',
        shortName: 'NAS Design',
        industry: 'Architecture & Turnkey Civil Studio',
        location: 'Nungambakkam, Chennai',
        tenure: 'Active · Expanding Monthly',
        logo: nasLogo,
        url: 'https://nasdesignconstruction.com/',
        summary:
            'We built their main website and run their daily AI video pipeline — publishing fresh videos consistently so prospective buyers keep seeing their work.',
        whatWeRun: [
            'Designed and launched their architecture & construction website',
            'Built and operate an automated daily AI video & social pipeline',
            'Expanding our monthly scope together right after Month 1'
        ],
        scopeTags: ['Website', 'Daily AI Video', 'Local Growth']
    },
    {
        id: 'your-huckleberry',
        name: 'Your Huckleberry',
        shortName: 'Your Huckleberry',
        industry: 'Boutique Eggless Bakery & Patisserie',
        location: 'Thousand Lights, Chennai',
        tenure: 'Active · Expanding into Meta Ads',
        logo: huckleberryLogo,
        url: 'https://yourhuckleberry.in/',
        summary:
            'We built their custom cake ordering store, keep improving their local Google ranking, run automated client pitching, and are now adding Meta Ads.',
        whatWeRun: [
            'Built their eggless bakery ordering store & WhatsApp checkout flow',
            'Ongoing local SEO, Google visibility & automated client pitching',
            'Stepping into Meta Ads to turn local searches into daily orders'
        ],
        scopeTags: ['Ordering Store', 'Local SEO', 'Pitching & Ads']
    }
];

export interface EarlierSystem {
    id: string;
    client: string;
    sector: string;
    deliverable: string;
    summary: string;
    detail: string;
    logo?: string;
    link?: string;
    caseStudyTo?: string;
}

export const EARLIER_SYSTEMS: EarlierSystem[] = [
    {
        id: 'sree-ambal',
        client: 'Sree Ambal Catering',
        sector: 'Hospitality & Catering',
        deliverable: 'Offline-First Banquet Inventory PWA',
        summary: 'Bilingual Tamil & English stock app that keeps working inside zero-signal wedding halls across Tamil Nadu.',
        detail: 'Replaced paper registers with IndexedDB local sync, mandatory photo bill auditing, and a 200+ item master catalog.',
        logo: sreeAmbalLogo,
        link: 'https://a-generative-slice.github.io/sree-ambal-inventory/',
        caseStudyTo: '/insights/sree-ambal-catering/'
    },
    {
        id: 'rose-chemicals',
        client: 'Rose Chemicals',
        sector: 'Industrial B2B Distribution',
        deliverable: 'B2B Portal & Sarvam AI WhatsApp Ordering',
        summary: 'Replaced manual phone-order writing with a live B2B catalog, Razorpay reconciliation, and local-language WhatsApp orders.',
        detail: 'Buyers place repeat orders 24/7 right inside WhatsApp while invoices flow back automatically to procurement.',
        logo: roseChemicalsLogo,
        link: 'https://rosechemicals.in/',
        caseStudyTo: '/insights/rose-chemicals/'
    },
    {
        id: 'arusuvai-arasu',
        client: 'Arusuvai Arasu',
        sector: 'Wedding Catering',
        deliverable: '60-Second Banquet Quote Generator',
        summary: 'Turned 24–48 hour manual banquet estimates into branded PDF quotes generated in under a minute.',
        detail: 'Calculates headcount, hall logistics, and tiered menus consistently during peak wedding booking seasons.',
        link: 'https://a-generative-slice.github.io/arusuvaiarasu/'
    },
    {
        id: 'project-mald',
        client: 'Project Mald',
        sector: 'Wholesale Trading ERP',
        deliverable: 'Multi-Godown ERP & OCR Invoice Parsing',
        summary: 'Paper delivery notes and multi-currency supplier invoices parsed with Tesseract OCR and Gemini AI.',
        detail: 'Replaced fragmented spreadsheets across 1,200+ monthly trading shipments with a live stock and credit ledger.',
        link: 'https://github.com/A-Generative-Slice/ProjectMald'
    },
    {
        id: 'nas-internationals',
        client: 'NAS Internationals',
        sector: 'Travel & Visa Consulting',
        deliverable: 'AI Pre-Flight Visa Document Portal',
        summary: 'Checks applicant documents before submission so avoidable errors and repeat visits drop sharply.',
        detail: 'Pairs automated document audits with self-serve milestone tracking and secure Supabase file storage.',
        link: 'https://nasinternationals.com/'
    },
    {
        id: 'velvet-trunk',
        client: 'Velvet Trunk',
        sector: 'Exhibitions & Pop-Up Retail',
        deliverable: 'Interactive Floorplan & Stall Booking',
        summary: 'Visual booth selection on an SVG floorplan with live reservation status and automated PDF invoices.',
        detail: 'Eliminated double-bookings and confusing PDF map exchanges across premium exhibition events.',
        link: 'https://a-generative-slice.github.io/VelvetTrunk/'
    }
];

export interface ServiceCategory {
    slug: 'content-web' | 'leads-sales' | 'team-automation';
    shortLabel: string;
    eyebrow: string;
    title: string;
    highlight: string;
    summary: string;
    character: keyof typeof CHARACTER_ACCENTS;
    bestFor: string[];
    whatWeRun: { title: string; description: string }[];
    departmentList?: { team: string; example: string }[];
    first30Days: { week: string; title: string; detail: string }[];
    beforeAfter: { label: string; before: string; after: string }[];
    honestNoteTitle: string;
    honestNoteBody: string[];
    proofPartnerIds: string[];
    faqs: { q: string; a: string }[];
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
    {
        slug: 'content-web',
        shortLabel: 'Websites & Daily AI Video',
        eyebrow: 'AI Wing Pillar 01 · Content, Web & Visibility',
        title: 'Websites, Daily AI Video &',
        highlight: 'Local Growth',
        summary:
            'Most businesses post twice a month and run a slow brochure site that fails to turn visitors into calls. We build a crisp, fast web presence and run a steady daily content and local visibility engine for you.',
        character: 'director',
        bestFor: [
            'Architecture, interior, and construction studios that want steady visual proof online',
            'Bakeries, clinics, caterers, and retail brands relying on local Google & Instagram discovery',
            'Founders tired of chasing video editors, web freelancers, and ad managers separately'
        ],
        whatWeRun: [
            {
                title: 'Fast Company Websites & Landing Pages',
                description:
                    'Mobile-first React sites built to load quickly, explain what you actually do in plain language, and send buyers straight to WhatsApp or a booking call.'
            },
            {
                title: 'Ordering Stores & Interactive Showcases',
                description:
                    'Custom catalogs, cake builders, service selectors, or 3D project showcases that handle real inquiries cleanly without bloated plugins.'
            },
            {
                title: 'Daily AI Video & Social Pipeline',
                description:
                    'Consistent short-form reels, project explainers, and brand posts produced and scheduled daily so your audience never goes cold.'
            },
            {
                title: 'Local Google SEO & Profile Hygiene',
                description:
                    'Clean site structure, accurate Chennai local pages, verified Google Business Profile links, and content written for real customers — never keyword spam.'
            },
            {
                title: 'Meta Ads Wired to WhatsApp',
                description:
                    'Targeted local campaigns paired directly with fast WhatsApp follow-up, so ad spend turns into conversations instead of ignored form rows.'
            },
            {
                title: 'Ongoing Tweaks Every Month',
                description:
                    'New offers, updated project photos, seasonal campaigns, and speed fixes handled directly — no re-quoting every tiny text edit.'
            }
        ],
        first30Days: [
            { week: 'Week 1', title: 'Audit & Direction', detail: 'Review your current site, Instagram, Google listing, and best-selling offers. Lock a visual style and weekly content calendar.' },
            { week: 'Week 2', title: 'Foundation & Creative Setup', detail: 'Build or sharpen core landing pages, connect WhatsApp & analytics, and produce the first batch of AI video templates.' },
            { week: 'Week 3', title: 'Daily Publishing Goes Live', detail: 'Start consistent daily posting across reels/socials alongside clean local SEO improvements on your site and Google profile.' },
            { week: 'Week 4', title: 'Review & Scale', detail: 'Check what drove real calls and DMs, cut what fell flat, and plan Month 2 — including Meta Ads once the landing flow is ready.' }
        ],
        beforeAfter: [
            {
                label: 'Social consistency',
                before: 'Last post was three weeks ago because nobody had time to shoot, edit, or write captions.',
                after: 'Fresh, on-brand videos and posts go out steadily on schedule without pulling you off client work.'
            },
            {
                label: 'Website inquiries',
                before: 'Visitors open a slow page, feel confused about what you offer, and leave without calling.',
                after: 'Clear plain-English copy, fast mobile load, and one-tap WhatsApp/audit buttons everywhere.'
            },
            {
                label: 'Vendor friction',
                before: 'One person builds the site, another shoots reels, a third runs ads — nobody talks to each other.',
                after: 'One Chennai studio running the entire front-of-house digital stack under one monthly rhythm.'
            }
        ],
        honestNoteTitle: 'A straight note on AI video & SEO',
        honestNoteBody: [
            'AI video works best when it is grounded in your real projects, real products, and honest brand voice — not generic stock visuals that look like every competitor on Instagram.',
            'Same with SEO: we do not stuff awkward city keywords into unreadable paragraphs or promise overnight #1 rankings. Clear structure, real client proof, steady helpful content, and a verified local presence compound cleanly over months.'
        ],
        proofPartnerIds: ['nas-design', 'your-huckleberry'],
        faqs: [
            {
                q: 'Do we have to film raw videos every week?',
                a: 'No. We can work with existing project photos, past clips, product shots, and quick voice notes — and only ask for fresh phone footage when it genuinely adds trust.'
            },
            {
                q: 'Will the website belong to us if we stop later?',
                a: 'Yes. Your domain, hosting, analytics, ad accounts, and source repository stay under your ownership from day one.'
            },
            {
                q: 'Can you manage both our website and daily Instagram reels?',
                a: 'Yes — that is exactly how we work with partners like NAS Design & Construction. Having one team run both keeps offers, visuals, and links perfectly aligned.'
            },
            {
                q: 'Do you list fixed monthly prices?',
                a: 'No, because launching a bakery store plus Meta Ads is completely different from running daily architecture videos. We walk through your goals first and send a clean private scope.'
            }
        ]
    },
    {
        slug: 'leads-sales',
        shortLabel: 'Pitching & WhatsApp Sales',
        eyebrow: 'AI Wing Pillar 02 · Outreach & Conversion',
        title: 'Client Pitching, Leads &',
        highlight: 'WhatsApp Sales',
        summary:
            'Getting attention means little if inquiries cool off overnight or nobody has time to pitch new clients. We build clean outreach workflows and fast Tamil/English WhatsApp follow-ups so good leads actually turn into booked calls and orders.',
        character: 'megaphone',
        bestFor: [
            'B2B service companies, suppliers, and studios that depend on steady corporate or partner outreach',
            'Local businesses receiving inquiries on WhatsApp and Instagram DMs after working hours',
            'Sales teams losing warm prospects simply because follow-ups slip through the cracks'
        ],
        whatWeRun: [
            {
                title: 'Verified Buyer Research',
                description:
                    'Finding real decision-makers in your target niche and city — verifying contact details so outreach reaches real inboxes instead of bouncing.'
            },
            {
                title: 'Personalized Client Pitching',
                description:
                    'Short, human-sounding email and message sequences tailored to each company’s actual profile, with human review before sensitive campaigns go out.'
            },
            {
                title: 'WhatsApp Business API Replies',
                description:
                    'Instant, helpful responses in Tamil and English — answering common questions, sharing catalogs, capturing order details, and routing hot leads to your phone.'
            },
            {
                title: 'Polite Automatic Follow-Ups',
                description:
                    'Respectful timed nudges when someone asks for pricing or a brochure and gets busy, so warm conversations stop dying after one message.'
            },
            {
                title: 'Proposal & Quote Speed-Ups',
                description:
                    'Simple calculators and deck builders so prospects receive clean branded quotes in minutes rather than waiting two days.'
            },
            {
                title: 'Simple Pipeline Visibility',
                description:
                    'One uncluttered tracker showing who inquired, who replied, what is pending, and which campaigns actually produce paying customers.'
            }
        ],
        first30Days: [
            { week: 'Week 1', title: 'Map Your Ideal Buyer & Flow', detail: 'Study your past best clients, current WhatsApp threads, and common objections so outreach speaks like your team.' },
            { week: 'Week 2', title: 'Clean Lists & Reply Playbook', detail: 'Build verified target lists, draft natural pitch messages, and map Tamil/English WhatsApp flows with human handoff rules.' },
            { week: 'Week 3', title: 'Controlled Launch', detail: 'Start outreach in steady healthy batches and switch on fast WhatsApp inquiry replies with live monitoring.' },
            { week: 'Week 4', title: 'Tighten Based on Real Replies', detail: 'Refine subject lines, follow-up timing, and handoff triggers using actual prospect conversations.' }
        ],
        beforeAfter: [
            {
                label: 'Evening inquiries',
                before: 'A prospect messages at 8 PM, gets a reply the next afternoon, and already booked someone else.',
                after: 'Instant helpful reply within seconds, key details collected, and ready for your team to close.'
            },
            {
                label: 'New client pipeline',
                before: 'Outreach only happens when business gets quiet and someone spends a frantic Sunday sending emails.',
                after: 'Steady, researched pitching runs every single week in the background.'
            },
            {
                label: 'Quote turnaround',
                before: 'Staff re-type PDF quotes manually and lose deals while competitors respond faster.',
                after: 'Structured calculators and clean templates produce accurate proposals in minutes.'
            }
        ],
        honestNoteTitle: 'What we never do with outreach',
        honestNoteBody: [
            'We do not buy sketchy bulk email dumps or blast identical spam templates that wreck your domain reputation. Sending fewer, better-researched pitches that read like a real founder wrote them gets far better replies and keeps your brand respected.',
            'On WhatsApp, automation handles the repetitive front half — FAQs, catalogs, order capture, and reminders — and steps aside smoothly whenever a real human conversation should take over.'
        ],
        proofPartnerIds: ['your-huckleberry', 'nas-design'],
        faqs: [
            {
                q: 'Does WhatsApp automation work in Tamil as well as English?',
                a: 'Yes. We already run local-language conversational ordering in production (such as Sarvam AI WhatsApp ordering for Rose Chemicals), and flows switch comfortably between Tamil, English, and Tanglish.'
            },
            {
                q: 'Will automated emails land in spam?',
                a: 'Not when set up properly. We authenticate domains, verify recipient emails, ramp volume steadily, and write concise personalized messages instead of bloated promotional blasts.'
            },
            {
                q: 'Can my sales staff jump into a WhatsApp chat anytime?',
                a: 'Yes. Any reply flagged as urgent, custom, or high-value hands off immediately to your team so you stay fully in control of closing.'
            },
            {
                q: 'How is this scoped?',
                a: 'We start with a free Business AI Audit looking at your current lead volume and sales cycle, then propose a clear monthly scope privately.'
            }
        ]
    },
    {
        slug: 'team-automation',
        shortLabel: 'Multi-Team Automation',
        eyebrow: 'AI Wing Pillar 03 · Internal Ops & Private AI',
        title: 'Multi-Team Ops &',
        highlight: 'Internal AI Automation',
        summary:
            'Once a team crosses 5 to 50 people, hours quietly disappear into copying numbers between PDFs, emails, WhatsApp groups, and Excel sheets. We sit with each department, find the real bottlenecks, and build simple internal tools your staff actually enjoys using.',
        character: 'laptopOps',
        bestFor: [
            'Growing teams (5–50+ staff) drowning in duplicate Excel entry, PDFs, and email handoffs',
            'Architecture, engineering, manufacturing, distribution, and trading businesses with multi-step workflows',
            'Founders who want clean operational visibility without forcing everyone into rigid bloated software'
        ],
        whatWeRun: [
            {
                title: 'Department-by-Department Audits',
                description:
                    'We talk directly to the people doing the work every day — spotting manual copy-paste loops, approval bottlenecks, and recurring errors.'
            },
            {
                title: 'PDF, Invoice & BOQ Automation',
                description:
                    'Reading messy supplier invoices, PDFs, and schedules with OCR and AI extraction so staff review clean structured data instead of typing row by row.'
            },
            {
                title: 'Internal Portals & Shared Dashboards',
                description:
                    'Simple role-based web apps and offline-ready PWAs tailored around your real workflow, usable even on weak mobile networks.'
            },
            {
                title: 'Mail, Billing & HR Flow Connections',
                description:
                    'Triage shared mailboxes, connect Zoho/Google Workspace/Tally exports, automate routine follow-ups, and cut duplicate admin entry.'
            },
            {
                title: 'Document-Grounded Internal AI',
                description:
                    'Private assistants trained strictly on your own SOPs, specs, catalogs, or project files — built with Gemini, LangChain, or self-hosted Ollama where privacy demands it.'
            },
            {
                title: 'Long-Term Maintenance & Evolution',
                description:
                    'Teams change every quarter. Because we stay plugged in monthly, tools adapt as new staff join or new divisions open.'
            }
        ],
        departmentList: [
            { team: 'Planning & Design', example: 'Clean project handoff checklists, revision tracking, and structured brief intake.' },
            { team: 'BOQ & Estimation', example: 'Turning supplier sheets and drawings into consistent, repeatable quote drafts faster.' },
            { team: 'Accounts & Billing', example: 'OCR invoice capture, payment follow-up reminders, and cleaner ledger exports.' },
            { team: 'HR & Admin', example: 'Shared inbox triage, onboarding checklists, and routine document generation.' },
            { team: 'Field & Venues', example: 'Offline-first mobile apps for stock, photos, and dispatches in low-signal sites.' },
            { team: 'Management', example: 'Clear weekly summaries without chasing five department heads for status updates.' }
        ],
        first30Days: [
            { week: 'Week 1', title: 'Shadow Real Workflows', detail: 'Review actual spreadsheets, PDFs, and WhatsApp threads with your team — no guesswork from a slide deck.' },
            { week: 'Week 2', title: 'Ship One High-Pain Fix', detail: 'Start with the single task burning the most staff hours and deliver a working internal prototype fast.' },
            { week: 'Week 3', title: 'Train & Run Alongside Staff', detail: 'Roll out gently in plain English/Tamil, collect honest feedback from daily users, and remove friction points.' },
            { week: 'Week 4', title: 'Plan Next Department Win', detail: 'Once Team 1 is saving real hours, queue up the next bottleneck on a steady monthly cadence.' }
        ],
        beforeAfter: [
            {
                label: 'Daily data entry',
                before: 'Staff spend hours re-typing numbers from photographed bills, PDFs, and email attachments into Excel.',
                after: 'Tools extract, structure, and double-check details in seconds so staff only review exceptions.'
            },
            {
                label: 'Cross-team handoffs',
                before: 'Tasks vanish inside long WhatsApp threads and nobody knows whose desk a file is waiting on.',
                after: 'Clear shared status across teams with automatic nudges before deadlines slip.'
            },
            {
                label: 'Institutional memory',
                before: 'Key workflows live only inside one employee’s head and walk out the door when they resign.',
                after: 'Reliable tools and documented processes owned 100% by the company.'
            }
        ],
        honestNoteTitle: 'Privacy, ownership & staff adoption',
        honestNoteBody: [
            'Internal company data is sensitive. We sign NDAs up front, keep databases and APIs inside accounts your company owns, and can deploy self-hosted models (such as Ollama) when files should not leave your control.',
            'Even better software fails if your staff hates opening it. We keep screens dead simple — if your team can use WhatsApp and Excel, they can use what we ship.'
        ],
        proofPartnerIds: ['litelab'],
        faqs: [
            {
                q: 'Will we have to replace Excel, Tally, or Zoho overnight?',
                a: 'No. We usually integrate cleanly with the tools your team already relies on and only replace the broken manual gaps around them.'
            },
            {
                q: 'Can you automate more than one department at a time?',
                a: 'Yes — with LiteLab Design Consultants (~35 people), we have worked across Planning, Design, BOQ, Content, Accounts, and HR over 6+ months. We still roll out one clear win at a time so nobody gets overwhelmed.'
            },
            {
                q: 'How is confidential business data protected?',
                a: 'We sign NDAs before discovery, deploy on infrastructure owned by your company, and restrict AI assistants strictly to your own files.'
            },
            {
                q: 'Do you charge hourly for maintenance tweaks?',
                a: 'No. Ongoing monthly partners get continuous support, tweaks, and new workflow additions within a clean agreed monthly scope.'
            }
        ]
    }
];

export const SERVICE_CATEGORY_MAP = Object.fromEntries(
    SERVICE_CATEGORIES.map((s) => [s.slug, s])
) as Record<ServiceCategory['slug'], ServiceCategory>;
