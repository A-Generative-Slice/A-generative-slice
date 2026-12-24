import { useState } from 'react';
import {
    Check,
    CheckCircle2,
    Send,
    MessageCircle,
    AlertTriangle,
    Video,
    Target,
    Workflow,
    Globe,
    Search,
    Megaphone
} from 'lucide-react';
import { AI_WING_DIVISIONS } from '../data/aiWingData';
import { companyContacts, buildWhatsAppFallbackUrl } from '../data/config';
import { submitForm } from '../utils/formSubmit';

const CORE_CAPABILITIES = [
    {
        title: 'Daily AI Video & Social Content',
        description:
            'Automated AI-assisted video and social content pipelines built around your brand so you stay visible every single day without an in-house media crew.',
        icon: Video
    },
    {
        title: 'Automated Client Pitching & Outreach',
        description:
            'Targeted lead discovery, personalized outreach, and consistent follow-up sequences that keep fresh client conversations landing in your inbox.',
        icon: Target
    },
    {
        title: 'Multi-Team Process Automation',
        description:
            'We audit Planning, Design, BOQ, Accounts, HR, and Operations to eliminate manual copy-pasting, spreadsheet chaos, and repetitive reporting.',
        icon: Workflow
    },
    {
        title: 'Conversion Websites & Portals',
        description:
            'Fast, modern websites, customer ordering hubs, and internal dashboards engineered around how your real buyers and staff actually work.',
        icon: Globe
    },
    {
        title: 'Search Visibility (SEO & AI Search)',
        description:
            'Clean technical structure, local Chennai visibility, and answer-ready content so both Google and AI search tools can discover and recommend you.',
        icon: Search
    },
    {
        title: 'Meta Ads & Conversion Funnels',
        description:
            'Paid social acquisition paired with fast landing pages and WhatsApp Business API follow-ups so ad clicks turn into real booked inquiries.',
        icon: Megaphone
    }
];

export const ServicesListSection = () => {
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
            setFormData({
                name: '',
                email: '',
                contact: '',
                projectIdea: '',
                contactPref: 'whatsapp'
            });
        } else {
            setStatus('error');
            setErrorText(result.error || 'Could not reach our form server right now.');
        }
    };

    const whatsappFallback = buildWhatsAppFallbackUrl(
        `Hi A Generative Slice! My name is ${formData.name || '[Name]'} (${formData.contact || formData.email || '[Contact]'}). Preferred channel: ${formData.contactPref}. Pain point: ${formData.projectIdea || '[Details]'}`
    );

    return (
        <section className="pt-28 pb-20 sm:pt-36 sm:pb-24 px-4 sm:px-6 lg:px-8 bg-[#fafafa] dark:bg-[#0a0a0a]">
            <div className="max-w-7xl mx-auto">
                {/* Page Header */}
                <div className="max-w-3xl mb-16">
                    <p className="text-xs font-extrabold uppercase tracking-widest text-[#EA580C] dark:text-orange-400 border-l-4 border-[#FF5C00] pl-3 mb-4">
                        Dedicated Monthly AI &amp; Tech Wing
                    </p>
                    <h1 className="text-4xl sm:text-5xl font-black text-[#0F172A] dark:text-white tracking-tight leading-tight mb-5">
                        One Dedicated AI Wing Covering Your{' '}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF5C00] to-[#EA580C]">
                            Entire Technical Side
                        </span>
                    </h1>
                    <p className="text-base sm:text-lg text-slate-600 dark:text-white/70 leading-relaxed">
                        We don’t just build one isolated project and walk away. We audit your entire company, plug in as your outsourced AI &amp; Tech Wing on a stable monthly engagement, and continuously run everything from content creation and client pitching to multi-department automation.
                    </p>
                </div>

                {/* 3 Specialist Wings */}
                <div className="mb-20">
                    <h2 className="text-2xl sm:text-3xl font-black text-[#0F172A] dark:text-white tracking-tight mb-8">
                        Three Coordinated Divisions Under One Roof
                    </h2>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {AI_WING_DIVISIONS.map((wing) => (
                            <article
                                key={wing.id}
                                className="rounded-3xl bg-white dark:bg-[#131313] border-2 border-[#FF5C00]/20 hover:border-[#FF5C00] p-6 flex flex-col transition-all shadow-sm"
                            >
                                <div className="flex items-center gap-4 mb-5">
                                    <picture className="shrink-0">
                                        <source srcSet={wing.webp} type="image/webp" />
                                        <img
                                            src={wing.png}
                                            alt={wing.alt}
                                            width={96}
                                            height={120}
                                            loading="lazy"
                                            className="w-20 h-24 object-contain"
                                        />
                                    </picture>
                                    <div>
                                        <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#EA580C] dark:text-orange-400 block mb-1">
                                            {wing.name} · {wing.role}
                                        </span>
                                        <h3 className="text-lg font-black text-[#0F172A] dark:text-white leading-snug">
                                            {wing.wingTitle}
                                        </h3>
                                    </div>
                                </div>
                                <p className="text-sm text-slate-600 dark:text-white/70 leading-relaxed mb-5">
                                    {wing.description}
                                </p>
                                <ul className="space-y-2 text-sm text-slate-700 dark:text-white/80 flex-grow">
                                    {wing.capabilities.map((cap) => (
                                        <li key={cap} className="flex items-start gap-2">
                                            <Check className="w-4 h-4 text-[#FF5C00] shrink-0 mt-0.5" aria-hidden="true" />
                                            <span>{cap}</span>
                                        </li>
                                    ))}
                                </ul>
                            </article>
                        ))}
                    </div>
                </div>

                {/* 6 Everyday Capabilities */}
                <div className="mb-20">
                    <h2 className="text-2xl sm:text-3xl font-black text-[#0F172A] dark:text-white tracking-tight mb-3">
                        Everything Your Monthly Wing Can Run
                    </h2>
                    <p className="text-sm sm:text-base text-slate-600 dark:text-white/70 mb-8 max-w-2xl">
                        Start with your single highest-pain bottleneck and expand into additional capabilities as your business grows.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {CORE_CAPABILITIES.map((service) => {
                            const Icon = service.icon;
                            return (
                                <div
                                    key={service.title}
                                    className="rounded-2xl bg-white dark:bg-[#131313] border border-slate-200 dark:border-white/10 p-6 shadow-sm"
                                >
                                    <div className="w-11 h-11 rounded-xl bg-orange-500/10 text-[#EA580C] flex items-center justify-center mb-4">
                                        <Icon className="w-5 h-5" aria-hidden="true" />
                                    </div>
                                    <h3 className="text-lg font-black text-[#0F172A] dark:text-white mb-2">
                                        {service.title}
                                    </h3>
                                    <p className="text-sm text-slate-600 dark:text-white/70 leading-relaxed">
                                        {service.description}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Free Business AI Audit Intake */}
                <div className="rounded-3xl bg-white dark:bg-[#131313] border-2 border-[#FF5C00]/25 p-7 sm:p-12 shadow-xl">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                        <div className="lg:col-span-5">
                            <p className="text-xs font-extrabold uppercase tracking-widest text-[#EA580C] dark:text-orange-400 mb-3">
                                Step 01 · Free Consultation
                            </p>
                            <h2 className="text-3xl font-black text-[#0F172A] dark:text-white tracking-tight mb-4">
                                Book Your Free Business AI Audit
                            </h2>
                            <p className="text-sm sm:text-base text-slate-600 dark:text-white/70 leading-relaxed mb-6">
                                Every company has different teams and pain points — so we never force you into cookie-cutter tiers. We sit down, map where time and leads are slipping, and craft a tailored monthly partnership plan privately.
                            </p>
                            <a
                                href={companyContacts.whatsappAuditUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold transition-colors"
                            >
                                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                                Or Message Us on WhatsApp ({companyContacts.phones.primary})
                            </a>
                        </div>

                        <div className="lg:col-span-7">
                            {status === 'sent' ? (
                                <div role="status" className="rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-500/40 p-6 text-center">
                                    <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto mb-3" aria-hidden="true" />
                                    <h3 className="text-lg font-black text-slate-900 dark:text-white mb-1">Audit Request Received</h3>
                                    <p className="text-sm text-slate-600 dark:text-white/70 mb-4">
                                        We’ll reach out via your preferred channel within 24 hours.
                                    </p>
                                    <button
                                        type="button"
                                        onClick={() => setStatus('idle')}
                                        className="px-5 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
                                    >
                                        Submit Another Request
                                    </button>
                                </div>
                            ) : (
                                <form onSubmit={handleConsultSubmit} className="space-y-4">
                                    <div>
                                        <label htmlFor="svc-name" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-white/70 mb-1.5">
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
                                            className="w-full rounded-xl bg-[#F8FAFC] dark:bg-[#0a0a0a] border border-slate-300 dark:border-white/15 px-4 py-3.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#FF5C00]"
                                        />
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div>
                                            <label htmlFor="svc-email" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-white/70 mb-1.5">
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
                                                className="w-full rounded-xl bg-[#F8FAFC] dark:bg-[#0a0a0a] border border-slate-300 dark:border-white/15 px-4 py-3.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#FF5C00]"
                                            />
                                        </div>
                                        <div>
                                            <label htmlFor="svc-phone" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-white/70 mb-1.5">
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
                                                className="w-full rounded-xl bg-[#F8FAFC] dark:bg-[#0a0a0a] border border-slate-300 dark:border-white/15 px-4 py-3.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#FF5C00]"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label htmlFor="svc-idea" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-white/70 mb-1.5">
                                            What Processes or Growth Areas Do You Want Us to Audit? *
                                        </label>
                                        <textarea
                                            id="svc-idea"
                                            name="projectIdea"
                                            required
                                            rows={3}
                                            value={formData.projectIdea}
                                            onChange={(e) => setFormData({ ...formData, projectIdea: e.target.value })}
                                            placeholder="Tell us about your team size, daily manual work, content needs, or lead follow-up challenges..."
                                            className="w-full rounded-xl bg-[#F8FAFC] dark:bg-[#0a0a0a] border border-slate-300 dark:border-white/15 px-4 py-3.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#FF5C00] resize-none"
                                        />
                                    </div>

                                    <fieldset>
                                        <legend className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-white/70 mb-2">
                                            Preferred Contact Channel
                                        </legend>
                                        <div className="grid grid-cols-3 gap-2">
                                            {['whatsapp', 'call', 'email'].map((channel) => (
                                                <button
                                                    key={channel}
                                                    type="button"
                                                    onClick={() => setFormData({ ...formData, contactPref: channel })}
                                                    aria-pressed={formData.contactPref === channel}
                                                    className={`py-2.5 rounded-xl border text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                                                        formData.contactPref === channel
                                                            ? 'bg-[#EA580C] text-white border-[#EA580C]'
                                                            : 'bg-[#F8FAFC] dark:bg-[#0a0a0a] border-slate-300 dark:border-white/15 text-slate-700 dark:text-white/70'
                                                    }`}
                                                >
                                                    {channel}
                                                </button>
                                            ))}
                                        </div>
                                    </fieldset>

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
                                        {status === 'sending' ? 'Sending Request...' : <>Book My Free Business AI Audit <Send className="w-4 h-4" aria-hidden="true" /></>}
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
