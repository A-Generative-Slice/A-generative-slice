import { useState } from 'react';
import { Send, MapPin, Clock, Mail, Phone, CheckCircle2, AlertTriangle, MessageCircle } from 'lucide-react';
import { FaGithub, FaLinkedin, FaInstagram, FaWhatsapp } from 'react-icons/fa';
import { submitForm } from '../utils/formSubmit';
import { companyContacts, buildWhatsAppFallbackUrl } from '../data/config';

export const ContactSection = () => {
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

    return (
        <section id="contact" className="pt-28 pb-20 sm:pt-36 sm:pb-24 px-4 sm:px-6 lg:px-8 bg-[#fafafa] dark:bg-[#0a0a0a]">
            <div className="max-w-6xl mx-auto">
                <div className="max-w-3xl mb-14">
                    <p className="text-xs font-extrabold uppercase tracking-widest text-[#EA580C] dark:text-orange-400 border-l-4 border-[#FF5C00] pl-3 mb-4">
                        Free Business AI Audit · Chennai Studio
                    </p>
                    <h1 className="text-4xl sm:text-5xl font-black text-[#0F172A] dark:text-white tracking-tight leading-tight mb-5">
                        Book a Free{' '}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF5C00] to-[#EA580C]">
                            Business AI Audit
                        </span>{' '}
                        With Our Chennai Team
                    </h1>
                    <p className="text-base sm:text-lg text-slate-600 dark:text-white/70 leading-relaxed">
                        Tell us what slows your company down — content creation, client pitching, lead follow-ups, or multi-team manual work. Call, message us on WhatsApp, or drop a note below.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch mb-12">
                    {/* Direct Contact Details & Map */}
                    <div className="rounded-3xl bg-white dark:bg-[#131313] border border-slate-200 dark:border-white/10 p-6 sm:p-8 shadow-sm flex flex-col justify-between">
                        <div>
                            <h2 className="text-2xl font-black text-[#0F172A] dark:text-white mb-6">
                                Direct Communication
                            </h2>

                            <div className="space-y-3.5 mb-6">
                                <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-[#F8FAFC] dark:bg-[#0a0a0a] border border-slate-200/70 dark:border-white/10">
                                    <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center shrink-0 text-[#EA580C]">
                                        <Mail className="w-5 h-5" aria-hidden="true" />
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-white/50">
                                            Official Email
                                        </h3>
                                        <a
                                            href={`mailto:${companyContacts.emails.primary}`}
                                            className="text-sm sm:text-base font-bold text-[#EA580C] dark:text-orange-400 hover:underline break-all block mt-0.5"
                                        >
                                            {companyContacts.emails.primary}
                                        </a>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-[#F8FAFC] dark:bg-[#0a0a0a] border border-slate-200/70 dark:border-white/10">
                                    <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center shrink-0 text-emerald-600">
                                        <Phone className="w-5 h-5" aria-hidden="true" />
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-white/50">
                                            Phone &amp; WhatsApp
                                        </h3>
                                        <div className="flex flex-wrap items-center gap-3 mt-0.5">
                                            <a
                                                href={companyContacts.phones.telHref}
                                                className="text-sm sm:text-base font-bold text-slate-900 dark:text-white hover:text-[#EA580C]"
                                            >
                                                {companyContacts.phones.primary}
                                            </a>
                                            <a
                                                href={companyContacts.whatsappAuditUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-xs font-bold text-emerald-700 dark:text-emerald-400 underline"
                                            >
                                                Open WhatsApp →
                                            </a>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-[#F8FAFC] dark:bg-[#0a0a0a] border border-slate-200/70 dark:border-white/10">
                                    <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center shrink-0 text-[#EA580C]">
                                        <MapPin className="w-5 h-5" aria-hidden="true" />
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-white/50">
                                            Chennai Studio
                                        </h3>
                                        <p className="text-sm font-medium text-slate-700 dark:text-white/80 leading-relaxed mt-0.5">
                                            {companyContacts.address.line1},<br />
                                            {companyContacts.address.area},<br />
                                            {companyContacts.address.stateZip}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-[#F8FAFC] dark:bg-[#0a0a0a] border border-slate-200/70 dark:border-white/10">
                                    <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center shrink-0 text-[#EA580C]">
                                        <Clock className="w-5 h-5" aria-hidden="true" />
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-white/50">
                                            Studio Hours
                                        </h3>
                                        <p className="text-sm font-medium text-slate-700 dark:text-white/80 mt-0.5">
                                            {companyContacts.address.hours}
                                        </p>
                                    </div>
                                </div>
                            </div>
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
                                title="A Generative Slice Studio Location in Nungambakkam, Chennai"
                            />
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="rounded-3xl bg-white dark:bg-[#131313] border-2 border-[#FF5C00]/25 p-6 sm:p-8 md:p-10 shadow-xl flex flex-col justify-between">
                        <div>
                            <h2 className="text-2xl font-black text-[#0F172A] dark:text-white mb-2">
                                Send Your Audit Request
                            </h2>
                            <p className="text-sm text-slate-600 dark:text-white/70 mb-6">
                                Every inquiry goes straight to {companyContacts.founder}. Expect a personal response within 24 hours.
                            </p>

                            {status === 'sent' ? (
                                <div role="status" className="rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-500/40 p-6 text-center">
                                    <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto mb-3" aria-hidden="true" />
                                    <h3 className="text-lg font-black text-slate-900 dark:text-white mb-1">
                                        Message Received
                                    </h3>
                                    <p className="text-sm text-slate-600 dark:text-white/70 mb-4">
                                        Thank you for reaching out. We’ll get back to you personally within 24 hours.
                                    </p>
                                    <button
                                        type="button"
                                        onClick={() => setStatus('idle')}
                                        className="px-5 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
                                    >
                                        Send Another Message
                                    </button>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-4">
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div>
                                            <label htmlFor="contact-name" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-white/70 mb-1.5">
                                                Name *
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
                                                className="w-full rounded-xl bg-[#F8FAFC] dark:bg-[#0a0a0a] border border-slate-300 dark:border-white/15 px-4 py-3.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#FF5C00]"
                                            />
                                        </div>
                                        <div>
                                            <label htmlFor="contact-phone" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-white/70 mb-1.5">
                                                Phone / WhatsApp *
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
                                                className="w-full rounded-xl bg-[#F8FAFC] dark:bg-[#0a0a0a] border border-slate-300 dark:border-white/15 px-4 py-3.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#FF5C00]"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label htmlFor="contact-email" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-white/70 mb-1.5">
                                            Email *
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
                                            className="w-full rounded-xl bg-[#F8FAFC] dark:bg-[#0a0a0a] border border-slate-300 dark:border-white/15 px-4 py-3.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#FF5C00]"
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="contact-message" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-white/70 mb-1.5">
                                            How Can Our AI Wing Help Your Company? *
                                        </label>
                                        <textarea
                                            id="contact-message"
                                            name="message"
                                            required
                                            rows={5}
                                            value={formData.message}
                                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                            placeholder="Tell us about your team, daily manual processes, content goals, or lead generation needs..."
                                            className="w-full rounded-xl bg-[#F8FAFC] dark:bg-[#0a0a0a] border border-slate-300 dark:border-white/15 px-4 py-3.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#FF5C00] resize-none"
                                        />
                                    </div>

                                    {status === 'error' && (
                                        <div role="alert" className="rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-400/50 p-4 text-sm text-red-800 dark:text-red-300">
                                            <p className="font-bold flex items-center gap-2 mb-2">
                                                <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
                                                {errorText}
                                            </p>
                                            <a
                                                href={whatsappFallback}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-600 text-white text-xs font-bold"
                                            >
                                                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                                                Send Directly via WhatsApp Instead
                                            </a>
                                        </div>
                                    )}

                                    <button
                                        type="submit"
                                        disabled={status === 'sending'}
                                        className="w-full py-4 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-orange-500/20 transition-all cursor-pointer disabled:opacity-60"
                                    >
                                        {status === 'sending' ? 'Sending Message...' : <>Book Free Business AI Audit <Send className="w-4 h-4" aria-hidden="true" /></>}
                                    </button>
                                </form>
                            )}
                        </div>
                    </div>
                </div>

                {/* Social Channels */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <a
                        href={companyContacts.whatsappAuditUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex flex-col items-center justify-center gap-2 p-4 rounded-2xl bg-white dark:bg-[#131313] border border-slate-200 dark:border-white/10 hover:border-emerald-500 transition-colors"
                    >
                        <FaWhatsapp className="w-6 h-6 text-emerald-600" aria-hidden="true" />
                        <span className="text-sm font-bold text-slate-800 dark:text-white">WhatsApp</span>
                    </a>
                    <a
                        href={companyContacts.socials.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex flex-col items-center justify-center gap-2 p-4 rounded-2xl bg-white dark:bg-[#131313] border border-slate-200 dark:border-white/10 hover:border-pink-500 transition-colors"
                    >
                        <FaInstagram className="w-6 h-6 text-pink-500" aria-hidden="true" />
                        <span className="text-sm font-bold text-slate-800 dark:text-white">Instagram</span>
                    </a>
                    <a
                        href={companyContacts.socials.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex flex-col items-center justify-center gap-2 p-4 rounded-2xl bg-white dark:bg-[#131313] border border-slate-200 dark:border-white/10 hover:border-slate-900 dark:hover:border-white transition-colors"
                    >
                        <FaGithub className="w-6 h-6 text-slate-900 dark:text-white" aria-hidden="true" />
                        <span className="text-sm font-bold text-slate-800 dark:text-white">GitHub</span>
                    </a>
                    <a
                        href={companyContacts.socials.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex flex-col items-center justify-center gap-2 p-4 rounded-2xl bg-white dark:bg-[#131313] border border-slate-200 dark:border-white/10 hover:border-blue-600 transition-colors"
                    >
                        <FaLinkedin className="w-6 h-6 text-blue-600" aria-hidden="true" />
                        <span className="text-sm font-bold text-slate-800 dark:text-white">LinkedIn</span>
                    </a>
                </div>
            </div>
        </section>
    );
};
