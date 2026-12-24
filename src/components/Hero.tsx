import { ArrowRight, MessageCircle, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { CHARACTER_MEDIA, ACTIVE_PARTNERS } from '../data/aiWingData';
import { companyContacts } from '../data/config';

export const Hero = () => {
    return (
        <section className="relative pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#fafafa] dark:bg-[#0a0a0a]">
            {/* Lightweight CSS ambient background — zero heavy canvas particles */}
            <div
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_top_right,rgba(255,92,0,0.11),transparent_52%),radial-gradient(ellipse_at_bottom_left,rgba(15,23,42,0.06),transparent_50%)] dark:bg-[radial-gradient(ellipse_at_top_right,rgba(255,92,0,0.14),transparent_52%)]"
            />
            <div
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none bg-[linear-gradient(to_right,#0f172a08_1px,transparent_1px),linear-gradient(to_bottom,#0f172a08_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#ffffff06_1px,transparent_1px),linear-gradient(to_bottom,#ffffff06_1px,transparent_1px)] bg-[size:44px_44px]"
            />

            <div className="relative z-10 max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                    {/* Left Column: Crystal-Clear Offer & Instant CTAs */}
                    <div className="lg:col-span-7 text-left">
                        <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-[#EA580C] dark:text-orange-400 border-l-4 border-[#FF5C00] pl-3 mb-5">
                            Chennai · Dedicated Embedded AI &amp; Tech Wing
                        </div>

                        <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-black tracking-tight text-[#0F172A] dark:text-white leading-[1.08] mb-6">
                            We Become Your Company’s{' '}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF5C00] to-[#EA580C]">
                                Dedicated AI &amp; Tech Wing.
                            </span>
                        </h1>

                        <p className="text-base sm:text-lg text-slate-700 dark:text-white/75 leading-relaxed max-w-2xl mb-6">
                            Stop juggling disconnected freelancers or agencies that build one project and vanish. We audit your entire company from the inside, automate repetitive team workflows, run daily AI content and lead pitching, and operate your full technical side on one stable monthly partnership.
                        </p>

                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm font-medium text-slate-700 dark:text-white/80 mb-8 max-w-2xl">
                            {[
                                'Full business audit across every division first',
                                'Daily AI content, websites, SEO & Meta Ads',
                                'Automated client pitching & lead conversion',
                                'Multi-team internal automation & ongoing care'
                            ].map((point) => (
                                <li key={point} className="flex items-start gap-2.5">
                                    <CheckCircle2 className="w-4 h-4 text-[#FF5C00] shrink-0 mt-0.5" aria-hidden="true" />
                                    <span>{point}</span>
                                </li>
                            ))}
                        </ul>

                        {/* Primary Above-the-Fold CTAs */}
                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mb-8">
                            <a
                                href="#free-audit"
                                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm sm:text-base font-bold shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#EA580C]"
                            >
                                Book a Free Business AI Audit
                                <ArrowRight className="w-4 h-4" aria-hidden="true" />
                            </a>
                            <a
                                href={companyContacts.whatsappAuditUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-white dark:bg-[#141414] border-2 border-slate-900/15 dark:border-white/20 hover:border-[#FF5C00] text-slate-900 dark:text-white text-sm sm:text-base font-bold transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5C00]"
                            >
                                <MessageCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                                WhatsApp Us Directly
                            </a>
                        </div>

                        {/* Active Partner Trust Bar */}
                        <div className="pt-6 border-t border-slate-200/80 dark:border-white/10">
                            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-white/50 mb-3">
                                <ShieldCheck className="w-4 h-4 text-[#FF5C00]" aria-hidden="true" />
                                Currently running active monthly wings for
                            </div>
                            <div className="flex flex-wrap items-center gap-3 sm:gap-5">
                                {ACTIVE_PARTNERS.map((partner) => (
                                    <a
                                        key={partner.id}
                                        href="#active-partners"
                                        className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-white dark:bg-[#121212] border border-slate-200/80 dark:border-white/10 hover:border-[#FF5C00]/50 transition-colors shadow-xs"
                                    >
                                        <img
                                            src={partner.logo}
                                            alt={`${partner.name} logo`}
                                            width={24}
                                            height={24}
                                            className="w-6 h-6 rounded-md object-contain bg-white"
                                        />
                                        <span className="text-xs sm:text-sm font-bold text-slate-800 dark:text-white">
                                            {partner.name.replace(' Design Consultants LLP', '')}
                                        </span>
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Rio, Jax & Arlo Transparent Cutout Showcase (LCP Image) */}
                    <div className="lg:col-span-5 flex flex-col items-center">
                        <div className="relative w-full max-w-[520px] rounded-3xl bg-white dark:bg-[#121212] border-2 border-[#FF5C00]/25 dark:border-[#FF5C00]/30 p-5 sm:p-7 shadow-2xl shadow-slate-900/5 dark:shadow-black/40">
                            <div
                                aria-hidden="true"
                                className="absolute inset-x-8 top-6 bottom-16 rounded-full bg-gradient-to-tr from-[#FF5C00]/15 via-amber-400/10 to-slate-200/20 dark:from-[#FF5C00]/20 dark:to-transparent blur-3xl pointer-events-none"
                            />
                            <picture className="relative z-10 block">
                                <source srcSet={CHARACTER_MEDIA.trio.webp} type="image/webp" />
                                <img
                                    src={CHARACTER_MEDIA.trio.png}
                                    alt={CHARACTER_MEDIA.trio.alt}
                                    width={CHARACTER_MEDIA.trio.width}
                                    height={CHARACTER_MEDIA.trio.height}
                                    fetchPriority="high"
                                    decoding="async"
                                    className="w-full h-auto max-h-[430px] object-contain mx-auto drop-shadow-[0_18px_28px_rgba(15,23,42,0.16)]"
                                />
                            </picture>

                            {/* Three-Division Role Legend */}
                            <div className="relative z-10 mt-5 pt-4 border-t border-slate-100 dark:border-white/10 grid grid-cols-3 gap-2 text-center">
                                <div className="rounded-xl bg-slate-50 dark:bg-white/5 px-2 py-2.5">
                                    <span className="block text-xs font-black text-[#EA580C] dark:text-orange-400">Rio</span>
                                    <span className="block text-[11px] font-semibold text-slate-600 dark:text-white/65 leading-tight mt-0.5">
                                        Content &amp; Web
                                    </span>
                                </div>
                                <div className="rounded-xl bg-slate-900 dark:bg-white/10 px-2 py-2.5">
                                    <span className="block text-xs font-black text-white">Jax</span>
                                    <span className="block text-[11px] font-semibold text-white/75 leading-tight mt-0.5">
                                        Leads &amp; Pitching
                                    </span>
                                </div>
                                <div className="rounded-xl bg-slate-50 dark:bg-white/5 px-2 py-2.5">
                                    <span className="block text-xs font-black text-emerald-700 dark:text-emerald-400">Arlo</span>
                                    <span className="block text-[11px] font-semibold text-slate-600 dark:text-white/65 leading-tight mt-0.5">
                                        Ops &amp; Deep Tech
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
