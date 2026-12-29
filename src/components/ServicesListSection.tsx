import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    ArrowRight, Calendar, Check, MailOpen, Phone, Send, Sparkles, Boxes, Layers
} from 'lucide-react';
import { CHARACTER_ACCENTS, SERVICE_CATEGORIES } from '../data/servicesData';
import { buildWhatsAppFallbackUrl } from '../data/config';
import { submitForm } from '../utils/formSubmit';

const WING_COMPARISON = [
    {
        dimension: 'Monthly coverage',
        inHouse: '3–4 separate hires for video, web, outreach, and ops',
        oneOffAgency: 'One project shipped, then a fresh quote for every tweak',
        aiWing: 'One embedded team spanning content, pitching, web & ops'
    },
    {
        dimension: 'Accountability',
        inHouse: 'You coordinate priorities and manage daily handoffs',
        oneOffAgency: 'Finger-pointing between separate freelancers and vendors',
        aiWing: 'Directly Mohammed & our Chennai studio on WhatsApp or phone'
    },
    {
        dimension: 'Ownership',
        inHouse: 'Process knowledge walks out when staff resign',
        oneOffAgency: 'Assets often locked inside agency-controlled accounts',
        aiWing: '100% yours — domains, ad accounts, repos, and data stay with you'
    }
];

export const ServicesListSection = () => {
    const [consultFormData, setConsultFormData] = useState({
        name: '',
        email: '',
        contact: '',
        projectIdea: '',
        contactPref: 'whatsapp'
    });
    const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
    const [errorMsg, setErrorMsg] = useState('');

    const handleConsultSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('sending');
        setErrorMsg('');

        try {
            const existing = JSON.parse(localStorage.getItem('ags_consult_leads') || '[]');
            existing.push({ ...consultFormData, submittedAt: new Date().toISOString() });
            localStorage.setItem('ags_consult_leads', JSON.stringify(existing));
        } catch (err) {
            console.error('Local backup error:', err);
        }

        const result = await submitForm(consultFormData, {
            subject: `Free Business AI Audit — ${consultFormData.name}`,
            formType: 'Business AI Audit'
        });

        if (result.success) {
            setStatus('sent');
            setConsultFormData({ name: '', email: '', contact: '', projectIdea: '', contactPref: 'whatsapp' });
            setTimeout(() => setStatus('idle'), 5000);
        } else {
            setStatus('error');
            setErrorMsg(result.error || 'Could not send right now. Please tap WhatsApp below.');
        }
    };

    const fallbackHref = buildWhatsAppFallbackUrl(
        `Hi A Generative Slice! I'd like a free Business AI Audit. Name: ${consultFormData.name || '-'}, Phone: ${consultFormData.contact || '-'}, Notes: ${consultFormData.projectIdea || '-'}`
    );

    return (
        <section className="py-32 px-6 relative z-10 bg-[#fafafa] dark:bg-[#050505]">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[1px] bg-gradient-to-r from-transparent via-black/10 dark:via-white/10 to-transparent" />

            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="text-center mb-20 max-w-3xl mx-auto">
                    <div className="inline-flex items-center gap-2 text-orange-500 font-bold tracking-widest uppercase text-sm mb-4">
                        <Sparkles className="w-4 h-4" />
                        Dedicated AI &amp; Tech Wing
                    </div>
                    <h1 className="text-4xl md:text-5xl font-black text-black dark:text-white mb-6 tracking-tight">
                        Three Pillars. One Monthly Team.{' '}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">
                            Zero Complications.
                        </span>
                    </h1>
                    <p className="text-black/60 dark:text-white/60 text-lg leading-relaxed">
                        Instead of buying disconnected one-off builds, pick the pillar causing the biggest headache right now. Each category has its own deep-dive page explaining what we run every month and how the first 30 days unfold.
                    </p>
                </div>

                {/* 3 Core Category Cards with subtle cherry-on-top character accents */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-24">
                    {SERVICE_CATEGORIES.map((cat, i) => {
                        const char = CHARACTER_ACCENTS[cat.character];
                        return (
                            <div
                                key={cat.slug}
                                className="group relative rounded-[2rem] p-8 bg-white dark:bg-[#111111]/90 border border-black/5 dark:border-white/10 hover:border-orange-500/40 transition-all duration-300 shadow-xl shadow-black/5 dark:shadow-none flex flex-col justify-between overflow-hidden"
                            >
                                <div>
                                    <div className="flex items-start justify-between gap-4 mb-6">
                                        <div>
                                            <span className="inline-block font-mono text-[11px] font-bold uppercase tracking-widest text-orange-500 mb-2">
                                                Pillar 0{i + 1}
                                            </span>
                                            <h2 className="text-2xl font-black text-black dark:text-white tracking-tight leading-snug">
                                                {cat.shortLabel}
                                            </h2>
                                        </div>
                                        <div className="w-16 h-20 shrink-0 -mt-1 -mr-1 flex items-end justify-center">
                                            <img
                                                src={char.src}
                                                alt={char.alt}
                                                width={char.width}
                                                height={char.height}
                                                loading="lazy"
                                                className="max-h-20 w-auto object-contain drop-shadow-[0_8px_14px_rgba(0,0,0,0.18)] group-hover:scale-105 transition-transform duration-300"
                                            />
                                        </div>
                                    </div>

                                    <p className="text-sm text-black/65 dark:text-white/65 leading-relaxed mb-6">
                                        {cat.summary}
                                    </p>

                                    <ul className="space-y-2.5 mb-8">
                                        {cat.whatWeRun.slice(0, 4).map((item) => (
                                            <li key={item.title} className="flex items-start gap-2 text-xs text-black/75 dark:text-white/75">
                                                <Check className="w-3.5 h-3.5 text-orange-500 shrink-0 mt-0.5" />
                                                <span>{item.title}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <Link
                                    to={`/services/${cat.slug}/`}
                                    className="inline-flex items-center justify-between w-full px-5 py-3.5 rounded-2xl bg-orange-500/10 text-orange-600 dark:text-orange-400 group-hover:bg-orange-500 group-hover:text-white font-bold text-sm transition-all"
                                >
                                    Explore {cat.shortLabel}
                                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </Link>
                            </div>
                        );
                    })}
                </div>

                {/* Comparison Grid */}
                <div className="mb-20 rounded-[2.5rem] bg-white dark:bg-[#111111] border border-black/5 dark:border-white/10 p-8 md:p-12 shadow-xl shadow-black/5 dark:shadow-none">
                    <div className="max-w-2xl mb-8">
                        <p className="text-orange-500 font-bold uppercase tracking-widest text-xs mb-2">Why a monthly AI Wing</p>
                        <h2 className="text-2xl md:text-4xl font-black text-black dark:text-white tracking-tight">
                            Built for clarity, not bloated retainers
                        </h2>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse min-w-[640px]">
                            <thead>
                                <tr className="border-b border-black/10 dark:border-white/10 text-xs uppercase tracking-wider text-black/45 dark:text-white/45">
                                    <th className="py-3 pr-4 font-bold">Factor</th>
                                    <th className="py-3 px-4 font-bold">Hiring In-House</th>
                                    <th className="py-3 px-4 font-bold">One-Off Vendors</th>
                                    <th className="py-3 pl-4 font-bold text-orange-500">AGS Monthly AI Wing</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-black/5 dark:divide-white/5 text-sm">
                                {WING_COMPARISON.map((row) => (
                                    <tr key={row.dimension}>
                                        <td className="py-4 pr-4 font-bold text-black dark:text-white">{row.dimension}</td>
                                        <td className="py-4 px-4 text-black/60 dark:text-white/60">{row.inHouse}</td>
                                        <td className="py-4 px-4 text-black/60 dark:text-white/60">{row.oneOffAgency}</td>
                                        <td className="py-4 pl-4 font-semibold text-black dark:text-white">{row.aiWing}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Subtle cross-links to Slice Suite & Chennai pages */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-28">
                    <Link
                        to="/products/"
                        className="group rounded-3xl p-7 bg-white dark:bg-[#111111] border border-black/5 dark:border-white/10 hover:border-orange-500/40 transition-all flex items-start gap-4"
                    >
                        <div className="w-12 h-12 rounded-2xl bg-orange-500/10 text-orange-500 flex items-center justify-center shrink-0">
                            <Boxes className="w-6 h-6" />
                        </div>
                        <div className="min-w-0">
                            <p className="text-[11px] font-bold uppercase tracking-widest text-orange-500 mb-1">In-House Engines</p>
                            <h3 className="text-lg font-black text-black dark:text-white mb-1 group-hover:text-orange-500 transition-colors">
                                Powered by the Slice Suite
                            </h3>
                            <p className="text-xs text-black/60 dark:text-white/60 leading-relaxed">
                                Curious how we ship fast? Peek at our seven internal tools (Slice3D, SliceLeads, SliceMail, SliceInbox, SlicePPT, SliceDAM, and SliceClass).
                            </p>
                        </div>
                    </Link>

                    <Link
                        to="/chennai/"
                        className="group rounded-3xl p-7 bg-white dark:bg-[#111111] border border-black/5 dark:border-white/10 hover:border-orange-500/40 transition-all flex items-start gap-4"
                    >
                        <div className="w-12 h-12 rounded-2xl bg-orange-500/10 text-orange-500 flex items-center justify-center shrink-0">
                            <Layers className="w-6 h-6" />
                        </div>
                        <div className="min-w-0">
                            <p className="text-[11px] font-bold uppercase tracking-widest text-orange-500 mb-1">Local Specialties</p>
                            <h3 className="text-lg font-black text-black dark:text-white mb-1 group-hover:text-orange-500 transition-colors">
                                Explore our Chennai Hub
                            </h3>
                            <p className="text-xs text-black/60 dark:text-white/60 leading-relaxed">
                                Looking for ERP, WhatsApp API, RAG chatbots, or custom software specifics in Chennai? Browse the six dedicated local pages.
                            </p>
                        </div>
                    </Link>
                </div>

                {/* Free Business AI Audit Form */}
                <div className="max-w-6xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center bg-white dark:bg-[#111] border border-black/5 dark:border-white/5 rounded-[3rem] p-8 md:p-14 lg:p-16 shadow-2xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-80 h-80 bg-orange-500/5 rounded-full blur-3xl pointer-events-none" />

                        <div>
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="inline-flex items-center gap-2 text-orange-500 font-bold tracking-widest uppercase text-sm mb-4"
                            >
                                <Calendar className="w-4 h-4" />
                                Zero Public Price Tags · Free First Step
                            </motion.div>
                            <motion.h2
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.1 }}
                                className="text-4xl md:text-5xl font-black text-black dark:text-white mb-6 tracking-tight leading-tight"
                            >
                                Book a Free{' '}
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">
                                    Business AI Audit
                                </span>
                            </motion.h2>

                            <p className="text-black/70 dark:text-white/60 text-lg mb-6 leading-relaxed">
                                Every growing company has different bottlenecks — so we never slap generic price boxes on a website.
                            </p>
                            <p className="text-black/60 dark:text-white/50 text-base mb-8 leading-relaxed">
                                We sit down for a friendly walk-through (in Nungambakkam or on a quick call), point out the fastest 30-day win, and send a tailored monthly plan privately with zero pressure.
                            </p>

                            <div className="space-y-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-orange-500/10 flex items-center justify-center text-orange-500">
                                        <Phone className="w-5 h-5" />
                                    </div>
                                    <span className="text-sm font-semibold text-black/80 dark:text-white/80">Plain-English Phone or WhatsApp Call (Tamil too)</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-orange-500/10 flex items-center justify-center text-orange-500">
                                        <MailOpen className="w-5 h-5" />
                                    </div>
                                    <span className="text-sm font-semibold text-black/80 dark:text-white/80">Private Tailored Scope · NDA on Request</span>
                                </div>
                            </div>
                        </div>

                        <motion.form
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            onSubmit={handleConsultSubmit}
                            className="bg-[#fafafa] dark:bg-[#0a0a0a] border border-black/5 dark:border-white/5 rounded-[2.5rem] p-8 md:p-10 shadow-inner relative z-10"
                        >
                            <h3 className="text-xl font-bold text-black dark:text-white mb-6">Request Your Free Walk-Through</h3>

                            <div className="space-y-4">
                                <div>
                                    <label className="text-black/50 dark:text-white/50 text-xs font-bold uppercase tracking-wider mb-2 block">Name</label>
                                    <input
                                        type="text"
                                        required
                                        value={consultFormData.name}
                                        onChange={(e) => setConsultFormData({ ...consultFormData, name: e.target.value })}
                                        className="w-full bg-white dark:bg-[#111] border border-black/10 dark:border-white/10 rounded-2xl px-5 py-4 text-black dark:text-white placeholder-black/30 dark:placeholder-white/30 focus:outline-none focus:border-orange-500/50 focus:ring-1 focus:ring-orange-500/50 transition-all"
                                        placeholder="Your full name"
                                    />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="text-black/50 dark:text-white/50 text-xs font-bold uppercase tracking-wider mb-2 block">Email</label>
                                        <input
                                            type="email"
                                            required
                                            value={consultFormData.email}
                                            onChange={(e) => setConsultFormData({ ...consultFormData, email: e.target.value })}
                                            className="w-full bg-white dark:bg-[#111] border border-black/10 dark:border-white/10 rounded-2xl px-5 py-4 text-black dark:text-white placeholder-black/30 dark:placeholder-white/30 focus:outline-none focus:border-orange-500/50 focus:ring-1 focus:ring-orange-500/50 transition-all"
                                            placeholder="you@company.com"
                                        />
                                    </div>
                                    <div>
                                        <label className="text-black/50 dark:text-white/50 text-xs font-bold uppercase tracking-wider mb-2 block">Contact / WhatsApp</label>
                                        <input
                                            type="tel"
                                            required
                                            value={consultFormData.contact}
                                            onChange={(e) => setConsultFormData({ ...consultFormData, contact: e.target.value })}
                                            className="w-full bg-white dark:bg-[#111] border border-black/10 dark:border-white/10 rounded-2xl px-5 py-4 text-black dark:text-white placeholder-black/30 dark:placeholder-white/30 focus:outline-none focus:border-orange-500/50 focus:ring-1 focus:ring-orange-500/50 transition-all"
                                            placeholder="Phone or WhatsApp"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="text-black/50 dark:text-white/50 text-xs font-bold uppercase tracking-wider mb-2 block">What’s slowing your team down?</label>
                                    <textarea
                                        required
                                        rows={4}
                                        value={consultFormData.projectIdea}
                                        onChange={(e) => setConsultFormData({ ...consultFormData, projectIdea: e.target.value })}
                                        className="w-full bg-white dark:bg-[#111] border border-black/10 dark:border-white/10 rounded-2xl px-5 py-4 text-black dark:text-white placeholder-black/30 dark:placeholder-white/30 focus:outline-none focus:border-orange-500/50 focus:ring-1 focus:ring-orange-500/50 transition-all resize-none"
                                        placeholder="Daily videos, website, slow WhatsApp follow-ups, Excel/BOQ work..."
                                    />
                                </div>

                                <div>
                                    <label className="text-black/50 dark:text-white/50 text-xs font-bold uppercase tracking-wider mb-2 block">Preferred Contact Channel</label>
                                    <div className="grid grid-cols-3 gap-2">
                                        {['whatsapp', 'call', 'email'].map((channel) => (
                                            <button
                                                key={channel}
                                                type="button"
                                                onClick={() => setConsultFormData({ ...consultFormData, contactPref: channel })}
                                                className={`py-3 rounded-xl border text-xs font-bold uppercase tracking-wider transition-all ${
                                                    consultFormData.contactPref === channel
                                                        ? 'bg-orange-500 text-white border-orange-500 shadow-md shadow-orange-500/20'
                                                        : 'bg-white dark:bg-[#111] border-black/10 dark:border-white/10 text-black/60 dark:text-white/60 hover:border-orange-500/30'
                                                }`}
                                            >
                                                {channel}
                                            </button>
                                        ))}
                                    </div>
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
                                    className={`w-full py-4 rounded-2xl font-black uppercase tracking-widest text-xs text-white flex items-center justify-center gap-3 transition-all duration-300 mt-2 ${
                                        status === 'sent' ? 'bg-green-500' : 'bg-orange-500 hover:bg-orange-600 shadow-xl shadow-orange-500/20'
                                    }`}
                                >
                                    {status === 'sent' ? (
                                        'Request Received! We’ll Talk Soon ✓'
                                    ) : status === 'sending' ? (
                                        'Sending Request...'
                                    ) : (
                                        <>Book My Free AI Audit <Send className="w-4 h-4" /></>
                                    )}
                                </button>
                            </div>
                        </motion.form>
                    </div>
                </div>
            </div>
        </section>
    );
};
