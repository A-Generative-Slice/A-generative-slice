import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    ArrowRight, ArrowUpRight, MapPin, BookOpen, Check, Sparkles, GraduationCap,
    Film, Megaphone, Cpu
} from 'lucide-react';
import {
    ACTIVE_PARTNERS,
    CHARACTER_ACCENTS,
    SERVICE_CATEGORIES
} from '../data/servicesData';

const PILLAR_ICONS = {
    'content-web': Film,
    'leads-sales': Megaphone,
    'team-automation': Cpu
} as const;

/* Homepage depth: 3 AI Wing pillars, active monthly partners, local advantage, manifesto, insights. */
export const HomeDepth = () => {
    const auditChar = CHARACTER_ACCENTS.audit;

    return (
        <>
            {/* Three Core AI Wing Pillars */}
            <section className="py-24 px-6 relative">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-14">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="inline-flex items-center gap-2 text-orange-600 dark:text-orange-400 font-bold tracking-widest uppercase text-xs mb-4"
                        >
                            <MapPin className="w-3.5 h-3.5" /> What We Run Every Month
                        </motion.div>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-3xl md:text-5xl font-black text-black dark:text-white mb-5 tracking-tight"
                        >
                            One Chennai studio for{' '}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">
                                your entire AI &amp; tech side
                            </span>
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="text-black/60 dark:text-white/60 text-lg max-w-2xl mx-auto leading-relaxed"
                        >
                            Pick the category costing you the most time or missed business right now. Each page breaks down what we run every month and how the first 30 days unfold.
                        </motion.p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {SERVICE_CATEGORIES.map((cat, i) => {
                            const Icon = PILLAR_ICONS[cat.slug];
                            return (
                                <motion.div
                                    key={cat.slug}
                                    initial={{ opacity: 0, y: 24 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, margin: '-40px' }}
                                    transition={{ duration: 0.45, delay: i * 0.08 }}
                                >
                                    <Link
                                        to={`/services/${cat.slug}/`}
                                        className="group flex flex-col justify-between h-full bg-white dark:bg-[#111] border border-black/5 dark:border-white/10 rounded-3xl p-7 shadow-sm hover:border-orange-500/40 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
                                    >
                                        <div>
                                            <span className="w-12 h-12 rounded-2xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center mb-5 group-hover:bg-orange-500 group-hover:border-orange-500 transition-all duration-300">
                                                <Icon className="w-5 h-5 text-orange-500 group-hover:text-white transition-colors" />
                                            </span>
                                            <span className="block font-mono text-[11px] font-bold uppercase tracking-widest text-orange-500 mb-2">
                                                Pillar 0{i + 1}
                                            </span>
                                            <h3 className="text-xl font-black text-black dark:text-white tracking-tight mb-3 group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors">
                                                {cat.shortLabel}
                                            </h3>
                                            <p className="text-sm text-black/60 dark:text-white/60 leading-relaxed mb-6">
                                                {cat.summary}
                                            </p>
                                        </div>
                                        <span className="inline-flex items-center gap-1.5 text-sm font-bold text-orange-600 dark:text-orange-400">
                                            Read how it works
                                            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                                        </span>
                                    </Link>
                                </motion.div>
                            );
                        })}
                    </div>

                    <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm font-bold">
                        <Link to="/services/" className="inline-flex items-center gap-2 text-orange-600 dark:text-orange-400 hover:gap-3 transition-all">
                            Full AI Wing overview <ArrowRight className="w-4 h-4" />
                        </Link>
                        <Link to="/chennai/" className="inline-flex items-center gap-2 text-black/60 dark:text-white/60 hover:text-orange-500 transition-colors">
                            Browse Chennai specialties <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Active Monthly Partners — dark band */}
            <section className="py-24 px-6 bg-[#0a0a0a] dark:bg-[#111] relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(251,146,60,0.12),transparent_50%)] pointer-events-none" />
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
                <div className="max-w-6xl mx-auto relative z-10">
                    <div className="text-center mb-14">
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-orange-400 font-bold tracking-widest uppercase text-xs mb-4"
                        >
                            Active Monthly Partners
                        </motion.p>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-3xl md:text-5xl font-black text-white mb-5 tracking-tight"
                        >
                            Trusted inside real teams right now
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="text-white/60 text-lg max-w-2xl mx-auto leading-relaxed"
                        >
                            Three companies currently rely on us month after month — alongside six earlier production systems shipped across catering, manufacturing, trading, travel, and exhibitions.
                        </motion.p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                        {ACTIVE_PARTNERS.map((partner, i) => (
                            <motion.div
                                key={partner.id}
                                initial={{ opacity: 0, y: 24 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: '-40px' }}
                                transition={{ duration: 0.45, delay: i * 0.08 }}
                            >
                                <a
                                    href={partner.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group flex flex-col justify-between h-full bg-white/5 border border-white/10 rounded-3xl p-7 hover:bg-white/10 hover:border-orange-500/40 transition-all duration-300"
                                >
                                    <div>
                                        <div className="flex items-center justify-between gap-3 mb-5">
                                            <div className="w-12 h-12 rounded-2xl bg-white p-1.5 flex items-center justify-center shrink-0">
                                                <img src={partner.logo} alt={partner.name} className="w-full h-full object-contain" />
                                            </div>
                                            <ArrowUpRight className="w-4 h-4 text-white/35 group-hover:text-orange-400 transition-colors shrink-0" />
                                        </div>
                                        <span className="inline-block text-[10px] font-bold uppercase tracking-widest text-orange-400 mb-2">
                                            {partner.tenure}
                                        </span>
                                        <h3 className="font-black text-white text-xl tracking-tight mb-2">{partner.shortName}</h3>
                                        <p className="text-sm text-white/60 leading-relaxed mb-5">{partner.summary}</p>
                                    </div>
                                    <div className="flex flex-wrap gap-1.5">
                                        {partner.scopeTags.map((tag) => (
                                            <span key={tag} className="px-2.5 py-1 rounded-full bg-white/10 text-[10px] font-bold text-white/80">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </a>
                            </motion.div>
                        ))}
                    </div>

                    <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
                        <Link to="/projects/" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-orange-500 to-orange-600 text-white text-sm font-bold shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40 hover:scale-[1.02] transition-all duration-300">
                            See all partners &amp; earlier builds <ArrowRight className="w-4 h-4" />
                        </Link>
                        <Link to="/insights/" className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/20 text-white text-sm font-bold hover:bg-white/10 transition-all duration-300">
                            Read the case studies
                        </Link>
                    </div>
                </div>
            </section>

            {/* Local advantage + subtle cherry-on-the-top character accent */}
            <section className="py-24 px-6">
                <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-40px' }}
                        transition={{ duration: 0.5 }}
                    >
                        <p className="text-orange-500 dark:text-orange-400 font-bold tracking-widest uppercase text-xs mb-4">The local advantage</p>
                        <h2 className="text-3xl md:text-4xl font-black text-black dark:text-white mb-6 tracking-tight">
                            Why working with a Chennai studio matters
                        </h2>
                        <div className="space-y-4 text-black/60 dark:text-white/60 leading-relaxed">
                            <p>
                                Real business workflows in Chennai do not look like neat SaaS demos: inquiries land as WhatsApp voice notes, supplier bills are photographed on phones, staff switch between Tamil and English mid-sentence, and venues occasionally lose signal.
                            </p>
                            <p>
                                Being in Nungambakkam means direct accountability. You can walk through progress with Mohammed in person or over WhatsApp — no offshore handoffs, no ticket queues, and no rotating account managers.
                            </p>
                            <p>
                                And because we stay plugged in monthly instead of disappearing after launch, every website, ad flow, and internal tool keeps adapting as your team grows.
                            </p>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-40px' }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="relative bg-white dark:bg-[#111] border border-black/5 dark:border-white/10 rounded-3xl p-8 md:p-10 shadow-sm overflow-hidden"
                    >
                        <h3 className="font-black text-black dark:text-white tracking-tight text-lg mb-6">What you always get</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-end">
                            <div className="sm:col-span-8">
                                <ul className="space-y-5">
                                    {[
                                        { t: 'Free Business AI Audit', d: 'We map your bottlenecks first — zero sales pressure.' },
                                        { t: 'Private tailored scope', d: 'No generic public price boxes; only what helps your team.' },
                                        { t: 'First 30-day win', d: 'Tackle the loudest pain point fast before expanding.' },
                                        { t: 'Full ownership', d: 'Domains, ad accounts, repos, and data stay 100% yours.' }
                                    ].map((step, i) => (
                                        <li key={step.t} className="flex gap-3.5">
                                            <span className="w-7 h-7 rounded-full bg-orange-500/10 border border-orange-500/25 flex items-center justify-center shrink-0 font-mono text-[11px] font-bold text-orange-600 dark:text-orange-400">
                                                {i + 1}
                                            </span>
                                            <span>
                                                <span className="block font-bold text-black dark:text-white text-sm mb-0.5">{step.t}</span>
                                                <span className="block text-xs text-black/55 dark:text-white/55 leading-relaxed">{step.d}</span>
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            {/* Subtle cherry-on-the-top character accent */}
                            <div className="sm:col-span-4 flex justify-center sm:justify-end">
                                <img
                                    src={auditChar.src}
                                    alt={auditChar.alt}
                                    width={auditChar.width}
                                    height={auditChar.height}
                                    loading="lazy"
                                    className="max-h-48 sm:max-h-56 w-auto object-contain drop-shadow-[0_14px_22px_rgba(0,0,0,0.2)]"
                                />
                            </div>
                        </div>
                        <div className="mt-7 pt-5 border-t border-black/5 dark:border-white/10 flex flex-wrap gap-2">
                            {['You own everything', 'Tamil + English', 'NDA on request', 'Direct WhatsApp'].map((chip) => (
                                <span key={chip} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/5 border border-emerald-500/20 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                                    <Check className="w-3 h-3" /> {chip}
                                </span>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* AI & Humans manifesto teaser */}
            <section className="pb-24 px-6">
                <div className="max-w-6xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-40px' }}
                        transition={{ duration: 0.5 }}
                        className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-orange-500 via-orange-600 to-amber-600 p-8 md:p-12 shadow-2xl shadow-orange-500/25"
                    >
                        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:36px_36px] pointer-events-none" />
                        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                            <div>
                                <p className="inline-flex items-center gap-2 text-white/80 font-bold tracking-widest uppercase text-xs mb-4">
                                    <Sparkles className="w-3.5 h-3.5" /> AI &amp; Humans · Free Community Initiative
                                </p>
                                <h2 className="text-2xl md:text-4xl font-black text-white tracking-tight leading-tight mb-4">
                                    AI is not your competition. It’s your power tool.
                                </h2>
                                <p className="text-white/85 font-semibold leading-relaxed">
                                    “AI will not take your job. A person who knows how to use AI will take the job of a person who doesn’t.”
                                </p>
                            </div>
                            <div>
                                <p className="text-white/80 leading-relaxed mb-6">
                                    Along with our client work, we run free hands-on AI workshops in Chennai (and live online) for freshers and college students in Tamil and English.
                                </p>
                                <div className="flex flex-col sm:flex-row gap-3">
                                    <Link to="/ai-for-humans/" className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white text-orange-600 text-sm font-bold shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all duration-300">
                                        Read the manifesto <ArrowRight className="w-4 h-4" />
                                    </Link>
                                    <Link to="/ai-for-humans/" className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-white/40 text-white text-sm font-bold hover:bg-white/10 transition-all duration-300">
                                        <GraduationCap className="w-4 h-4" /> Free student workshops
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Reading teaser */}
            <section className="pb-24 px-6">
                <div className="max-w-6xl mx-auto">
                    <div className="bg-white dark:bg-[#111] border border-black/5 dark:border-white/10 rounded-3xl p-8 md:p-12 shadow-sm">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
                            <div>
                                <p className="text-orange-500 dark:text-orange-400 font-bold tracking-widest uppercase text-xs mb-3">From our insights</p>
                                <h2 className="text-2xl md:text-3xl font-black text-black dark:text-white tracking-tight">Practical guides before you start</h2>
                            </div>
                            <Link to="/insights/" className="inline-flex items-center gap-2 text-sm font-bold text-orange-600 dark:text-orange-400 hover:gap-3 transition-all shrink-0">
                                All insights <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Link to="/insights/custom-software-cost-chennai/" className="group border border-black/5 dark:border-white/10 rounded-2xl p-6 hover:border-orange-500/40 hover:shadow-md transition-all duration-300">
                                <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-orange-600 dark:text-orange-400 mb-3">
                                    <BookOpen className="w-3 h-3" /> Scoping guide · 10 min
                                </span>
                                <p className="font-black text-black dark:text-white leading-snug mb-2 group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors">
                                    How to scope &amp; evaluate an AI or software partner in Chennai
                                </p>
                                <p className="text-sm text-black/55 dark:text-white/55 leading-relaxed">
                                    What drives scope, how to compare proposals, and when a monthly AI Wing beats a one-off build.
                                </p>
                            </Link>
                            <Link to="/insights/ai-automation-real-estate-chennai/" className="group border border-black/5 dark:border-white/10 rounded-2xl p-6 hover:border-orange-500/40 hover:shadow-md transition-all duration-300">
                                <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-orange-600 dark:text-orange-400 mb-3">
                                    <BookOpen className="w-3 h-3" /> Industry playbook · 9 min
                                </span>
                                <p className="font-black text-black dark:text-white leading-snug mb-2 group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors">
                                    AI automation for Chennai real estate: leads &amp; site visits
                                </p>
                                <p className="text-sm text-black/55 dark:text-white/55 leading-relaxed">
                                    Stop portal lead leakage with instant WhatsApp follow-up, Tamil AI qualification, and automated booking.
                                </p>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};
