import { useState, useRef } from 'react';
import { Send, CheckCircle2, AlertTriangle, MessageCircle, ArrowUpRight } from 'lucide-react';
import { submitForm } from '../utils/formSubmit';
import { companyContacts, buildWhatsAppFallbackUrl } from '../data/config';
import { STUDIO_VISUALS } from '../data/aiWingData';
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
        `Hi A Generative Slice! My name is ${formData.name || '[Name]'} (${formData.phone || formData.email || '[Contact]'}). ${formData.message || "I'd like to book a free walk-through."}`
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
            className="pt-24 pb-20 sm:pt-32 sm:pb-24 px-4 sm:px-6 lg:px-10 bg-[var(--paper)]"
        >
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pb-10 mb-12 border-b border-[var(--rule)]">
                    <div className="lg:col-span-8">
                        <p className="text-xs font-extrabold uppercase tracking-wider text-[var(--signal)] mb-3">
                            Free Business Walk-Through · Chennai
                        </p>
                        <h1 className="display-hero font-extrabold text-[var(--ink)] mb-4">
                            Let’s talk about what’s{' '}
                            <span className="text-[var(--signal)]">slowing you down.</span>
                        </h1>
                        <p className="text-base sm:text-lg text-[var(--ink-secondary)] leading-relaxed max-w-2xl">
                            Call, ping on WhatsApp, or drop a quick note below. No pushy sales scripts — just an honest look at how we can help.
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
                                className="h-56 sm:h-64 w-auto object-contain drop-shadow-[0_18px_22px_rgba(20,20,20,0.16)]"
                            />
                        </picture>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-14">
                    {/* Left: Direct Contacts & Map */}
                    <div className="lg:col-span-5 space-y-6">
                        <dl className="divide-y divide-[var(--rule)] rounded-2xl bg-[var(--paper-elevated)] border border-[var(--rule)] px-5 text-sm">
                            <div className="py-4 flex items-baseline justify-between gap-4">
                                <dt className="text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)]">Email</dt>
                                <dd className="text-right">
                                    <a href={`mailto:${companyContacts.emails.primary}`} className="font-bold text-[var(--signal)] hover:underline break-all">
                                        {companyContacts.emails.primary}
                                    </a>
                                </dd>
                            </div>
                            <div className="py-4 flex items-baseline justify-between gap-4">
                                <dt className="text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)]">Phone / WhatsApp</dt>
                                <dd className="text-right">
                                    <a href={companyContacts.phones.telHref} className="font-bold text-[var(--ink)] hover:text-[var(--signal)]">
                                        {companyContacts.phones.primary}
                                    </a>
                                </dd>
                            </div>
                            <div className="py-4 flex items-baseline justify-between gap-4">
                                <dt className="text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)] shrink-0">Office</dt>
                                <dd className="text-right text-[var(--ink-secondary)]">
                                    {companyContacts.address.line1}, {companyContacts.address.area}, {companyContacts.address.stateZip}
                                </dd>
                            </div>
                            <div className="py-4 flex items-baseline justify-between gap-4">
                                <dt className="text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)]">Hours</dt>
                                <dd className="text-right text-[var(--ink-secondary)]">{companyContacts.address.hours}</dd>
                            </div>
                            <div className="py-4 flex items-baseline justify-between gap-4">
                                <dt className="text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)]">Google Reviews</dt>
                                <dd className="text-right">
                                    <a href={companyContacts.googleReviewUrl} target="_blank" rel="noopener noreferrer" className="editorial-link text-xs font-bold text-[var(--signal)]">
                                        Leave a Google Review <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                                    </a>
                                </dd>
                            </div>
                        </dl>

                        <div className="w-full h-[230px] rounded-2xl overflow-hidden border border-[var(--rule)]">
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

                    {/* Right: Short Human Form */}
                    <div className="lg:col-span-7 rounded-3xl bg-[var(--paper-elevated)] border border-[var(--rule-strong)] p-6 sm:p-10">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--ink)] mb-1">
                            Send a Quick Note
                        </h2>
                        <p className="text-sm text-[var(--ink-secondary)] mb-6">
                            Goes straight to {companyContacts.founder} — expect a reply within 24 hours.
                        </p>

                        {status === 'sent' ? (
                            <div role="status" className="py-10 px-6 rounded-2xl border border-emerald-600/40 text-center">
                                <CheckCircle2 className="w-9 h-9 text-emerald-600 mx-auto mb-3" aria-hidden="true" />
                                <h3 className="text-lg font-extrabold text-[var(--ink)] mb-1">Got It!</h3>
                                <p className="text-sm text-[var(--ink-secondary)] mb-5">
                                    Thanks for writing. We’ll get back to you personally within 24 hours.
                                </p>
                                <button type="button" onClick={() => setStatus('idle')} className="studio-btn-outline text-xs">
                                    Send Another Message
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div>
                                        <label htmlFor="contact-name" className="block text-xs font-bold text-[var(--ink-secondary)] mb-1">Name *</label>
                                        <input id="contact-name" name="name" type="text" required autoComplete="name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} placeholder="Your full name" className="studio-input" />
                                    </div>
                                    <div>
                                        <label htmlFor="contact-phone" className="block text-xs font-bold text-[var(--ink-secondary)] mb-1">Phone / WhatsApp *</label>
                                        <input id="contact-phone" name="phone" type="tel" required autoComplete="tel" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} placeholder="+91 98..." className="studio-input" />
                                    </div>
                                </div>
                                <div>
                                    <label htmlFor="contact-email" className="block text-xs font-bold text-[var(--ink-secondary)] mb-1">Email *</label>
                                    <input id="contact-email" name="email" type="email" required autoComplete="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} placeholder="you@company.com" className="studio-input" />
                                </div>
                                <div>
                                    <label htmlFor="contact-message" className="block text-xs font-bold text-[var(--ink-secondary)] mb-1">What can we help automate or grow? *</label>
                                    <textarea id="contact-message" name="message" required rows={4} value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} placeholder="Daily videos, website, client pitching, manual spreadsheets..." className="studio-input resize-none" />
                                </div>

                                {status === 'error' && (
                                    <div role="alert" className="rounded-xl border border-red-500/40 bg-red-500/5 p-4 text-sm text-red-700 dark:text-red-300">
                                        <p className="font-bold flex items-center gap-2 mb-3"><AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />{errorText}</p>
                                        <a href={whatsappFallback} target="_blank" rel="noopener noreferrer" className="studio-btn-primary text-xs"><MessageCircle className="w-4 h-4" aria-hidden="true" />Send on WhatsApp Instead</a>
                                    </div>
                                )}

                                <button type="submit" disabled={status === 'sending'} className="studio-btn-signal w-full disabled:opacity-60">
                                    {status === 'sending' ? 'Sending…' : <>Book Free Business Walk-Through <Send className="w-4 h-4" aria-hidden="true" /></>}
                                </button>
                            </form>
                        )}
                    </div>
                </div>

                {/* Social Channels */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    {SOCIAL_LINKS.map((item) => (
                        <a
                            key={item.label}
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group p-4 rounded-2xl bg-[var(--paper-elevated)] border border-[var(--rule)] hover:border-[var(--signal)] flex items-center justify-between gap-3 transition-colors"
                        >
                            <div>
                                <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--ink-muted)] block">{item.label}</span>
                                <span className="text-sm font-extrabold text-[var(--ink)] group-hover:text-[var(--signal)] transition-colors">{item.handle}</span>
                            </div>
                            <ArrowUpRight className="w-4 h-4 text-[var(--ink-muted)] group-hover:text-[var(--signal)] shrink-0" aria-hidden="true" />
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
};
