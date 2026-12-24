import { useRef } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { CHARACTER_MEDIA, ACTIVE_PARTNERS } from '../data/aiWingData';
import { companyContacts } from '../data/config';
import { useEditorialMotion } from '../hooks/useEditorialMotion';
import { useSmoothScroll } from '../context/smoothScrollContext';

export const Hero = () => {
    const heroRef = useRef<HTMLElement | null>(null);
    const { scrollTo } = useSmoothScroll();
    useEditorialMotion(heroRef);

    return (
        <section
            ref={heroRef}
            className="relative pt-24 pb-14 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24 px-5 sm:px-8 lg:px-12 bg-[var(--paper)] overflow-x-clip"
        >
            <div className="max-w-[1380px] mx-auto">
                {/* Top Architectural Studio Ledger Bar */}
                <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 pb-4 mb-10 sm:mb-14 border-b border-[var(--rule)] font-mono-label text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                    <span>Dedicated Embedded AI &amp; Tech Wing</span>
                    <span className="hidden md:inline">Nungambakkam, Chennai · 13.0569° N, 80.2425° E</span>
                    <span>Monthly Studio Partnerships</span>
                </div>

                {/* Main Asymmetric Magazine Composition */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
                    {/* Left Column: Monumental Editorial Type & Direct Actions */}
                    <div className="lg:col-span-7 pb-2">
                        <h1 className="display-hero font-extrabold text-[var(--ink)] mb-7">
                            We become your company’s{' '}
                            <em className="font-editorial italic font-normal text-[var(--signal)] pr-1">
                                dedicated
                            </em>{' '}
                            AI &amp; Tech Wing.
                        </h1>

                        <p className="text-base sm:text-[19px] text-[var(--ink-secondary)] leading-[1.6] max-w-[54ch] mb-9">
                            Stop juggling scattered freelancers or agencies that ship one link and disappear. We audit your business from the inside, run daily AI content and client pitching, and automate multi-team operations on one stable monthly partnership.
                        </p>

                        {/* Crisp Architectural CTA Pair */}
                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mb-6">
                            <a
                                href="#free-audit"
                                onClick={(e) => {
                                    e.preventDefault();
                                    scrollTo('#free-audit');
                                }}
                                className="studio-btn-primary group"
                            >
                                Book a Free Business Audit
                                <ArrowRight
                                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                                    aria-hidden="true"
                                />
                            </a>

                            <a
                                href={companyContacts.whatsappAuditUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="studio-btn-outline group"
                            >
                                WhatsApp Mohammed Directly
                                <ArrowUpRight
                                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                    aria-hidden="true"
                                />
                            </a>
                        </div>

                        <p className="font-mono-label text-[11px] uppercase tracking-[0.1em] text-[var(--ink-muted)]">
                            Free initial workflow audit · NDA protected · Full client ownership of code &amp; accounts
                        </p>
                    </div>

                    {/* Right Column: Unboxed Studio Portrait Stage for Rio, Jax & Arlo (LCP Image) */}
                    <div className="lg:col-span-5">
                        <figure className="relative m-0">
                            {/* Architectural corner markers — NO card box, NO glow blob */}
                            <div
                                aria-hidden="true"
                                className="hidden sm:flex items-center justify-between font-mono-label text-[10px] uppercase tracking-[0.16em] text-[var(--ink-muted)] pb-2 border-b border-[var(--rule)]"
                            >
                                <span>Fig. 01 — The Three Wings</span>
                                <span>Rio · Jax · Arlo</span>
                            </div>

                            <div className="relative pt-4 pb-3 overflow-hidden">
                                <picture data-parallax="-6" className="block will-change-transform">
                                    <source srcSet={CHARACTER_MEDIA.trio.webp} type="image/webp" />
                                    <img
                                        src={CHARACTER_MEDIA.trio.png}
                                        alt={CHARACTER_MEDIA.trio.alt}
                                        width={CHARACTER_MEDIA.trio.width}
                                        height={CHARACTER_MEDIA.trio.height}
                                        fetchPriority="high"
                                        decoding="async"
                                        className="w-full h-auto max-h-[450px] object-contain mx-auto drop-shadow-[0_24px_30px_rgba(17,17,17,0.14)] dark:drop-shadow-[0_24px_32px_rgba(0,0,0,0.65)]"
                                    />
                                </picture>
                            </div>

                            {/* Architectural Legend Plinth */}
                            <figcaption className="grid grid-cols-3 border-t border-[var(--rule-strong)] pt-3 gap-3">
                                <div>
                                    <span className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[var(--signal)] block">
                                        01 / Rio
                                    </span>
                                    <span className="text-xs font-semibold text-[var(--ink)]">
                                        Web &amp; Content
                                    </span>
                                </div>
                                <div className="border-l border-[var(--rule)] pl-3">
                                    <span className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)] block">
                                        02 / Jax
                                    </span>
                                    <span className="text-xs font-semibold text-[var(--ink)]">
                                        Leads &amp; Pitching
                                    </span>
                                </div>
                                <div className="border-l border-[var(--rule)] pl-3">
                                    <span className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)] block">
                                        03 / Arlo
                                    </span>
                                    <span className="text-xs font-semibold text-[var(--ink)]">
                                        Ops &amp; Deep Tech
                                    </span>
                                </div>
                            </figcaption>
                        </figure>
                    </div>
                </div>

                {/* Bottom Active Partner Proof Ledger — Hairline Strip, Zero Pills */}
                <div className="mt-14 sm:mt-20 pt-6 border-t border-[var(--rule)]">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                        <div className="lg:col-span-3">
                            <p className="font-mono-label text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                                Currently embedded inside
                            </p>
                        </div>
                        <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
                            {ACTIVE_PARTNERS.map((partner, idx) => (
                                <a
                                    key={partner.id}
                                    href="#active-partners"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        scrollTo('#active-partners');
                                    }}
                                    className="group flex items-center gap-3.5 py-2 border-t sm:border-t-0 sm:border-l border-[var(--rule)] sm:pl-5 first:border-0 first:pl-0 transition-colors"
                                >
                                    <div className="w-9 h-9 bg-white border border-[var(--rule)] p-1 flex items-center justify-center shrink-0">
                                        <img
                                            src={partner.logo}
                                            alt={`${partner.name} logo`}
                                            width={28}
                                            height={28}
                                            className="w-full h-full object-contain"
                                        />
                                    </div>
                                    <div className="min-w-0">
                                        <span className="block text-sm font-bold text-[var(--ink)] group-hover:text-[var(--signal)] transition-colors truncate">
                                            {partner.name.replace(' Design Consultants LLP', '')}
                                        </span>
                                        <span className="block font-mono-label text-[10px] uppercase tracking-[0.1em] text-[var(--ink-muted)] truncate">
                                            0{idx + 1} · {partner.wingsUsed.join(' + ')}
                                        </span>
                                    </div>
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
