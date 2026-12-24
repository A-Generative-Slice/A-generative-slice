import { Link } from 'react-router-dom';
import { ShieldCheck, GraduationCap, MapPin, Building2, ArrowRight } from 'lucide-react';
import { companyContacts } from '../data/config';
import { CHARACTER_MEDIA } from '../data/aiWingData';
import { ConversionCta } from './ConversionCta';

export const About = () => {
    return (
        <section id="about" className="pt-28 pb-20 sm:pt-36 sm:pb-24 px-4 sm:px-6 lg:px-8 bg-[#fafafa] dark:bg-[#0a0a0a]">
            <div className="max-w-7xl mx-auto">
                <div className="max-w-4xl mb-16">
                    <p className="text-xs font-extrabold uppercase tracking-widest text-[#EA580C] dark:text-orange-400 border-l-4 border-[#FF5C00] pl-3 mb-4">
                        Our Story &amp; Studio Philosophy
                    </p>
                    <h1 className="text-4xl sm:text-5xl font-black text-[#0F172A] dark:text-white tracking-tight leading-tight mb-6">
                        Why We Stopped Doing One-Off Projects and Built Chennai’s{' '}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF5C00] to-[#EA580C]">
                            Dedicated AI &amp; Tech Wing
                        </span>
                    </h1>
                    <p className="text-base sm:text-lg text-slate-600 dark:text-white/70 leading-relaxed">
                        Founded by {companyContacts.founder} in Nungambakkam, Chennai, A Generative Slice exists for one practical reason: real businesses don’t need another agency that drops a single website and disappears. They need an embedded technical partner who stays inside their workflows, spots real pain points across every department, and automates them continuously month after month.
                    </p>
                </div>

                {/* Story Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
                    <div className="rounded-3xl bg-white dark:bg-[#131313] border border-slate-200 dark:border-white/10 p-8 shadow-sm">
                        <div className="w-12 h-12 rounded-2xl bg-orange-500/10 text-[#EA580C] flex items-center justify-center mb-5">
                            <ShieldCheck className="w-6 h-6" aria-hidden="true" />
                        </div>
                        <h2 className="text-2xl font-black text-[#0F172A] dark:text-white mb-4">
                            Embedded Partners, Never Disappearing Vendors
                        </h2>
                        <p className="text-sm sm:text-base text-slate-600 dark:text-white/70 leading-relaxed mb-4">
                            When we embed inside a company — whether a 35-person international lighting consultancy like LiteLab across Design, BOQ, Accounts &amp; HR, a construction studio running daily AI videos like NAS Design, or a growing patisserie brand like Your Huckleberry — we treat their operational bottlenecks as our own.
                        </p>
                        <p className="text-sm sm:text-base text-slate-600 dark:text-white/70 leading-relaxed">
                            Every partnership starts with a <strong>100% Free Business AI Audit</strong>, protected by standard NDAs and transparent agreements before anything starts.
                        </p>
                    </div>

                    <div className="rounded-3xl bg-white dark:bg-[#131313] border border-slate-200 dark:border-white/10 p-8 shadow-sm flex flex-col justify-between">
                        <div>
                            <div className="w-12 h-12 rounded-2xl bg-orange-500/10 text-[#EA580C] flex items-center justify-center mb-5">
                                <GraduationCap className="w-6 h-6" aria-hidden="true" />
                            </div>
                            <h2 className="text-2xl font-black text-[#0F172A] dark:text-white mb-4">
                                Community Commitment: Free Student AI Mentorship
                            </h2>
                            <p className="text-sm sm:text-base text-slate-600 dark:text-white/70 leading-relaxed mb-5">
                                Outside our commercial AI Wing partnerships, we run zero-cost hands-on AI workshops for college students and freshers in Chennai — teaching practical problem solving so the next generation uses AI as a career lever rather than fearing it.
                            </p>
                        </div>
                        <Link
                            to="/ai-for-humans/"
                            className="inline-flex items-center gap-2 text-sm font-bold text-[#EA580C] dark:text-orange-400 hover:underline"
                        >
                            Explore our AI &amp; Humans manifesto &amp; free workshops
                            <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </Link>
                    </div>
                </div>

                {/* Studio Headquarters & Trio */}
                <div className="rounded-3xl bg-white dark:bg-[#131313] border border-slate-200 dark:border-white/10 overflow-hidden shadow-xl mb-16">
                    <div className="grid grid-cols-1 lg:grid-cols-2">
                        <div className="bg-[#0F172A] text-white p-8 sm:p-12 flex flex-col items-center justify-center text-center">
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
                            <div className="inline-flex items-center gap-2 bg-[#EA580C] text-white px-4 py-1.5 rounded-lg text-xs font-extrabold uppercase tracking-wider mb-3">
                                <Building2 className="w-3.5 h-3.5" aria-hidden="true" />
                                MSME Registered · {companyContacts.msmeUdyam}
                            </div>
                            <h2 className="text-2xl sm:text-3xl font-black tracking-tight mb-2">
                                A Generative Slice · Chennai HQ
                            </h2>
                            <p className="text-slate-300 text-xs sm:text-sm font-mono">
                                13.05692° N, 80.24248° E · Nungambakkam, Chennai
                            </p>
                        </div>

                        <div className="p-8 sm:p-12 flex flex-col justify-center">
                            <div className="inline-flex items-center gap-2 text-[#EA580C] font-bold text-xs uppercase tracking-widest mb-4">
                                <MapPin className="w-4 h-4" aria-hidden="true" /> Visit Our Chennai Office
                            </div>
                            <h2 className="text-3xl font-black text-[#0F172A] dark:text-white mb-5">
                                Based in the heart of Nungambakkam.
                            </h2>

                            <div className="bg-[#F8FAFC] dark:bg-[#0a0a0a] p-5 rounded-2xl border border-slate-200 dark:border-white/10 mb-6">
                                <p className="text-base font-semibold text-slate-900 dark:text-white leading-relaxed">
                                    {companyContacts.address.line1},<br />
                                    {companyContacts.address.area},<br />
                                    {companyContacts.address.stateZip}
                                </p>
                                <p className="text-xs text-slate-500 dark:text-white/55 mt-2">
                                    {companyContacts.address.hours} ·{' '}
                                    <a href={companyContacts.phones.telHref} className="font-bold text-[#EA580C]">
                                        {companyContacts.phones.primary}
                                    </a>
                                </p>
                            </div>

                            <div className="w-full h-[210px] rounded-2xl overflow-hidden border border-slate-200 dark:border-white/10">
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
                </div>

                <ConversionCta />
            </div>
        </section>
    );
};
