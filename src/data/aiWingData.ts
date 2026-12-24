import trioHeroWebp from '../assets/characters/trio-hero.webp';
import trioHeroPng from '../assets/characters/trio-hero.png';

import directorWebp from '../assets/characters/pose-director.webp';
import directorPng from '../assets/characters/pose-director.png';
import coffeeWaveWebp from '../assets/characters/pose-coffee-wave.webp';
import coffeeWavePng from '../assets/characters/pose-coffee-wave.png';
import laptopOpsWebp from '../assets/characters/pose-laptop-ops.webp';
import laptopOpsPng from '../assets/characters/pose-laptop-ops.png';
import megaphoneWebp from '../assets/characters/pose-megaphone.webp';
import megaphonePng from '../assets/characters/pose-megaphone.png';
import wrenchFixerWebp from '../assets/characters/pose-wrench-fixer.webp';
import wrenchFixerPng from '../assets/characters/pose-wrench-fixer.png';
import auditClipboardWebp from '../assets/characters/pose-audit-clipboard.webp';
import auditClipboardPng from '../assets/characters/pose-audit-clipboard.png';

import propCameraWebp from '../assets/props/prop-camera-clapper.webp';
import propCameraPng from '../assets/props/prop-camera-clapper.png';
import propGearsWebp from '../assets/props/prop-gears-laptop.webp';
import propGearsPng from '../assets/props/prop-gears-laptop.png';
import propRocketWebp from '../assets/props/prop-rocket.webp';
import propRocketPng from '../assets/props/prop-rocket.png';
import propMegaphoneWebp from '../assets/props/prop-megaphone-bubble.webp';
import propMegaphonePng from '../assets/props/prop-megaphone-bubble.png';

import litelabLogo from '../assets/clients/litelab-logo.webp';
import nasLogo from '../assets/clients/nas-design-logo.webp';
import huckleberryLogo from '../assets/clients/huckleberry-logo.webp';
import sreeAmbalLogo from '../assets/clients/sree-ambal-logo.webp';
import roseChemicalsLogo from '../assets/clients/rose-chemicals-logo.webp';

export interface VisualAsset {
    webp: string;
    png: string;
    width: number;
    height: number;
    alt: string;
}

export const STUDIO_VISUALS = {
    trio: {
        webp: trioHeroWebp,
        png: trioHeroPng,
        width: 694,
        height: 714,
        alt: 'A Generative Slice 3D studio character showcase representing content, sales, and operations automation'
    },
    director: {
        webp: directorWebp,
        png: directorPng,
        width: 431,
        height: 920,
        alt: '3D studio mascot holding a cinema clapperboard for daily AI video and website creation'
    },
    coffeeWave: {
        webp: coffeeWaveWebp,
        png: coffeeWavePng,
        width: 541,
        height: 920,
        alt: '3D studio mascot holding a coffee mug and waving hello'
    },
    laptopOps: {
        webp: laptopOpsWebp,
        png: laptopOpsPng,
        width: 458,
        height: 920,
        alt: '3D studio mascot working on a laptop for team workflow and internal software automation'
    },
    pitchLead: {
        webp: megaphoneWebp,
        png: megaphonePng,
        width: 503,
        height: 920,
        alt: '3D studio mascot holding an orange megaphone for client pitching and lead follow-ups'
    },
    fixer: {
        webp: wrenchFixerWebp,
        png: wrenchFixerPng,
        width: 488,
        height: 920,
        alt: '3D studio mascot holding a wrench across his shoulder representing fixing slow business workflows'
    },
    audit: {
        webp: auditClipboardWebp,
        png: auditClipboardPng,
        width: 378,
        height: 920,
        alt: '3D studio mascot holding a wooden clipboard and orange pen for free business walk-through audits'
    },
    propCamera: {
        webp: propCameraWebp,
        png: propCameraPng,
        width: 640,
        height: 558,
        alt: '3D stylized cinema camera and clapperboard prop'
    },
    propGears: {
        webp: propGearsWebp,
        png: propGearsPng,
        width: 640,
        height: 398,
        alt: '3D stylized interlocking gears and silver laptop prop'
    },
    propRocket: {
        webp: propRocketWebp,
        png: propRocketPng,
        width: 531,
        height: 640,
        alt: '3D stylized white and orange launch rocket prop'
    },
    propMegaphone: {
        webp: propMegaphoneWebp,
        png: propMegaphonePng,
        width: 640,
        height: 545,
        alt: '3D stylized orange megaphone and white speech bubble prop'
    }
} satisfies Record<string, VisualAsset>;

export type TrackId = 'content-web' | 'leads-pitching' | 'team-ops';

export interface ServiceTrack {
    id: TrackId;
    shortLabel: string;
    kicker: string;
    title: string;
    hook: string;
    description: string;
    characterKey: keyof typeof STUDIO_VISUALS;
    propKey: keyof typeof STUDIO_VISUALS;
    capabilities: string[];
    provenWith: string;
}

export const PRELOAD_VISUAL_URLS: string[] = [
    directorWebp,
    megaphoneWebp,
    laptopOpsWebp,
    auditClipboardWebp,
    wrenchFixerWebp,
    coffeeWaveWebp,
    propCameraWebp,
    propMegaphoneWebp,
    propGearsWebp,
    propRocketWebp
];

export const SERVICE_TRACKS: ServiceTrack[] = [
    {
        id: 'content-web',
        shortLabel: 'Videos & Web',
        kicker: 'Show up every day',
        title: 'Daily AI Videos, Websites & Ads',
        hook: 'Look sharp online without hiring a media crew.',
        description:
            'We build fast company websites and run daily AI video pipelines, local Chennai SEO, and Meta Ads — so your brand stays active every single day while you run your business.',
        characterKey: 'director',
        propKey: 'propCamera',
        capabilities: [
            'Fast websites & custom online ordering stores',
            'Daily AI reels & social posts made on autopilot',
            'Google visibility, local SEO & Meta Ads',
            'Clean brand visuals & pitch decks'
        ],
        provenWith: 'Live right now for NAS Design & Construction and Your Huckleberry'
    },
    {
        id: 'leads-pitching',
        shortLabel: 'Leads & Sales',
        kicker: 'Turn views into buyers',
        title: 'Client Pitching & WhatsApp Sales',
        hook: 'Find real buyers, pitch them daily, and never miss a reply.',
        description:
            'Stop chasing inquiries late at night or letting warm leads go cold. We set up daily client pitching, instant Tamil & English WhatsApp replies, and clean follow-ups that actually close deals.',
        characterKey: 'pitchLead',
        propKey: 'propMegaphone',
        capabilities: [
            'Finding verified local & B2B buyers',
            'Automated daily client pitching & follow-ups',
            'WhatsApp Business API replies in Tamil & English',
            '60-second quotes & simple lead tracking'
        ],
        provenWith: 'Live right now for Your Huckleberry & active Chennai outreach flows'
    },
    {
        id: 'team-ops',
        shortLabel: 'Team & AI',
        kicker: 'Kill boring office chores',
        title: 'Multi-Team Work & Internal AI',
        hook: 'Take manual copy-pasting off your staff’s plate.',
        description:
            'We sit with your actual teams — Planning, Design, BOQ, Accounts, HR, or Ops — find what eats up hours every week, and build simple internal tools and automations that run quietly in the background.',
        characterKey: 'laptopOps',
        propKey: 'propGears',
        capabilities: [
            'Hands-on workflow audit across every department',
            'BOQ, Excel, PDF bills, accounts & HR automation',
            'Custom dashboards, trading ERPs & internal portals',
            'Private AI tools that keep company files safe'
        ],
        provenWith: 'Running 6+ months across LiteLab’s 35-person lighting practice'
    }
];

export interface PainPointOption {
    id: string;
    label: string;
    track: TrackId;
    thirtyDayFix: string;
    partnerId: string;
}

export const PAIN_POINT_OPTIONS: PainPointOption[] = [
    {
        id: 'daily-videos',
        label: 'Posting reels every day',
        track: 'content-web',
        thirtyDayFix: 'Build your AI video pipeline so fresh branded reels ship every single day.',
        partnerId: 'nas-design'
    },
    {
        id: 'slow-site',
        label: 'Outdated website or store',
        track: 'content-web',
        thirtyDayFix: 'Launch a fast, mobile-first website or store built to turn visitors into WhatsApp calls.',
        partnerId: 'your-huckleberry'
    },
    {
        id: 'client-pitching',
        label: 'Finding & pitching clients',
        track: 'leads-pitching',
        thirtyDayFix: 'Find real buyers in your niche and run personal outreach every week without manual chasing.',
        partnerId: 'your-huckleberry'
    },
    {
        id: 'whatsapp-chaos',
        label: 'Slow WhatsApp follow-ups',
        track: 'leads-pitching',
        thirtyDayFix: 'Wire instant Tamil/English WhatsApp replies & order capture so hot inquiries never cool off.',
        partnerId: 'your-huckleberry'
    },
    {
        id: 'boq-excel',
        label: 'Manual BOQ & Excel work',
        track: 'team-ops',
        thirtyDayFix: 'Turn messy PDFs, quotes, and BOQ sheets into fast, repeatable automated workflows.',
        partnerId: 'litelab'
    },
    {
        id: 'accounts-hr',
        label: 'Accounts, HR & mail chores',
        track: 'team-ops',
        thirtyDayFix: 'Connect mail, billing, and team updates so your staff stops typing the same info twice.',
        partnerId: 'litelab'
    },
    {
        id: 'seo-ads',
        label: 'Google ranking & Meta Ads',
        track: 'content-web',
        thirtyDayFix: 'Fix your Chennai Google visibility and connect clean Meta Ads straight to WhatsApp.',
        partnerId: 'nas-design'
    }
];

export const BEFORE_AFTER_SCENES = [
    {
        label: 'Content',
        before: 'Last Instagram post was 3 weeks ago because nobody had time to shoot or edit.',
        after: 'Fresh AI-built reels and posts go out every single day on schedule.'
    },
    {
        label: 'New Leads',
        before: 'Someone messaged at 8 PM, got a reply next afternoon, and already booked a competitor.',
        after: 'Instant WhatsApp reply in seconds + polite automatic follow-up until they book.'
    },
    {
        label: 'Office Work',
        before: 'Staff spending 3 hours copying numbers between PDFs, emails, and Excel sheets.',
        after: 'Tools read files, update sheets, and draft quotes in under a minute.'
    },
    {
        label: 'Tech Support',
        before: 'Calling 4 different freelancers and hearing "that’s not my part" whenever something breaks.',
        after: 'One Chennai studio on WhatsApp that owns the whole technical side every month.'
    }
];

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
    characterKey: keyof typeof STUDIO_VISUALS;
    propKey: keyof typeof STUDIO_VISUALS;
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
            'Ongoing weekly tech support as their teams keep growing'
        ],
        scopeTags: ['Team Automation', 'Internal Tools', 'Multi-Division'],
        characterKey: 'laptopOps',
        propKey: 'propGears'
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
            'We built their main website and run their daily AI video pipeline — publishing fresh videos every single day so buyers constantly see their work.',
        whatWeRun: [
            'Designed and launched their architecture & construction website',
            'Built and operate an automated daily AI video & social pipeline',
            'Expanding our monthly scope together right after Month 1'
        ],
        scopeTags: ['Website', 'Daily AI Video', 'Growth'],
        characterKey: 'director',
        propKey: 'propCamera'
    },
    {
        id: 'your-huckleberry',
        name: 'Your Huckleberry',
        shortName: 'Your Huckleberry',
        industry: '100% Eggless Patisserie & Cake Kitchen',
        location: 'Nungambakkam & Thousand Lights, Chennai',
        tenure: 'Active · Adding Meta Ads',
        logo: huckleberryLogo,
        url: 'https://yourhuckleberry.in/',
        summary:
            'Moved them off messy Instagram DM ordering onto a crisp custom store at yourhuckleberry.in, paired with local SEO, automated client pitching, and upcoming Meta Ads.',
        whatWeRun: [
            'Custom cake ordering storefront built for fast mobile browsing',
            'Ongoing Chennai local SEO & automated B2B/event client pitching',
            'Stepping into full monthly growth + Meta Ads campaigns'
        ],
        scopeTags: ['Ordering Store', 'Local SEO', 'Pitching & Ads'],
        characterKey: 'pitchLead',
        propKey: 'propMegaphone'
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
        deliverable: 'Offline Banquet Inventory App',
        summary: 'Tamil & English stock app that keeps working inside wedding halls with zero mobile signal.',
        logo: sreeAmbalLogo,
        liveUrl: 'https://a-generative-slice.github.io/sree-ambal-inventory/',
        caseStudyPath: '/insights/sree-ambal-catering/'
    },
    {
        id: 'rose-chemicals',
        client: 'Rose Chemicals',
        vertical: 'B2B Distribution',
        deliverable: 'Portal + Tamil WhatsApp Ordering',
        summary: 'Replaced manual phone-call order writing with local-language WhatsApp ordering.',
        logo: roseChemicalsLogo,
        liveUrl: 'https://rosechemicals.in/',
        caseStudyPath: '/insights/rose-chemicals/'
    },
    {
        id: 'arusuvai-arasu',
        client: 'Arusuvai Arasu',
        vertical: 'Wedding Catering',
        deliverable: '60-Second Quote Builder',
        summary: 'Cut wedding proposal turnaround from 2 days of manual math down to one minute.',
        liveUrl: 'https://a-generative-slice.github.io/arusuvaiarasu/'
    },
    {
        id: 'project-mald',
        client: 'Project Mald',
        vertical: 'Wholesale Trading',
        deliverable: 'Bill-Reading Multi-Currency ERP',
        summary: 'Auto-reads supplier bills, tracks stock across godowns, and manages MVR/USD/EUR accounts.',
        liveUrl: 'https://github.com/A-Generative-Slice/ProjectMald'
    },
    {
        id: 'nas-internationals',
        client: 'NAS Internationals',
        vertical: 'Travel & Visa Advisory',
        deliverable: 'AI Document Check Portal',
        summary: 'Catches missing visa paperwork early and lets travelers track status themselves.',
        liveUrl: 'https://nasinternationals.com/'
    },
    {
        id: 'velvet-trunk',
        client: 'Velvet Trunk',
        vertical: 'Pop-Up Exhibitions',
        deliverable: 'Interactive Floorplan Booking',
        summary: 'Tap-to-book exhibition stall map with instant vendor invoices and zero double-bookings.',
        liveUrl: 'https://a-generative-slice.github.io/VelvetTrunk/'
    }
];

export const COMPARISON_ROWS = [
    {
        dimension: 'Getting Started',
        inHouse: 'Months of hiring, interviews & training',
        oneOffAgency: 'Quick pitch for one small project',
        aiWing: 'Free hands-on walk-through of your real daily headaches'
    },
    {
        dimension: 'What Gets Handled',
        inHouse: 'Need 3–4 salaries (Dev, Video, Marketing, Ops)',
        oneOffAgency: 'Only one piece — a website OR ads, never both',
        aiWing: 'Daily videos, websites, pitching, WhatsApp & team automation'
    },
    {
        dimension: 'After Month 1',
        inHouse: 'High payroll & risk of staff leaving',
        oneOffAgency: 'Invoice paid, agency disappears',
        aiWing: 'We stay every month — tuning, running & fixing the next bottleneck'
    },
    {
        dimension: 'Who You Talk To',
        inHouse: 'You manage and coordinate everyone yourself',
        oneOffAgency: 'Finger-pointing between 3 separate vendors',
        aiWing: 'Directly Mohammed & our Chennai studio on phone or WhatsApp'
    },
    {
        dimension: 'Ownership',
        inHouse: 'Knowledge walks out when employees quit',
        oneOffAgency: 'Often stuck inside agency accounts',
        aiWing: '100% yours — domains, code, ad accounts & data stay with you'
    }
];

export const PROCESS_STEPS = [
    {
        step: '01',
        title: 'Free Walk-Through',
        subtitle: 'Zero sales pressure',
        description:
            'We meet in Chennai or hop on a quick call, look at how your team actually works day to day, and point out the 2–3 things wasting the most time or losing leads.',
        characterKey: 'audit' as keyof typeof STUDIO_VISUALS
    },
    {
        step: '02',
        title: 'First 30-Day Win',
        subtitle: 'Real relief fast',
        description:
            'No six-month theory decks. We fix the single biggest headache first — whether that is daily reels, a fast website, WhatsApp pitching, or automating Excel/BOQ sheets.',
        characterKey: 'fixer' as keyof typeof STUDIO_VISUALS
    },
    {
        step: '03',
        title: 'Your Monthly Tech Wing',
        subtitle: 'We stay & keep building',
        description:
            'Every month we stay plugged into your business — keeping your content, ads, and tools running smoothly while automating the next slow task on your list.',
        characterKey: 'coffeeWave' as keyof typeof STUDIO_VISUALS
    }
];

export const HOME_FAQS = [
    {
        q: 'Wait — what do you actually do for my company every month?',
        a: 'Think of us as your own tech and AI department without hiring four full-time staff. Depending on what your business needs most, we run your daily AI videos, website, SEO, Meta Ads, client pitching, WhatsApp follow-ups, and internal team automations — and stay reachable every week.'
    },
    {
        q: 'What kind of businesses work best with A Generative Slice?',
        a: 'Growing businesses (usually 5 to 50+ people) that have real daily headaches — too much manual paperwork, inconsistent marketing, or missed leads — and don’t want to build a whole tech team from scratch. Right now we work monthly with an international lighting studio (LiteLab), an architecture & construction firm (NAS Design), and a boutique patisserie (Your Huckleberry).'
    },
    {
        q: 'Do my staff or I need to understand AI or coding?',
        a: 'Zero. We talk plain everyday English (and Tamil whenever you prefer). Everything we set up is dead-simple for your team to use on WhatsApp, Excel, or a clean browser screen — and if anything ever needs a tweak, you just message us.'
    },
    {
        q: 'Why don’t you put fixed prices on the website?',
        a: 'Because a 35-person lighting firm automating 3 internal teams needs something totally different from a bakery running daily videos and Meta Ads. We do a free walk-through first, see your exact goals, and share a clear monthly plan privately so you only pay for what actually moves the needle.'
    },
    {
        q: 'Can we start with just one problem first?',
        a: '100%. Almost every partner starts with one clear win — like daily videos or fixing a messy team process — sees it work in Month 1, and expands from there.'
    },
    {
        q: 'Who owns our website, ad accounts, and tools?',
        a: 'You do. Every domain, ad account, spreadsheet, and custom tool stays under your name with NDA protection. You stay with us because the monthly work is worth it — never because you’re locked in.'
    }
];
