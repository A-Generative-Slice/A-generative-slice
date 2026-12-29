import { useMemo } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    ArrowRight, ArrowUpRight, CheckCircle2, ChevronRight, Layers, ShieldCheck, Sparkles,
    Film, Megaphone, Cpu
} from 'lucide-react';
import {
    ACTIVE_PARTNERS,
    SERVICE_CATEGORIES,
    SERVICE_CATEGORY_MAP,
    type ServiceCategory
} from '../data/servicesData';

const PILLAR_ICONS = {
    'content-web': Film,
    'leads-sales': Megaphone,
    'team-automation': Cpu
} as const;
import { breadcrumbList, faqPage, SITE, useJsonLd } from '../utils/seo';
import { FaqAccordion } from '../components/FaqAccordion';
import { ConversionCta } from '../components/ConversionCta';

export const ServiceCategoryPage = () => {
    const { slug } = useParams<{ slug: string }>();
    const data: ServiceCategory | undefined = slug
        ? SERVICE_CATEGORY_MAP[slug as ServiceCategory['slug']]
        : undefined;

    const schemas = useMemo(() => {
        if (!data) return null;
        return {
            service: {
                '@context': 'https://schema.org',
                '@type': 'Service',
                name: `${data.title} ${data.highlight}`,
                description: data.summary,
                url: `${SITE}/services/${data.slug}/`,
                provider: {
                    '@type': 'ProfessionalService',
                    name: 'A Generative Slice',
                    url: `${SITE}/`,
                    telephone: '+91-78128-91494',
                    email: 'smdhussain@agenerativeslice.com'
                },
                areaServed: ['Chennai', 'Tamil Nadu', 'India', 'Worldwide']
            },
            crumbs: breadcrumbList([
                { name: 'Home', path: '/' },
                { name: 'Services', path: '/services/' },
                { name: data.shortLabel, path: `/services/${data.slug}/` }
            ]),
            faq: faqPage(data.faqs)
        };
    }, [data]);

    useJsonLd(`service-${slug || 'none'}`, schemas?.service ?? null);
    useJsonLd(`service-crumbs-${slug || 'none'}`, schemas?.crumbs ?? null);
    useJsonLd(`service-faq-${slug || 'none'}`, schemas?.faq ?? null);

    if (!data) return <Navigate to="/services/" replace />;

    const proofPartners = ACTIVE_PARTNERS.filter((p) => data.proofPartnerIds.includes(p.id));
    const otherCategories = SERVICE_CATEGORIES.filter((c) => c.slug !== data.slug);
    const PillarIcon = PILLAR_ICONS[data.slug];

    return (
        <div
            key={data.slug}
            className="bg-[#fafafa] dark:bg-[#0a0a0a]"
        >
            {/* Hero */}
            <section className="pt-32 pb-16 px-6 relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,92,0,0.10),transparent_60%)] pointer-events-none" />
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

                <div className="max-w-6xl mx-auto relative z-10">
                    <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-mono text-black/40 dark:text-white/40 mb-8 flex-wrap">
                        <Link to="/" className="hover:text-orange-500 transition-colors">Home</Link>
                        <ChevronRight className="w-3 h-3" />
                        <Link to="/services/" className="hover:text-orange-500 transition-colors">Services</Link>
                        <ChevronRight className="w-3 h-3" />
                        <span className="text-black/70 dark:text-white/70">{data.shortLabel}</span>
                    </nav>

                    <div className="rounded-[2.5rem] bg-white dark:bg-[#111111] border border-black/5 dark:border-white/10 p-8 md:p-12 shadow-xl shadow-black/5 dark:shadow-none grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                        <div className="lg:col-span-8">
                            <p className="inline-flex items-center gap-2 text-orange-500 font-bold tracking-widest uppercase text-xs mb-4">
                                <Sparkles className="w-3.5 h-3.5" />
                                {data.eyebrow}
                            </p>
                            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-black dark:text-white tracking-tight leading-tight mb-5">
                                {data.title}{' '}
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF5C00] to-[#FF8C1A]">
                                    {data.highlight}
                                </span>
                            </h1>
                            <p className="text-black/65 dark:text-white/65 text-base sm:text-lg leading-relaxed max-w-2xl mb-8">
                                {data.summary}
                            </p>
                            <div className="flex flex-col sm:flex-row gap-3">
                                <Link
                                    to="/contact/"
                                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#FF5C00] to-[#FF8C1A] text-white text-sm font-bold shadow-lg shadow-orange-500/25 hover:scale-[1.02] transition-all"
                                >
                                    Book a Free Business AI Audit
                                    <ArrowRight className="w-4 h-4" />
                                </Link>
                                <Link
                                    to="/projects/"
                                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border border-black/15 dark:border-white/15 text-black dark:text-white text-sm font-bold hover:border-orange-500/50 transition-all"
                                >
                                    See Active Partners
                                </Link>
                            </div>
                        </div>

                        {/* Proof snapshot card */}
                        <div className="lg:col-span-4">
                            <div className="rounded-3xl bg-[#0a0a0a] dark:bg-[#0a0a0a] border border-black/10 dark:border-white/10 p-7 text-left shadow-xl relative overflow-hidden">
                                <div className="absolute inset-0 bg-[radial-gradient(circle_at_90%_0%,rgba(255,92,0,0.22),transparent_60%)] pointer-events-none" />
                                <div className="relative z-10">
                                    <div className="w-11 h-11 rounded-2xl bg-orange-500/15 border border-orange-500/30 flex items-center justify-center mb-5">
                                        <PillarIcon className="w-5 h-5 text-orange-400" />
                                    </div>
                                    <p className="text-[10px] font-bold uppercase tracking-widest text-orange-400 mb-2">
                                        Verified Client Result
                                    </p>
                                    <p className="text-4xl font-black text-white tracking-tight mb-1">
                                        {data.snapshotValue}
                                    </p>
                                    <p className="text-sm font-bold text-white/85 mb-3">
                                        {data.snapshotLabel}
                                    </p>
                                    <p className="text-xs text-white/55 leading-relaxed">
                                        {data.snapshotNote}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Who It Fits */}
            <section className="py-16 px-6">
                <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    <div className="lg:col-span-4">
                        <p className="text-orange-500 font-bold uppercase tracking-widest text-xs mb-3">Best fit</p>
                        <h2 className="text-2xl md:text-3xl font-black text-black dark:text-white tracking-tight">
                            Who this pillar helps most
                        </h2>
                    </div>
                    <div className="lg:col-span-8 grid grid-cols-1 gap-3">
                        {data.bestFor.map((item) => (
                            <div
                                key={item}
                                className="flex items-start gap-3.5 p-5 rounded-2xl bg-white dark:bg-[#111111] border border-black/5 dark:border-white/10"
                            >
                                <CheckCircle2 className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
                                <p className="text-sm sm:text-base text-black/75 dark:text-white/75 leading-relaxed">{item}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* What We Run Every Month */}
            <section className="py-20 px-6 bg-white dark:bg-[#050505] border-y border-black/5 dark:border-white/5">
                <div className="max-w-6xl mx-auto">
                    <div className="max-w-2xl mb-12">
                        <p className="text-orange-500 font-bold uppercase tracking-widest text-xs mb-3">What we handle</p>
                        <h2 className="text-3xl md:text-4xl font-black text-black dark:text-white tracking-tight">
                            Inside your monthly scope
                        </h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {data.whatWeRun.map((item, i) => (
                            <motion.div
                                key={item.title}
                                initial={{ opacity: 0, y: 18 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: '-40px' }}
                                transition={{ delay: Math.min(i * 0.05, 0.25) }}
                                className="rounded-3xl p-7 bg-[#fafafa] dark:bg-[#111111] border border-black/5 dark:border-white/10 hover:border-orange-500/35 transition-all"
                            >
                                <span className="inline-block font-mono text-xs font-bold text-orange-500 mb-3">
                                    0{i + 1}
                                </span>
                                <h3 className="text-lg font-black text-black dark:text-white mb-2.5 tracking-tight">
                                    {item.title}
                                </h3>
                                <p className="text-sm text-black/60 dark:text-white/60 leading-relaxed">
                                    {item.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>

                    {data.departmentList && (
                        <div className="mt-16 rounded-3xl p-8 md:p-10 bg-[#fafafa] dark:bg-[#111111] border border-black/5 dark:border-white/10">
                            <div className="flex items-center gap-2 text-orange-500 font-bold uppercase tracking-widest text-xs mb-3">
                                <Layers className="w-4 h-4" />
                                Across Departments
                            </div>
                            <h3 className="text-2xl font-black text-black dark:text-white mb-6 tracking-tight">
                                Practical wins across your whole team
                            </h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                                {data.departmentList.map((dept) => (
                                    <div key={dept.team} className="p-4 rounded-2xl bg-white dark:bg-[#0a0a0a] border border-black/5 dark:border-white/10">
                                        <p className="font-bold text-sm text-orange-600 dark:text-orange-400 mb-1">{dept.team}</p>
                                        <p className="text-xs text-black/65 dark:text-white/65 leading-relaxed">{dept.example}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </section>

            {/* First 30 Days */}
            <section className="py-20 px-6">
                <div className="max-w-6xl mx-auto">
                    <div className="max-w-2xl mb-12">
                        <p className="text-orange-500 font-bold uppercase tracking-widest text-xs mb-3">Rollout rhythm</p>
                        <h2 className="text-3xl md:text-4xl font-black text-black dark:text-white tracking-tight">
                            What your first 30 days look like
                        </h2>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                        {data.first30Days.map((step) => (
                            <div
                                key={step.week}
                                className="rounded-3xl p-6 bg-white dark:bg-[#111111] border border-black/5 dark:border-white/10"
                            >
                                <span className="inline-block px-3 py-1 rounded-full bg-orange-500/10 text-orange-600 dark:text-orange-400 text-[11px] font-bold uppercase tracking-wider mb-4">
                                    {step.week}
                                </span>
                                <h3 className="text-lg font-black text-black dark:text-white mb-2 tracking-tight">
                                    {step.title}
                                </h3>
                                <p className="text-sm text-black/60 dark:text-white/60 leading-relaxed">
                                    {step.detail}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Before vs After — Dark Band */}
            <section className="py-20 px-6 bg-[#0a0a0a] dark:bg-[#111111] relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(255,92,0,0.12),transparent_50%)] pointer-events-none" />
                <div className="max-w-6xl mx-auto relative z-10">
                    <p className="text-orange-400 font-bold uppercase tracking-widest text-xs mb-3">Before vs after</p>
                    <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight mb-10">
                        What changes in your weekly routine
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {data.beforeAfter.map((scene) => (
                            <div key={scene.label} className="rounded-3xl p-7 bg-white/5 border border-white/10 space-y-4">
                                <p className="text-xs font-bold uppercase tracking-widest text-orange-400">{scene.label}</p>
                                <div>
                                    <p className="text-[11px] font-bold uppercase tracking-wider text-rose-400 mb-1">Before</p>
                                    <p className="text-sm text-white/60 leading-relaxed">{scene.before}</p>
                                </div>
                                <div className="pt-4 border-t border-white/10">
                                    <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-400 mb-1">With your AI Wing</p>
                                    <p className="text-sm text-white leading-relaxed">{scene.after}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Honest Note & Proof Partners */}
            <section className="py-20 px-6">
                <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    <div className="lg:col-span-6 rounded-3xl p-8 bg-white dark:bg-[#111111] border border-black/5 dark:border-white/10">
                        <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-bold uppercase tracking-widest text-xs mb-3">
                            <ShieldCheck className="w-4 h-4" />
                            Honest Perspective
                        </div>
                        <h2 className="text-2xl font-black text-black dark:text-white mb-4 tracking-tight">
                            {data.honestNoteTitle}
                        </h2>
                        <div className="space-y-4 text-sm sm:text-base text-black/65 dark:text-white/65 leading-relaxed">
                            {data.honestNoteBody.map((p) => (
                                <p key={p}>{p}</p>
                            ))}
                        </div>
                    </div>

                    <div className="lg:col-span-6 space-y-4">
                        <p className="text-orange-500 font-bold uppercase tracking-widest text-xs">Active proof</p>
                        {proofPartners.map((partner) => (
                            <div
                                key={partner.id}
                                className="rounded-3xl p-7 bg-white dark:bg-[#111111] border border-black/5 dark:border-white/10 hover:border-orange-500/35 transition-all"
                            >
                                <div className="flex items-center justify-between gap-4 mb-3">
                                    <div className="flex items-center gap-3 min-w-0">
                                        <div className="w-11 h-11 rounded-xl bg-[#fafafa] border border-black/5 p-1.5 flex items-center justify-center shrink-0">
                                            <img src={partner.logo} alt={partner.name} className="w-full h-full object-contain" />
                                        </div>
                                        <div className="min-w-0">
                                            <h3 className="font-black text-black dark:text-white text-base truncate">{partner.name}</h3>
                                            <p className="text-[11px] font-semibold text-orange-600 dark:text-orange-400">{partner.tenure}</p>
                                        </div>
                                    </div>
                                    <a
                                        href={partner.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1 text-xs font-bold text-black/60 dark:text-white/60 hover:text-orange-500 shrink-0"
                                    >
                                        Visit <ArrowUpRight className="w-3.5 h-3.5" />
                                    </a>
                                </div>
                                <p className="text-sm text-black/65 dark:text-white/65 leading-relaxed mb-4">{partner.summary}</p>
                                <Link
                                    to={partner.caseStudyTo}
                                    className="inline-flex items-center gap-1.5 text-xs font-bold text-orange-600 dark:text-orange-400 hover:underline"
                                >
                                    Read full case study <ArrowRight className="w-3.5 h-3.5" />
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FAQs */}
            <section className="py-16 px-6 bg-white dark:bg-[#050505] border-y border-black/5 dark:border-white/5">
                <div className="max-w-3xl mx-auto">
                    <FaqAccordion faqs={data.faqs} title={`Questions about ${data.shortLabel.toLowerCase()}`} kicker="Common questions" />
                </div>
            </section>

            {/* Explore Other Pillars + CTA */}
            <section className="py-20 px-6">
                <div className="max-w-6xl mx-auto space-y-12">
                    <div>
                        <p className="text-orange-500 font-bold uppercase tracking-widest text-xs mb-3">More inside your AI Wing</p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {otherCategories.map((other) => (
                                <Link
                                    key={other.slug}
                                    to={`/services/${other.slug}/`}
                                    className="group rounded-3xl p-6 bg-white dark:bg-[#111111] border border-black/5 dark:border-white/10 hover:border-orange-500/40 transition-all flex items-center justify-between gap-4"
                                >
                                    <div>
                                        <p className="text-[11px] font-bold uppercase tracking-wider text-orange-500 mb-1">
                                            {other.eyebrow.split('·')[1]?.trim()}
                                        </p>
                                        <p className="font-black text-lg text-black dark:text-white group-hover:text-orange-500 transition-colors">
                                            {other.shortLabel}
                                        </p>
                                        <p className="text-xs text-black/55 dark:text-white/55 mt-1 line-clamp-2">{other.summary}</p>
                                    </div>
                                    <ArrowRight className="w-5 h-5 text-orange-500 shrink-0 group-hover:translate-x-1 transition-transform" />
                                </Link>
                            ))}
                        </div>
                    </div>

                    <ConversionCta
                        eyebrow="Free Business AI Audit · No Public Price Tags · Chennai Studio"
                        title={`Ready to take ${data.shortLabel.toLowerCase()} off your plate?`}
                        text="Book a free walk-through of your current setup. We point out the fastest 30-day win and share a clear monthly scope privately — zero pressure."
                    />
                </div>
            </section>
        </div>
    );
};
