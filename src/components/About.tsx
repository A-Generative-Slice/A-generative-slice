import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { companyContacts } from '../data/config';
import { STUDIO_VISUALS } from '../data/aiWingData';
import { ConversionCta } from './ConversionCta';
import { useEditorialMotion } from '../hooks/useEditorialMotion';

export const About = () => {
    const aboutRef = useRef<HTMLElement | null>(null);
    useEditorialMotion(aboutRef);

    return (
        <section
            ref={aboutRef}
            id="about"
            className="pt-24 pb-20 sm:pt-32 sm:pb-24 px-4 sm:px-6 lg:px-10 bg-[var(--paper)]"
        >
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pb-12 mb-14 border-b border-[var(--rule)]">
                    <div className="lg:col-span-8">
                        <p className="text-xs font-extrabold uppercase tracking-wider text-[var(--signal)] mb-3">
                            About Our Chennai Studio
                        </p>
                        <h1 className="display-hero font-extrabold text-[var(--ink)] mb-5">
                            Why we stopped doing one-off builds and became your{' '}
                            <span className="text-[var(--signal)]">monthly AI wing.</span>
                        </h1>
                        <p className="text-base sm:text-lg text-[var(--ink-secondary)] leading-relaxed max-w-2xl">
                            Started by {companyContacts.founder} in Nungambakkam, Chennai. We saw too many businesses pay an agency for one website or script and get abandoned the next week. So we switched to sitting inside a company every month and running their entire tech side properly.
                        </p>
                    </div>
                    <div className="lg:col-span-4 flex justify-center">
                        <picture className="block">
                            <source srcSet={STUDIO_VISUALS.coffeeWave.webp} type="image/webp" />
                            <img
                                src={STUDIO_VISUALS.coffeeWave.png}
                                alt={STUDIO_VISUALS.coffeeWave.alt}
                                width={STUDIO_VISUALS.coffeeWave.width}
                                height={STUDIO_VISUALS.coffeeWave.height}
                                className="h-64 sm:h-72 w-auto object-contain drop-shadow-[0_18px_22px_rgba(20,20,20,0.16)]"
                            />
                        </picture>
                    </div>
                </div>

                {/* Two Short Human Story Blocks */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
                    <article data-reveal className="rounded-3xl bg-[var(--paper-elevated)] border border-[var(--rule)] p-7 sm:p-9">
                        <p className="text-xs font-extrabold uppercase tracking-wider text-[var(--signal)] mb-2">
                            How We Work
                        </p>
                        <h2 className="text-2xl font-extrabold text-[var(--ink)] mb-3">
                            Real partners, never disappearing vendors.
                        </h2>
                        <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed mb-4">
                            Whether we’re automating 3 internal teams at LiteLab, shipping daily AI videos for NAS Design &amp; Construction, or running SEO, outreach, and Meta Ads for Your Huckleberry — we stay plugged in every week.
                        </p>
                        <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed">
                            Every partnership starts with a <strong className="text-[var(--ink)]">free walk-through</strong> and proper NDA before anything starts.
                        </p>
                    </article>

                    <article data-reveal className="rounded-3xl bg-[var(--paper-elevated)] border border-[var(--rule)] p-7 sm:p-9 flex flex-col justify-between">
                        <div>
                            <p className="text-xs font-extrabold uppercase tracking-wider text-[var(--signal)] mb-2">
                                Giving Back
                            </p>
                            <h2 className="text-2xl font-extrabold text-[var(--ink)] mb-3">
                                Free AI workshops for Chennai students.
                            </h2>
                            <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed mb-5">
                                Alongside client work, we run free hands-on AI sessions for college students and freshers around Chennai — teaching real practical building instead of hype.
                            </p>
                        </div>
                        <Link to="/ai-for-humans/" className="editorial-link text-sm font-bold text-[var(--signal)] self-start">
                            See our free student workshops <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </Link>
                    </article>
                </div>

                {/* Chennai HQ & Map */}
                <div className="rounded-3xl overflow-hidden border border-[var(--rule-strong)] mb-16 grid grid-cols-1 lg:grid-cols-12" data-reveal>
                    <div className="lg:col-span-6 surface-obsidian p-8 sm:p-10 flex flex-col items-center justify-center text-center">
                        <picture className="mb-5">
                            <source srcSet={STUDIO_VISUALS.trio.webp} type="image/webp" />
                            <img
                                src={STUDIO_VISUALS.trio.png}
                                alt={STUDIO_VISUALS.trio.alt}
                                width={420}
                                height={432}
                                loading="lazy"
                                className="max-h-64 w-auto object-contain mx-auto"
                            />
                        </picture>
                        <p className="text-xs font-bold uppercase tracking-wider text-[#FF5C00] mb-1">
                            MSME Registered · {companyContacts.msmeUdyam}
                        </p>
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-1">
                            A Generative Slice · Chennai HQ
                        </h2>
                        <p className="text-xs text-[var(--obsidian-muted)]">Nungambakkam, Chennai, Tamil Nadu</p>
                    </div>

                    <div className="lg:col-span-6 surface-elevated p-7 sm:p-10 flex flex-col justify-between">
                        <div>
                            <p className="text-xs font-extrabold uppercase tracking-wider text-[var(--signal)] mb-2">
                                Drop By Anytime
                            </p>
                            <h2 className="text-2xl font-extrabold text-[var(--ink)] mb-4">
                                Right in the heart of Nungambakkam.
                            </h2>

                            <div className="p-4 rounded-2xl bg-[var(--paper)] border border-[var(--rule)] mb-5 text-sm">
                                <p className="font-bold text-[var(--ink)]">
                                    {companyContacts.address.line1}, {companyContacts.address.area}, {companyContacts.address.stateZip}
                                </p>
                                <p className="text-xs text-[var(--ink-muted)] mt-1.5">
                                    {companyContacts.address.hours} ·{' '}
                                    <a href={companyContacts.phones.telHref} className="font-bold text-[var(--signal)]">
                                        {companyContacts.phones.primary}
                                    </a>
                                </p>
                                <a
                                    href={companyContacts.googleReviewUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 text-xs font-bold text-[var(--signal)] mt-2 hover:underline"
                                >
                                    Verified Google Profile &amp; Reviews <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                                </a>
                            </div>
                        </div>

                        <div className="w-full h-[210px] rounded-2xl overflow-hidden border border-[var(--rule)]">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.6343516082496!2d80.24350107570494!3d13.058914612958431!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a526640c4a45a6d%3A0x6b4f707f18b14a60!2sValluvar%20Kottam%20High%20Rd%2C%20Nungambakkam%2C%20Chennai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1714809240321!5m2!1sen!2sin"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen={false}
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                title="A Generative Slice Office Location in Chennai"
                            />
                        </div>
                    </div>
                </div>

                <ConversionCta />
            </div>
        </section>
    );
};
