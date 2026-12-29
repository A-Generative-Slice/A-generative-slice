import litelabLogo from '../assets/clients/litelab-logo.webp';
import nasLogo from '../assets/clients/nas-design-logo.webp';
import huckleberryLogo from '../assets/clients/huckleberry-logo.webp';
import sreeAmbalLogo from '../assets/clients/sree-ambal-logo.webp';
import roseChemicalsLogo from '../assets/clients/rose-chemicals-logo.webp';

export interface ActivePartner {
    id: string;
    name: string;
    shortName: string;
    industry: string;
    location: string;
    tenure: string;
    logo: string;
    url: string;
    caseStudyTo: string;
    headlineMetric: string;
    summary: string;
    whatWeRun: string[];
    scopeTags: string[];
}

export const ACTIVE_PARTNERS: ActivePartner[] = [
    {
        id: 'litelab',
        name: 'LiteLab Design Consultants LLP',
        shortName: 'LiteLab',
        industry: 'International Lighting Consultancy, 35 people',
        location: 'Chennai, Bengaluru, Dubai & global offices',
        tenure: '6 Months Embedded',
        logo: litelabLogo,
        url: 'https://www.litelab.in/',
        caseStudyTo: '/insights/litelab-ppt-tally-autocad-ai/',
        headlineMetric: '3 people-days to 20 min PPT decks',
        summary:
            'Embedded across their Design, Accounts, HR, and AutoCAD engineering teams. What started as a website conversation turned into three separate automation pipelines plus ongoing AI capacity consulting.',
        whatWeRun: [
            'Brand-template PPT deck pipeline cutting 3 people’s full-day work to 20 minutes from one prompt',
            'Excel-to-Tally accounts workflow compressing 15 days of manual entry into a single run, plus HR and CRM support',
            'AutoCAD prompting bridge for faster BOQ analysis, drawing reference costing, and custom workflows',
            'Installation sheets, spec sheets, LightRite Academy work, custom plugins, and AI token-capacity consulting'
        ],
        scopeTags: ['PPT Pipeline', 'Tally Automation', 'AutoCAD & BOQ']
    },
    {
        id: 'nas-design',
        name: 'NAS Design & Construction',
        shortName: 'NAS Design',
        industry: 'Architecture & Turnkey Civil Studio',
        location: 'Nungambakkam, Chennai',
        tenure: '20K Reach in Month 1',
        logo: nasLogo,
        url: 'https://nasdesignconstruction.com/',
        caseStudyTo: '/insights/nas-design-3-audience-reel-system/',
        headlineMetric: '20,000 organic reach in Month 1',
        summary:
            'Built their website, SEO setup, lead forms, and Instagram, YouTube, and Facebook presence. We split content across three buyer types and ship one custom 2D or 3D animated reel daily.',
        whatWeRun: [
            'Website, local SEO, and lead-collection forms linked across social channels',
            'Custom 2D floorplan and typographic animations built for architects and engineers',
            'Trending motion reels for homebuyers plus 3D render animations for corporate projects',
            '20,000 reach achieved in Month 1, now moving into paid ad campaigns'
        ],
        scopeTags: ['Website & SEO', 'Daily 2D/3D Reels', 'Paid Ads']
    },
    {
        id: 'your-huckleberry',
        name: 'Your Huckleberry',
        shortName: 'Your Huckleberry',
        industry: 'Eggless Cake Kitchen, 10 people',
        location: 'Thousand Lights, Chennai',
        tenure: '80 Pitch Emails Daily',
        logo: huckleberryLogo,
        url: 'https://yourhuckleberry.in/',
        caseStudyTo: '/insights/your-huckleberry-ordering-crm-pitching/',
        headlineMetric: '~80 custom pitch emails daily',
        summary:
            'Built a 3D-animated ordering website with direct payment verification, a kitchen admin CRM tracking orders end to end, local SEO, and daily event-based corporate email pitching.',
        whatWeRun: [
            '3D-animated cake ordering website with fast scan-and-verify online checkout',
            'Kitchen admin panel and CRM tracking order status from verification to delivery',
            'Ongoing local SEO pulling steady Chennai buyers directly to the site',
            'Around 80 customized corporate pitch emails daily for events and Christmas hampers, expanding into Meta Ads'
        ],
        scopeTags: ['Ordering CRM', 'Local SEO', 'Daily Email Pitching']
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
        summary: 'Bilingual Tamil and English stock app that keeps working inside zero-signal wedding halls across Tamil Nadu.',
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
        summary: 'Turned 24 to 48 hour manual banquet estimates into branded PDF quotes generated in under a minute.',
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
    snapshotValue: string;
    snapshotLabel: string;
    snapshotNote: string;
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
        eyebrow: 'Pillar 01 · Content, Web & Visibility',
        title: 'Websites, Daily Reels &',
        highlight: 'Local Growth',
        summary:
            'We build fast websites, link your inquiry forms straight to social channels, and ship one custom 2D or 3D animated reel every day based on audience research. At NAS Design & Construction, that hit 20,000 reach in Month 1.',
        snapshotValue: '20,000',
        snapshotLabel: 'Organic reach in Month 1',
        snapshotNote: '1 custom 2D/3D reel per day at NAS Design & Construction before paid ads.',
        bestFor: [
            'Architecture, interior, and construction firms that need steady visual proof across Instagram, YouTube, and Facebook',
            'Bakeries, clinics, caterers, and local shops that want buyers finding them on Google first',
            'Founders tired of splitting website edits, reels, SEO, and ads across three separate freelancers'
        ],
        whatWeRun: [
            {
                title: 'Fast Websites & Linked Lead Forms',
                description:
                    'Mobile-first sites that load fast, explain what you do in plain English, and route inquiries directly to WhatsApp or your team.'
            },
            {
                title: 'Ordering Stores & Admin Panels',
                description:
                    'Online catalogs and kitchen or order admin dashboards like the one running Your Huckleberry, giving you live order visibility.'
            },
            {
                title: 'Daily 2D & 3D Animated Reels',
                description:
                    'We research who actually buys from you first, then produce one original animated reel per day. No recycled templates or obvious stock clips.'
            },
            {
                title: 'Social Channel Setup & Publishing',
                description:
                    'Instagram, YouTube, and Facebook pages built cleanly and updated every day so your brand stays active while you handle clients.'
            },
            {
                title: 'Local Google SEO',
                description:
                    'Clean page structure, verified Google Business Profile links, and clear writing built around the services people actually search for in Chennai.'
            },
            {
                title: 'Meta Ads Preparation & Management',
                description:
                    'Once your site and content prove traction, we launch targeted local ad campaigns straight to WhatsApp conversations.'
            }
        ],
        first30Days: [
            { week: 'Week 1', title: 'Audience Research & Setup', detail: 'Study your buyers, current site, Google listing, and socials. Set the animation style and hook angles.' },
            { week: 'Week 2', title: 'Site, Forms & First Batch', detail: 'Ship or sharpen landing pages, connect lead forms, and produce the first batch of custom 2D/3D reels.' },
            { week: 'Week 3', title: 'Daily Publishing Live', detail: 'Publish one reel per day across Instagram, YouTube, and Facebook alongside ongoing local SEO updates.' },
            { week: 'Week 4', title: 'Review & Paid Ads', detail: 'Check real reach and inquiries from Month 1, sharpen the top topics, and roll into ad campaigns.' }
        ],
        beforeAfter: [
            {
                label: 'Social consistency',
                before: 'Last post went up three weeks ago because nobody had time to research, edit, or upload.',
                after: 'One researched 2D or 3D reel ships every single day. NAS Design reached 20,000 people in Month 1.'
            },
            {
                label: 'Online ordering',
                before: 'Orders scatter across DMs and phone notes with no clear way to track totals.',
                after: 'A clean website paired with an admin panel analyzes orders in one place.'
            },
            {
                label: 'Coordination',
                before: 'One vendor owns the site, another cuts videos, and a third manages ads.',
                after: 'One Chennai studio runs the site, daily content, SEO, and ad prep together.'
            }
        ],
        honestNoteTitle: 'Why we skip generic AI reel templates',
        honestNoteBody: [
            'Most low-effort AI videos look cheap and hurt a real company’s reputation within seconds. We start with audience research for your specific trade, then animate clean 2D and 3D visuals that fit your actual projects.',
            'Same with SEO. Clear pages, verified local details, and steady useful content compound reliably over time.'
        ],
        proofPartnerIds: ['nas-design', 'your-huckleberry'],
        faqs: [
            {
                q: 'How many videos actually go out each month?',
                a: 'For active daily content partners like NAS Design & Construction, we produce and post one reel every day across their active channels.'
            },
            {
                q: 'Do my staff need to shoot footage every week?',
                a: 'No. We build 2D and 3D animated reels from your project details, photos, and research. Fresh phone clips are a bonus whenever you have them.'
            },
            {
                q: 'Can you run paid ads after organic content starts working?',
                a: 'Yes. We usually prove the landing page and daily reels first, then plug in Meta Ads. That is the exact progression running at NAS Design and Your Huckleberry.'
            },
            {
                q: 'What if I have zero clue about marketing or AI yet?',
                a: 'Call us anyway. Talking through your setup is free, and we enjoy breaking things down in plain English or Tamil with zero pressure.'
            }
        ]
    },
    {
        slug: 'leads-sales',
        shortLabel: 'Pitching & WhatsApp Sales',
        eyebrow: 'Pillar 02 · Outreach & Conversion',
        title: 'Client Pitching, Leads &',
        highlight: 'WhatsApp Sales',
        summary:
            'We find real prospects, run daily personalized outreach like the ~80 pitch emails per day running for Your Huckleberry, and reply to incoming WhatsApp questions fast in Tamil or English.',
        snapshotValue: '~80 / day',
        snapshotLabel: 'Custom pitch emails sent',
        snapshotNote: 'Corporate and seasonal hamper outreach running daily for Your Huckleberry.',
        bestFor: [
            'Bakeries, caterers, and suppliers pitching corporates, events, or seasonal hampers every week',
            'B2B studios and service firms that want consistent outreach running in the background',
            'Teams losing evening WhatsApp inquiries because nobody replies until the next afternoon'
        ],
        whatWeRun: [
            {
                title: 'Verified Prospect Research',
                description:
                    'Finding real decision-makers in your target city and category, checking addresses so outreach lands in real inboxes.'
            },
            {
                title: 'Daily Personalized Email Pitching',
                description:
                    'Consistent campaigns like Your Huckleberry’s ~80 emails per day for seasonal offers such as Christmas hampers, customized per recipient.'
            },
            {
                title: 'WhatsApp Business API Replies',
                description:
                    'Fast replies in Tamil and English that answer routine questions, share catalogs, collect order specs, and pass hot leads to you.'
            },
            {
                title: 'Timed Follow-Up Nudges',
                description:
                    'Polite follow-ups when someone asks for a brochure or menu and gets busy, keeping active deals moving.'
            },
            {
                title: 'Fast Quotes & Pitch Decks',
                description:
                    'Calculators and automated deck generators so prospects get polished proposals quickly while interest is fresh.'
            },
            {
                title: 'Order & Inquiry Tracking',
                description:
                    'Simple admin views showing who inquired, who ordered, and which outreach campaigns drove real revenue.'
            }
        ],
        first30Days: [
            { week: 'Week 1', title: 'Audit Past Buyers & Threads', detail: 'Review past clients, seasonal offers, and real WhatsApp threads so every message sounds like your team.' },
            { week: 'Week 2', title: 'Verify Lists & Write Sequences', detail: 'Build clean target lists, authenticate email sending, and draft natural Tamil/English reply flows.' },
            { week: 'Week 3', title: 'Launch Daily Outreach', detail: 'Start steady daily email pitching alongside live WhatsApp inquiry capture and handoff alerts.' },
            { week: 'Week 4', title: 'Adjust From Real Replies', detail: 'Double down on messages drawing real bookings and fine-tune follow-up timing.' }
        ],
        beforeAfter: [
            {
                label: 'Daily pitching',
                before: 'Outreach only happens when bookings slow down and someone sends a frantic batch of emails.',
                after: 'Around 80 personalized pitches go out daily on schedule, keeping corporate and seasonal inquiries steady.'
            },
            {
                label: 'Evening WhatsApp chats',
                before: 'A buyer messages at 8 PM, waits until tomorrow afternoon, and books another supplier.',
                after: 'Helpful replies go out within seconds, gather key details, and hand ready buyers to your phone.'
            },
            {
                label: 'Proposal speed',
                before: 'Staff spend hours assembling custom decks or banquet estimates by hand.',
                after: 'Brand templates turn proposals and quotes around in minutes.'
            }
        ],
        honestNoteTitle: 'Clean outreach, zero spam dumps',
        honestNoteBody: [
            'Buying cheap bulk email dumps ruins your sender reputation fast. We build smaller, verified lists and write short emails relevant to the actual recipient, like corporate hamper pitches ahead of festive dates.',
            'On WhatsApp, automation handles routine questions and order capture, then hands custom or urgent conversations straight to a human.'
        ],
        proofPartnerIds: ['your-huckleberry', 'nas-design'],
        faqs: [
            {
                q: 'How many outreach emails do you typically run?',
                a: 'At Your Huckleberry we send around 80 custom pitch emails per day, keeping volume steady so domains stay healthy and replies stay high quality.'
            },
            {
                q: 'Does WhatsApp automation handle Tamil and English?',
                a: 'Yes. Rose Chemicals runs live local-language conversational ordering built with Sarvam AI, and flows handle Tamil, English, and Tanglish.'
            },
            {
                q: 'Can my team step into any chat manually?',
                a: 'Any time. Custom quotes or urgent buyers alert your staff right away so you stay in charge of closing.'
            },
            {
                q: 'I have never done outbound pitching before. Can I still call?',
                a: 'Of course. Give us a free call, tell us what you sell, and we will map out who to pitch and how it works in plain language.'
            }
        ]
    },
    {
        slug: 'team-automation',
        shortLabel: 'Multi-Team Automation',
        eyebrow: 'Pillar 03 · Internal Ops & Private AI',
        title: 'Multi-Team Ops &',
        highlight: 'Internal AI Automation',
        summary:
            'We step inside 5 to 50+ person companies, sit with each department, and automate slow daily chores. At LiteLab, that cut 3 people’s full-day PPT work to 20 minutes and compressed 15 days of Tally entry into a single prompt.',
        snapshotValue: '20 min',
        snapshotLabel: 'PPT deck turnaround',
        snapshotNote: 'Down from 3 people working a full day inside LiteLab Design Consultants.',
        bestFor: [
            'Companies spending full days on client pitch decks, spec sheets, installation sheets, or brand collateral',
            'Accounts teams manually entering Excel transaction sheets into Tally every month',
            'Growing practices wanting practical AI plugins, internal academies, and clear cost advice across departments'
        ],
        whatWeRun: [
            {
                title: 'Brand-Template PPT Pipelines',
                description:
                    'Extracts your official brand template assets and turns one prompt into an analyzed, image-ready presentation. At LiteLab, 3 people’s day of work now takes 20 minutes.'
            },
            {
                title: 'Excel-to-Tally Accounts Automation',
                description:
                    'Drop transaction spreadsheets in and draft entries straight into Tally from a single prompt, clearing 15-day manual backlogs rapidly.'
            },
            {
                title: 'Spec Sheets, Installation Sheets & Plugins',
                description:
                    'Repeatable pipelines for technical documentation, custom software plugins, and structured deliverables across engineering and design teams.'
            },
            {
                title: 'Internal Portals & Academies',
                description:
                    'Custom apps, offline-ready field PWAs, and training portals like our work on LightRite Academy and kitchen admin dashboards.'
            },
            {
                title: 'AI Tooling & Token Capacity Advisory',
                description:
                    'Straight answers on which AI tools are worth paying for, how token limits scale, and hands-on training so staff actually use what is built.'
            },
            {
                title: 'Ongoing Fixes & New Automations',
                description:
                    'As new issues pop up across HR, Accounts, Design, or Planning, we fix them inside the same ongoing monthly rhythm.'
            }
        ],
        departmentList: [
            { team: 'Design & Content', example: 'One-prompt PPT decks with extracted brand assets and automated image generation.' },
            { team: 'Accounts & Tally', example: 'Excel transaction sheets drafted straight into Tally from a single prompt.' },
            { team: 'Technical Docs', example: 'Automated installation sheets, product spec sheets, and custom CAD/workflow plugins.' },
            { team: 'HR & Branding', example: 'Internal templates, festive gift box/voucher workflows, and admin automation.' },
            { team: 'Training & Academy', example: 'Internal learning portals such as LightRite Academy and team AI onboarding.' },
            { team: 'Advisory', example: 'Practical guidance on CAD/video animation workflows, IoT customization, and AI token budgets.' }
        ],
        first30Days: [
            { week: 'Week 1', title: 'Sit With Your Teams', detail: 'Look directly at real Excel sheets, Tally files, PPT templates, and CAD/video processes.' },
            { week: 'Week 2', title: 'Build the Biggest Time-Saver', detail: 'Pick the single task burning the most staff hours and ship a working pipeline quickly.' },
            { week: 'Week 3', title: 'Staff Rollout & Plugins', detail: 'Walk your team through the workflow in plain English or Tamil and smooth out daily edge cases.' },
            { week: 'Week 4', title: 'Move to the Next Department', detail: 'Once Team 1 saves real hours, tackle the next slow job across Accounts, Design, HR, or Ops.' }
        ],
        beforeAfter: [
            {
                label: 'Client PPT decks',
                before: 'Three team members spend a full working day assembling images and formatting one deck.',
                after: 'Brand template assets plus one prompt deliver the draft presentation in about 20 minutes.'
            },
            {
                label: 'Tally accounting',
                before: 'Accounts staff spend up to 15 days keying transaction rows from Excel into Tally by hand.',
                after: 'Drop in the Excel sheet and draft directly into Tally from one prompt.'
            },
            {
                label: 'AI adoption',
                before: 'Departments test random paid tools with no guidance on token limits or real ROI.',
                after: 'One hands-on partner advises every team on tools, capacity, and practical daily use.'
            }
        ],
        honestNoteTitle: 'Built around tools your staff already knows',
        honestNoteBody: [
            'You rarely need to throw away Tally, Excel, PowerPoint, or CAD to move faster. Most big time savings come from connecting those exact files with clean, reliable pipelines.',
            'We sign NDAs upfront and keep accounts, code, and company data inside your own control.'
        ],
        proofPartnerIds: ['litelab'],
        faqs: [
            {
                q: 'Can you automate Tally from Excel safely?',
                a: 'Yes. Accounts keeps full review control while the pipeline drafts entries directly from your structured Excel sheets, cutting weeks of repetitive typing.'
            },
            {
                q: 'How does the 20-minute PPT pipeline keep our brand look?',
                a: 'We extract your real brand fonts, layouts, and template assets upfront so every generated deck looks like your studio designed it.'
            },
            {
                q: 'Do you help us pick the right AI plans and token limits?',
                a: 'Yes. Advising teams on model choices, token capacity, and practical employee training is a core part of our monthly work at LiteLab.'
            },
            {
                q: 'We only have a rough idea of what is slow. Can we still talk?',
                a: 'Absolutely. Reach out for a free chat and we will walk through your day-to-day work together to spot the easiest wins first.'
            }
        ]
    }
];

export const SERVICE_CATEGORY_MAP = Object.fromEntries(
    SERVICE_CATEGORIES.map((s) => [s.slug, s])
) as Record<ServiceCategory['slug'], ServiceCategory>;
