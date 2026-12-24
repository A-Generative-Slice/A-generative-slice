import { useState, useRef, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    ArrowRight,
    ArrowUpRight,
    MessageCircle,
    Send,
    AlertTriangle,
    CheckCircle2,
    Pause,
    Play,
    Check
} from 'lucide-react';
import {
    PAIN_POINT_OPTIONS,
    BEFORE_AFTER_SCENES,
    ACTIVE_PARTNERS,
    PAST_BUILDS,
    COMPARISON_ROWS,
    PROCESS_STEPS,
    HOME_FAQS,
    STUDIO_VISUALS,
    type TrackId
} from '../data/aiWingData';
import { companyContacts, buildWhatsAppFallbackUrl } from '../data/config';
import { submitForm } from '../utils/formSubmit';
import { FaqAccordion } from './FaqAccordion';
import { useEditorialMotion } from '../hooks/useEditorialMotion';
import { useSmoothScroll } from '../context/smoothScrollContext';
import { InteractiveStage } from './InteractiveStage';

export const AiWingShowcase = () => {
    const showcaseRef = useRef<HTMLDivElement | null>(null);
    const { scrollTo } = useSmoothScroll();
    useEditorialMotion(showcaseRef);

    // 1. Interactive Headache Builder state
    const [selectedPains, setSelectedPains] = useState<string[]>(['daily-videos', 'whatsapp-chaos']);

    // 2. Interactive Chaos ↔ Autopilot Flip Switch state
    const [mode, setMode] = useState<'before' | 'after'>('after');

    // 3. Interactive Active Partner Spotlight state
    const [activePartnerIdx, setActivePartnerIdx] = useState(0);
    const [tickerPaused, setTickerPaused] = useState(false);

    // 4. Interactive 3-Step Selector state
    const [activeStepIdx, setActiveStepIdx] = useState(0);

    // 5. Free Audit Form state
    const [auditForm, setAuditForm] = useState({
        name: '',
        companyAndPhone: '',
        bottleneck: ''
    });
    const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
    const [errorText, setErrorText] = useState('');

    const togglePain = (id: string) => {
        setSelectedPains((prev) =>
            prev.includes(id)
                ? prev.length > 1
                    ? prev.filter((item) => item !== id)
                    : prev
                : [...prev, id]
        );
    };

    const chosenPainObjects = useMemo(
        () => PAIN_POINT_OPTIONS.filter((p) => selectedPains.includes(p.id)),
        [selectedPains]
    );

    const primaryTrack: TrackId = useMemo(() => {
        const counts: Record<TrackId, number> = {
            'content-web': 0,
            'leads-pitching': 0,
            'team-ops': 0
        };
        chosenPainObjects.forEach((p) => {
            counts[p.track] += 1;
        });
        if (counts['team-ops'] >= counts['content-web'] && counts['team-ops'] >= counts['leads-pitching']) {
            return 'team-ops';
        }
        if (counts['leads-pitching'] >= counts['content-web']) {
            return 'leads-pitching';
        }
        return 'content-web';
    }, [chosenPainObjects]);

    const builderVisual = useMemo(() => {
        if (primaryTrack === 'team-ops') {
            return { char: STUDIO_VISUALS.laptopOps, prop: STUDIO_VISUALS.propGears };
        }
        if (primaryTrack === 'leads-pitching') {
            return { char: STUDIO_VISUALS.pitchLead, prop: STUDIO_VISUALS.propMegaphone };
        }
        return { char: STUDIO_VISUALS.director, prop: STUDIO_VISUALS.propCamera };
    }, [primaryTrack]);

    const matchedPartnerIds = useMemo(
        () => Array.from(new Set(chosenPainObjects.map((p) => p.partnerId))),
        [chosenPainObjects]
    );
    const matchedPartners = ACTIVE_PARTNERS.filter((p) => matchedPartnerIds.includes(p.id));

    const prebuiltSummaryText = useMemo(
        () => `We need help with: ${chosenPainObjects.map((p) => p.label).join(', ')}.`,
        [chosenPainObjects]
    );

    const builderWhatsAppUrl = buildWhatsAppFallbackUrl(
        `Hi Mohammed! I used the interactive picker on agenerativeslice.com. ${prebuiltSummaryText} Can we do a quick free walk-through?`
    );

    const handleUseInForm = () => {
        setAuditForm((prev) => ({ ...prev, bottleneck: prebuiltSummaryText }));
        scrollTo('#free-audit');
    };

    const activePartner = ACTIVE_PARTNERS[activePartnerIdx];
    const activePartnerChar = STUDIO_VISUALS[activePartner.characterKey];
    const activePartnerProp = STUDIO_VISUALS[activePartner.propKey];

    const activeStep = PROCESS_STEPS[activeStepIdx];
    const activeStepChar = STUDIO_VISUALS[activeStep.characterKey];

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
        `Hi A Generative Slice! My name is ${auditForm.name || '[Name]'} (${auditForm.companyAndPhone || '[Company/Phone]'}). I'd like a free walk-through. Biggest headache: ${auditForm.bottleneck || prebuiltSummaryText}`
    );

    return (
        <div ref={showcaseRef}>
            {/* SECTION 1 — Interactive "Pick Your Headaches" Live Wing Builder */}
            <section
                id="build-wing"
                className="scroll-mt-20 py-20 sm:py-28 px-4 sm:px-6 lg:px-10 surface-elevated border-y border-[var(--rule)]"
            >
                <div className="max-w-7xl mx-auto">
                    <div className="max-w-2xl mb-10" data-reveal>
                        <p className="text-xs font-extrabold uppercase tracking-wider text-[var(--signal)] mb-2">
                            Interactive Setup
                        </p>
                        <h2 className="display-section font-extrabold text-[var(--ink)] mb-3">
                            Tap what’s slowing your team down.
                        </h2>
                        <p className="text-sm sm:text-base text-[var(--ink-secondary)]">
                            Pick as many as you want — watch your first 30-day plan build itself live.
                        </p>
                    </div>

                    {/* Interactive Multi-Select Pain Chips */}
                    <div className="flex flex-wrap gap-2.5 sm:gap-3 mb-10">
                        {PAIN_POINT_OPTIONS.map((pain) => {
                            const active = selectedPains.includes(pain.id);
                            return (
                                <motion.button
                                    key={pain.id}
                                    type="button"
                                    whileTap={{ scale: 0.96 }}
                                    onClick={() => togglePain(pain.id)}
                                    aria-pressed={active}
                                    className={`inline-flex items-center gap-2 px-4 sm:px-5 py-3 rounded-2xl border text-sm font-bold transition-all cursor-pointer ${
                                        active
                                            ? 'bg-[var(--ink)] dark:bg-[var(--signal)] text-[var(--paper-elevated)] dark:text-white border-[var(--ink)] dark:border-[var(--signal)] shadow-md'
                                            : 'bg-[var(--paper)] text-[var(--ink)] border-[var(--rule-strong)] hover:border-[var(--signal)]'
                                    }`}
                                >
                                    <span
                                        className={`w-5 h-5 rounded-full flex items-center justify-center text-[11px] transition-colors ${
                                            active
                                                ? 'bg-[var(--signal)] dark:bg-black/25 text-white'
                                                : 'border border-[var(--rule-strong)] text-transparent'
                                        }`}
                                    >
                                        <Check className="w-3 h-3" aria-hidden="true" />
                                    </span>
                                    {pain.label}
                                </motion.button>
                            );
                        })}
                    </div>

                    {/* Live Reactive Output Box */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-3xl bg-[var(--paper)] border border-[var(--rule-strong)] p-6 sm:p-10">
                        {/* Dynamic 3D Character + Cleanly Separated Bottom-Right Floating Prop */}
                        <div className="lg:col-span-4 flex items-center justify-center py-2">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={primaryTrack}
                                    initial={{ opacity: 0, scale: 0.93, y: 10 }}
                                    animate={{ opacity: 1, scale: 1, y: 0, transition: { duration: 0.24, ease: [0.22, 1, 0.36, 1] } }}
                                    exit={{ opacity: 0, scale: 0.95, y: -8, transition: { duration: 0.13, ease: 'easeIn' } }}
                                    className="relative w-full max-w-[300px] sm:max-w-[330px] flex items-end justify-center pt-2 pb-3 px-4"
                                >
                                    <picture className="block -ml-6 sm:-ml-8">
                                        <source srcSet={builderVisual.char.webp} type="image/webp" />
                                        <img
                                            src={builderVisual.char.png}
                                            alt={builderVisual.char.alt}
                                            width={builderVisual.char.width}
                                            height={builderVisual.char.height}
                                            decoding="async"
                                            className="h-60 sm:h-72 w-auto object-contain drop-shadow-[0_18px_22px_rgba(20,20,20,0.16)]"
                                        />
                                    </picture>
                                    <picture className="w-20 sm:w-24 absolute right-1 sm:right-2 bottom-2 animate-prop-float pointer-events-none">
                                        <source srcSet={builderVisual.prop.webp} type="image/webp" />
                                        <img
                                            src={builderVisual.prop.png}
                                            alt={builderVisual.prop.alt}
                                            width={builderVisual.prop.width}
                                            height={builderVisual.prop.height}
                                            decoding="async"
                                            className="w-full h-auto object-contain drop-shadow-[0_14px_18px_rgba(20,20,20,0.24)]"
                                        />
                                    </picture>
                                </motion.div>
                            </AnimatePresence>
                        </div>

                        {/* Live 30-Day Action Plan */}
                        <div className="lg:col-span-8">
                            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                                <h3 className="text-xl sm:text-2xl font-extrabold text-[var(--ink)]">
                                    What we’d fix in your first 30 days
                                </h3>
                                <span className="text-xs font-bold text-[var(--signal)]">
                                    {chosenPainObjects.length} selected
                                </span>
                            </div>

                            <ul className="space-y-3 mb-6">
                                <AnimatePresence initial={false}>
                                    {chosenPainObjects.map((item) => (
                                        <motion.li
                                            key={item.id}
                                            layout
                                            initial={{ opacity: 0, x: -10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: 10 }}
                                            transition={{ duration: 0.22 }}
                                            className="flex items-start gap-3 p-3.5 rounded-2xl bg-[var(--paper-elevated)] border border-[var(--rule)] text-sm text-[var(--ink)]"
                                        >
                                            <span className="w-2 h-2 rounded-full bg-[var(--signal)] shrink-0 mt-2" aria-hidden="true" />
                                            <div>
                                                <strong className="font-bold">{item.label}: </strong>
                                                <span className="text-[var(--ink-secondary)]">{item.thirtyDayFix}</span>
                                            </div>
                                        </motion.li>
                                    ))}
                                </AnimatePresence>
                            </ul>

                            {/* Matching Live Client Proof */}
                            <div className="flex flex-wrap items-center gap-2.5 mb-6 text-xs text-[var(--ink-muted)]">
                                <span className="font-bold uppercase tracking-wider">Already doing this for:</span>
                                {matchedPartners.map((p) => (
                                    <button
                                        key={p.id}
                                        type="button"
                                        onClick={() => {
                                            const idx = ACTIVE_PARTNERS.findIndex((x) => x.id === p.id);
                                            if (idx >= 0) setActivePartnerIdx(idx);
                                            scrollTo('#active-partners');
                                        }}
                                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[var(--paper-elevated)] border border-[var(--rule)] font-bold text-[var(--ink)] hover:border-[var(--signal)] cursor-pointer"
                                    >
                                        <img src={p.logo} alt="" width={16} height={16} className="w-4 h-4 object-contain bg-white rounded-xs" />
                                        {p.shortName}
                                    </button>
                                ))}
                            </div>

                            <div className="flex flex-col sm:flex-row gap-3">
                                <a
                                    href={builderWhatsAppUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="studio-btn-signal"
                                >
                                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                                    Send This Setup on WhatsApp
                                </a>
                                <button
                                    type="button"
                                    onClick={handleUseInForm}
                                    className="studio-btn-outline"
                                >
                                    Pre-Fill Free Audit Form ↓
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* SECTION 2 — Interactive "Chaos ↔ Autopilot" Live Flip Switch */}
            <section
                id="before-after"
                className={`py-20 sm:py-28 px-4 sm:px-6 lg:px-10 transition-colors duration-500 ${
                    mode === 'after' ? 'surface-obsidian' : 'bg-[var(--paper)] text-[var(--ink)]'
                }`}
            >
                <div className="max-w-7xl mx-auto">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                        <div className="max-w-2xl">
                            <p className="text-xs font-extrabold uppercase tracking-wider text-[#FF5C00] mb-2">
                                Flip the Switch
                            </p>
                            <h2 className="display-section font-extrabold mb-2">
                                {mode === 'before'
                                    ? 'How most companies juggle tech today.'
                                    : 'What changes when we become your AI wing.'}
                            </h2>
                            <p className={mode === 'after' ? 'text-sm sm:text-base text-[var(--obsidian-muted)]' : 'text-sm sm:text-base text-[var(--ink-secondary)]'}>
                                Toggle below to compare an ordinary work week before and after plugging us in.
                            </p>
                        </div>

                        {/* Tactile Two-State Toggle Switch */}
                        <div
                            role="group"
                            aria-label="Compare before and after"
                            className={`inline-flex p-1.5 rounded-2xl border self-start ${
                                mode === 'after'
                                    ? 'bg-white/10 border-white/15'
                                    : 'bg-[var(--paper-tint)] border-[var(--rule-strong)]'
                            }`}
                        >
                            <button
                                type="button"
                                onClick={() => setMode('before')}
                                aria-pressed={mode === 'before'}
                                className={`relative px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold cursor-pointer transition-colors ${
                                    mode === 'before'
                                        ? 'text-white'
                                        : mode === 'after'
                                            ? 'text-white/70 hover:text-white'
                                            : 'text-[var(--ink-secondary)]'
                                }`}
                            >
                                {mode === 'before' && (
                                    <motion.span
                                        layoutId="chaos-flip-pill"
                                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                                        className="absolute inset-0 rounded-xl bg-[var(--ink)]"
                                    />
                                )}
                                <span className="relative z-10">Before Us</span>
                            </button>
                            <button
                                type="button"
                                onClick={() => setMode('after')}
                                aria-pressed={mode === 'after'}
                                className={`relative px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold cursor-pointer transition-colors ${
                                    mode === 'after'
                                        ? 'text-white'
                                        : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                                }`}
                            >
                                {mode === 'after' && (
                                    <motion.span
                                        layoutId="chaos-flip-pill"
                                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                                        className="absolute inset-0 rounded-xl bg-[#FF5C00]"
                                    />
                                )}
                                <span className="relative z-10">With Our AI Wing</span>
                            </button>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                        {/* Swapping 3D Character Pose */}
                        <div className="lg:col-span-4 flex justify-center">
                            <AnimatePresence mode="wait">
                                <motion.picture
                                    key={mode}
                                    initial={{ opacity: 0, y: 12, scale: 0.95 }}
                                    animate={{ opacity: 1, y: 0, scale: 1, transition: { duration: 0.24, ease: [0.22, 1, 0.36, 1] } }}
                                    exit={{ opacity: 0, y: -10, scale: 0.96, transition: { duration: 0.13, ease: 'easeIn' } }}
                                    className="block"
                                >
                                    <source
                                        srcSet={mode === 'after' ? STUDIO_VISUALS.coffeeWave.webp : STUDIO_VISUALS.fixer.webp}
                                        type="image/webp"
                                    />
                                    <img
                                        src={mode === 'after' ? STUDIO_VISUALS.coffeeWave.png : STUDIO_VISUALS.fixer.png}
                                        alt={mode === 'after' ? STUDIO_VISUALS.coffeeWave.alt : STUDIO_VISUALS.fixer.alt}
                                        width={mode === 'after' ? STUDIO_VISUALS.coffeeWave.width : STUDIO_VISUALS.fixer.width}
                                        height={mode === 'after' ? STUDIO_VISUALS.coffeeWave.height : STUDIO_VISUALS.fixer.height}
                                        decoding="async"
                                        className="h-64 sm:h-80 w-auto object-contain drop-shadow-[0_22px_28px_rgba(0,0,0,0.35)]"
                                    />
                                </motion.picture>
                            </AnimatePresence>
                        </div>

                        {/* 4 Crisp Everyday Scenario Tiles */}
                        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {BEFORE_AFTER_SCENES.map((scene) => (
                                <motion.div
                                    key={`${mode}-${scene.label}`}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.25 }}
                                    className={`p-5 sm:p-6 rounded-2xl border ${
                                        mode === 'after'
                                            ? 'bg-white/[0.05] border-white/15'
                                            : 'bg-[var(--paper-elevated)] border-[var(--rule-strong)]'
                                    }`}
                                >
                                    <span className="inline-block text-xs font-extrabold uppercase tracking-wider text-[#FF5C00] mb-2">
                                        {scene.label}
                                    </span>
                                    <p
                                        className={`text-sm sm:text-[15px] leading-relaxed font-medium ${
                                            mode === 'after' ? 'text-[var(--obsidian-ink)]' : 'text-[var(--ink)]'
                                        }`}
                                    >
                                        {mode === 'after' ? scene.after : scene.before}
                                    </p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* SECTION 3 — Interactive Active Partners Deck + Pauseable Kinetic Build Strip */}
            <section
                id="active-partners"
                className="scroll-mt-20 py-20 sm:py-28 px-4 sm:px-6 lg:px-10 bg-[var(--paper)]"
            >
                <div className="max-w-7xl mx-auto">
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10" data-reveal>
                        <div>
                            <p className="text-xs font-extrabold uppercase tracking-wider text-[var(--signal)] mb-2">
                                Active Monthly Partners
                            </p>
                            <h2 className="display-section font-extrabold text-[var(--ink)]">
                                Real businesses we work with every week.
                            </h2>
                        </div>
                        <Link
                            to="/projects/"
                            className="editorial-link text-sm font-bold text-[var(--signal)] shrink-0"
                        >
                            See all work
                            <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </Link>
                    </div>

                    {/* Interactive Partner Tabs */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                        {ACTIVE_PARTNERS.map((partner, idx) => {
                            const selected = idx === activePartnerIdx;
                            return (
                                <button
                                    key={partner.id}
                                    type="button"
                                    onClick={() => setActivePartnerIdx(idx)}
                                    aria-pressed={selected}
                                    className={`flex items-center gap-3.5 p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                                        selected
                                            ? 'bg-[var(--paper-elevated)] border-[var(--signal)] shadow-md'
                                            : 'bg-[var(--paper-tint)]/60 border-[var(--rule)] hover:border-[var(--rule-strong)]'
                                    }`}
                                >
                                    <div className="w-11 h-11 rounded-xl bg-white border border-[var(--rule)] p-1.5 flex items-center justify-center shrink-0">
                                        <img
                                            src={partner.logo}
                                            alt={`${partner.name} logo`}
                                            width={36}
                                            height={36}
                                            loading="lazy"
                                            className="w-full h-full object-contain"
                                        />
                                    </div>
                                    <div className="min-w-0">
                                        <span className="block text-sm sm:text-base font-extrabold text-[var(--ink)] truncate">
                                            {partner.shortName}
                                        </span>
                                        <span className="block text-xs text-[var(--signal)] font-semibold truncate">
                                            {partner.tenure}
                                        </span>
                                    </div>
                                </button>
                            );
                        })}
                    </div>

                    {/* Active Partner Interactive Stage */}
                    <InteractiveStage>
                        <div className="rounded-3xl bg-[var(--paper-elevated)] border border-[var(--rule-strong)] p-6 sm:p-10 shadow-sm">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={activePartner.id}
                                    initial={{ opacity: 0, y: 12 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -12 }}
                                    transition={{ duration: 0.25 }}
                                    className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
                                >
                                    <div className="lg:col-span-7">
                                        <div className="flex flex-wrap items-center gap-2 mb-3">
                                            {activePartner.scopeTags.map((tag) => (
                                                <span
                                                    key={tag}
                                                    className="px-3 py-1 rounded-lg bg-[var(--paper-tint)] text-xs font-bold text-[var(--ink)]"
                                                >
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>

                                        <h3 className="text-2xl sm:text-3xl font-extrabold text-[var(--ink)] mb-1">
                                            {activePartner.name}
                                        </h3>
                                        <p className="text-xs sm:text-sm font-medium text-[var(--ink-muted)] mb-4">
                                            {activePartner.industry} · {activePartner.location}
                                        </p>
                                        <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed mb-6">
                                            {activePartner.summary}
                                        </p>

                                        <ul className="space-y-2.5 text-sm text-[var(--ink)] mb-7">
                                            {activePartner.whatWeRun.map((line) => (
                                                <li key={line} className="flex items-start gap-2.5">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--signal)] shrink-0 mt-2" aria-hidden="true" />
                                                    <span>{line}</span>
                                                </li>
                                            ))}
                                        </ul>

                                        <a
                                            href={activePartner.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="studio-btn-primary text-sm"
                                        >
                                            Visit {activePartner.shortName}
                                            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                                        </a>
                                    </div>

                                    <div className="lg:col-span-5 flex items-center justify-center relative py-2">
                                        <picture className="block -ml-6 sm:-ml-8">
                                            <source srcSet={activePartnerChar.webp} type="image/webp" />
                                            <img
                                                src={activePartnerChar.png}
                                                alt={activePartnerChar.alt}
                                                width={activePartnerChar.width}
                                                height={activePartnerChar.height}
                                                decoding="async"
                                                className="h-64 sm:h-80 w-auto object-contain drop-shadow-[0_18px_24px_rgba(20,20,20,0.16)]"
                                            />
                                        </picture>
                                        <picture className="w-20 sm:w-24 absolute right-1 sm:right-4 bottom-2 animate-prop-float pointer-events-none">
                                            <source srcSet={activePartnerProp.webp} type="image/webp" />
                                            <img
                                                src={activePartnerProp.png}
                                                alt={activePartnerProp.alt}
                                                width={activePartnerProp.width}
                                                height={activePartnerProp.height}
                                                decoding="async"
                                                className="w-full h-auto object-contain drop-shadow-[0_14px_18px_rgba(20,20,20,0.22)]"
                                            />
                                        </picture>
                                    </div>
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </InteractiveStage>

                    {/* Kinetic Earlier Chennai Builds Strip (With Accessible Pause/Play Button) */}
                    <div className="mt-12">
                        <div className="flex items-center justify-between gap-4 mb-4">
                            <p className="text-xs font-extrabold uppercase tracking-wider text-[var(--ink-muted)]">
                                Earlier Chennai Systems Shipped
                            </p>
                            <button
                                type="button"
                                onClick={() => setTickerPaused((p) => !p)}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--rule-strong)] bg-[var(--paper-elevated)] text-xs font-bold whitespace-nowrap shrink-0 text-[var(--ink)] hover:border-[var(--signal)] cursor-pointer"
                            >
                                {tickerPaused ? (
                                    <>
                                        <Play className="w-3.5 h-3.5" aria-hidden="true" />
                                        Play strip
                                    </>
                                ) : (
                                    <>
                                        <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                                        Pause strip
                                    </>
                                )}
                            </button>
                        </div>

                        <div className="overflow-hidden border-y border-[var(--rule)] py-4">
                            <div
                                className="animate-marquee gap-4"
                                data-paused={tickerPaused ? 'true' : 'false'}
                            >
                                {[...PAST_BUILDS, ...PAST_BUILDS].map((b, i) => (
                                    <div
                                        key={`${b.id}-${i}`}
                                        className="w-[290px] sm:w-[320px] shrink-0 p-4 rounded-2xl bg-[var(--paper-elevated)] border border-[var(--rule)] mr-4 flex flex-col justify-between gap-2"
                                    >
                                        <div>
                                            <p className="text-sm font-extrabold text-[var(--ink)]">{b.client}</p>
                                            <p className="text-xs font-bold text-[var(--signal)] mb-1">{b.deliverable}</p>
                                            <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">{b.summary}</p>
                                        </div>
                                        {b.caseStudyPath ? (
                                            <Link
                                                to={b.caseStudyPath}
                                                className="text-xs font-bold text-[var(--ink)] hover:text-[var(--signal)] inline-flex items-center gap-1"
                                            >
                                                Read case study <ArrowRight className="w-3 h-3" aria-hidden="true" />
                                            </Link>
                                        ) : b.liveUrl ? (
                                            <a
                                                href={b.liveUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-xs font-bold text-[var(--ink-muted)] hover:text-[var(--signal)] inline-flex items-center gap-1"
                                            >
                                                View live <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                                            </a>
                                        ) : null}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* SECTION 4 — Interactive 3-Step Journey With Swapping 3D Pose */}
            <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-10 surface-elevated border-y border-[var(--rule)]">
                <div className="max-w-7xl mx-auto">
                    <div className="max-w-2xl mb-10" data-reveal>
                        <p className="text-xs font-extrabold uppercase tracking-wider text-[var(--signal)] mb-2">
                            How It Works
                        </p>
                        <h2 className="display-section font-extrabold text-[var(--ink)]">
                            Three simple steps. Zero fluff.
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                        <ol className="lg:col-span-7 space-y-3">
                            {PROCESS_STEPS.map((item, idx) => {
                                const selected = idx === activeStepIdx;
                                return (
                                    <li key={item.step}>
                                        <button
                                            type="button"
                                            onClick={() => setActiveStepIdx(idx)}
                                            aria-expanded={selected}
                                            className={`w-full text-left p-5 sm:p-6 rounded-2xl border transition-all cursor-pointer ${
                                                selected
                                                    ? 'bg-[var(--paper)] border-[var(--signal)] shadow-sm'
                                                    : 'bg-transparent border-[var(--rule)] hover:border-[var(--rule-strong)]'
                                            }`}
                                        >
                                            <div className="flex items-baseline justify-between gap-4">
                                                <div className="flex items-baseline gap-3.5">
                                                    <span className={`font-display text-2xl font-extrabold ${selected ? 'text-[var(--signal)]' : 'text-[var(--ink-muted)]'}`}>
                                                        {item.step}
                                                    </span>
                                                    <div>
                                                        <h3 className="text-lg sm:text-xl font-extrabold text-[var(--ink)]">
                                                            {item.title}
                                                        </h3>
                                                        <span className="text-xs font-bold text-[var(--ink-muted)]">
                                                            {item.subtitle}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                            <p className="mt-3 pl-10 text-sm text-[var(--ink-secondary)] leading-relaxed">
                                                {item.description}
                                            </p>
                                        </button>
                                    </li>
                                );
                            })}
                        </ol>

                        <div className="lg:col-span-5 flex flex-col items-center justify-center rounded-3xl bg-[var(--paper)] border border-[var(--rule)] p-6 min-h-[340px]">
                            <AnimatePresence mode="wait">
                                <motion.picture
                                    key={activeStep.step}
                                    initial={{ opacity: 0, y: 12, scale: 0.95 }}
                                    animate={{ opacity: 1, y: 0, scale: 1, transition: { duration: 0.24, ease: [0.22, 1, 0.36, 1] } }}
                                    exit={{ opacity: 0, y: -10, scale: 0.96, transition: { duration: 0.13, ease: 'easeIn' } }}
                                    className="block"
                                >
                                    <source srcSet={activeStepChar.webp} type="image/webp" />
                                    <img
                                        src={activeStepChar.png}
                                        alt={activeStepChar.alt}
                                        width={activeStepChar.width}
                                        height={activeStepChar.height}
                                        decoding="async"
                                        className="h-64 sm:h-72 w-auto object-contain drop-shadow-[0_18px_24px_rgba(20,20,20,0.16)]"
                                    />
                                </motion.picture>
                            </AnimatePresence>
                            <p className="mt-4 text-xs font-bold uppercase tracking-wider text-[var(--signal)]">
                                Step {activeStep.step} · {activeStep.title}
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* SECTION 5 — Plain-English Comparison Table (ZERO Prices) */}
            <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-10 bg-[var(--paper)]">
                <div className="max-w-7xl mx-auto">
                    <div className="max-w-2xl mb-8" data-reveal>
                        <p className="text-xs font-extrabold uppercase tracking-wider text-[var(--signal)] mb-2">
                            Straight Comparison
                        </p>
                        <h2 className="display-section font-extrabold text-[var(--ink)]">
                            Why businesses pick a monthly AI Wing.
                        </h2>
                    </div>

                    <div className="overflow-x-auto rounded-2xl border border-[var(--rule-strong)] bg-[var(--paper-elevated)]">
                        <table className="w-full text-left border-collapse min-w-[660px]">
                            <thead>
                                <tr className="border-b border-[var(--rule-strong)]">
                                    <th scope="col" className="py-4 px-5 text-xs font-extrabold uppercase tracking-wider text-[var(--ink-muted)] w-40">
                                        What Matters
                                    </th>
                                    <th scope="col" className="py-4 px-5 text-xs font-extrabold uppercase tracking-wider text-[var(--ink-muted)]">
                                        Hiring Staff
                                    </th>
                                    <th scope="col" className="py-4 px-5 text-xs font-extrabold uppercase tracking-wider text-[var(--ink-muted)]">
                                        One-Off Agency
                                    </th>
                                    <th scope="col" className="py-4 px-5 text-xs font-extrabold uppercase tracking-wider text-white bg-[var(--signal)]">
                                        A Generative Slice
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[var(--rule)] text-sm">
                                {COMPARISON_ROWS.map((row) => (
                                    <tr key={row.dimension}>
                                        <th scope="row" className="py-4 px-5 font-bold text-[var(--ink)] align-top">
                                            {row.dimension}
                                        </th>
                                        <td className="py-4 px-5 text-[var(--ink-muted)] align-top">{row.inHouse}</td>
                                        <td className="py-4 px-5 text-[var(--ink-muted)] align-top">{row.oneOffAgency}</td>
                                        <td className="py-4 px-5 font-semibold text-[var(--ink)] bg-[var(--paper-tint)]/65 align-top">
                                            {row.aiWing}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm text-[var(--ink-secondary)]">
                        <span>We ship fast because we already built seven in-house Slice automation engines.</span>
                        <Link to="/products/" className="editorial-link font-bold text-[var(--signal)] shrink-0">
                            Peek at our Slice tools <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* SECTION 6 — Human Free Audit Form With Waving Coffee Character */}
            <section
                id="free-audit"
                className="scroll-mt-20 py-20 sm:py-28 px-4 sm:px-6 lg:px-10 surface-obsidian"
            >
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                    <div className="lg:col-span-5">
                        <div className="flex items-center gap-5 mb-6">
                            <picture className="shrink-0">
                                <source srcSet={STUDIO_VISUALS.coffeeWave.webp} type="image/webp" />
                                <img
                                    src={STUDIO_VISUALS.coffeeWave.png}
                                    alt={STUDIO_VISUALS.coffeeWave.alt}
                                    width={STUDIO_VISUALS.coffeeWave.width}
                                    height={STUDIO_VISUALS.coffeeWave.height}
                                    decoding="async"
                                    className="h-44 sm:h-52 w-auto object-contain"
                                />
                            </picture>
                            <div>
                                <p className="text-xs font-extrabold uppercase tracking-wider text-[#FF5C00] mb-1">
                                    Talk Straight To The Founder
                                </p>
                                <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--obsidian-ink)] leading-tight">
                                    Let’s grab coffee or hop on a 15-min call.
                                </h2>
                            </div>
                        </div>

                        <p className="text-sm sm:text-base text-[var(--obsidian-muted)] leading-relaxed mb-7">
                            No middlemen. You talk directly with <strong className="text-white">{companyContacts.founder}</strong> in Nungambakkam, Chennai — in person or on WhatsApp.
                        </p>

                        <dl className="divide-y divide-[var(--obsidian-rule)] border-y border-[var(--obsidian-rule)] text-sm">
                            <div className="py-3 flex justify-between gap-4">
                                <dt className="text-[var(--obsidian-muted)]">Phone / WhatsApp</dt>
                                <dd>
                                    <a href={companyContacts.phones.telHref} className="font-bold text-white hover:text-[#FF5C00]">
                                        {companyContacts.phones.primary}
                                    </a>
                                </dd>
                            </div>
                            <div className="py-3 flex justify-between gap-4">
                                <dt className="text-[var(--obsidian-muted)]">Email</dt>
                                <dd>
                                    <a href={`mailto:${companyContacts.emails.primary}`} className="font-semibold text-[#FF5C00] hover:underline break-all">
                                        {companyContacts.emails.primary}
                                    </a>
                                </dd>
                            </div>
                            <div className="py-3 flex justify-between gap-4">
                                <dt className="text-[var(--obsidian-muted)] shrink-0">Office</dt>
                                <dd className="text-right text-white/90">
                                    <a href={companyContacts.mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[#FF5C00]">
                                        {companyContacts.address.line1}, {companyContacts.address.area}
                                    </a>
                                </dd>
                            </div>
                            <div className="py-3 flex justify-between gap-4">
                                <dt className="text-[var(--obsidian-muted)]">MSME Registered</dt>
                                <dd className="font-mono text-xs text-white/85">{companyContacts.msmeUdyam}</dd>
                            </div>
                        </dl>
                    </div>

                    <div className="lg:col-span-7 rounded-3xl bg-[#FFFDF9] dark:bg-[#1C1C22] text-[#141414] dark:text-[#F6F3EC] p-6 sm:p-10 shadow-2xl">
                        <h3 className="text-2xl sm:text-3xl font-extrabold mb-1.5">
                            Book Your Free Business Walk-Through
                        </h3>
                        <p className="text-sm text-[var(--ink-secondary)] mb-6">
                            Takes 30 seconds. Expect a personal reply within 24 hours.
                        </p>

                        {status === 'sent' ? (
                            <div role="status" className="py-10 px-6 rounded-2xl border border-emerald-600/40 bg-emerald-500/5 text-center">
                                <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto mb-3" aria-hidden="true" />
                                <h4 className="text-xl font-extrabold mb-1">Got It — Talk Soon!</h4>
                                <p className="text-sm text-[var(--ink-secondary)] mb-5">
                                    {companyContacts.founder} will reply personally within 24 hours.
                                </p>
                                <button
                                    type="button"
                                    onClick={() => setStatus('idle')}
                                    className="studio-btn-outline text-xs"
                                >
                                    Send Another Note
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={handleAuditSubmit} className="space-y-4">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div>
                                        <label htmlFor="audit-name" className="block text-xs font-bold text-[var(--ink-secondary)] mb-1.5">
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
                                            placeholder="Karthik"
                                            className="studio-input"
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="audit-company-phone" className="block text-xs font-bold text-[var(--ink-secondary)] mb-1.5">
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
                                            placeholder="Apex Builders · +91 98..."
                                            className="studio-input"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="audit-bottleneck" className="block text-xs font-bold text-[var(--ink-secondary)] mb-1.5">
                                        What headache should we fix first? *
                                    </label>
                                    <textarea
                                        id="audit-bottleneck"
                                        name="bottleneck"
                                        required
                                        rows={3}
                                        value={auditForm.bottleneck}
                                        onChange={(e) => setAuditForm({ ...auditForm, bottleneck: e.target.value })}
                                        placeholder="Daily reels, slow WhatsApp follow-ups, manual Excel/BOQ work..."
                                        className="studio-input resize-none"
                                    />
                                </div>

                                {status === 'error' && (
                                    <div role="alert" className="rounded-xl border border-red-500/40 bg-red-500/5 p-4 text-sm text-red-700 dark:text-red-300">
                                        <p className="font-bold flex items-center gap-2 mb-3">
                                            <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
                                            {errorText}
                                        </p>
                                        <a href={whatsappFallbackLink} target="_blank" rel="noopener noreferrer" className="studio-btn-primary text-xs">
                                            <MessageCircle className="w-4 h-4" aria-hidden="true" />
                                            Send on WhatsApp Instead
                                        </a>
                                    </div>
                                )}

                                <div className="flex flex-col sm:flex-row gap-3 pt-1">
                                    <button type="submit" disabled={status === 'sending'} className="studio-btn-signal flex-1 disabled:opacity-60">
                                        {status === 'sending' ? (
                                            'Sending…'
                                        ) : (
                                            <>
                                                Book Free Walk-Through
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
                                        <MessageCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                                        WhatsApp
                                    </a>
                                </div>
                            </form>
                        )}
                    </div>
                </div>
            </section>

            {/* SECTION 7 — Human FAQ */}
            <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-10 bg-[var(--paper)]">
                <div className="max-w-4xl mx-auto">
                    <FaqAccordion
                        faqs={HOME_FAQS}
                        kicker="Quick Answers"
                        title="Questions business owners ask us"
                    />
                </div>
            </section>
        </div>
    );
};
