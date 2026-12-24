import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { companyContacts } from '../data/config';
import { CHARACTER_MEDIA } from '../data/aiWingData';
import { ConversionCta } from './ConversionCta';
import { useEditorialMotion } from '../hooks/useEditorialMotion';

export const About = () => {
    const aboutRef = useRef<HTMLElement | null>(null);
    useEditorialMotion(aboutRef);

    return (
        <section
            ref={aboutRef}
            id="about"
            className="pt-28 pb-24 sm:pt-32 sm:pb-28 px-5 sm:px-8 lg:px-12 bg-[var(--paper)]"
        >
            <div className="max-w-[1380px] mx-auto">
                {/* Editorial Manifesto Header */}
                <div className="pb-12 mb-16 border-b border-[var(--rule-strong)]">
                    <p className="font-mono-label text-[11px] uppercase tracking-[0.16em] text-[var(--signal)] mb-4">
                        Studio Monograph · Nungambakkam, Chennai
                    </p>
                    <h1 className="display-hero font-extrabold text-[var(--ink)] max-w-5xl mb-6">
                        Why we left one-off projects to build Chennai’s{' '}
                        <em className="font-editorial italic font-normal text-[var(--signal)]">
                            dedicated
                        </em>{' '}
                        AI &amp; Tech Wing.
                    </h1>
                    <p className="text-base sm:text-lg text-[var(--ink-secondary)] leading-relaxed max-w-[65ch]">
                        Founded by {companyContacts.founder} in Nungambakkam, Chennai, A Generative Slice exists for one practical reason: real businesses don’t need another agency that drops a single website and disappears. They need an embedded technical partner who stays inside their workflows, spots real pain points across every department, and automates them continuously month after month.
                    </p>
                </div>

                {/* Two-Column Editorial Essays (Zero Rounded Icon Cards) */}
                <div className="grid grid-cols-1 md:grid-cols-2 border-b border-[var(--rule)] pb-16 mb-20 gap-10 md:gap-0">
                    <article data-reveal className="md:pr-12">
                        <p className="font-mono-label text-[11px] uppercase tracking-[0.14em] text-[var(--signal)] mb-3">
                            01 / Commercial Practice
                        </p>
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--ink)] mb-4">
                            Embedded partners, never disappearing vendors.
                        </h2>
                        <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed mb-4">
                            When we embed inside a company — whether a 35-person international lighting consultancy like LiteLab across Design, BOQ, Accounts &amp; HR, a construction studio running daily AI videos like NAS Design, or a growing patisserie brand like Your Huckleberry — we treat their operational bottlenecks as our own.
                        </p>
                        <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed">
                            Every partnership begins with a <strong className="text-[var(--ink)]">100% Free Business AI Audit</strong>, protected by NDAs and transparent agreements before anything starts.
                        </p>
                    </article>

                    <article data-reveal className="md:pl-12 md:border-l md:border-[var(--rule)] flex flex-col justify-between">
                        <div>
                            <p className="font-mono-label text-[11px] uppercase tracking-[0.14em] text-[var(--signal)] mb-3">
                                02 / Community Commitment
                            </p>
                            <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--ink)] mb-4">
                                Free student AI mentorship across Chennai.
                            </h2>
                            <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed mb-6">
                                Outside our commercial AI Wing partnerships, we run zero-cost hands-on AI workshops for college students and freshers in Chennai — teaching practical problem solving so the next generation uses AI as a career lever rather than fearing it.
                            </p>
                        </div>
                        <Link
                            to="/ai-for-humans/"
                            className="editorial-link font-mono-label text-xs uppercase tracking-[0.12em] text-[var(--signal)] self-start"
                        >
                            Explore AI &amp; Humans Workshops
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </Link>
                    </article>
                </div>

                {/* Studio Headquarters & Trio Showcase */}
                <div className="border border-[var(--rule-strong)] mb-20 grid grid-cols-1 lg:grid-cols-12" data-reveal>
                    <div className="lg:col-span-6 surface-obsidian p-8 sm:p-12 flex flex-col items-center justify-center text-center">
                        <picture className="mb-6">
                            <source srcSet={CHARACTER_MEDIA.trio.webp} type="image/webp" />
                            <img
                                src={CHARACTER_MEDIA.trio.png}
                                alt={CHARACTER_MEDIA.trio.alt}
                                width={420}
                                height={432}
                                loading="lazy"
                                className="max-h-72 w-auto object-contain mx-auto"
                            />
                        </picture>
                        <p className="font-mono-label text-[11px] uppercase tracking-[0.16em] text-[#FF5C00] mb-2">
                            MSME Registered · {companyContacts.msmeUdyam}
                        </p>
                        <h2 className="font-editorial text-3xl sm:text-4xl text-[var(--obsidian-ink)] mb-2">
                            A Generative Slice · Chennai HQ
                        </h2>
                        <p className="font-mono-label text-xs text-[var(--obsidian-muted)]">
                            13.05692° N, 80.24248° E · Nungambakkam
                        </p>
                    </div>

                    <div className="lg:col-span-6 surface-elevated p-8 sm:p-12 flex flex-col justify-between">
                        <div>
                            <p className="font-mono-label text-[11px] uppercase tracking-[0.16em] text-[var(--signal)] mb-3">
                                Visit Our Chennai Studio
                            </p>
                            <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--ink)] mb-5">
                                Based in the heart of Nungambakkam.
                            </h2>

                            <div className="py-5 border-y border-[var(--rule)] mb-6">
                                <p className="text-base font-semibold text-[var(--ink)] leading-relaxed">
                                    {companyContacts.address.line1},<br />
                                    {companyContacts.address.area},<br />
                                    {companyContacts.address.stateZip}
                                </p>
                                <p className="font-mono-label text-xs text-[var(--ink-muted)] mt-2">
                                    {companyContacts.address.hours} ·{' '}
                                    <a href={companyContacts.phones.telHref} className="text-[var(--signal)] font-semibold">
                                        {companyContacts.phones.primary}
                                    </a>
                                </p>
                            </div>
                        </div>

                        <div className="w-full h-[220px] overflow-hidden border border-[var(--rule)]">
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
