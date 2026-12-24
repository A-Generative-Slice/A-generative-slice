import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
    ArrowRight,
    ArrowUpRight,
    Send,
    AlertTriangle,
    MessageCircle,
    CheckCircle2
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
import { useEditorialMotion } from '../hooks/useEditorialMotion';
import { useSmoothScroll } from '../context/smoothScrollContext';

export const AiWingShowcase = () => {
    const showcaseRef = useRef<HTMLDivElement | null>(null);
    const { scrollTo } = useSmoothScroll();
    useEditorialMotion(showcaseRef);

    const [activeWingIndex, setActiveWingIndex] = useState(0);
    const [auditForm, setAuditForm] = useState({
        name: '',
        companyAndPhone: '',
        bottleneck: ''
    });
    const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
    const [errorText, setErrorText] = useState('');

    const activeWing = AI_WING_DIVISIONS[activeWingIndex];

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
        <div ref={showcaseRef}>
            {/* BAND 1 — Full-Bleed Obsidian Editorial Manifesto */}
            <section className="surface-obsidian py-20 sm:py-28 px-5 sm:px-8 lg:px-12 border-y border-[var(--obsidian-rule)]">
                <div className="max-w-[1380px] mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                        <div className="lg:col-span-3" data-reveal>
                            <p className="font-mono-label text-[11px] uppercase tracking-[0.16em] text-[#FF5C00]">
                                The Shift
                            </p>
                            <p className="font-mono-label text-[11px] uppercase tracking-[0.12em] text-[var(--obsidian-muted)] mt-2">
                                One-Off Projects → Embedded Wings
                            </p>
                        </div>

                        <div className="lg:col-span-9">
                            <blockquote data-reveal className="font-editorial display-manifesto text-[var(--obsidian-ink)] m-0">
                                “Most agencies hand over one website and disappear. We sit inside your company every month — auditing real manual bottlenecks, shipping daily AI content, and turning your tech side into a quiet growth engine.”
                            </blockquote>

                            <div
                                data-rule-draw
                                className="h-px w-full bg-[var(--obsidian-rule)] my-12"
                            />

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
                                <div data-reveal>
                                    <span className="font-editorial text-4xl sm:text-5xl text-[#FF5C00] block leading-none mb-2">
                                        03
                                    </span>
                                    <p className="text-sm font-semibold text-[var(--obsidian-ink)]">
                                        Active Monthly Retainers
                                    </p>
                                    <p className="text-xs text-[var(--obsidian-muted)] mt-1">
                                        LiteLab, NAS Design &amp; Your Huckleberry — renewing and expanding continuously.
                                    </p>
                                </div>
                                <div data-reveal data-reveal-delay="0.08" className="sm:border-l sm:border-[var(--obsidian-rule)] sm:pl-8">
                                    <span className="font-editorial text-4xl sm:text-5xl text-[var(--obsidian-ink)] block leading-none mb-2">
                                        35+
                                    </span>
                                    <p className="text-sm font-semibold text-[var(--obsidian-ink)]">
                                        Multi-Department Teams Supported
                                    </p>
                                    <p className="text-xs text-[var(--obsidian-muted)] mt-1">
                                        Spanning Planning, Design, BOQ, Content, Sales, Accounts &amp; HR.
                                    </p>
                                </div>
                                <div data-reveal data-reveal-delay="0.16" className="sm:border-l sm:border-[var(--obsidian-rule)] sm:pl-8">
                                    <span className="font-editorial text-4xl sm:text-5xl text-[var(--obsidian-ink)] block leading-none mb-2">
                                        100%
                                    </span>
                                    <p className="text-sm font-semibold text-[var(--obsidian-ink)]">
                                        Client Code &amp; Account Ownership
                                    </p>
                                    <p className="text-xs text-[var(--obsidian-muted)] mt-1">
                                        Zero vendor lock-in. We keep partners through monthly proof of work.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* BAND 2 — The Three Specialist Wings (Asymmetric Interactive Dossier — ZERO Generic Cards) */}
            <section id="ai-wing" className="scroll-mt-20 py-24 sm:py-32 px-5 sm:px-8 lg:px-12 bg-[var(--paper)]">
                <div className="max-w-[1380px] mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-10 border-b border-[var(--rule)] mb-12">
                        <div className="lg:col-span-7" data-reveal>
                            <p className="font-mono-label text-[11px] uppercase tracking-[0.16em] text-[var(--signal)] mb-4">
                                01 / Studio Architecture
                            </p>
                            <h2 className="display-section font-extrabold text-[var(--ink)]">
                                Three specialist divisions.{' '}
                                <em className="font-editorial italic font-normal text-[var(--signal)]">
                                    One
                                </em>{' '}
                                embedded monthly team.
                            </h2>
                        </div>
                        <div className="lg:col-span-5 lg:pb-1" data-reveal>
                            <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed">
                                Start with the single wing your company needs most today — daily content, client pitching, or multi-team operations — and activate the others seamlessly as you grow.
                            </p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                        {/* Sticky Left Portrait Gallery Plinth (Desktop) */}
                        <div className="hidden lg:block lg:col-span-5 sticky top-28">
                            <div className="bg-[var(--paper-tint)]/75 border border-[var(--rule)] p-8">
                                <div className="flex items-center justify-between font-mono-label text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)] pb-4 border-b border-[var(--rule)]">
                                    <span>Wing 0{activeWingIndex + 1} / 03</span>
                                    <span className="text-[var(--signal)] font-semibold">{activeWing.name}</span>
                                </div>

                                <div className="py-8 flex items-center justify-center min-h-[390px]">
                                    <picture key={activeWing.id} className="block transition-opacity duration-300">
                                        <source srcSet={activeWing.webp} type="image/webp" />
                                        <img
                                            src={activeWing.png}
                                            alt={activeWing.alt}
                                            width={320}
                                            height={400}
                                            loading="lazy"
                                            decoding="async"
                                            className="h-[360px] w-auto object-contain mx-auto drop-shadow-[0_20px_28px_rgba(17,17,17,0.16)] dark:drop-shadow-[0_22px_30px_rgba(0,0,0,0.7)]"
                                        />
                                    </picture>
                                </div>

                                <div className="pt-4 border-t border-[var(--rule)] flex items-center justify-between gap-4">
                                    <div>
                                        <p className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                                            Active Field Proof
                                        </p>
                                        <p className="text-xs font-semibold text-[var(--ink)] mt-0.5">
                                            {activeWing.provenWith}
                                        </p>
                                    </div>
                                    <a
                                        href="#free-audit"
                                        onClick={(e) => {
                                            e.preventDefault();
                                            scrollTo('#free-audit');
                                        }}
                                        className="editorial-link font-mono-label text-[11px] uppercase tracking-[0.12em] text-[var(--signal)] shrink-0"
                                    >
                                        Audit this wing
                                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                                    </a>
                                </div>
                            </div>
                        </div>

                        {/* Right Interactive Editorial Wing Index */}
                        <div className="lg:col-span-7 divide-y divide-[var(--rule)] border-b border-[var(--rule)]">
                            {AI_WING_DIVISIONS.map((wing, index) => {
                                const isActive = index === activeWingIndex;
                                return (
                                    <article
                                        key={wing.id}
                                        onMouseEnter={() => setActiveWingIndex(index)}
                                        className={`py-8 sm:py-9 transition-colors ${
                                            isActive ? 'opacity-100' : 'opacity-85 hover:opacity-100'
                                        }`}
                                    >
                                        <button
                                            type="button"
                                            onClick={() => setActiveWingIndex(index)}
                                            aria-expanded={isActive}
                                            className="w-full text-left flex items-start justify-between gap-4 cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--signal)]"
                                        >
                                            <div className="flex items-baseline gap-4 sm:gap-6">
                                                <span
                                                    className={`font-editorial text-3xl sm:text-4xl leading-none transition-colors ${
                                                        isActive ? 'text-[var(--signal)]' : 'text-[var(--ink-muted)]'
                                                    }`}
                                                >
                                                    0{index + 1}
                                                </span>
                                                <div>
                                                    <span className="font-mono-label text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)] block mb-1.5">
                                                        {wing.name} Wing · {wing.role}
                                                    </span>
                                                    <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--ink)] group-hover:text-[var(--signal)] transition-colors">
                                                        {wing.wingTitle}
                                                    </h3>
                                                </div>
                                            </div>
                                            <span
                                                aria-hidden="true"
                                                className={`font-mono-label text-xs uppercase tracking-[0.12em] pt-2 shrink-0 ${
                                                    isActive ? 'text-[var(--signal)]' : 'text-[var(--ink-muted)]'
                                                }`}
                                            >
                                                {isActive ? 'Active' : 'Inspect'}
                                            </span>
                                        </button>

                                        {/* Always keep content in DOM for crawlers & mobile; subtle visual elevation on active */}
                                        <div className="mt-6 pl-0 sm:pl-14">
                                            {/* Mobile character inset so phones see all 3 characters cleanly */}
                                            <div className="lg:hidden mb-5 bg-[var(--paper-tint)]/70 border border-[var(--rule)] p-5 flex items-center gap-5">
                                                <picture className="shrink-0">
                                                    <source srcSet={wing.webp} type="image/webp" />
                                                    <img
                                                        src={wing.png}
                                                        alt={wing.alt}
                                                        width={110}
                                                        height={140}
                                                        loading="lazy"
                                                        decoding="async"
                                                        className="h-32 w-auto object-contain"
                                                    />
                                                </picture>
                                                <div>
                                                    <p className="font-editorial italic text-lg text-[var(--signal)] leading-snug mb-1">
                                                        {wing.tagline}
                                                    </p>
                                                    <p className="font-mono-label text-[10px] uppercase tracking-[0.1em] text-[var(--ink-muted)]">
                                                        {wing.provenWith}
                                                    </p>
                                                </div>
                                            </div>

                                            <p className="hidden lg:block font-editorial italic text-xl text-[var(--signal)] mb-3">
                                                {wing.tagline}
                                            </p>

                                            <p className="text-sm sm:text-[15px] text-[var(--ink-secondary)] leading-relaxed mb-5 max-w-[58ch]">
                                                {wing.description}
                                            </p>

                                            {/* Typographic Scope Ledger — NO Checkmark Icons */}
                                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 pt-4 border-t border-[var(--rule)] text-[13px] sm:text-sm text-[var(--ink)]">
                                                {wing.capabilities.map((cap) => (
                                                    <li key={cap} className="flex items-start gap-2.5 leading-snug">
                                                        <span aria-hidden="true" className="text-[var(--signal)] font-mono-label shrink-0">
                                                            —
                                                        </span>
                                                        <span>{cap}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </article>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </section>

            {/* BAND 3 — Active Monthly Partners (Full-Width Selected-Work Dossiers) */}
            <section
                id="active-partners"
                className="scroll-mt-20 py-24 sm:py-32 px-5 sm:px-8 lg:px-12 surface-elevated border-y border-[var(--rule)]"
            >
                <div className="max-w-[1380px] mx-auto">
                    <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[var(--rule-strong)] mb-4">
                        <div className="max-w-3xl" data-reveal>
                            <p className="font-mono-label text-[11px] uppercase tracking-[0.16em] text-[var(--signal)] mb-4">
                                02 / Active Monthly Partnerships
                            </p>
                            <h2 className="display-section font-extrabold text-[var(--ink)]">
                                Companies running on our{' '}
                                <em className="font-editorial italic font-normal text-[var(--signal)]">
                                    embedded
                                </em>{' '}
                                AI Wing right now.
                            </h2>
                        </div>
                        <Link
                            to="/projects/"
                            className="editorial-link font-mono-label text-xs uppercase tracking-[0.12em] text-[var(--ink)] hover:text-[var(--signal)] shrink-0 pb-1"
                        >
                            Full Partner &amp; Systems Index
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </Link>
                    </div>

                    {/* Full-Width Architectural Dossier Rows */}
                    <div className="divide-y divide-[var(--rule)]">
                        {ACTIVE_PARTNERS.map((partner, idx) => (
                            <article
                                key={partner.id}
                                data-reveal
                                className="py-10 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start"
                            >
                                {/* Col 1–2: Monumental Index + Logo */}
                                <div className="lg:col-span-2 flex lg:flex-col items-center lg:items-start justify-between gap-4">
                                    <span className="font-editorial text-4xl sm:text-5xl text-[var(--ink-muted)] leading-none">
                                        0{idx + 1}
                                    </span>
                                    <div className="w-12 h-12 bg-white border border-[var(--rule)] p-1.5 flex items-center justify-center">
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
                                </div>

                                {/* Col 3–6: Company Identity & Narrative */}
                                <div className="lg:col-span-4">
                                    <p className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[var(--signal)] mb-2">
                                        {partner.tenure}
                                    </p>
                                    <h3 className="text-2xl sm:text-[26px] font-extrabold text-[var(--ink)] leading-tight mb-2">
                                        {partner.name}
                                    </h3>
                                    <p className="font-mono-label text-[11px] text-[var(--ink-muted)] mb-4">
                                        {partner.industry} · {partner.location}
                                    </p>
                                    <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                                        {partner.summary}
                                    </p>
                                </div>

                                {/* Col 7–10: Monthly Scope Ledger */}
                                <div className="lg:col-span-4 lg:border-l lg:border-[var(--rule)] lg:pl-7">
                                    <p className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)] mb-3">
                                        Operated Every Month
                                    </p>
                                    <ul className="space-y-2.5 text-sm text-[var(--ink)]">
                                        {partner.whatWeRun.map((item) => (
                                            <li key={item} className="flex items-start gap-2.5 leading-snug">
                                                <span aria-hidden="true" className="text-[var(--signal)] font-mono-label shrink-0">
                                                    —
                                                </span>
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Col 11–12: Active Wings & External Link */}
                                <div className="lg:col-span-2 flex lg:flex-col items-center lg:items-end justify-between gap-4 pt-2 lg:pt-0">
                                    <div className="lg:text-right">
                                        <span className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)] block">
                                            Active Wings
                                        </span>
                                        <span className="font-mono-label text-xs font-semibold text-[var(--ink)]">
                                            {partner.wingsUsed.join(' · ')}
                                        </span>
                                    </div>
                                    <a
                                        href={partner.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="editorial-link font-mono-label text-xs uppercase tracking-[0.1em] text-[var(--signal)]"
                                    >
                                        Visit Live
                                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                                    </a>
                                </div>
                            </article>
                        ))}
                    </div>

                    {/* Earlier Production Index — Crisp Swiss Archive Table */}
                    <div className="mt-14 pt-12 border-t border-[var(--rule-strong)]" data-reveal>
                        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-3 mb-6">
                            <h3 className="font-mono-label text-xs uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                                Earlier Standalone Systems Shipped in Chennai
                            </h3>
                            <Link
                                to="/insights/"
                                className="editorial-link font-mono-label text-xs uppercase tracking-[0.1em] text-[var(--signal)]"
                            >
                                Engineering Case Studies
                                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </Link>
                        </div>

                        <div className="divide-y divide-[var(--rule)] border-y border-[var(--rule)]">
                            {PAST_BUILDS.slice(0, 6).map((b) => (
                                <div
                                    key={b.id}
                                    className="py-4 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 items-baseline hover:bg-[var(--paper)]/70 transition-colors px-2 -mx-2"
                                >
                                    <div className="md:col-span-3 font-bold text-sm text-[var(--ink)]">
                                        {b.client}
                                    </div>
                                    <div className="md:col-span-3 font-mono-label text-xs text-[var(--signal)]">
                                        {b.deliverable}
                                    </div>
                                    <div className="md:col-span-4 text-xs sm:text-sm text-[var(--ink-secondary)]">
                                        {b.summary}
                                    </div>
                                    <div className="md:col-span-2 md:text-right">
                                        {b.caseStudyPath ? (
                                            <Link
                                                to={b.caseStudyPath}
                                                className="editorial-link font-mono-label text-[11px] uppercase tracking-[0.1em] text-[var(--ink)] hover:text-[var(--signal)]"
                                            >
                                                Case Study
                                                <ArrowRight className="w-3 h-3" aria-hidden="true" />
                                            </Link>
                                        ) : b.liveUrl ? (
                                            <a
                                                href={b.liveUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="editorial-link font-mono-label text-[11px] uppercase tracking-[0.1em] text-[var(--ink-muted)] hover:text-[var(--signal)]"
                                            >
                                                View Live
                                                <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                                            </a>
                                        ) : null}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* BAND 4 — Simple 3-Step Onboarding (Architectural Ledger, NO Bubble Cards) */}
            <section className="py-24 sm:py-32 px-5 sm:px-8 lg:px-12 bg-[var(--paper)]">
                <div className="max-w-[1380px] mx-auto">
                    <div className="max-w-3xl mb-14" data-reveal>
                        <p className="font-mono-label text-[11px] uppercase tracking-[0.16em] text-[var(--signal)] mb-4">
                            03 / How We Plug In
                        </p>
                        <h2 className="display-section font-extrabold text-[var(--ink)] mb-4">
                            From first conversation to your{' '}
                            <em className="font-editorial italic font-normal text-[var(--signal)]">
                                permanent
                            </em>{' '}
                            AI Wing.
                        </h2>
                        <p className="text-base text-[var(--ink-secondary)] leading-relaxed">
                            No confusing jargon or bloated upfront contracts. We diagnose your highest-pain workflow first, prove real value in 30 days, and expand with your team.
                        </p>
                    </div>

                    <ol className="grid grid-cols-1 md:grid-cols-3 border-t border-[var(--rule-strong)]">
                        {PROCESS_STEPS.map((item, idx) => (
                            <li
                                key={item.step}
                                data-reveal
                                data-reveal-delay={idx * 0.08}
                                className="pt-8 pb-6 md:py-10 md:pr-8 md:pl-8 md:first:pl-0 md:last:pr-0 border-b md:border-b-0 md:border-l border-[var(--rule)] md:first:border-l-0 flex flex-col"
                            >
                                <span className="font-editorial text-6xl text-[var(--signal)] leading-none mb-6">
                                    {item.step}
                                </span>
                                <h3 className="text-xl sm:text-2xl font-extrabold text-[var(--ink)] mb-1.5">
                                    {item.title}
                                </h3>
                                <p className="font-mono-label text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)] mb-4">
                                    {item.subtitle}
                                </p>
                                <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                                    {item.description}
                                </p>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            {/* BAND 5 — Editorial Comparison Matrix (Semantic <table> for Humans, Google & AI Search — ZERO Prices) */}
            <section className="py-24 sm:py-32 px-5 sm:px-8 lg:px-12 surface-elevated border-y border-[var(--rule)]">
                <div className="max-w-[1380px] mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
                        <div className="lg:col-span-7" data-reveal>
                            <p className="font-mono-label text-[11px] uppercase tracking-[0.16em] text-[var(--signal)] mb-4">
                                04 / Honest Comparison
                            </p>
                            <h2 className="display-section font-extrabold text-[var(--ink)]">
                                Dedicated AI Wing vs. Hiring In-House vs. One-Off Agencies
                            </h2>
                        </div>
                        <div className="lg:col-span-5" data-reveal>
                            <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed">
                                Why growing Chennai and Indian businesses plug in one accountable technical wing instead of managing scattered vendors or slow hiring cycles.
                            </p>
                        </div>
                    </div>

                    <div className="overflow-x-auto border-t-2 border-[var(--ink)]" data-reveal>
                        <table className="w-full text-left border-collapse min-w-[700px]">
                            <thead>
                                <tr className="border-b border-[var(--rule-strong)]">
                                    <th
                                        scope="col"
                                        className="py-5 pr-5 font-mono-label text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)] w-44"
                                    >
                                        Dimension
                                    </th>
                                    <th
                                        scope="col"
                                        className="py-5 px-5 font-mono-label text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]"
                                    >
                                        Hiring In-House
                                    </th>
                                    <th
                                        scope="col"
                                        className="py-5 px-5 font-mono-label text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]"
                                    >
                                        One-Off Agency
                                    </th>
                                    <th
                                        scope="col"
                                        className="py-5 px-6 font-mono-label text-[11px] uppercase tracking-[0.14em] text-[var(--signal)] bg-[var(--paper-tint)]/75 border-t-2 border-[var(--signal)]"
                                    >
                                        A Generative Slice (AI Wing)
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[var(--rule)] text-sm">
                                {COMPARISON_ROWS.map((row) => (
                                    <tr key={row.dimension}>
                                        <th
                                            scope="row"
                                            className="py-5 pr-5 font-bold text-[var(--ink)] align-top"
                                        >
                                            {row.dimension}
                                        </th>
                                        <td className="py-5 px-5 text-[var(--ink-muted)] align-top">
                                            {row.inHouse}
                                        </td>
                                        <td className="py-5 px-5 text-[var(--ink-muted)] align-top">
                                            {row.oneOffAgency}
                                        </td>
                                        <td className="py-5 px-6 font-semibold text-[var(--ink)] bg-[var(--paper-tint)]/75 align-top">
                                            {row.aiWing}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Subtle Strip to Tucked Slice Suite In-House Engines */}
                    <div className="mt-10 pt-6 border-t border-[var(--rule)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <p className="text-sm text-[var(--ink-secondary)]">
                            <strong className="text-[var(--ink)]">Why we ship in weeks instead of quarters:</strong>{' '}
                            every client wing is powered by our seven proprietary in-house Slice Suite engines.
                        </p>
                        <Link
                            to="/products/"
                            className="editorial-link font-mono-label text-xs uppercase tracking-[0.12em] text-[var(--signal)] shrink-0"
                        >
                            Inspect Slice Engines
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* BAND 6 — Studio Colophon + 3-Field Free Business Audit Form */}
            <section
                id="free-audit"
                className="scroll-mt-20 py-24 sm:py-32 px-5 sm:px-8 lg:px-12 surface-obsidian"
            >
                <div className="max-w-[1380px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
                    {/* Left: Real Human Founder Colophon */}
                    <div className="lg:col-span-5" data-reveal>
                        <p className="font-mono-label text-[11px] uppercase tracking-[0.16em] text-[#FF5C00] mb-4">
                            05 / Direct Accountability
                        </p>
                        <h2 className="display-section font-extrabold text-[var(--obsidian-ink)] mb-5">
                            Led directly by{' '}
                            <em className="font-editorial italic font-normal text-[#FF5C00]">
                                {companyContacts.founder}
                            </em>{' '}
                            in Chennai.
                        </h2>
                        <p className="text-sm sm:text-base text-[var(--obsidian-muted)] leading-relaxed mb-10 max-w-[46ch]">
                            No junior account-manager handoffs. Every audit, automation roadmap, and monthly AI Wing runs directly out of our Nungambakkam studio — in person across Chennai or remotely anywhere.
                        </p>

                        <dl className="divide-y divide-[var(--obsidian-rule)] border-y border-[var(--obsidian-rule)] text-sm">
                            <div className="py-3.5 flex items-baseline justify-between gap-4">
                                <dt className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[var(--obsidian-muted)]">
                                    MSME Udyam
                                </dt>
                                <dd className="font-mono-label text-xs text-[var(--obsidian-ink)]">
                                    {companyContacts.msmeUdyam}
                                </dd>
                            </div>
                            <div className="py-3.5 flex items-baseline justify-between gap-4">
                                <dt className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[var(--obsidian-muted)] shrink-0">
                                    Studio
                                </dt>
                                <dd className="text-right text-xs sm:text-sm text-[var(--obsidian-ink)]">
                                    <a
                                        href={companyContacts.mapsUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="hover:text-[#FF5C00] transition-colors"
                                    >
                                        {companyContacts.address.line1}, {companyContacts.address.area}
                                    </a>
                                </dd>
                            </div>
                            <div className="py-3.5 flex items-baseline justify-between gap-4">
                                <dt className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[var(--obsidian-muted)]">
                                    Phone / WhatsApp
                                </dt>
                                <dd>
                                    <a
                                        href={companyContacts.phones.telHref}
                                        className="font-bold text-[var(--obsidian-ink)] hover:text-[#FF5C00] transition-colors"
                                    >
                                        {companyContacts.phones.primary}
                                    </a>
                                </dd>
                            </div>
                            <div className="py-3.5 flex items-baseline justify-between gap-4">
                                <dt className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[var(--obsidian-muted)]">
                                    Email
                                </dt>
                                <dd className="text-right">
                                    <a
                                        href={`mailto:${companyContacts.emails.primary}`}
                                        className="font-mono-label text-xs text-[#FF5C00] hover:underline break-all"
                                    >
                                        {companyContacts.emails.primary}
                                    </a>
                                </dd>
                            </div>
                        </dl>
                    </div>

                    {/* Right: Tactile Warm-Paper 3-Field Free Business Audit Sheet */}
                    <div
                        data-reveal
                        className="lg:col-span-7 bg-[#FBF9F5] dark:bg-[#19191C] text-[#111111] dark:text-[#F4F1EA] p-7 sm:p-11 border border-[var(--obsidian-rule)]"
                    >
                        <div className="flex items-center justify-between gap-4 pb-5 mb-7 border-b border-[var(--rule)]">
                            <div>
                                <p className="font-mono-label text-[10px] uppercase tracking-[0.16em] text-[var(--signal)] mb-1">
                                    Zero Obligation · 24-Hour Personal Reply
                                </p>
                                <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                                    Request Your Free Business AI Audit
                                </h3>
                            </div>
                            <span className="hidden sm:block font-editorial italic text-2xl text-[var(--ink-muted)]">
                                Step 01
                            </span>
                        </div>

                        {status === 'sent' ? (
                            <div
                                role="status"
                                className="py-10 px-6 border border-emerald-600/40 bg-emerald-500/5 text-center"
                            >
                                <CheckCircle2 className="w-9 h-9 text-emerald-600 dark:text-emerald-400 mx-auto mb-3" aria-hidden="true" />
                                <h4 className="text-xl font-extrabold mb-2">Audit Request Logged</h4>
                                <p className="text-sm text-[var(--ink-secondary)] mb-6 max-w-md mx-auto">
                                    Thank you. {companyContacts.founder} will review your bottlenecks personally and reach out within 24 hours.
                                </p>
                                <button
                                    type="button"
                                    onClick={() => setStatus('idle')}
                                    className="studio-btn-outline text-xs uppercase font-mono-label tracking-[0.12em]"
                                >
                                    Send Another Inquiry
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={handleAuditSubmit} className="space-y-7">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
                                    <div>
                                        <label
                                            htmlFor="audit-name"
                                            className="block font-mono-label text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)] mb-1"
                                        >
                                            01 / Your Name *
                                        </label>
                                        <input
                                            id="audit-name"
                                            name="name"
                                            type="text"
                                            required
                                            autoComplete="name"
                                            value={auditForm.name}
                                            onChange={(e) => setAuditForm({ ...auditForm, name: e.target.value })}
                                            placeholder="Karthik Sundaram"
                                            className="studio-input"
                                        />
                                    </div>
                                    <div>
                                        <label
                                            htmlFor="audit-company-phone"
                                            className="block font-mono-label text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)] mb-1"
                                        >
                                            02 / Company &amp; Phone / WhatsApp *
                                        </label>
                                        <input
                                            id="audit-company-phone"
                                            name="companyAndPhone"
                                            type="text"
                                            required
                                            autoComplete="tel"
                                            value={auditForm.companyAndPhone}
                                            onChange={(e) =>
                                                setAuditForm({ ...auditForm, companyAndPhone: e.target.value })
                                            }
                                            placeholder="Apex Builders · +91 98..."
                                            className="studio-input"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label
                                        htmlFor="audit-bottleneck"
                                        className="block font-mono-label text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)] mb-1"
                                    >
                                        03 / Biggest Daily Operational or Growth Headache *
                                    </label>
                                    <textarea
                                        id="audit-bottleneck"
                                        name="bottleneck"
                                        required
                                        rows={3}
                                        value={auditForm.bottleneck}
                                        onChange={(e) => setAuditForm({ ...auditForm, bottleneck: e.target.value })}
                                        placeholder="Manual BOQ & spreadsheets, inconsistent daily videos, slow WhatsApp lead follow-ups..."
                                        className="studio-input resize-none"
                                    />
                                </div>

                                {status === 'error' && (
                                    <div
                                        role="alert"
                                        className="border border-red-500/40 bg-red-500/5 p-4 text-sm text-red-700 dark:text-red-300"
                                    >
                                        <p className="font-bold flex items-center gap-2 mb-3">
                                            <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
                                            {errorText}
                                        </p>
                                        <a
                                            href={whatsappFallbackLink}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="studio-btn-primary text-xs"
                                        >
                                            <MessageCircle className="w-4 h-4" aria-hidden="true" />
                                            Send Directly via WhatsApp Instead
                                        </a>
                                    </div>
                                )}

                                <div className="flex flex-col sm:flex-row gap-3.5 pt-2">
                                    <button
                                        type="submit"
                                        disabled={status === 'sending'}
                                        className="studio-btn-signal flex-1 disabled:opacity-60"
                                    >
                                        {status === 'sending' ? (
                                            'Sending Request…'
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
                                        className="studio-btn-outline"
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

            {/* BAND 7 — Editorial Hairline FAQ */}
            <section className="py-24 sm:py-28 px-5 sm:px-8 lg:px-12 bg-[var(--paper)]">
                <div className="max-w-[1040px] mx-auto">
                    <FaqAccordion
                        faqs={HOME_FAQS}
                        kicker="06 / Common Questions"
                        title="Straight answers about plugging in our AI Wing"
                    />
                </div>
            </section>
        </div>
    );
};
