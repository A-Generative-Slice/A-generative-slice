import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
    Send,
    ArrowUpRight,
    ArrowRight,
    CheckCircle2,
    AlertTriangle,
    MessageCircle
} from 'lucide-react';
import { ACTIVE_PARTNERS, PAST_BUILDS } from '../data/aiWingData';
import { companyContacts, buildWhatsAppFallbackUrl } from '../data/config';
import { submitForm } from '../utils/formSubmit';

export const ProjectsSection = () => {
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
            {
                ...formData,
                category: 'Dedicated AI Wing Partnership'
            },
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
        <section id="projects" className="pt-28 pb-20 sm:pt-36 sm:pb-24 px-4 sm:px-6 lg:px-8 bg-[#fafafa] dark:bg-[#0a0a0a]">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="max-w-3xl mb-16">
                    <p className="text-xs font-extrabold uppercase tracking-widest text-[#EA580C] dark:text-orange-400 border-l-4 border-[#FF5C00] pl-3 mb-4">
                        Active Partners &amp; Proof of Work
                    </p>
                    <h1 className="text-4xl sm:text-5xl font-black text-[#0F172A] dark:text-white tracking-tight leading-tight mb-5">
                        Active Monthly AI Wing Partners &amp;{' '}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF5C00] to-[#EA580C]">
                            Production Deliverables
                        </span>
                    </h1>
                    <p className="text-base sm:text-lg text-slate-600 dark:text-white/70 leading-relaxed">
                        Our core focus is long-term embedded partnerships where we act as a company’s ongoing AI &amp; Tech Wing — alongside verified production systems built for Chennai businesses.
                    </p>
                </div>

                {/* Active Monthly Partners */}
                <div className="mb-20">
                    <h2 className="text-2xl sm:text-3xl font-black text-[#0F172A] dark:text-white tracking-tight mb-8">
                        Active Monthly AI Wing Partners
                    </h2>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {ACTIVE_PARTNERS.map((partner) => (
                            <article
                                key={partner.id}
                                className="rounded-3xl bg-white dark:bg-[#131313] border-2 border-[#FF5C00]/25 hover:border-[#FF5C00] p-7 flex flex-col justify-between shadow-sm hover:shadow-lg transition-all"
                            >
                                <div>
                                    <div className="flex items-center gap-3.5 mb-5">
                                        <div className="w-14 h-14 rounded-2xl bg-slate-50 dark:bg-white p-2 border border-slate-200 flex items-center justify-center shrink-0">
                                            <img
                                                src={partner.logo}
                                                alt={`${partner.name} logo`}
                                                width={48}
                                                height={48}
                                                loading="lazy"
                                                className="w-full h-full object-contain"
                                            />
                                        </div>
                                        <div>
                                            <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#EA580C] dark:text-orange-400 block">
                                                {partner.tenure}
                                            </span>
                                            <h3 className="text-xl font-black text-[#0F172A] dark:text-white leading-snug">
                                                {partner.name}
                                            </h3>
                                        </div>
                                    </div>

                                    <p className="text-xs font-bold text-slate-500 dark:text-white/55 mb-3">
                                        {partner.industry} · {partner.location}
                                    </p>
                                    <p className="text-sm text-slate-600 dark:text-white/70 leading-relaxed mb-5">
                                        {partner.summary}
                                    </p>

                                    <ul className="space-y-2.5 text-sm text-slate-700 dark:text-white/80 mb-6">
                                        {partner.whatWeRun.map((item) => (
                                            <li key={item} className="flex items-start gap-2.5">
                                                <CheckCircle2 className="w-4 h-4 text-[#FF5C00] shrink-0 mt-0.5" aria-hidden="true" />
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="pt-4 border-t border-slate-200/80 dark:border-white/10 flex items-center justify-between gap-3">
                                    <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
                                        {partner.wingsUsed.join(' + ')} Wing
                                    </span>
                                    <a
                                        href={partner.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white text-xs font-bold transition-colors"
                                    >
                                        Visit Live Site <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                                    </a>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>

                {/* Selected Earlier Standalone Production Systems (Verified Live Links Only) */}
                <div className="mb-20">
                    <h2 className="text-2xl sm:text-3xl font-black text-[#0F172A] dark:text-white tracking-tight mb-3">
                        Selected Earlier Production Systems
                    </h2>
                    <p className="text-sm sm:text-base text-slate-600 dark:text-white/70 mb-8 max-w-2xl">
                        Standalone applications and automation builds delivered across Chennai hospitality, industrial distribution, trading, and exhibitions.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {PAST_BUILDS.map((build) => (
                            <article
                                key={build.id}
                                className="rounded-2xl bg-white dark:bg-[#131313] border border-slate-200 dark:border-white/10 p-6 flex flex-col justify-between shadow-sm"
                            >
                                <div>
                                    <div className="flex items-center gap-3 mb-4">
                                        {build.logo && (
                                            <img
                                                src={build.logo}
                                                alt={`${build.client} logo`}
                                                width={36}
                                                height={36}
                                                loading="lazy"
                                                className="w-9 h-9 rounded-lg object-contain bg-white p-1 border border-slate-200"
                                            />
                                        )}
                                        <div>
                                            <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#EA580C] dark:text-orange-400 block">
                                                {build.vertical}
                                            </span>
                                            <h3 className="text-lg font-black text-[#0F172A] dark:text-white">
                                                {build.client}
                                            </h3>
                                        </div>
                                    </div>
                                    <p className="text-sm font-bold text-slate-800 dark:text-white/90 mb-2">
                                        {build.deliverable}
                                    </p>
                                    <p className="text-sm text-slate-600 dark:text-white/65 leading-relaxed mb-5">
                                        {build.summary}
                                    </p>
                                </div>

                                <div className="pt-4 border-t border-slate-100 dark:border-white/10 flex items-center justify-between gap-3">
                                    {build.caseStudyPath ? (
                                        <Link
                                            to={build.caseStudyPath}
                                            className="inline-flex items-center gap-1 text-xs font-bold text-[#EA580C] dark:text-orange-400 hover:underline"
                                        >
                                            Read Case Study <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                                        </Link>
                                    ) : (
                                        <span className="text-xs text-slate-400">Production System</span>
                                    )}
                                    {build.liveUrl && (
                                        <a
                                            href={build.liveUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-1 text-xs font-bold text-slate-700 dark:text-white/80 hover:text-[#EA580C]"
                                        >
                                            Open Link <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                                        </a>
                                    )}
                                </div>
                            </article>
                        ))}
                    </div>
                </div>

                {/* Partner Inquiry Form (4 Accessible Fields) */}
                <div id="project-brief" className="rounded-3xl bg-white dark:bg-[#131313] border-2 border-[#FF5C00]/25 p-7 sm:p-12 shadow-xl max-w-4xl mx-auto">
                    <div className="mb-8">
                        <p className="text-xs font-extrabold uppercase tracking-widest text-[#EA580C] dark:text-orange-400 mb-2">
                            Become Our Next Partner
                        </p>
                        <h2 className="text-2xl sm:text-3xl font-black text-[#0F172A] dark:text-white tracking-tight mb-2">
                            Let’s Audit Your Company’s Bottlenecks
                        </h2>
                        <p className="text-sm text-slate-600 dark:text-white/70">
                            Share your company name and biggest daily operational or growth headache. We’ll respond within 24 hours with a free audit slot.
                        </p>
                    </div>

                    {status === 'sent' ? (
                        <div role="status" className="rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-500/40 p-6 text-center">
                            <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto mb-3" aria-hidden="true" />
                            <h3 className="text-lg font-black text-slate-900 dark:text-white mb-1">Inquiry Received</h3>
                            <p className="text-sm text-slate-600 dark:text-white/70 mb-4">
                                Thank you — {companyContacts.founder} will reply within 24 hours.
                            </p>
                            <button
                                type="button"
                                onClick={() => setStatus('idle')}
                                className="px-5 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
                            >
                                Send Another Note
                            </button>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label htmlFor="proj-name" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-white/70 mb-1.5">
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
                                        className="w-full rounded-xl bg-[#F8FAFC] dark:bg-[#0a0a0a] border border-slate-300 dark:border-white/15 px-4 py-3.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#FF5C00]"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="proj-company" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-white/70 mb-1.5">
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
                                        className="w-full rounded-xl bg-[#F8FAFC] dark:bg-[#0a0a0a] border border-slate-300 dark:border-white/15 px-4 py-3.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#FF5C00]"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label htmlFor="proj-email" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-white/70 mb-1.5">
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
                                        className="w-full rounded-xl bg-[#F8FAFC] dark:bg-[#0a0a0a] border border-slate-300 dark:border-white/15 px-4 py-3.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#FF5C00]"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="proj-phone" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-white/70 mb-1.5">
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
                                        className="w-full rounded-xl bg-[#F8FAFC] dark:bg-[#0a0a0a] border border-slate-300 dark:border-white/15 px-4 py-3.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#FF5C00]"
                                    />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="proj-message" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-white/70 mb-1.5">
                                    What Pain Points Should We Audit First? *
                                </label>
                                <textarea
                                    id="proj-message"
                                    name="message"
                                    required
                                    rows={4}
                                    value={formData.message}
                                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    placeholder="Tell us about your team workflows, content goals, lead follow-ups, or manual bottlenecks..."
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
                                        Send via WhatsApp Instead
                                    </a>
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={status === 'sending'}
                                className="w-full py-4 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm font-bold flex items-center justify-center gap-2 shadow-lg shadow-orange-500/20 transition-all cursor-pointer disabled:opacity-60"
                            >
                                {status === 'sending' ? 'Submitting Request...' : <>Request Free Business AI Audit <Send className="w-4 h-4" aria-hidden="true" /></>}
                            </button>
                        </form>
                    )}
                </div>
            </div>
        </section>
    );
};
