import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Send, ArrowUpRight, ArrowRight, CheckCircle2, AlertTriangle, MessageCircle } from 'lucide-react';
import { ACTIVE_PARTNERS, PAST_BUILDS } from '../data/aiWingData';
import { companyContacts, buildWhatsAppFallbackUrl } from '../data/config';
import { submitForm } from '../utils/formSubmit';
import { useEditorialMotion } from '../hooks/useEditorialMotion';

export const ProjectsSection = () => {
    const sectionRef = useRef<HTMLElement | null>(null);
    useEditorialMotion(sectionRef);

    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phone: '',
        company: '',
        message: ''
    });
    const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
    const [errorText, setErrorText] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('sending');
        setErrorText('');

        const result = await submitForm(
            { ...formData, category: 'Dedicated AI Wing Partnership' },
            {
                subject: `AI Wing Partner Inquiry — ${formData.fullName} (${formData.company || 'Direct'})`,
                formType: 'Client Partner Inquiry'
            }
        );

        if (result.success) {
            setStatus('sent');
            setFormData({ fullName: '', email: '', phone: '', company: '', message: '' });
        } else {
            setStatus('error');
            setErrorText(result.error || 'Could not reach our form server right now.');
        }
    };

    const whatsappFallback = buildWhatsAppFallbackUrl(
        `Hi A Generative Slice! I'm ${formData.fullName || '[Name]'} from ${formData.company || '[Company]'} (${formData.phone || formData.email || '[Contact]'}). Interested in your Dedicated AI Wing: ${formData.message || '[Details]'}`
    );

    return (
        <section
            ref={sectionRef}
            id="projects"
            className="pt-28 pb-24 sm:pt-32 sm:pb-28 px-5 sm:px-8 lg:px-12 bg-[var(--paper)]"
        >
            <div className="max-w-[1380px] mx-auto">
                {/* Header */}
                <div className="pb-12 mb-16 border-b border-[var(--rule-strong)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
                    <div className="lg:col-span-8">
                        <p className="font-mono-label text-[11px] uppercase tracking-[0.16em] text-[var(--signal)] mb-4">
                            Active Partners &amp; Proof of Work
                        </p>
                        <h1 className="display-hero font-extrabold text-[var(--ink)]">
                            Active Monthly Partners &amp;{' '}
                            <em className="font-editorial italic font-normal text-[var(--signal)]">
                                shipped
                            </em>{' '}
                            systems.
                        </h1>
                    </div>
                    <div className="lg:col-span-4">
                        <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed">
                            Our core focus is ongoing monthly partnerships where we operate as a company’s embedded AI &amp; Tech Wing — backed by production builds delivered across Chennai.
                        </p>
                    </div>
                </div>

                {/* Active Monthly Partners Dossiers */}
                <div className="mb-24">
                    <p className="font-mono-label text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)] mb-4">
                        01 / Active Monthly AI Wing Partners
                    </p>
                    <div className="divide-y divide-[var(--rule)] border-y border-[var(--rule-strong)]">
                        {ACTIVE_PARTNERS.map((partner, idx) => (
                            <article
                                key={partner.id}
                                data-reveal
                                className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
                            >
                                <div className="lg:col-span-2 flex lg:flex-col items-center lg:items-start justify-between gap-4">
                                    <span className="font-editorial text-5xl text-[var(--ink-muted)] leading-none">
                                        0{idx + 1}
                                    </span>
                                    <div className="w-12 h-12 bg-white border border-[var(--rule)] p-1.5 flex items-center justify-center">
                                        <img
                                            src={partner.logo}
                                            alt={`${partner.name} logo`}
                                            width={40}
                                            height={40}
                                            loading="lazy"
                                            className="w-full h-full object-contain"
                                        />
                                    </div>
                                </div>

                                <div className="lg:col-span-4">
                                    <span className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[var(--signal)] block mb-1.5">
                                        {partner.tenure}
                                    </span>
                                    <h2 className="text-2xl font-extrabold text-[var(--ink)] leading-snug mb-1.5">
                                        {partner.name}
                                    </h2>
                                    <p className="font-mono-label text-[11px] text-[var(--ink-muted)] mb-4">
                                        {partner.industry} · {partner.location}
                                    </p>
                                    <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                                        {partner.summary}
                                    </p>
                                </div>

                                <div className="lg:col-span-4 lg:border-l lg:border-[var(--rule)] lg:pl-7">
                                    <p className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)] mb-3">
                                        What We Run Every Month
                                    </p>
                                    <ul className="space-y-2.5 text-sm text-[var(--ink)]">
                                        {partner.whatWeRun.map((item) => (
                                            <li key={item} className="flex items-start gap-2.5">
                                                <span aria-hidden="true" className="font-mono-label text-[var(--signal)] shrink-0">
                                                    —
                                                </span>
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="lg:col-span-2 flex lg:flex-col items-center lg:items-end justify-between gap-4">
                                    <span className="font-mono-label text-xs font-semibold text-[var(--ink)]">
                                        {partner.wingsUsed.join(' · ')}
                                    </span>
                                    <a
                                        href={partner.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="studio-btn-outline text-xs py-2.5 px-4 min-h-[40px]"
                                    >
                                        Visit Live
                                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                                    </a>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>

                {/* Selected Earlier Standalone Production Systems */}
                <div className="mb-24" data-reveal>
                    <div className="max-w-2xl mb-8">
                        <p className="font-mono-label text-[11px] uppercase tracking-[0.16em] text-[var(--signal)] mb-3">
                            02 / Earlier Production Index
                        </p>
                        <h2 className="display-section font-extrabold text-[var(--ink)] mb-3">
                            Standalone systems shipped in Chennai.
                        </h2>
                        <p className="text-sm sm:text-base text-[var(--ink-secondary)]">
                            Production applications and workflow tools built across hospitality, industrial distribution, wholesale trading, and exhibitions.
                        </p>
                    </div>

                    <div className="divide-y divide-[var(--rule)] border-y border-[var(--rule)]">
                        {PAST_BUILDS.map((build) => (
                            <article
                                key={build.id}
                                className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-center hover:bg-[var(--paper-elevated)] transition-colors px-3 -mx-3"
                            >
                                <div className="md:col-span-3 flex items-center gap-3">
                                    {build.logo && (
                                        <img
                                            src={build.logo}
                                            alt={`${build.client} logo`}
                                            width={34}
                                            height={34}
                                            loading="lazy"
                                            className="w-8 h-8 object-contain bg-white p-1 border border-[var(--rule)] shrink-0"
                                        />
                                    )}
                                    <div>
                                        <span className="font-mono-label text-[10px] uppercase tracking-[0.12em] text-[var(--ink-muted)] block">
                                            {build.vertical}
                                        </span>
                                        <h3 className="text-base font-extrabold text-[var(--ink)]">{build.client}</h3>
                                    </div>
                                </div>
                                <div className="md:col-span-3 font-mono-label text-xs text-[var(--signal)]">
                                    {build.deliverable}
                                </div>
                                <p className="md:col-span-4 text-sm text-[var(--ink-secondary)]">
                                    {build.summary}
                                </p>
                                <div className="md:col-span-2 flex md:justify-end gap-4">
                                    {build.caseStudyPath && (
                                        <Link
                                            to={build.caseStudyPath}
                                            className="editorial-link font-mono-label text-[11px] uppercase tracking-[0.1em] text-[var(--ink)] hover:text-[var(--signal)]"
                                        >
                                            Case Study <ArrowRight className="w-3 h-3" aria-hidden="true" />
                                        </Link>
                                    )}
                                    {build.liveUrl && (
                                        <a
                                            href={build.liveUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="editorial-link font-mono-label text-[11px] uppercase tracking-[0.1em] text-[var(--ink-muted)] hover:text-[var(--signal)]"
                                        >
                                            Live <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                                        </a>
                                    )}
                                </div>
                            </article>
                        ))}
                    </div>
                </div>

                {/* Partner Inquiry Sheet */}
                <div
                    id="project-brief"
                    className="max-w-4xl mx-auto surface-elevated border border-[var(--rule-strong)] p-7 sm:p-12"
                >
                    <div className="pb-6 mb-8 border-b border-[var(--rule)]">
                        <p className="font-mono-label text-[11px] uppercase tracking-[0.16em] text-[var(--signal)] mb-2">
                            Become Our Next Partner
                        </p>
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--ink)] mb-2">
                            Let’s audit your company’s bottlenecks.
                        </h2>
                        <p className="text-sm text-[var(--ink-secondary)]">
                            Share your company name and biggest daily operational or growth headache. Expect a personal reply within 24 hours.
                        </p>
                    </div>

                    {status === 'sent' ? (
                        <div role="status" className="py-8 px-6 border border-emerald-600/40 text-center">
                            <CheckCircle2 className="w-9 h-9 text-emerald-600 mx-auto mb-3" aria-hidden="true" />
                            <h3 className="text-lg font-extrabold text-[var(--ink)] mb-1">Inquiry Received</h3>
                            <p className="text-sm text-[var(--ink-secondary)] mb-5">
                                Thank you — {companyContacts.founder} will reply within 24 hours.
                            </p>
                            <button
                                type="button"
                                onClick={() => setStatus('idle')}
                                className="studio-btn-outline text-xs font-mono-label uppercase"
                            >
                                Send Another Note
                            </button>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <div>
                                    <label htmlFor="proj-name" className="block font-mono-label text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)] mb-1">
                                        Full Name *
                                    </label>
                                    <input
                                        id="proj-name"
                                        name="fullName"
                                        type="text"
                                        required
                                        autoComplete="name"
                                        value={formData.fullName}
                                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                                        placeholder="Your full name"
                                        className="studio-input"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="proj-company" className="block font-mono-label text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)] mb-1">
                                        Company Name *
                                    </label>
                                    <input
                                        id="proj-company"
                                        name="company"
                                        type="text"
                                        required
                                        autoComplete="organization"
                                        value={formData.company}
                                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                                        placeholder="Your company or brand"
                                        className="studio-input"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <div>
                                    <label htmlFor="proj-email" className="block font-mono-label text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)] mb-1">
                                        Work Email *
                                    </label>
                                    <input
                                        id="proj-email"
                                        name="email"
                                        type="email"
                                        required
                                        autoComplete="email"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        placeholder="you@company.com"
                                        className="studio-input"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="proj-phone" className="block font-mono-label text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)] mb-1">
                                        Mobile / WhatsApp *
                                    </label>
                                    <input
                                        id="proj-phone"
                                        name="phone"
                                        type="tel"
                                        required
                                        autoComplete="tel"
                                        value={formData.phone}
                                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                        placeholder="+91 98..."
                                        className="studio-input"
                                    />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="proj-message" className="block font-mono-label text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)] mb-1">
                                    What Pain Points Should We Audit First? *
                                </label>
                                <textarea
                                    id="proj-message"
                                    name="message"
                                    required
                                    rows={4}
                                    value={formData.message}
                                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    placeholder="Team workflows, daily content goals, lead follow-ups, or manual bottlenecks..."
                                    className="studio-input resize-none"
                                />
                            </div>

                            {status === 'error' && (
                                <div role="alert" className="border border-red-500/40 bg-red-500/5 p-4 text-sm text-red-700 dark:text-red-300">
                                    <p className="font-bold flex items-center gap-2 mb-3">
                                        <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
                                        {errorText}
                                    </p>
                                    <a
                                        href={whatsappFallback}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="studio-btn-primary text-xs"
                                    >
                                        <MessageCircle className="w-4 h-4" aria-hidden="true" />
                                        Send via WhatsApp Instead
                                    </a>
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={status === 'sending'}
                                className="studio-btn-signal w-full disabled:opacity-60"
                            >
                                {status === 'sending' ? (
                                    'Submitting Request…'
                                ) : (
                                    <>
                                        Request Free Business AI Audit
                                        <Send className="w-4 h-4" aria-hidden="true" />
                                    </>
                                )}
                            </button>
                        </form>
                    )}
                </div>
            </div>
        </section>
    );
};
