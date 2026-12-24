import rioWebp from '../assets/characters/rio.webp';
import rioPng from '../assets/characters/rio.png';
import jaxWebp from '../assets/characters/jax.webp';
import jaxPng from '../assets/characters/jax.png';
import arloWebp from '../assets/characters/arlo.webp';
import arloPng from '../assets/characters/arlo.png';
import trioHeroWebp from '../assets/characters/trio-hero.webp';
import trioHeroPng from '../assets/characters/trio-hero.png';

import litelabLogo from '../assets/clients/litelab-logo.webp';
import nasLogo from '../assets/clients/nas-design-logo.webp';
import huckleberryLogo from '../assets/clients/huckleberry-logo.webp';
import sreeAmbalLogo from '../assets/clients/sree-ambal-logo.webp';
import roseChemicalsLogo from '../assets/clients/rose-chemicals-logo.webp';

export const CHARACTER_MEDIA = {
    trio: {
        webp: trioHeroWebp,
        png: trioHeroPng,
        width: 694,
        height: 714,
        alt: 'Rio, Jax, and Arlo — the three specialist divisions of A Generative Slice Dedicated AI Wing in Chennai'
    },
    rio: {
        webp: rioWebp,
        png: rioPng,
        alt: 'Rio — Brand, Web, and Daily AI Content Wing lead at A Generative Slice'
    },
    jax: {
        webp: jaxWebp,
        png: jaxPng,
        alt: 'Jax — Lead Generation, Client Pitching, and Conversion Automation Wing lead at A Generative Slice'
    },
    arlo: {
        webp: arloWebp,
        png: arloPng,
        alt: 'Arlo — Internal Operations, Multi-Team Automation, and Deep Tech Wing lead at A Generative Slice'
    }
};

export interface WingDivision {
    id: 'rio' | 'jax' | 'arlo';
    name: string;
    role: string;
    wingTitle: string;
    tagline: string;
    description: string;
    webp: string;
    png: string;
    alt: string;
    accent: string;
    badgeBg: string;
    capabilities: string[];
    provenWith: string;
}

export const AI_WING_DIVISIONS: WingDivision[] = [
    {
        id: 'rio',
        name: 'Rio',
        role: 'Brand, Web & Daily Content Wing',
        wingTitle: 'Websites, AI Content Pipelines & Search Visibility',
        tagline: 'Your brand looks sharp and shows up every single day.',
        description:
            'We build fast, conversion-ready websites and run automated daily AI video and social content pipelines — paired with ongoing SEO and Meta Ads so your business stays visible while you focus on delivery.',
        webp: rioWebp,
        png: rioPng,
        alt: CHARACTER_MEDIA.rio.alt,
        accent: 'text-orange-600 dark:text-orange-400',
        badgeBg: 'bg-orange-500/10 border-orange-500/20 text-orange-700 dark:text-orange-300',
        capabilities: [
            'High-conversion company websites & custom ordering hubs',
            'Automated daily AI video & social media content pipelines',
            'Local SEO, Google visibility & Meta Ads campaign execution',
            'Brand visuals, executive pitch decks & creative direction'
        ],
        provenWith: 'Active with NAS Design & Construction and Your Huckleberry'
    },
    {
        id: 'jax',
        name: 'Jax',
        role: 'Leads, Pitching & Conversion Wing',
        wingTitle: 'Client Pitching, Outreach & Sales Automation',
        tagline: 'We find your ideal buyers, pitch them, and follow up nonstop.',
        description:
            'Stop chasing inquiries manually or letting hot leads go cold. We wire automated prospecting, personalized client pitching, WhatsApp Business API conversations, and CRM follow-ups that turn attention into booked sales.',
        webp: jaxWebp,
        png: jaxPng,
        alt: CHARACTER_MEDIA.jax.alt,
        accent: 'text-slate-900 dark:text-white',
        badgeBg: 'bg-slate-900/10 dark:bg-white/10 border-slate-900/20 dark:border-white/20 text-slate-900 dark:text-white',
        capabilities: [
            'Verified B2B lead discovery & tailored daily client pitching',
            'WhatsApp Business API & Tamil/English AI sales assistants',
            'Instant inquiry follow-up & automated quote generation',
            'CRM pipeline automation & conversion tracking'
        ],
        provenWith: 'Active with Your Huckleberry & internal Slice outreach engines'
    },
    {
        id: 'arlo',
        name: 'Arlo',
        role: 'Operations, AI & Deep Tech Wing',
        wingTitle: 'Multi-Team Process Automation & Internal Systems',
        tagline: 'We audit every division and eliminate repetitive manual work.',
        description:
            'We plug directly into your teams — Planning, Design, BOQ, Accounts, HR, or Operations — map the manual bottlenecks draining hours each week, and engineer reliable internal software and private AI tools.',
        webp: arloWebp,
        png: arloPng,
        alt: CHARACTER_MEDIA.arlo.alt,
        accent: 'text-emerald-700 dark:text-emerald-400',
        badgeBg: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-700 dark:text-emerald-300',
        capabilities: [
            'End-to-end workflow audits across every company department',
            'BOQ, design, accounts, HR & multi-team process automation',
            'Custom dashboards, trading ERPs, document OCR & internal portals',
            'Private cloud or offline local AI tools owned by your company'
        ],
        provenWith: 'Embedded 6+ months across LiteLab’s 35-person practice'
    }
];

export interface ActivePartner {
    id: string;
    name: string;
    industry: string;
    location: string;
    engagementType: string;
    tenure: string;
    logo: string;
    url: string;
    summary: string;
    whatWeRun: string[];
    outcome: string;
    wingsUsed: ('Rio' | 'Jax' | 'Arlo')[];
}

export const ACTIVE_PARTNERS: ActivePartner[] = [
    {
        id: 'litelab',
        name: 'LiteLab Design Consultants LLP',
        industry: 'International Architectural Lighting Consultancy',
        location: 'Chennai · Bengaluru · Hyderabad · Dubai · Milan · Colombo',
        engagementType: 'Embedded Multi-Team AI & Automation Wing',
        tenure: '6+ Months Active Partner',
        logo: litelabLogo,
        url: 'https://www.litelab.in/',
        summary:
            'Embedded directly inside a ~35-person international lighting design practice spanning Planning, Design, BOQ, Content Creation, Accounts, and HR.',
        whatWeRun: [
            'Automated workflows across 3 distinct internal project teams',
            'Built multiple bespoke internal solutions spanning BOQ, design coordination, content, accounts & HR',
            'Ongoing weekly embedded tech leadership and process optimization'
        ],
        outcome:
            'Continuous multi-division automation without hiring a full-time internal engineering department.',
        wingsUsed: ['Arlo', 'Rio', 'Jax']
    },
    {
        id: 'nas-design',
        name: 'NAS Design & Construction',
        industry: 'Architecture & Turnkey Civil Engineering',
        location: 'Nungambakkam, Chennai',
        engagementType: 'Web Platform + Daily AI Content Wing',
        tenure: 'Active Partner · Expanding Retainer',
        logo: nasLogo,
        url: 'https://nasdesignconstruction.com/',
        summary:
            'Built their full digital presence and deployed an automated daily AI video and content creation pipeline publishing consistently across channels every day.',
        whatWeRun: [
            'Designed and engineered their flagship architecture & construction website',
            'Built and operate an end-to-end daily AI video & social content production pipeline',
            'Expanding monthly capacity with additional dedicated creative & tech execution'
        ],
        outcome:
            'Daily, consistent brand video output on autopilot — driving client expansion after Month 1.',
        wingsUsed: ['Rio', 'Arlo']
    },
    {
        id: 'your-huckleberry',
        name: 'Your Huckleberry',
        industry: 'Boutique 100% Eggless Patisserie & Cloud Kitchen',
        location: 'Nungambakkam & Thousand Lights, Chennai',
        engagementType: 'Web, SEO, Client Pitching & Ads Growth Wing',
        tenure: 'Active Partner · Expanding to Meta Ads',
        logo: huckleberryLogo,
        url: 'https://yourhuckleberry.in/',
        summary:
            'Replaced scattered manual DM orders with a custom ordering storefront, paired with continuous SEO, automated client pitching, and upcoming Meta Ads campaigns.',
        whatWeRun: [
            'Custom brand website and cake ordering experience at yourhuckleberry.in',
            'Ongoing local SEO optimization and automated B2B/event client pitching',
            'Transitioning into full monthly growth management including Meta Ads campaigns'
        ],
        outcome:
            'A complete outsourced digital growth wing handling web, search, outreach, and paid acquisition under one roof.',
        wingsUsed: ['Rio', 'Jax']
    }
];

export interface PastBuild {
    id: string;
    client: string;
    vertical: string;
    deliverable: string;
    summary: string;
    logo?: string;
    liveUrl?: string;
    caseStudyPath?: string;
}

export const PAST_BUILDS: PastBuild[] = [
    {
        id: 'sree-ambal',
        client: 'Sree Ambal Catering',
        vertical: 'Hospitality & Events',
        deliverable: 'Offline-First Banquet Inventory PWA',
        summary: 'Bilingual Tamil & English stock catalog that works reliably inside remote wedding halls with zero mobile signal.',
        logo: sreeAmbalLogo,
        liveUrl: 'https://a-generative-slice.github.io/sree-ambal-inventory/',
        caseStudyPath: '/insights/sree-ambal-catering/'
    },
    {
        id: 'rose-chemicals',
        client: 'Rose Chemicals',
        vertical: 'Industrial B2B Distribution',
        deliverable: 'B2B Portal + Sarvam AI WhatsApp Ordering',
        summary: 'Replaced manual phone-order dictation with local-language conversational WhatsApp ordering into a single live queue.',
        logo: roseChemicalsLogo,
        liveUrl: 'https://rosechemicals.in/',
        caseStudyPath: '/insights/rose-chemicals/'
    },
    {
        id: 'arusuvai-arasu',
        client: 'Arusuvai Arasu',
        vertical: 'Wedding & Banquet Catering',
        deliverable: '60-Second Automated Quote Generator',
        summary: 'Cut banquet proposal turnaround from 48 hours of manual calculation down to a branded PDF in under a minute.',
        liveUrl: 'https://a-generative-slice.github.io/arusuvaiarasu/'
    },
    {
        id: 'project-mald',
        client: 'Project Mald',
        vertical: 'Wholesale Trading ERP',
        deliverable: 'Vision-OCR Invoice & Multi-Currency ERP',
        summary: 'Automated invoice reading, multi-godown stock tracking, multi-currency FX (MVR/USD/EUR), and credit follow-ups.',
        liveUrl: 'https://github.com/A-Generative-Slice/ProjectMald'
    },
    {
        id: 'nas-internationals',
        client: 'NAS Internationals',
        vertical: 'Travel & Global Visa Advisory',
        deliverable: 'AI Document Verification & Client Portal',
        summary: 'Pre-flight AI document auditing and self-serve milestone tracking for international visa applicants.',
        liveUrl: 'https://nasinternationals.com/'
    },
    {
        id: 'velvet-trunk',
        client: 'Velvet Trunk',
        vertical: 'Luxury Pop-Up Exhibitions',
        deliverable: 'Interactive Floorplan Stall Booking',
        summary: 'Visual SVG stall reservation system with instant automated vendor invoicing and zero double-bookings.',
        liveUrl: 'https://a-generative-slice.github.io/VelvetTrunk/'
    }
];

export const COMPARISON_ROWS = [
    {
        dimension: 'How It Starts',
        inHouse: 'Months of hiring, interviews, onboarding & trial-and-error',
        oneOffAgency: 'Quick sales pitch for one isolated project',
        aiWing: 'Free deep business audit across your real workflows & pain points'
    },
    {
        dimension: 'What Gets Covered',
        inHouse: 'Need 3–4 separate hires (Dev, AI, Content, Marketing)',
        oneOffAgency: 'Only one silo — website OR ads OR a single script',
        aiWing: 'Your entire technical wing: Content, Leads, Pitching, Web & Internal Automation'
    },
    {
        dimension: 'After Launch',
        inHouse: 'High salary overhead and attrition risk if staff quit',
        oneOffAgency: 'Project delivered, invoice cleared, agency disappears',
        aiWing: 'Embedded every month — maintaining, optimizing & automating the next bottleneck'
    },
    {
        dimension: 'Speed to Real Impact',
        inHouse: 'Slow ramp-up while building tools from scratch',
        oneOffAgency: 'Long approval chains and account-manager delays',
        aiWing: 'Powered by our battle-tested Slice engines so live systems ship in weeks'
    },
    {
        dimension: 'Accountability',
        inHouse: 'You manage, supervise, and coordinate every specialist',
        oneOffAgency: 'Blame games between your web vendor, ads vendor & IT guy',
        aiWing: 'One founder-led Chennai team directly accountable on phone & WhatsApp'
    },
    {
        dimension: 'Ownership & Transparency',
        inHouse: 'Knowledge leaves when key employees resign',
        oneOffAgency: 'Often locked behind agency accounts or opaque code',
        aiWing: 'Clean documentation, full code & account ownership, zero black boxes'
    }
];

export const PROCESS_STEPS = [
    {
        step: '01',
        title: 'Free Deep Business Audit',
        subtitle: 'We study how your company actually runs',
        description:
            'We sit down with you — in person in Chennai or on a call — and inspect every bottleneck: slow content, dropped leads, manual BOQ/invoicing, WhatsApp chaos, or disconnected spreadsheets. Zero sales pressure.'
    },
    {
        step: '02',
        title: 'First 30-Day Quick Wins',
        subtitle: 'Immediate relief on your highest pain point',
        description:
            'Instead of a six-month theoretical roadmap, we tackle the single workflow hurting you most first — whether that is daily AI video content, automated client pitching, a high-converting site, or internal team automation.'
    },
    {
        step: '03',
        title: 'Your Permanent Monthly AI Wing',
        subtitle: 'Continuous automation across every division',
        description:
            'Every month we stay embedded as your dedicated technical department — expanding into new teams, running campaigns, refining AI pipelines, and keeping every system sharp as your business grows.'
    }
];

export const HOME_FAQS = [
    {
        q: 'What does "Dedicated AI & Tech Wing" actually mean for my company?',
        a: 'Instead of hiring separate people for content creation, lead generation, website management, and internal automation — or dealing with agencies that build one project and vanish — A Generative Slice plugs into your company as your permanent outsourced technical wing on a stable monthly engagement. We continuously audit your processes, automate manual work, run your digital growth pipelines, and maintain everything end to end.'
    },
    {
        q: 'What types of companies work best with A Generative Slice?',
        a: 'Established, growing businesses (typically 5 to 50+ people) with real daily operational pain points and no full-time internal AI department. Our active partners span international architectural lighting consultancies (LiteLab), architecture and construction studios (NAS Design & Construction), and boutique F&B brands (Your Huckleberry), alongside hospitality, manufacturing, and distribution firms across Chennai and beyond.'
    },
    {
        q: 'Do you only automate internal work, or do you also handle content, leads, and marketing?',
        a: 'We cover the entire technical and digital growth side of your company under three coordinated wings: Brand, Websites & Daily AI Content (Rio), Lead Generation, Client Pitching & Conversion Automation (Jax), and Multi-Team Internal Operations & Deep Tech (Arlo). You can start with the one wing you need most today and expand as we prove results.'
    },
    {
        q: 'Do I or my staff need to know coding or AI tools to work with you?',
        a: 'Not at all. We speak plain business English (and Tamil when helpful), build dead-simple dashboards and WhatsApp workflows your existing team can run effortlessly, and stay reachable directly on phone and WhatsApp whenever anything needs tweaking.'
    },
    {
        q: 'How does the free Business AI Audit work — and how do you structure retainers?',
        a: 'First, we spend a free consultation understanding your divisions, daily bottlenecks, and growth goals. Because every company’s size and pain points are completely different, we never publish rigid cookie-cutter price tags — instead, we present a clear, tailored monthly partnership plan privately after the audit so you only commit when the value is unmistakable.'
    },
    {
        q: 'Who owns our website, data, accounts, and custom automations?',
        a: 'You do. Every domain, ad account, database, and bespoke system we build for your business stays under your control with clear documentation and NDA protection. We keep partners long-term because we deliver measurable monthly value — never through lock-in.'
    }
];
