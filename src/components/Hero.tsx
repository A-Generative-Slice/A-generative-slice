import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, MessageCircle, Sparkles } from 'lucide-react';
import { SERVICE_TRACKS, STUDIO_VISUALS, ACTIVE_PARTNERS, PRELOAD_VISUAL_URLS } from '../data/aiWingData';
import { companyContacts } from '../data/config';
import { useSmoothScroll } from '../context/smoothScrollContext';
import { useEditorialMotion } from '../hooks/useEditorialMotion';
import { InteractiveStage } from './InteractiveStage';

export const Hero = () => {
    const heroRef = useRef<HTMLElement | null>(null);
    const { scrollTo } = useSmoothScroll();
    useEditorialMotion(heroRef);

    const [activeIdx, setActiveIdx] = useState(0);
    const activeTrack = SERVICE_TRACKS[activeIdx];
    const activeChar = STUDIO_VISUALS[activeTrack.characterKey];
    const activeProp = STUDIO_VISUALS[activeTrack.propKey];
    const rocketProp = STUDIO_VISUALS.propRocket;

    // Warm browser cache for interactive 3D pose/prop swaps so toggles never flash blank
    useEffect(() => {
        const timer = window.setTimeout(() => {
            PRELOAD_VISUAL_URLS.forEach((src) => {
                const img = new Image();
                img.src = src;
            });
        }, 350);
        return () => window.clearTimeout(timer);
    }, []);

    return (
        <section
            ref={heroRef}
            className="relative pt-20 pb-10 sm:pt-28 sm:pb-16 lg:pt-32 lg:pb-20 px-4 sm:px-6 lg:px-10 bg-[var(--paper)] overflow-x-clip"
        >
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
                    {/* Left: Short, Punchy, Human Founder Copy */}
                    <div className="lg:col-span-6 text-left">
                        <p className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[var(--signal)] mb-4">
                            <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
                            Chennai’s Dedicated AI &amp; Tech Wing
                        </p>

                        <h1 className="display-hero font-extrabold text-[var(--ink)] mb-5">
                            We run your company’s{' '}
                            <span className="text-[var(--signal)]">AI &amp; tech.</span>
                        </h1>

                        <p className="text-base sm:text-lg text-[var(--ink-secondary)] leading-relaxed max-w-[46ch] mb-7">
                            Daily AI videos. Non-stop client pitching. Messy spreadsheets and team work put on autopilot. One Chennai studio plugged straight into your business every month.
                        </p>

                        {/* Interactive Topic Switcher Right in the Hero — Single Clean Row on Mobile & Desktop */}
                        <div className="mb-6 sm:mb-7">
                            <p className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)] mb-2">
                                Tap to preview what we take off your plate:
                            </p>
                            <div
                                role="tablist"
                                aria-label="Preview what our AI Wing runs"
                                className="grid grid-cols-3 w-full sm:w-auto sm:inline-grid gap-1 p-1.5 rounded-2xl bg-[var(--paper-tint)] border border-[var(--rule)]"
                            >
                                {SERVICE_TRACKS.map((track, i) => {
                                    const selected = i === activeIdx;
                                    return (
                                        <button
                                            key={track.id}
                                            type="button"
                                            role="tab"
                                            aria-selected={selected}
                                            onClick={() => setActiveIdx(i)}
                                            className={`relative px-2 sm:px-4 py-2.5 rounded-xl text-[11px] sm:text-sm font-bold whitespace-nowrap text-center transition-colors cursor-pointer ${
                                                selected
                                                    ? 'text-white'
                                                    : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                                            }`}
                                        >
                                            {selected && (
                                                <motion.span
                                                    layoutId="hero-topic-pill"
                                                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                                                    className="absolute inset-0 rounded-xl bg-[var(--ink)] dark:bg-[var(--signal)]"
                                                />
                                            )}
                                            <span className="relative z-10">{track.shortLabel}</span>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Two Crisp CTAs */}
                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-5">
                            <a
                                href="#build-wing"
                                onClick={(e) => {
                                    e.preventDefault();
                                    scrollTo('#build-wing');
                                }}
                                className="studio-btn-signal group"
                            >
                                Pick Your Headaches
                                <ArrowRight
                                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                                    aria-hidden="true"
                                />
                            </a>

                            <a
                                href={companyContacts.whatsappAuditUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="studio-btn-outline"
                            >
                                <MessageCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                                WhatsApp Mohammed
                            </a>
                        </div>

                        <p className="text-xs font-medium text-[var(--ink-muted)]">
                            Free first walk-through · NDA safe · You keep 100% of your accounts &amp; code
                        </p>
                    </div>

                    {/* Right: Interactive 3D Character + Floating Props Playground */}
                    <div className="lg:col-span-6">
                        <InteractiveStage className="relative w-full max-w-[540px] mx-auto">
                            <div className="relative rounded-3xl bg-gradient-to-b from-[var(--paper-tint)]/75 via-[var(--paper-elevated)] to-[var(--paper-elevated)] border border-[var(--rule-strong)] px-5 pt-6 pb-5 sm:px-8 sm:pt-8 sm:pb-6 shadow-[0_24px_60px_-25px_rgba(20,20,20,0.16)] dark:shadow-[0_24px_60px_-20px_rgba(0,0,0,0.65)] overflow-visible">
                                {/* Top Floating 3D Prop (Right Corner — Snappy 140ms Cross-Swap) */}
                                <AnimatePresence mode="wait">
                                    <motion.div
                                        key={activeTrack.propKey}
                                        initial={{ opacity: 0, scale: 0.84, y: 10, rotate: -6 }}
                                        animate={{ opacity: 1, scale: 1, y: 0, rotate: 0, transition: { duration: 0.26, ease: [0.22, 1, 0.36, 1] } }}
                                        exit={{ opacity: 0, scale: 0.88, y: -8, transition: { duration: 0.13, ease: 'easeIn' } }}
                                        className="absolute -top-6 right-1 sm:-top-9 sm:-right-7 z-20 w-24 sm:w-32 pointer-events-none select-none"
                                    >
                                        <picture className="block animate-prop-float">
                                            <source srcSet={activeProp.webp} type="image/webp" />
                                            <img
                                                src={activeProp.png}
                                                alt={activeProp.alt}
                                                width={activeProp.width}
                                                height={activeProp.height}
                                                decoding="async"
                                                className="w-full h-auto object-contain drop-shadow-[0_14px_22px_rgba(20,20,20,0.28)]"
                                            />
                                        </picture>
                                    </motion.div>
                                </AnimatePresence>

                                {/* Bottom-Left Subtle Floating Rocket Prop */}
                                <div
                                    aria-hidden="true"
                                    data-parallax="-10"
                                    className="hidden sm:block absolute -left-10 bottom-24 z-20 w-20 pointer-events-none select-none"
                                >
                                    <picture className="block animate-prop-float-alt">
                                        <source srcSet={rocketProp.webp} type="image/webp" />
                                        <img
                                            src={rocketProp.png}
                                            alt=""
                                            width={rocketProp.width}
                                            height={rocketProp.height}
                                            decoding="async"
                                            className="w-full h-auto object-contain drop-shadow-[0_14px_18px_rgba(20,20,20,0.2)]"
                                        />
                                    </picture>
                                </div>

                                {/* Live Swapping 3D Character Holding Topic Prop (Snappy Zero-Void Swap) */}
                                <div className="relative h-[320px] sm:h-[395px] flex items-end justify-center overflow-visible">
                                    <AnimatePresence mode="wait">
                                        <motion.picture
                                            key={activeTrack.id}
                                            initial={{ opacity: 0, y: 14, scale: 0.96 }}
                                            animate={{ opacity: 1, y: 0, scale: 1, transition: { duration: 0.26, ease: [0.22, 1, 0.36, 1] } }}
                                            exit={{ opacity: 0, y: -10, scale: 0.97, transition: { duration: 0.13, ease: 'easeIn' } }}
                                            className="block h-full flex items-end justify-center"
                                        >
                                            <source srcSet={activeChar.webp} type="image/webp" />
                                            <img
                                                src={activeChar.png}
                                                alt={activeChar.alt}
                                                width={activeChar.width}
                                                height={activeChar.height}
                                                fetchPriority={activeIdx === 0 ? 'high' : undefined}
                                                decoding="async"
                                                className="h-[310px] sm:h-[385px] w-auto object-contain mx-auto drop-shadow-[0_22px_26px_rgba(20,20,20,0.18)] dark:drop-shadow-[0_24px_30px_rgba(0,0,0,0.65)]"
                                            />
                                        </motion.picture>
                                    </AnimatePresence>
                                </div>

                                {/* Dynamic Live Caption Strip */}
                                <div className="mt-4 pt-4 border-t border-[var(--rule)] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                                    <AnimatePresence mode="wait">
                                        <motion.div
                                            key={activeTrack.id}
                                            initial={{ opacity: 0, y: 6 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: -6 }}
                                            transition={{ duration: 0.2 }}
                                        >
                                            <p className="text-sm font-extrabold text-[var(--ink)] leading-snug">
                                                {activeTrack.hook}
                                            </p>
                                            <p className="text-xs text-[var(--ink-muted)] mt-0.5">
                                                {activeTrack.provenWith}
                                            </p>
                                        </motion.div>
                                    </AnimatePresence>
                                    <button
                                        type="button"
                                        onClick={() => setActiveIdx((prev) => (prev + 1) % SERVICE_TRACKS.length)}
                                        className="self-start sm:self-center shrink-0 text-xs font-bold text-[var(--signal)] hover:underline cursor-pointer"
                                    >
                                        Next →
                                    </button>
                                </div>
                            </div>
                        </InteractiveStage>
                    </div>
                </div>

                {/* Active Partners Trust Strip */}
                <div className="mt-12 sm:mt-16 pt-6 border-t border-[var(--rule)] flex flex-col md:flex-row md:items-center justify-between gap-5">
                    <p className="text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)] shrink-0">
                        Running monthly right now for
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 w-full md:w-auto">
                        {ACTIVE_PARTNERS.map((partner) => (
                            <a
                                key={partner.id}
                                href="#active-partners"
                                onClick={(e) => {
                                    e.preventDefault();
                                    scrollTo('#active-partners');
                                }}
                                className="group flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-[var(--paper-elevated)] border border-[var(--rule)] hover:border-[var(--signal)] transition-all hover:-translate-y-0.5"
                            >
                                <div className="w-8 h-8 rounded-lg bg-white border border-[var(--rule)] p-1 flex items-center justify-center shrink-0">
                                    <img
                                        src={partner.logo}
                                        alt={`${partner.name} logo`}
                                        width={24}
                                        height={24}
                                        className="w-full h-full object-contain"
                                    />
                                </div>
                                <div className="min-w-0">
                                    <span className="block text-sm font-bold text-[var(--ink)] group-hover:text-[var(--signal)] transition-colors truncate">
                                        {partner.shortName}
                                    </span>
                                    <span className="block text-[11px] text-[var(--ink-muted)] truncate">
                                        {partner.tenure}
                                    </span>
                                </div>
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};
