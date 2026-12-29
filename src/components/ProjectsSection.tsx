import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Send, Sparkles, BookOpen } from 'lucide-react';
import { ACTIVE_PARTNERS, EARLIER_SYSTEMS } from '../data/servicesData';
import { buildWhatsAppFallbackUrl } from '../data/config';
import { submitForm, type LeadFormData } from '../utils/formSubmit';

export const ProjectsSection = () => {
    const [formData, setFormData] = useState<LeadFormData>({
        fullName: '',
        email: '',
        phone: '',
        company: '',
        category: '',
        message: ''
    });
    const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
    const [errorMsg, setErrorMsg] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('sending');
        setErrorMsg('');

        try {
            const existing = JSON.parse(localStorage.getItem('ags_client_leads') || '[]');
            existing.push({ ...formData, submittedAt: new Date().toISOString() });
            localStorage.setItem('ags_client_leads', JSON.stringify(existing));
        } catch (err) {
            console.error('Local backup error:', err);
        }

        const result = await submitForm(formData, {
            subject: `AI Wing Brief: ${formData.company || formData.fullName}`,
            formType: 'Partner / AI Wing Inquiry'
        });

        if (result.success) {
            setStatus('sent');
            setFormData({ fullName: '', email: '', phone: '', company: '', category: '', message: '' });
            setTimeout(() => setStatus('idle'), 5000);
        } else {
            setStatus('error');
            setErrorMsg(result.error || 'Could not submit right now. Please tap WhatsApp below.');
        }
    };

    const fallbackHref = buildWhatsAppFallbackUrl(
        `Hi A Generative Slice! I'd like to discuss an AI Wing partnership. Name: ${formData.fullName || '-'}, Company: ${formData.company || '-'}, Phone: ${formData.phone || '-'}, Notes: ${formData.message || '-'}`
    );

    return (
        <section id="projects" className="py-32 px-6 relative z-20 bg-[#fafafa] dark:bg-[#0a0a0a] overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-[1px] bg-gradient-to-r from-transparent via-[#FF5C00]/20 to-transparent" />

            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className="text-center mb-16">
                    <div className="inline-flex items-center gap-2 text-orange-500 font-bold tracking-widest uppercase text-xs mb-4">
                        <Sparkles className="w-3.5 h-3.5" />
                        Active Monthly Partners &amp; Shipped Systems
                    </div>
                    <h1 className="text-4xl md:text-5xl font-black text-[#0F172A] dark:text-white mb-6 tracking-tight font-heading">
                        Real Businesses We Run{' '}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF5C00] to-[#FF8C1A]">
                            AI &amp; Tech
                        </span>{' '}
                        For
                    </h1>
                    <p className="text-[#64748B] dark:text-white/60 text-lg max-w-2xl mx-auto leading-relaxed">
                        Our three active monthly AI Wing partners first, followed by six earlier production systems shipped across Chennai.
                    </p>
                </div>

                {/* Active Monthly Partners (3) */}
                <div className="mb-24">
                    <div className="flex items-center justify-between gap-4 mb-8">
                        <h2 className="text-2xl md:text-3xl font-black text-[#0F172A] dark:text-white tracking-tight">
                            Active Monthly Partners
                        </h2>
                        <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-bold text-emerald-700 dark:text-emerald-400">
                            3 ongoing
                        </span>
                    </div>

                    <div className="space-y-7">
                        {ACTIVE_PARTNERS.map((partner) => (
                            <div
                                key={partner.id}
                                className="rounded-3xl border border-orange-500/20 bg-white dark:bg-[#111111] p-8 md:p-10 shadow-xl shadow-black/5 dark:shadow-none hover:border-[#FF5C00]/50 transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
                            >
                                <div className="lg:col-span-5">
                                    <div className="flex items-center gap-4 mb-5">
                                        <div className="w-16 h-16 rounded-2xl bg-[#fafafa] border border-black/5 p-2 flex items-center justify-center shrink-0">
                                            <img src={partner.logo} alt={partner.name} className="w-full h-full object-contain" />
                                        </div>
                                        <div className="flex flex-col gap-1">
                                            <span className="inline-block w-fit px-3 py-1 rounded-full bg-orange-500/10 text-[10px] font-bold uppercase tracking-wider text-orange-600 dark:text-orange-400">
                                                {partner.tenure}
                                            </span>
                                            <span className="text-xs font-bold text-black/60 dark:text-white/60">
                                                {partner.headlineMetric}
                                            </span>
                                        </div>
                                    </div>

                                    <p className="text-[11px] font-bold uppercase tracking-widest text-[#FF5C00] mb-1">
                                        {partner.industry}
                                    </p>
                                    <h3 className="text-2xl md:text-3xl font-black text-[#0F172A] dark:text-white tracking-tight mb-1">
                                        {partner.name}
                                    </h3>
                                    <p className="text-xs text-[#64748B] dark:text-white/45 mb-4">
                                        {partner.location}
                                    </p>
                                    <p className="text-sm sm:text-base text-[#0F172A]/75 dark:text-white/70 leading-relaxed mb-5">
                                        {partner.summary}
                                    </p>

                                    <div className="flex flex-wrap gap-1.5">
                                        {partner.scopeTags.map((tag) => (
                                            <span key={tag} className="px-2.5 py-1 rounded-full bg-black/5 dark:bg-white/5 text-[10px] font-semibold text-black/65 dark:text-white/65">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div className="lg:col-span-7 flex flex-col justify-between h-full lg:border-l lg:border-black/5 lg:dark:border-white/10 lg:pl-8">
                                    <div>
                                        <p className="text-[11px] font-bold uppercase tracking-widest text-black/45 dark:text-white/45 mb-4">
                                            What we run every month
                                        </p>
                                        <ul className="space-y-3 mb-7">
                                            {partner.whatWeRun.map((item) => (
                                                <li key={item} className="flex items-start gap-2.5 text-sm text-[#0F172A]/80 dark:text-white/75 leading-relaxed">
                                                    <CheckCircle2 className="w-4 h-4 text-[#FF5C00] shrink-0 mt-1" />
                                                    <span>{item}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    <div className="pt-5 border-t border-black/5 dark:border-white/5 flex flex-wrap items-center gap-3">
                                        <Link
                                            to={partner.caseStudyTo}
                                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#FF5C00] text-white font-bold text-xs hover:bg-[#FF8C1A] transition-all shadow-md shadow-[#FF5C00]/20"
                                        >
                                            <BookOpen className="w-3.5 h-3.5" /> Read Full Case Study
                                        </Link>
                                        <a
                                            href={partner.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl border border-black/15 dark:border-white/15 text-[#0F172A] dark:text-white font-bold text-xs hover:border-[#FF5C00]/50 transition-all"
                                        >
                                            Visit Live Site <ArrowUpRight className="w-3.5 h-3.5" />
                                        </a>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Earlier Shipped Systems (6) */}
                <div className="mb-28">
                    <div className="flex items-center justify-between gap-4 mb-8">
                        <div>
                            <h2 className="text-2xl md:text-3xl font-black text-[#0F172A] dark:text-white tracking-tight">
                                Earlier Shipped Systems
                            </h2>
                            <p className="text-sm text-[#64748B] dark:text-white/55 mt-1">
                                Production portals, ERPs, offline PWAs, and WhatsApp bots delivered across Chennai.
                            </p>
                        </div>
                        <span className="px-3 py-1 rounded-full bg-black/5 dark:bg-white/10 text-xs font-bold text-black/60 dark:text-white/60 shrink-0">
                            6 systems
                        </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {EARLIER_SYSTEMS.map((sys, idx) => (
                            <motion.div
                                key={sys.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.3, delay: idx * 0.05 }}
                                className="rounded-3xl border border-black/5 dark:border-white/10 bg-white dark:bg-[#111111] p-7 flex flex-col justify-between hover:border-[#FF5C00]/35 transition-all duration-300 shadow-sm"
                            >
                                <div>
                                    <div className="flex items-center gap-3 mb-4">
                                        {sys.logo ? (
                                            <div className="w-11 h-11 rounded-xl bg-[#fafafa] border border-black/5 p-1.5 flex items-center justify-center shrink-0">
                                                <img src={sys.logo} alt={sys.client} className="w-full h-full object-contain" />
                                            </div>
                                        ) : (
                                            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#FF5C00] to-[#FF8C1A] text-white font-black text-sm flex items-center justify-center shrink-0">
                                                {sys.client.slice(0, 2).toUpperCase()}
                                            </div>
                                        )}
                                        <div className="min-w-0">
                                            <span className="text-[10px] font-bold uppercase tracking-widest text-[#FF5C00] block">
                                                {sys.sector}
                                            </span>
                                            <h3 className="text-lg font-black text-[#0F172A] dark:text-white truncate">
                                                {sys.client}
                                            </h3>
                                        </div>
                                    </div>

                                    <p className="text-sm font-bold text-[#0F172A] dark:text-white mb-2">{sys.deliverable}</p>
                                    <p className="text-xs text-[#64748B] dark:text-white/60 leading-relaxed mb-3">{sys.summary}</p>
                                    <p className="text-xs text-[#0F172A]/70 dark:text-white/50 leading-relaxed">{sys.detail}</p>
                                </div>

                                <div className="mt-6 pt-4 border-t border-black/5 dark:border-white/5 flex items-center justify-between gap-2 flex-wrap">
                                    {sys.caseStudyTo ? (
                                        <Link
                                            to={sys.caseStudyTo}
                                            className="inline-flex items-center gap-1.5 text-xs font-bold text-orange-600 dark:text-orange-400 hover:underline"
                                        >
                                            <BookOpen className="w-3.5 h-3.5" /> Case Study
                                        </Link>
                                    ) : <span />}
                                    {sys.link && (
                                        <a
                                            href={sys.link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-black/5 dark:bg-white/5 hover:bg-[#FF5C00] text-[#0F172A] dark:text-white hover:text-white font-bold text-xs transition-all"
                                        >
                                            View <ArrowUpRight className="w-3.5 h-3.5" />
                                        </a>
                                    )}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Partner Inquiry Form */}
                <div id="project-brief" className="w-full">
                    <div className="rounded-3xl border border-black/5 dark:border-white/10 bg-white dark:bg-[#111111] p-8 md:p-12 shadow-xl shadow-black/5 dark:shadow-none relative overflow-hidden">
                        <div className="text-center mb-10">
                            <span className="text-[#FF5C00] font-bold text-xs uppercase tracking-widest block mb-2">
                                Work With Us
                            </span>
                            <h3 className="text-3xl md:text-4xl font-black text-[#0F172A] dark:text-white mb-3 tracking-tight font-heading">
                                Start With a{' '}
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF5C00] to-[#FF8C1A]">
                                    Free Business AI Audit
                                </span>
                            </h3>
                            <p className="text-[#64748B] dark:text-white/60 text-sm max-w-xl mx-auto">
                                Share what is slowing your team down right now. Even with zero AI knowledge, we reply directly with honest next steps.
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                <div>
                                    <label className="block text-[11px] font-bold uppercase tracking-wider text-[#64748B] dark:text-white/50 mb-1.5">Full Name *</label>
                                    <input
                                        type="text"
                                        required
                                        value={formData.fullName}
                                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                                        className="w-full bg-[#f5f5f5] dark:bg-[#0a0a0a] border border-black/5 dark:border-white/10 rounded-2xl px-5 py-3.5 text-sm text-[#0F172A] dark:text-white focus:outline-none focus:border-[#FF5C00] transition-colors"
                                    />
                                </div>
                                <div>
                                    <label className="block text-[11px] font-bold uppercase tracking-wider text-[#64748B] dark:text-white/50 mb-1.5">Business Email *</label>
                                    <input
                                        type="email"
                                        required
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        className="w-full bg-[#f5f5f5] dark:bg-[#0a0a0a] border border-black/5 dark:border-white/10 rounded-2xl px-5 py-3.5 text-sm text-[#0F172A] dark:text-white focus:outline-none focus:border-[#FF5C00] transition-colors"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                <div>
                                    <label className="block text-[11px] font-bold uppercase tracking-wider text-[#64748B] dark:text-white/50 mb-1.5">Mobile / WhatsApp *</label>
                                    <input
                                        type="tel"
                                        required
                                        value={formData.phone}
                                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                        className="w-full bg-[#f5f5f5] dark:bg-[#0a0a0a] border border-black/5 dark:border-white/10 rounded-2xl px-5 py-3.5 text-sm text-[#0F172A] dark:text-white focus:outline-none focus:border-[#FF5C00] transition-colors"
                                    />
                                </div>
                                <div>
                                    <label className="block text-[11px] font-bold uppercase tracking-wider text-[#64748B] dark:text-white/50 mb-1.5">Company Name</label>
                                    <input
                                        type="text"
                                        value={formData.company}
                                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                                        className="w-full bg-[#f5f5f5] dark:bg-[#0a0a0a] border border-black/5 dark:border-white/10 rounded-2xl px-5 py-3.5 text-sm text-[#0F172A] dark:text-white focus:outline-none focus:border-[#FF5C00] transition-colors"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#64748B] dark:text-white/50 mb-1.5">Main Area of Help *</label>
                                <input
                                    type="text"
                                    required
                                    placeholder="e.g. Daily AI videos & website, WhatsApp sales, Multi-team Excel/BOQ automation"
                                    value={formData.category}
                                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                    className="w-full bg-[#f5f5f5] dark:bg-[#0a0a0a] border border-black/5 dark:border-white/10 rounded-2xl px-5 py-3.5 text-sm text-[#0F172A] dark:text-white placeholder:text-black/30 dark:placeholder:text-white/30 focus:outline-none focus:border-[#FF5C00] transition-colors"
                                />
                            </div>

                            <div>
                                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#64748B] dark:text-white/50 mb-1.5">Tell Us What’s Happening Right Now *</label>
                                <textarea
                                    required
                                    rows={4}
                                    value={formData.message}
                                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    className="w-full bg-[#f5f5f5] dark:bg-[#0a0a0a] border border-black/5 dark:border-white/10 rounded-2xl px-5 py-3.5 text-sm text-[#0F172A] dark:text-white focus:outline-none focus:border-[#FF5C00] transition-colors resize-none"
                                />
                            </div>

                            {status === 'error' && (
                                <div className="rounded-xl bg-rose-500/10 border border-rose-500/25 p-3 text-xs text-rose-600 dark:text-rose-400">
                                    <p className="mb-1.5">{errorMsg}</p>
                                    <a href={fallbackHref} target="_blank" rel="noopener noreferrer" className="font-bold underline">
                                        Send this directly on WhatsApp instead →
                                    </a>
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={status === 'sending' || status === 'sent'}
                                className={`w-full py-4 rounded-2xl font-black uppercase tracking-widest text-xs text-white flex items-center justify-center gap-3 transition-all duration-300 mt-6 shadow-xl ${
                                    status === 'sent'
                                        ? 'bg-emerald-500'
                                        : 'bg-gradient-to-r from-[#FF5C00] to-[#FF8C1A] hover:opacity-95 shadow-[#FF5C00]/25'
                                }`}
                            >
                                {status === 'sent' ? (
                                    <>Brief Received! We’ll Reply Soon ✓</>
                                ) : status === 'sending' ? (
                                    'Submitting...'
                                ) : (
                                    <>Request My Free Audit <Send className="w-4 h-4" /></>
                                )}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};
