import { useState, useRef } from 'react';
import { Send, CheckCircle2, AlertTriangle, MessageCircle, ArrowUpRight } from 'lucide-react';
import { submitForm } from '../utils/formSubmit';
import { companyContacts, buildWhatsAppFallbackUrl } from '../data/config';
import { useEditorialMotion } from '../hooks/useEditorialMotion';

export const ContactSection = () => {
    const sectionRef = useRef<HTMLElement | null>(null);
    useEditorialMotion(sectionRef);

    const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
    const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
    const [errorText, setErrorText] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('sending');
        setErrorText('');

        const result = await submitForm(formData, {
            subject: `Free Business AI Audit Enquiry — ${formData.name}`,
            formType: 'Contact Enquiry'
        });

        if (result.success) {
            setStatus('sent');
            setFormData({ name: '', email: '', phone: '', message: '' });
        } else {
            setStatus('error');
            setErrorText(result.error || 'Could not reach our form server right now.');
        }
    };

    const whatsappFallback = buildWhatsAppFallbackUrl(
        `Hi A Generative Slice! My name is ${formData.name || '[Name]'} (${formData.phone || formData.email || '[Contact]'}). ${formData.message || "I'd like to book a free Business AI Audit."}`
    );

    const SOCIAL_LINKS = [
        { label: 'WhatsApp', handle: companyContacts.phones.primary, href: companyContacts.whatsappAuditUrl },
        { label: 'Instagram', handle: '@a_generative_slice', href: companyContacts.socials.instagram },
        { label: 'GitHub', handle: 'A-Generative-Slice', href: companyContacts.socials.github },
        { label: 'LinkedIn', handle: 'A Generative Slice', href: companyContacts.socials.linkedin }
    ];

    return (
        <section
            ref={sectionRef}
            id="contact"
            className="pt-28 pb-24 sm:pt-32 sm:pb-28 px-5 sm:px-8 lg:px-12 bg-[var(--paper)]"
        >
            <div className="max-w-[1380px] mx-auto">
                <div className="pb-12 mb-14 border-b border-[var(--rule-strong)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
                    <div className="lg:col-span-8">
                        <p className="font-mono-label text-[11px] uppercase tracking-[0.16em] text-[var(--signal)] mb-4">
                            Free Business AI Audit · Chennai Studio
                        </p>
                        <h1 className="display-hero font-extrabold text-[var(--ink)]">
                            Book a free{' '}
                            <em className="font-editorial italic font-normal text-[var(--signal)]">
                                Business AI Audit
                            </em>{' '}
                            with our Chennai team.
                        </h1>
                    </div>
                    <div className="lg:col-span-4">
                        <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed">
                            Tell us what slows your company down — content creation, client pitching, lead follow-ups, or multi-team manual work. Call, message on WhatsApp, or write below.
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-16">
                    {/* Left: Studio Contact Colophon & Map */}
                    <div className="lg:col-span-5 space-y-8">
                        <dl className="divide-y divide-[var(--rule)] border-y border-[var(--rule)] text-sm">
                            <div className="py-4 flex items-baseline justify-between gap-4">
                                <dt className="font-mono-label text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                                    Official Email
                                </dt>
                                <dd className="text-right">
                                    <a
                                        href={`mailto:${companyContacts.emails.primary}`}
                                        className="font-mono-label text-xs sm:text-sm font-semibold text-[var(--signal)] hover:underline break-all"
                                    >
                                        {companyContacts.emails.primary}
                                    </a>
                                </dd>
                            </div>
                            <div className="py-4 flex items-baseline justify-between gap-4">
                                <dt className="font-mono-label text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                                    Phone / WhatsApp
                                </dt>
                                <dd className="text-right">
                                    <a
                                        href={companyContacts.phones.telHref}
                                        className="font-bold text-[var(--ink)] hover:text-[var(--signal)]"
                                    >
                                        {companyContacts.phones.primary}
                                    </a>
                                </dd>
                            </div>
                            <div className="py-4 flex items-baseline justify-between gap-4">
                                <dt className="font-mono-label text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)] shrink-0">
                                    Studio Address
                                </dt>
                                <dd className="text-right text-sm text-[var(--ink-secondary)]">
                                    {companyContacts.address.line1}, {companyContacts.address.area}, {companyContacts.address.stateZip}
                                </dd>
                            </div>
                            <div className="py-4 flex items-baseline justify-between gap-4">
                                <dt className="font-mono-label text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                                    Hours
                                </dt>
                                <dd className="text-right text-sm text-[var(--ink-secondary)]">
                                    {companyContacts.address.hours}
                                </dd>
                            </div>
                            <div className="py-4 flex items-baseline justify-between gap-4">
                                <dt className="font-mono-label text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                                    Google Profile
                                </dt>
                                <dd className="text-right">
                                    <a
                                        href={companyContacts.googleReviewUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="editorial-link font-mono-label text-xs text-[var(--signal)]"
                                    >
                                        Leave a Google Review
                                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                                    </a>
                                </dd>
                            </div>
                        </dl>

                        <div className="w-full h-[240px] overflow-hidden border border-[var(--rule)]">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.6343516082496!2d80.24350107570494!3d13.058914612958431!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a526640c4a45a6d%3A0x6b4f707f18b14a60!2sValluvar%20Kottam%20High%20Rd%2C%20Nungambakkam%2C%20Chennai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1714809240321!5m2!1sen!2sin"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen={false}
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                title="A Generative Slice Studio Location in Nungambakkam, Chennai"
                            />
                        </div>
                    </div>

                    {/* Right: Studio Intake Sheet */}
                    <div className="lg:col-span-7 surface-elevated border border-[var(--rule-strong)] p-7 sm:p-11">
                        <div className="pb-5 mb-7 border-b border-[var(--rule)]">
                            <p className="font-mono-label text-[11px] uppercase tracking-[0.16em] text-[var(--signal)] mb-1">
                                Direct to {companyContacts.founder} · 24-Hour Reply
                            </p>
                            <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--ink)]">
                                Send Your Audit Request
                            </h2>
                        </div>

                        {status === 'sent' ? (
                            <div role="status" className="py-10 px-6 border border-emerald-600/40 text-center">
                                <CheckCircle2 className="w-9 h-9 text-emerald-600 mx-auto mb-3" aria-hidden="true" />
                                <h3 className="text-lg font-extrabold text-[var(--ink)] mb-1">Message Received</h3>
                                <p className="text-sm text-[var(--ink-secondary)] mb-5">
                                    Thank you for reaching out. We’ll get back to you personally within 24 hours.
                                </p>
                                <button
                                    type="button"
                                    onClick={() => setStatus('idle')}
                                    className="studio-btn-outline text-xs font-mono-label uppercase"
                                >
                                    Send Another Message
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    <div>
                                        <label htmlFor="contact-name" className="block font-mono-label text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)] mb-1">
                                            01 / Name *
                                        </label>
                                        <input
                                            id="contact-name"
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
                                    <div>
                                        <label htmlFor="contact-phone" className="block font-mono-label text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)] mb-1">
                                            02 / Phone / WhatsApp *
                                        </label>
                                        <input
                                            id="contact-phone"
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
                                    <label htmlFor="contact-email" className="block font-mono-label text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)] mb-1">
                                        03 / Email *
                                    </label>
                                    <input
                                        id="contact-email"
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
                                    <label htmlFor="contact-message" className="block font-mono-label text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)] mb-1">
                                        04 / How Can Our AI Wing Help Your Company? *
                                    </label>
                                    <textarea
                                        id="contact-message"
                                        name="message"
                                        required
                                        rows={4}
                                        value={formData.message}
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                        placeholder="Team size, daily manual processes, content goals, or lead generation needs..."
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
                                            Send Directly via WhatsApp Instead
                                        </a>
                                    </div>
                                )}

                                <button
                                    type="submit"
                                    disabled={status === 'sending'}
                                    className="studio-btn-signal w-full disabled:opacity-60"
                                >
                                    {status === 'sending' ? (
                                        'Sending Message…'
                                    ) : (
                                        <>
                                            Book Free Business AI Audit
                                            <Send className="w-4 h-4" aria-hidden="true" />
                                        </>
                                    )}
                                </button>
                            </form>
                        )}
                    </div>
                </div>

                {/* Hairline Channel Ledger */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[var(--rule)]">
                    {SOCIAL_LINKS.map((item) => (
                        <a
                            key={item.label}
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group p-5 border-r border-b border-[var(--rule)] surface-elevated hover:border-[var(--signal)] flex items-center justify-between gap-3 transition-colors"
                        >
                            <div>
                                <span className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)] block">
                                    {item.label}
                                </span>
                                <span className="text-sm font-bold text-[var(--ink)] group-hover:text-[var(--signal)] transition-colors">
                                    {item.handle}
                                </span>
                            </div>
                            <ArrowUpRight className="w-4 h-4 text-[var(--ink-muted)] group-hover:text-[var(--signal)] shrink-0" aria-hidden="true" />
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
};
