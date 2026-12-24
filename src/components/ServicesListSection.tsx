import { useState, useRef } from 'react';
import { Send, MessageCircle, AlertTriangle, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { AI_WING_DIVISIONS } from '../data/aiWingData';
import { companyContacts, buildWhatsAppFallbackUrl } from '../data/config';
import { submitForm } from '../utils/formSubmit';
import { useEditorialMotion } from '../hooks/useEditorialMotion';

const CORE_CAPABILITIES = [
    {
        code: '01',
        title: 'Daily AI Video & Social Content',
        description:
            'Automated AI-assisted video and social content pipelines built around your brand so you stay visible every single day without an in-house media crew.'
    },
    {
        code: '02',
        title: 'Automated Client Pitching & Outreach',
        description:
            'Targeted lead discovery, personalized outreach, and consistent follow-up sequences that keep fresh client conversations landing in your inbox.'
    },
    {
        code: '03',
        title: 'Multi-Team Process Automation',
        description:
            'We audit Planning, Design, BOQ, Accounts, HR, and Operations to eliminate manual copy-pasting, spreadsheet chaos, and repetitive reporting.'
    },
    {
        code: '04',
        title: 'Conversion Websites & Portals',
        description:
            'Fast, modern websites, customer ordering hubs, and internal dashboards engineered around how your real buyers and staff actually work.'
    },
    {
        code: '05',
        title: 'Search Visibility (SEO & AI Search)',
        description:
            'Clean technical structure, local Chennai visibility, and answer-ready content so both Google and AI search tools can discover and recommend you.'
    },
    {
        code: '06',
        title: 'Meta Ads & Conversion Funnels',
        description:
            'Paid social acquisition paired with fast landing pages and WhatsApp Business API follow-ups so ad clicks turn into real booked inquiries.'
    }
];

export const ServicesListSection = () => {
    const sectionRef = useRef<HTMLElement | null>(null);
    useEditorialMotion(sectionRef);

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        contact: '',
        projectIdea: '',
        contactPref: 'whatsapp'
    });
    const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
    const [errorText, setErrorText] = useState('');

    const handleConsultSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('sending');
        setErrorText('');

        const result = await submitForm(formData, {
            subject: `AI Wing Audit Request — ${formData.name}`,
            formType: 'AI Wing Strategy Audit'
        });

        if (result.success) {
            setStatus('sent');
            setFormData({ name: '', email: '', contact: '', projectIdea: '', contactPref: 'whatsapp' });
        } else {
            setStatus('error');
            setErrorText(result.error || 'Could not reach our form server right now.');
        }
    };

    const whatsappFallback = buildWhatsAppFallbackUrl(
        `Hi A Generative Slice! My name is ${formData.name || '[Name]'} (${formData.contact || formData.email || '[Contact]'}). Preferred channel: ${formData.contactPref}. Pain point: ${formData.projectIdea || '[Details]'}`
    );

    return (
        <section
            ref={sectionRef}
            className="pt-28 pb-24 sm:pt-32 sm:pb-28 px-5 sm:px-8 lg:px-12 bg-[var(--paper)]"
        >
            <div className="max-w-[1380px] mx-auto">
                {/* Editorial Page Header */}
                <div className="pb-12 mb-16 border-b border-[var(--rule-strong)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
                    <div className="lg:col-span-8">
                        <p className="font-mono-label text-[11px] uppercase tracking-[0.16em] text-[var(--signal)] mb-4">
                            Dedicated Monthly AI &amp; Tech Wing
                        </p>
                        <h1 className="display-hero font-extrabold text-[var(--ink)]">
                            One AI Wing covering your{' '}
                            <em className="font-editorial italic font-normal text-[var(--signal)]">
                                entire
                            </em>{' '}
                            technical side.
                        </h1>
                    </div>
                    <div className="lg:col-span-4">
                        <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed">
                            We don’t build one isolated project and walk away. We audit your company, embed on a stable monthly partnership, and run everything from daily content and pitching to multi-department automation.
                        </p>
                    </div>
                </div>

                {/* 3 Coordinated Divisions — Full-Width Editorial Rows */}
                <div className="mb-24">
                    <p className="font-mono-label text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)] mb-6">
                        01 / Three Specialist Divisions
                    </p>
                    <div className="divide-y divide-[var(--rule)] border-y border-[var(--rule)]">
                        {AI_WING_DIVISIONS.map((wing, idx) => (
                            <article
                                key={wing.id}
                                data-reveal
                                className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
                            >
                                <div className="lg:col-span-3 flex items-center gap-5">
                                    <span className="font-editorial text-5xl text-[var(--signal)] leading-none">
                                        0{idx + 1}
                                    </span>
                                    <picture className="shrink-0">
                                        <source srcSet={wing.webp} type="image/webp" />
                                        <img
                                            src={wing.png}
                                            alt={wing.alt}
                                            width={110}
                                            height={138}
                                            loading="lazy"
                                            className="h-32 w-auto object-contain"
                                        />
                                    </picture>
                                </div>
                                <div className="lg:col-span-4">
                                    <span className="font-mono-label text-[11px] uppercase tracking-[0.14em] text-[var(--signal)] block mb-1.5">
                                        {wing.name} Wing · {wing.role}
                                    </span>
                                    <h2 className="text-2xl font-extrabold text-[var(--ink)] mb-2">
                                        {wing.wingTitle}
                                    </h2>
                                    <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                                        {wing.description}
                                    </p>
                                </div>
                                <div className="lg:col-span-5 lg:border-l lg:border-[var(--rule)] lg:pl-8">
                                    <ul className="space-y-2.5 text-sm text-[var(--ink)]">
                                        {wing.capabilities.map((cap) => (
                                            <li key={cap} className="flex items-start gap-2.5">
                                                <span aria-hidden="true" className="font-mono-label text-[var(--signal)] shrink-0">
                                                    —
                                                </span>
                                                <span>{cap}</span>
                                            </li>
                                        ))}
                                    </ul>
                                    <p className="font-mono-label text-[11px] text-[var(--ink-muted)] mt-4 pt-3 border-t border-[var(--rule)]">
                                        {wing.provenWith}
                                    </p>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>

                {/* 6 Everyday Capabilities — Architectural Hairline Grid */}
                <div className="mb-24" data-reveal>
                    <div className="max-w-2xl mb-10">
                        <p className="font-mono-label text-[11px] uppercase tracking-[0.16em] text-[var(--signal)] mb-3">
                            02 / Monthly Capabilities
                        </p>
                        <h2 className="display-section font-extrabold text-[var(--ink)] mb-3">
                            Everything your monthly wing can operate.
                        </h2>
                        <p className="text-sm sm:text-base text-[var(--ink-secondary)]">
                            Start with your single highest-pain bottleneck and layer in additional capabilities as your business grows.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[var(--rule)]">
                        {CORE_CAPABILITIES.map((service) => (
                            <div
                                key={service.title}
                                className="p-7 sm:p-8 border-r border-b border-[var(--rule)] bg-[var(--paper-elevated)]"
                            >
                                <span className="font-mono-label text-xs text-[var(--signal)] block mb-4">
                                    {service.code}
                                </span>
                                <h3 className="text-lg font-extrabold text-[var(--ink)] mb-2.5">
                                    {service.title}
                                </h3>
                                <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                                    {service.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Free Business AI Audit Intake */}
                <div className="surface-obsidian p-8 sm:p-12 lg:p-14 border border-[var(--obsidian-rule)]">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                        <div className="lg:col-span-5">
                            <p className="font-mono-label text-[11px] uppercase tracking-[0.16em] text-[#FF5C00] mb-3">
                                03 / Free Consultation
                            </p>
                            <h2 className="display-section font-extrabold text-[var(--obsidian-ink)] mb-4">
                                Book your free{' '}
                                <em className="font-editorial italic font-normal text-[#FF5C00]">
                                    Business AI Audit.
                                </em>
                            </h2>
                            <p className="text-sm sm:text-base text-[var(--obsidian-muted)] leading-relaxed mb-7">
                                Every company has different teams and pain points — so we never force cookie-cutter tiers. We sit down, map where hours and leads slip, and propose a tailored monthly plan privately.
                            </p>
                            <a
                                href={companyContacts.whatsappAuditUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 border border-[var(--obsidian-rule)] px-5 py-3 text-xs font-mono-label uppercase tracking-[0.12em] text-[var(--obsidian-ink)] hover:border-[#FF5C00] hover:text-[#FF5C00] transition-colors"
                            >
                                WhatsApp Us ({companyContacts.phones.primary})
                                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </a>
                        </div>

                        <div className="lg:col-span-7 bg-[#FBF9F5] dark:bg-[#19191C] text-[#111111] dark:text-[#F4F1EA] p-7 sm:p-10">
                            {status === 'sent' ? (
                                <div role="status" className="py-8 px-4 border border-emerald-600/40 text-center">
                                    <CheckCircle2 className="w-9 h-9 text-emerald-600 mx-auto mb-3" aria-hidden="true" />
                                    <h3 className="text-lg font-extrabold mb-1">Audit Request Received</h3>
                                    <p className="text-sm text-[var(--ink-secondary)] mb-5">
                                        We’ll reach out via your preferred channel within 24 hours.
                                    </p>
                                    <button
                                        type="button"
                                        onClick={() => setStatus('idle')}
                                        className="studio-btn-outline text-xs font-mono-label uppercase"
                                    >
                                        Submit Another Request
                                    </button>
                                </div>
                            ) : (
                                <form onSubmit={handleConsultSubmit} className="space-y-6">
                                    <div>
                                        <label htmlFor="svc-name" className="block font-mono-label text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)] mb-1">
                                            Your Name *
                                        </label>
                                        <input
                                            id="svc-name"
                                            name="name"
                                            type="text"
                                            required
                                            autoComplete="name"
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            placeholder="Your full name"
                                            className="studio-input"
                                        />
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                        <div>
                                            <label htmlFor="svc-email" className="block font-mono-label text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)] mb-1">
                                                Work Email *
                                            </label>
                                            <input
                                                id="svc-email"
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
                                            <label htmlFor="svc-phone" className="block font-mono-label text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)] mb-1">
                                                Phone / WhatsApp *
                                            </label>
                                            <input
                                                id="svc-phone"
                                                name="contact"
                                                type="tel"
                                                required
                                                autoComplete="tel"
                                                value={formData.contact}
                                                onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                                                placeholder="+91 98..."
                                                className="studio-input"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label htmlFor="svc-idea" className="block font-mono-label text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)] mb-1">
                                            What Processes or Growth Areas Should We Audit? *
                                        </label>
                                        <textarea
                                            id="svc-idea"
                                            name="projectIdea"
                                            required
                                            rows={3}
                                            value={formData.projectIdea}
                                            onChange={(e) => setFormData({ ...formData, projectIdea: e.target.value })}
                                            placeholder="Team size, manual work, content needs, or lead follow-up challenges..."
                                            className="studio-input resize-none"
                                        />
                                    </div>

                                    <fieldset>
                                        <legend className="font-mono-label text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)] mb-2">
                                            Preferred Channel
                                        </legend>
                                        <div className="grid grid-cols-3 gap-2">
                                            {['whatsapp', 'call', 'email'].map((channel) => (
                                                <button
                                                    key={channel}
                                                    type="button"
                                                    onClick={() => setFormData({ ...formData, contactPref: channel })}
                                                    aria-pressed={formData.contactPref === channel}
                                                    className={`py-2.5 border font-mono-label text-[11px] uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                                                        formData.contactPref === channel
                                                            ? 'bg-[var(--ink)] text-[var(--paper-elevated)] border-[var(--ink)]'
                                                            : 'bg-transparent border-[var(--rule-strong)] text-[var(--ink-secondary)] hover:border-[var(--ink)]'
                                                    }`}
                                                >
                                                    {channel}
                                                </button>
                                            ))}
                                        </div>
                                    </fieldset>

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
                                            'Sending Request…'
                                        ) : (
                                            <>
                                                Book My Free Business AI Audit
                                                <Send className="w-4 h-4" aria-hidden="true" />
                                            </>
                                        )}
                                    </button>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
