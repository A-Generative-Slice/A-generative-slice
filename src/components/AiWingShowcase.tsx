import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
    ArrowRight,
    ArrowUpRight,
    Check,
    CheckCircle2,
    MapPin,
    MessageCircle,
    Phone,
    Mail,
    Send,
    ShieldCheck,
    AlertTriangle,
    Building2,
    Layers
} from 'lucide-react';
import {
    AI_WING_DIVISIONS,
    ACTIVE_PARTNERS,
    PAST_BUILDS,
    COMPARISON_ROWS,
    PROCESS_STEPS,
    HOME_FAQS
} from '../data/aiWingData';
import { companyContacts, buildWhatsAppFallbackUrl } from '../data/config';
import { submitForm } from '../utils/formSubmit';
import { FaqAccordion } from './FaqAccordion';

export const AiWingShowcase = () => {
    const [auditForm, setAuditForm] = useState({
        name: '',
        companyAndPhone: '',
        bottleneck: ''
    });
    const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
    const [errorText, setErrorText] = useState('');

    const handleAuditSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('sending');
        setErrorText('');

        const result = await submitForm(
            {
                fullName: auditForm.name,
                name: auditForm.name,
                phone: auditForm.companyAndPhone,
                company: auditForm.companyAndPhone,
                email: companyContacts.emails.primary,
                category: 'Dedicated AI Wing Audit',
                message: auditForm.bottleneck
            },
            {
                subject: `Free Business AI Audit Request — ${auditForm.name} (${auditForm.companyAndPhone})`,
                formType: 'Business AI Audit'
            }
        );

        if (result.success) {
            setStatus('sent');
            setAuditForm({ name: '', companyAndPhone: '', bottleneck: '' });
        } else {
            setStatus('error');
            setErrorText(result.error || 'Could not reach our form server right now.');
        }
    };

    const whatsappFallbackLink = buildWhatsAppFallbackUrl(
        `Hi A Generative Slice! My name is ${auditForm.name || '[Name]'} (${auditForm.companyAndPhone || '[Company/Phone]'}). I'd like a free Business AI Audit. Biggest pain point: ${auditForm.bottleneck || '[Details]'}`
    );

    return (
        <>
            {/* 1. Meet the 3 Specialist Wings (Rio, Jax, Arlo Cutout PNGs) */}
            <section id="ai-wing" className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white dark:bg-[#0d0d0d] border-y border-slate-200/70 dark:border-white/10">
                <div className="max-w-7xl mx-auto">
                    <div className="max-w-3xl mb-14">
                        <p className="text-xs font-extrabold uppercase tracking-widest text-[#EA580C] dark:text-orange-400 border-l-4 border-[#FF5C00] pl-3 mb-4">
                            How Our AI Wing Is Structured
                        </p>
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[#0F172A] dark:text-white leading-tight mb-4">
                            Three specialist divisions. One dedicated monthly team.
                        </h2>
                        <p className="text-base sm:text-lg text-slate-600 dark:text-white/70 leading-relaxed">
                            Whether your company needs daily AI content, non-stop client pitching, or multi-department workflow automation, every division plugs together so nothing falls through the cracks.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
                        {AI_WING_DIVISIONS.map((wing) => (
                            <article
                                key={wing.id}
                                className="flex flex-col rounded-3xl bg-[#F8FAFC] dark:bg-[#141414] border-2 border-[#FF5C00]/20 hover:border-[#FF5C00] transition-all duration-300 overflow-hidden shadow-sm hover:shadow-xl"
                            >
                                {/* Character Cutout Header Stage */}
                                <div className="relative pt-6 px-6 pb-2 bg-gradient-to-b from-white via-[#FFF4ED]/50 to-[#F8FAFC] dark:from-[#1b1b1b] dark:via-[#171717] dark:to-[#141414] flex flex-col items-center">
                                    <span className={`self-start inline-flex items-center px-3 py-1 rounded-lg border text-[11px] font-extrabold uppercase tracking-wider mb-3 ${wing.badgeBg}`}>
                                        {wing.name} · {wing.role}
                                    </span>
                                    <picture className="block">
                                        <source srcSet={wing.webp} type="image/webp" />
                                        <img
                                            src={wing.png}
                                            alt={wing.alt}
                                            width={280}
                                            height={360}
                                            loading="lazy"
                                            decoding="async"
                                            className="h-64 sm:h-72 w-auto object-contain drop-shadow-[0_14px_20px_rgba(15,23,42,0.14)]"
                                        />
                                    </picture>
                                </div>

                                {/* Division Copy & Capabilities */}
                                <div className="p-6 sm:p-7 flex flex-col flex-grow">
                                    <h3 className="text-xl font-black text-[#0F172A] dark:text-white tracking-tight mb-2">
                                        {wing.wingTitle}
                                    </h3>
                                    <p className="text-sm font-semibold text-[#EA580C] dark:text-orange-400 mb-3">
                                        {wing.tagline}
                                    </p>
                                    <p className="text-sm text-slate-600 dark:text-white/70 leading-relaxed mb-5">
                                        {wing.description}
                                    </p>
                                    <ul className="space-y-2.5 text-sm text-slate-700 dark:text-white/80 mb-6 flex-grow">
                                        {wing.capabilities.map((cap) => (
                                            <li key={cap} className="flex items-start gap-2.5">
                                                <Check className="w-4 h-4 text-[#FF5C00] shrink-0 mt-0.5" aria-hidden="true" />
                                                <span>{cap}</span>
                                            </li>
                                        ))}
                                    </ul>
                                    <p className="pt-4 border-t border-slate-200/80 dark:border-white/10 text-xs font-semibold text-slate-500 dark:text-white/55">
                                        {wing.provenWith}
                                    </p>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* 2. Active AI Wing Partners (Live Monthly Retainers) */}
            <section id="active-partners" className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#0F172A] text-white relative overflow-hidden">
                <div
                    aria-hidden="true"
                    className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_15%_10%,rgba(255,92,0,0.18),transparent_48%)]"
                />
                <div className="relative z-10 max-w-7xl mx-auto">
                    <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
                        <div className="max-w-3xl">
                            <p className="text-xs font-extrabold uppercase tracking-widest text-orange-400 border-l-4 border-[#FF5C00] pl-3 mb-4">
                                Active Monthly Partners
                            </p>
                            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight mb-4">
                                Real companies trusting us as their ongoing AI &amp; Tech Wing.
                            </h2>
                            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                                We don’t ship a link and disappear. Every active partner below works with us continuously — expanding automation, content, and growth month after month.
                            </p>
                        </div>
                        <Link
                            to="/projects/"
                            className="inline-flex items-center gap-2 text-sm font-bold text-orange-400 hover:text-orange-300 transition-colors shrink-0"
                        >
                            View all partners &amp; past builds
                            <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-14">
                        {ACTIVE_PARTNERS.map((partner) => (
                            <article
                                key={partner.id}
                                className="flex flex-col rounded-3xl bg-white/[0.04] border border-white/15 hover:border-[#FF5C00]/70 p-6 sm:p-7 transition-all duration-300"
                            >
                                <div className="flex items-start justify-between gap-3 mb-5">
                                    <div className="flex items-center gap-3.5">
                                        <div className="w-12 h-12 rounded-xl bg-white p-1.5 flex items-center justify-center shrink-0">
                                            <img
                                                src={partner.logo}
                                                alt={`${partner.name} official logo`}
                                                width={40}
                                                height={40}
                                                loading="lazy"
                                                decoding="async"
                                                className="w-full h-full object-contain"
                                            />
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-black text-white leading-snug">
                                                {partner.name}
                                            </h3>
                                            <p className="text-xs text-slate-400">{partner.industry}</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex flex-wrap items-center gap-2 mb-4">
                                    <span className="px-2.5 py-1 rounded-md bg-orange-500/15 border border-orange-500/30 text-orange-300 text-[11px] font-bold">
                                        {partner.tenure}
                                    </span>
                                    {partner.wingsUsed.map((w) => (
                                        <span
                                            key={w}
                                            className="px-2 py-1 rounded-md bg-white/10 text-white/80 text-[11px] font-semibold"
                                        >
                                            {w} Wing
                                        </span>
                                    ))}
                                </div>

                                <p className="text-sm text-slate-300 leading-relaxed mb-5">
                                    {partner.summary}
                                </p>

                                <ul className="space-y-2.5 text-sm text-slate-200 mb-6 flex-grow">
                                    {partner.whatWeRun.map((item) => (
                                        <li key={item} className="flex items-start gap-2.5">
                                            <CheckCircle2 className="w-4 h-4 text-[#FF5C00] shrink-0 mt-0.5" aria-hidden="true" />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>

                                <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                                    <span className="text-xs text-slate-400 truncate">{partner.location}</span>
                                    <a
                                        href={partner.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1 text-xs font-bold text-orange-400 hover:text-orange-300 shrink-0"
                                    >
                                        Visit site
                                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                                    </a>
                                </div>
                            </article>
                        ))}
                    </div>

                    {/* Compact Strip of Selected Past Standalone Builds */}
                    <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-6">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                            <h3 className="text-sm font-extrabold uppercase tracking-widest text-slate-300">
                                Earlier Production Systems Delivered in Chennai
                            </h3>
                            <Link to="/insights/" className="text-xs font-bold text-orange-400 hover:underline">
                                Read engineering case studies →
                            </Link>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                            {PAST_BUILDS.slice(0, 6).map((b) => (
                                <div
                                    key={b.id}
                                    className="rounded-xl bg-white/[0.03] border border-white/10 p-4 flex flex-col justify-between gap-2"
                                >
                                    <div>
                                        <p className="text-sm font-bold text-white">{b.client}</p>
                                        <p className="text-xs font-semibold text-orange-400 mb-1">{b.deliverable}</p>
                                        <p className="text-xs text-slate-400 leading-relaxed">{b.summary}</p>
                                    </div>
                                    {b.caseStudyPath ? (
                                        <Link
                                            to={b.caseStudyPath}
                                            className="inline-flex items-center gap-1 text-xs font-bold text-white/80 hover:text-orange-400 mt-1"
                                        >
                                            Read case study <ArrowRight className="w-3 h-3" aria-hidden="true" />
                                        </Link>
                                    ) : b.liveUrl ? (
                                        <a
                                            href={b.liveUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-1 text-xs font-bold text-white/80 hover:text-orange-400 mt-1"
                                        >
                                            View system <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                                        </a>
                                    ) : null}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. How We Plug Into Your Company (Semantic <ol>) */}
            <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#fafafa] dark:bg-[#0a0a0a]">
                <div className="max-w-7xl mx-auto">
                    <div className="max-w-3xl mb-14">
                        <p className="text-xs font-extrabold uppercase tracking-widest text-[#EA580C] dark:text-orange-400 border-l-4 border-[#FF5C00] pl-3 mb-4">
                            Simple 3-Step Onboarding
                        </p>
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[#0F172A] dark:text-white leading-tight mb-4">
                            How we become your company’s AI Wing.
                        </h2>
                        <p className="text-base sm:text-lg text-slate-600 dark:text-white/70 leading-relaxed">
                            No confusing technical jargon, no bloated contracts. We diagnose your highest-pain workflows first, prove value fast, and grow alongside your team.
                        </p>
                    </div>

                    <ol className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {PROCESS_STEPS.map((item) => (
                            <li
                                key={item.step}
                                className="rounded-3xl bg-white dark:bg-[#131313] border-2 border-[#FF5C00]/20 p-7 shadow-sm flex flex-col"
                            >
                                <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#FF5C00] text-white font-black text-sm mb-5">
                                    {item.step}
                                </span>
                                <h3 className="text-xl font-black text-[#0F172A] dark:text-white mb-1.5">
                                    {item.title}
                                </h3>
                                <p className="text-xs font-bold uppercase tracking-wider text-[#EA580C] dark:text-orange-400 mb-3">
                                    {item.subtitle}
                                </p>
                                <p className="text-sm text-slate-600 dark:text-white/70 leading-relaxed">
                                    {item.description}
                                </p>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            {/* 4. Semantic Comparison Table (High-Citability for Humans, Google & AI Search — ZERO Budgets) */}
            <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white dark:bg-[#0d0d0d] border-y border-slate-200/70 dark:border-white/10">
                <div className="max-w-7xl mx-auto">
                    <div className="max-w-3xl mb-12">
                        <p className="text-xs font-extrabold uppercase tracking-widest text-[#EA580C] dark:text-orange-400 border-l-4 border-[#FF5C00] pl-3 mb-4">
                            Clear Comparison
                        </p>
                        <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-[#0F172A] dark:text-white leading-tight mb-4">
                            Dedicated AI Wing vs. Hiring In-House vs. One-Off Agencies
                        </h2>
                        <p className="text-base text-slate-600 dark:text-white/70 leading-relaxed">
                            Why growing Chennai and Indian businesses are plugging in a dedicated monthly AI Wing instead of managing scattered vendors or slow hiring cycles.
                        </p>
                    </div>

                    <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-white/15 shadow-sm">
                        <table className="w-full text-left border-collapse min-w-[680px]">
                            <thead>
                                <tr className="bg-slate-50 dark:bg-[#161616] border-b border-slate-200 dark:border-white/15">
                                    <th scope="col" className="py-4 px-5 text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-white/60 w-44">
                                        What Matters
                                    </th>
                                    <th scope="col" className="py-4 px-5 text-xs font-extrabold uppercase tracking-wider text-slate-600 dark:text-white/70">
                                        Hiring In-House Staff
                                    </th>
                                    <th scope="col" className="py-4 px-5 text-xs font-extrabold uppercase tracking-wider text-slate-600 dark:text-white/70">
                                        One-Off Freelancer / Agency
                                    </th>
                                    <th scope="col" className="py-4 px-5 text-xs font-extrabold uppercase tracking-wider text-white bg-[#0F172A] dark:bg-[#EA580C]">
                                        A Generative Slice (AI Wing)
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-200/80 dark:divide-white/10 text-sm">
                                {COMPARISON_ROWS.map((row) => (
                                    <tr key={row.dimension} className="bg-white dark:bg-[#111111]">
                                        <th scope="row" className="py-4 px-5 font-bold text-[#0F172A] dark:text-white align-top">
                                            {row.dimension}
                                        </th>
                                        <td className="py-4 px-5 text-slate-600 dark:text-white/65 align-top">
                                            {row.inHouse}
                                        </td>
                                        <td className="py-4 px-5 text-slate-600 dark:text-white/65 align-top">
                                            {row.oneOffAgency}
                                        </td>
                                        <td className="py-4 px-5 font-semibold text-[#0F172A] dark:text-white bg-orange-50/70 dark:bg-orange-500/10 align-top">
                                            <span className="inline-flex items-start gap-2">
                                                <CheckCircle2 className="w-4 h-4 text-[#EA580C] dark:text-orange-400 shrink-0 mt-0.5" aria-hidden="true" />
                                                <span>{row.aiWing}</span>
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Subtle link to tucked in-house Slice Suite engines */}
                    <div className="mt-8 rounded-2xl bg-[#F8FAFC] dark:bg-[#141414] border border-slate-200/80 dark:border-white/10 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex items-start gap-3.5">
                            <div className="w-10 h-10 rounded-xl bg-orange-500/10 text-[#EA580C] flex items-center justify-center shrink-0">
                                <Layers className="w-5 h-5" aria-hidden="true" />
                            </div>
                            <div>
                                <h3 className="text-sm font-black text-[#0F172A] dark:text-white">
                                    Powered by our in-house Slice Suite engines
                                </h3>
                                <p className="text-xs sm:text-sm text-slate-600 dark:text-white/65 mt-0.5">
                                    We move fast because we already built proprietary tools for outreach, inbox triage, deck generation, 3D web, and document vaults.
                                </p>
                            </div>
                        </div>
                        <Link
                            to="/products/"
                            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#EA580C] dark:text-orange-400 hover:underline shrink-0"
                        >
                            Explore Slice Engines <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* 5. Founder Trust + Homepage 3-Field Free Business AI Audit Form */}
            <section id="free-audit" className="scroll-mt-24 py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#fafafa] dark:bg-[#0a0a0a]">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                    {/* Left: Real Human Founder & Studio Trust Block */}
                    <div className="lg:col-span-5 rounded-3xl bg-[#0F172A] text-white p-7 sm:p-9 shadow-xl">
                        <p className="text-xs font-extrabold uppercase tracking-widest text-orange-400 mb-3">
                            Real Studio · Real Accountability
                        </p>
                        <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white mb-4">
                            Led directly by {companyContacts.founder} in Chennai.
                        </h2>
                        <p className="text-sm text-slate-300 leading-relaxed mb-6">
                            You never get handed off to junior account managers. Every audit, automation roadmap, and monthly AI Wing partnership is led directly from our Nungambakkam studio — in person across Chennai or remotely anywhere.
                        </p>

                        <div className="space-y-3.5 text-sm mb-7">
                            <div className="flex items-start gap-3">
                                <Building2 className="w-4 h-4 text-orange-400 shrink-0 mt-1" aria-hidden="true" />
                                <div>
                                    <span className="block text-[11px] uppercase tracking-wider text-slate-400 font-bold">Govt. of India MSME Registered</span>
                                    <span className="font-mono font-semibold text-white">{companyContacts.msmeUdyam}</span>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <MapPin className="w-4 h-4 text-orange-400 shrink-0 mt-1" aria-hidden="true" />
                                <div>
                                    <span className="block text-[11px] uppercase tracking-wider text-slate-400 font-bold">Chennai Studio</span>
                                    <a
                                        href={companyContacts.mapsUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-slate-200 hover:text-orange-400 transition-colors"
                                    >
                                        {companyContacts.address.line1}, {companyContacts.address.area}, {companyContacts.address.stateZip}
                                    </a>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <Phone className="w-4 h-4 text-orange-400 shrink-0 mt-1" aria-hidden="true" />
                                <div>
                                    <span className="block text-[11px] uppercase tracking-wider text-slate-400 font-bold">Direct Phone &amp; WhatsApp</span>
                                    <a href={companyContacts.phones.telHref} className="font-bold text-white hover:text-orange-400 transition-colors">
                                        {companyContacts.phones.primary}
                                    </a>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <Mail className="w-4 h-4 text-orange-400 shrink-0 mt-1" aria-hidden="true" />
                                <div>
                                    <span className="block text-[11px] uppercase tracking-wider text-slate-400 font-bold">Official Email</span>
                                    <a href={`mailto:${companyContacts.emails.primary}`} className="font-semibold text-orange-300 hover:text-orange-200 break-all">
                                        {companyContacts.emails.primary}
                                    </a>
                                </div>
                            </div>
                        </div>

                        <div className="pt-5 border-t border-white/10 flex flex-wrap gap-2">
                            {['Free Initial Business Audit', 'NDA Protected', 'Tailored Monthly Scope', 'Zero Lock-In'].map((badge) => (
                                <span
                                    key={badge}
                                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/10 text-xs font-semibold text-white/90"
                                >
                                    <ShieldCheck className="w-3.5 h-3.5 text-orange-400" aria-hidden="true" />
                                    {badge}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Right: Dead-Simple 3-Field Free Business Audit Form + Instant WhatsApp */}
                    <div className="lg:col-span-7 rounded-3xl bg-white dark:bg-[#131313] border-2 border-[#FF5C00]/30 p-7 sm:p-10 shadow-xl">
                        <p className="text-xs font-extrabold uppercase tracking-widest text-[#EA580C] dark:text-orange-400 mb-2">
                            Zero Obligation · Response Within 24 Hours
                        </p>
                        <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-[#0F172A] dark:text-white mb-2">
                            Request Your Free Business AI Audit
                        </h2>
                        <p className="text-sm text-slate-600 dark:text-white/70 mb-7 leading-relaxed">
                            Tell us what slows your team down — content, lead follow-ups, client pitching, BOQ/invoicing, or internal workflows. We’ll review it and tell you honestly how an embedded AI Wing would solve it.
                        </p>

                        {status === 'sent' ? (
                            <div
                                role="status"
                                className="rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-500/40 p-6 text-center"
                            >
                                <CheckCircle2 className="w-10 h-10 text-emerald-600 dark:text-emerald-400 mx-auto mb-3" aria-hidden="true" />
                                <h3 className="text-lg font-black text-slate-900 dark:text-white mb-1">
                                    Audit Request Received
                                </h3>
                                <p className="text-sm text-slate-600 dark:text-white/70 mb-4">
                                    Thank you. {companyContacts.founder} will review your note and get back to you within 24 hours.
                                </p>
                                <button
                                    type="button"
                                    onClick={() => setStatus('idle')}
                                    className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
                                >
                                    Send Another Inquiry
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={handleAuditSubmit} className="space-y-4">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div>
                                        <label
                                            htmlFor="audit-name"
                                            className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-white/70 mb-1.5"
                                        >
                                            Your Name *
                                        </label>
                                        <input
                                            id="audit-name"
                                            name="name"
                                            type="text"
                                            required
                                            autoComplete="name"
                                            value={auditForm.name}
                                            onChange={(e) => setAuditForm({ ...auditForm, name: e.target.value })}
                                            placeholder="e.g. Karthik Sundaram"
                                            className="w-full rounded-xl bg-[#F8FAFC] dark:bg-[#0a0a0a] border border-slate-300 dark:border-white/15 px-4 py-3.5 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-[#FF5C00] focus:ring-2 focus:ring-[#FF5C00]/20"
                                        />
                                    </div>
                                    <div>
                                        <label
                                            htmlFor="audit-company-phone"
                                            className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-white/70 mb-1.5"
                                        >
                                            Company &amp; Phone / WhatsApp *
                                        </label>
                                        <input
                                            id="audit-company-phone"
                                            name="companyAndPhone"
                                            type="text"
                                            required
                                            autoComplete="tel"
                                            value={auditForm.companyAndPhone}
                                            onChange={(e) => setAuditForm({ ...auditForm, companyAndPhone: e.target.value })}
                                            placeholder="e.g. Apex Builders · +91 98..."
                                            className="w-full rounded-xl bg-[#F8FAFC] dark:bg-[#0a0a0a] border border-slate-300 dark:border-white/15 px-4 py-3.5 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-[#FF5C00] focus:ring-2 focus:ring-[#FF5C00]/20"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label
                                        htmlFor="audit-bottleneck"
                                        className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-white/70 mb-1.5"
                                    >
                                        What is your biggest daily operational or growth headache? *
                                    </label>
                                    <textarea
                                        id="audit-bottleneck"
                                        name="bottleneck"
                                        required
                                        rows={3}
                                        value={auditForm.bottleneck}
                                        onChange={(e) => setAuditForm({ ...auditForm, bottleneck: e.target.value })}
                                        placeholder="e.g. Manual BOQ & spreadsheets, inconsistent daily videos, slow WhatsApp lead follow-ups..."
                                        className="w-full rounded-xl bg-[#F8FAFC] dark:bg-[#0a0a0a] border border-slate-300 dark:border-white/15 px-4 py-3.5 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-[#FF5C00] focus:ring-2 focus:ring-[#FF5C00]/20 resize-none"
                                    />
                                </div>

                                {status === 'error' && (
                                    <div
                                        role="alert"
                                        className="rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-400/50 p-4 text-sm text-red-800 dark:text-red-300"
                                    >
                                        <p className="font-bold flex items-center gap-2 mb-2">
                                            <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
                                            {errorText}
                                        </p>
                                        <a
                                            href={whatsappFallbackLink}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold"
                                        >
                                            <MessageCircle className="w-4 h-4" aria-hidden="true" />
                                            Send Directly via WhatsApp Instead
                                        </a>
                                    </div>
                                )}

                                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                                    <button
                                        type="submit"
                                        disabled={status === 'sending'}
                                        className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm font-bold shadow-lg shadow-orange-500/20 transition-all cursor-pointer disabled:opacity-60"
                                    >
                                        {status === 'sending' ? (
                                            'Sending Request...'
                                        ) : (
                                            <>
                                                Request Free AI Audit
                                                <Send className="w-4 h-4" aria-hidden="true" />
                                            </>
                                        )}
                                    </button>
                                    <a
                                        href={companyContacts.whatsappAuditUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl border-2 border-emerald-600/30 bg-emerald-50 dark:bg-emerald-950/20 hover:bg-emerald-600 hover:text-white text-emerald-800 dark:text-emerald-300 text-sm font-bold transition-all"
                                    >
                                        <MessageCircle className="w-4 h-4" aria-hidden="true" />
                                        Chat on WhatsApp
                                    </a>
                                </div>
                            </form>
                        )}
                    </div>
                </div>
            </section>

            {/* 6. Plain-English FAQ Section (Native <details>, Zero Duplicate DOM) */}
            <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-[#0d0d0d] border-t border-slate-200/70 dark:border-white/10">
                <div className="max-w-4xl mx-auto">
                    <FaqAccordion
                        faqs={HOME_FAQS}
                        kicker="Common Questions"
                        title="Frequently asked questions about our AI Wing"
                    />
                </div>
            </section>
        </>
    );
};
