import { Link } from 'react-router-dom';
import {
    Target, ShieldCheck, GraduationCap, MapPin, Building, ArrowRight,
    ArrowUpRight, Compass, Cpu, Sparkles, Clock
} from 'lucide-react';
import { FaGithub, FaInstagram, FaLinkedin, FaWhatsapp } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { companyContacts } from '../data/config';

const JOURNEY = [
    {
        step: '01',
        label: 'Where It Started',
        title: 'Graphics Slice & the AI wake-up call',
        body: 'Before A Generative Slice, Mohammed ran freelance content and graphics work under Graphics Slice, often pricing pieces around 200 to 300 rupees. As AI tools started generating passable visuals from a single prompt, surface-level production stopped being defensible. That pushed the focus deeper into engineering and real business problems.'
    },
    {
        step: '02',
        label: 'Learning Differently',
        title: 'Real-life analogies and local AI builds',
        body: 'While studying AI and Data Science Engineering, memorizing pages overnight never clicked. Every core subject was studied from scratch through real-life analogies, deep research sessions, and working builds across edge computing and local LLM models.'
    },
    {
        step: '03',
        label: 'Taking a Stand',
        title: 'Saying no to pay-to-intern culture',
        body: 'When college credits required an internship, too many listings asked students to pay money just to join. Companies doing real client work pay learners or mentor them honestly. That frustration led to registering A Generative Slice officially under MSME UDYAM-TN-02-0471493 and pivoting from graphics to practical AI systems.'
    },
    {
        step: '04',
        label: '365 Days Later',
        title: 'From early websites to embedded AI Wings',
        body: 'The first year went into websites, online stores, offline PWAs, and deep business research. Stepping inside LiteLab changed everything. Watching an internal IT team already handle their website made it obvious that real value lives in solving slow daily work across every department. Today three active monthly partners run on that model.'
    }
];

const PRINCIPLES = [
    {
        icon: Compass,
        title: 'Audit the real work first',
        body: 'We sit with design, accounts, sales, or kitchen teams and watch the actual spreadsheets, PDFs, and WhatsApp chats before recommending any automation.'
    },
    {
        icon: Cpu,
        title: 'Build on tools teams already know',
        body: 'You rarely need to throw away Tally, Excel, PowerPoint, or AutoCAD. Connecting the files your staff already opens every morning gets faster adoption.'
    },
    {
        icon: ShieldCheck,
        title: 'Full ownership and straight talk',
        body: 'Every domain, ad account, analytics property, and code repository stays under your name with NDA protection on request. Monthly scopes stay private and honest.'
    },
    {
        icon: Sparkles,
        title: 'Open door for curious callers',
        body: 'You do not need technical background or a finished brief to talk to us. Call or message free, ask rough questions, and leave with clear next steps.'
    }
];

export const About = () => {
    return (
        <section id="about" className="py-32 px-6 relative z-10 bg-[#fafafa] dark:bg-[#0a0a0a]">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[1px] bg-gradient-to-r from-transparent via-black/10 dark:via-white/10 to-transparent" />

            <div className="max-w-6xl mx-auto">
                {/* Hero */}
                <div className="text-center mb-20 max-w-4xl mx-auto">
                    <div className="inline-flex items-center gap-2 text-orange-500 font-bold tracking-widest uppercase text-xs mb-4">
                        <Target className="w-4 h-4" />
                        Our Story &amp; Mission
                    </div>
                    <h1 className="text-4xl md:text-5xl font-black text-black dark:text-white mb-6 tracking-tight leading-tight">
                        From Graphics Slice to a{' '}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">
                            Dedicated AI &amp; Tech Wing
                        </span>
                    </h1>
                    <p className="text-black/65 dark:text-white/65 text-lg leading-relaxed max-w-3xl mx-auto">
                        A Generative Slice is an MSME-registered studio in Nungambakkam, Chennai, founded by Mohammed Hussain. Over 365 days of hands-on building, we shifted from one-off websites to working inside growing companies every month, automating the slow work across decks, Tally, AutoCAD, daily reels, websites, and pitching.
                    </p>
                </div>

                {/* Founder Spotlight */}
                <div className="mb-20 rounded-[2.5rem] bg-white dark:bg-[#111] border border-black/5 dark:border-white/10 p-8 md:p-12 shadow-xl shadow-black/5 dark:shadow-none grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                    <div className="lg:col-span-8">
                        <p className="text-xs font-bold uppercase tracking-widest text-orange-500 mb-2">Founder &amp; AI Systems Director</p>
                        <h2 className="text-3xl md:text-4xl font-black text-black dark:text-white tracking-tight mb-4">
                            Mohammed Hussain
                        </h2>
                        <div className="space-y-4 text-sm sm:text-base text-black/65 dark:text-white/65 leading-relaxed mb-6">
                            <p>
                                Trained in AI and Data Science Engineering, Mohammed built A Generative Slice after realizing two things at once: surface-level freelance graphics would not survive prompt-driven AI, and students rarely get real project exposure before entering the workforce.
                            </p>
                            <p>
                                The real business shift happened while embedded inside LiteLab Design Consultants LLP. Working directly with their CEO, design team, accounts lead, and AutoCAD engineers proved that business owners care far more about reclaiming full working days than buying another static website. That realization shapes every monthly partnership we run today.
                            </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-3">
                            <a
                                href="https://github.com/smdhussain06"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-black/5 dark:bg-white/5 hover:bg-orange-500 hover:text-white text-xs font-bold text-black dark:text-white transition-all"
                            >
                                <FaGithub className="w-4 h-4" /> @smdhussain06
                            </a>
                            <a
                                href={companyContacts.socials.x}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-black/5 dark:bg-white/5 hover:bg-orange-500 hover:text-white text-xs font-bold text-black dark:text-white transition-all"
                            >
                                <FaXTwitter className="w-4 h-4" /> @smdhussain06
                            </a>
                            <a
                                href={companyContacts.socials.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-black/5 dark:bg-white/5 hover:bg-orange-500 hover:text-white text-xs font-bold text-black dark:text-white transition-all"
                            >
                                <FaLinkedin className="w-4 h-4" /> Company LinkedIn
                            </a>
                            <a
                                href={companyContacts.socials.instagram}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-black/5 dark:bg-white/5 hover:bg-orange-500 hover:text-white text-xs font-bold text-black dark:text-white transition-all"
                            >
                                <FaInstagram className="w-4 h-4" /> Instagram
                            </a>
                            <a
                                href={companyContacts.whatsappUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-500 hover:text-white text-xs font-bold transition-all"
                            >
                                <FaWhatsapp className="w-4 h-4" /> WhatsApp
                            </a>
                        </div>
                    </div>

                    <div className="lg:col-span-4">
                        <div className="rounded-3xl bg-[#0a0a0a] border border-black/10 dark:border-white/10 p-7 text-left shadow-xl relative overflow-hidden">
                            <div className="absolute inset-0 bg-[radial-gradient(circle_at_90%_0%,rgba(255,92,0,0.2),transparent_60%)] pointer-events-none" />
                            <div className="relative z-10 space-y-5">
                                <p className="text-[10px] font-bold uppercase tracking-widest text-orange-400">Studio Snapshot</p>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <p className="text-3xl font-black text-white">3</p>
                                        <p className="text-xs text-white/60">Active monthly partners</p>
                                    </div>
                                    <div>
                                        <p className="text-3xl font-black text-white">6</p>
                                        <p className="text-xs text-white/60">Earlier shipped systems</p>
                                    </div>
                                    <div>
                                        <p className="text-3xl font-black text-white">365</p>
                                        <p className="text-xs text-white/60">Days of focused building</p>
                                    </div>
                                    <div>
                                        <p className="text-3xl font-black text-orange-400">Free</p>
                                        <p className="text-xs text-white/60">Initial walk-through call</p>
                                    </div>
                                </div>
                                <p className="pt-4 border-t border-white/10 text-[11px] font-mono text-white/55">
                                    MSME: UDYAM-TN-02-0471493 · Chennai
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Origin Timeline */}
                <div className="mb-24">
                    <div className="max-w-2xl mb-10">
                        <p className="inline-flex items-center gap-2 text-orange-500 font-bold uppercase tracking-widest text-xs mb-3">
                            <Clock className="w-3.5 h-3.5" /> The 365-Day Evolution
                        </p>
                        <h2 className="text-3xl md:text-4xl font-black text-black dark:text-white tracking-tight">
                            How the studio actually took shape
                        </h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {JOURNEY.map((item) => (
                            <div
                                key={item.step}
                                className="rounded-3xl p-8 bg-white dark:bg-[#111] border border-black/5 dark:border-white/10 shadow-sm hover:border-orange-500/35 transition-all"
                            >
                                <div className="flex items-center justify-between gap-3 mb-4">
                                    <span className="text-[11px] font-bold uppercase tracking-widest text-orange-500">
                                        {item.label}
                                    </span>
                                    <span className="font-mono text-2xl font-black text-black/10 dark:text-white/10">
                                        {item.step}
                                    </span>
                                </div>
                                <h3 className="text-xl font-black text-black dark:text-white mb-3 tracking-tight">
                                    {item.title}
                                </h3>
                                <p className="text-sm text-black/65 dark:text-white/65 leading-relaxed">
                                    {item.body}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* How We Work Principles */}
                <div className="mb-24">
                    <div className="max-w-2xl mb-10">
                        <p className="text-orange-500 font-bold uppercase tracking-widest text-xs mb-3">Operating Principles</p>
                        <h2 className="text-3xl md:text-4xl font-black text-black dark:text-white tracking-tight">
                            How we work inside real companies
                        </h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {PRINCIPLES.map((item) => (
                            <div
                                key={item.title}
                                className="rounded-3xl p-8 bg-white dark:bg-[#111] border border-black/5 dark:border-white/10 flex items-start gap-5"
                            >
                                <div className="w-12 h-12 rounded-2xl bg-orange-500/10 text-orange-500 flex items-center justify-center shrink-0">
                                    <item.icon className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="text-lg font-black text-black dark:text-white mb-2 tracking-tight">
                                        {item.title}
                                    </h3>
                                    <p className="text-sm text-black/65 dark:text-white/65 leading-relaxed">
                                        {item.body}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Practical Education & Free Mentorship */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
                    <div className="bg-white dark:bg-[#111] p-8 md:p-10 rounded-3xl border border-black/5 dark:border-white/10 shadow-xl shadow-black/5 dark:shadow-none">
                        <div className="w-12 h-12 rounded-full bg-orange-500/10 flex items-center justify-center mb-6">
                            <ShieldCheck className="w-6 h-6 text-orange-500" />
                        </div>
                        <h3 className="text-2xl font-black text-black dark:text-white mb-4">Partnerships Built on Real Output</h3>
                        <p className="text-sm sm:text-base text-black/65 dark:text-white/65 leading-relaxed mb-4">
                            We are still a lean, founder-led studio preparing to grow our first full-time in-house crew as content and client demand scale. Every active partner works directly with Mohammed, starting with a free walk-through call, clear milestones, and written NDAs whenever needed.
                        </p>
                        <Link to="/projects/" className="inline-flex items-center gap-1.5 text-sm font-bold text-orange-600 dark:text-orange-400 hover:gap-2.5 transition-all">
                            See active monthly partners <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>

                    <div className="bg-white dark:bg-[#111] p-8 md:p-10 rounded-3xl border border-black/5 dark:border-white/10 shadow-xl shadow-black/5 dark:shadow-none">
                        <div className="w-12 h-12 rounded-full bg-orange-500/10 flex items-center justify-center mb-6">
                            <GraduationCap className="w-6 h-6 text-orange-500" />
                        </div>
                        <h3 className="text-2xl font-black text-black dark:text-white mb-4">Free Student Workshops &amp; Real Projects</h3>
                        <p className="text-sm sm:text-base text-black/65 dark:text-white/65 leading-relaxed mb-4">
                            Too many students graduate with certificates and zero real deployments while getting charged for internships and courses that teach theory alone. We run free hands-on AI sessions in Tamil and English covering prompt thinking, real-world workflows, and portfolio builds.
                        </p>
                        <Link to="/ai-for-humans/" className="inline-flex items-center gap-1.5 text-sm font-bold text-orange-600 dark:text-orange-400 hover:gap-2.5 transition-all">
                            Explore AI &amp; Humans workshops <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                </div>

                {/* Headquarters & Map */}
                <div className="bg-white dark:bg-[#111] rounded-[3rem] border border-black/5 dark:border-white/5 overflow-hidden shadow-2xl">
                    <div className="grid grid-cols-1 lg:grid-cols-2">
                        <div className="h-[400px] lg:h-auto relative bg-gradient-to-br from-[#1c1c1c] via-[#121212] to-[#0a0a0a] flex items-center justify-center p-8 overflow-hidden min-h-[360px]">
                            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,92,0,0.18),transparent_70%)] pointer-events-none" />
                            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

                            <div className="relative z-10 flex flex-col items-center text-center p-6">
                                <div className="w-24 h-24 rounded-3xl overflow-hidden border-2 border-orange-500/40 shadow-2xl mb-6 shadow-orange-500/20 bg-black/40 backdrop-blur-md">
                                    <img src="/logo.jpg" alt="A Generative Slice Insignia" className="w-full h-full object-cover" />
                                </div>
                                <div className="inline-flex items-center gap-2 bg-orange-500 text-white px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
                                    <Building className="w-3.5 h-3.5" /> Nungambakkam Studio
                                </div>
                                <h3 className="text-white text-3xl font-black tracking-tight mb-2">A Generative Slice</h3>
                                <p className="text-white/60 text-sm max-w-xs font-mono">13.05692° N, 80.24248° E · Chennai, India</p>
                            </div>
                        </div>

                        <div className="p-10 md:p-16 flex flex-col justify-center">
                            <div className="inline-flex items-center gap-3 text-orange-500 font-bold mb-6 bg-orange-500/10 px-4 py-2 rounded-xl w-fit">
                                <MapPin className="w-5 h-5" /> Visit Our Office
                            </div>
                            <h3 className="text-3xl font-black text-black dark:text-white mb-6">Based in the heart of Chennai.</h3>

                            <div className="bg-gray-50 dark:bg-[#0a0a0a] p-6 rounded-2xl border border-black/5 dark:border-white/5 mb-6">
                                <p className="text-lg font-medium text-black dark:text-white leading-relaxed">
                                    No: 144, Valluvar Kottam High Rd, <br />
                                    Nungambakkam, Chennai,<br />
                                    Tamil Nadu 600034
                                </p>
                                <div className="mt-4 flex flex-wrap gap-4 text-xs font-bold">
                                    <a
                                        href={companyContacts.mapsUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1 text-orange-600 dark:text-orange-400 hover:underline"
                                    >
                                        Open Google Maps <ArrowUpRight className="w-3.5 h-3.5" />
                                    </a>
                                    <a
                                        href={companyContacts.googleReviewUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1 text-black/60 dark:text-white/60 hover:text-orange-500"
                                    >
                                        Leave a Google Review <ArrowUpRight className="w-3.5 h-3.5" />
                                    </a>
                                </div>
                            </div>

                            <div className="w-full h-[200px] rounded-2xl overflow-hidden border border-black/5 dark:border-white/10 shadow-inner">
                                <iframe
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.6343516082496!2d80.24350107570494!3d13.058914612958431!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a526640c4a45a6d%3A0x6b4f707f18b14a60!2sValluvar%20Kottam%20High%20Rd%2C%20Nungambakkam%2C%20Chennai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1714809240321!5m2!1sen!2sin"
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0 }}
                                    allowFullScreen={false}
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    title="A Generative Slice Office Location"
                                ></iframe>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
