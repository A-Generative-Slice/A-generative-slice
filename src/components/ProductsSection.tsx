import { useState } from 'react';
import {
    ArrowUpRight,
    Send,
    CheckCircle2,
    AlertTriangle,
    MessageCircle,
    Boxes,
    Zap,
    Bot,
    Cpu,
    GraduationCap,
    Presentation,
    FolderKanban
} from 'lucide-react';
import { submitForm } from '../utils/formSubmit';
import { companyContacts, buildWhatsAppFallbackUrl } from '../data/config';

interface SliceProduct {
    id: string;
    infoPath: string;
    name: string;
    category: string;
    tagline: string;
    description: string;
    icon: React.ReactNode;
    benefits: string[];
}

const sliceProducts: SliceProduct[] = [
    {
        id: 'slice-3d',
        infoPath: '/slice-3d',
        name: 'Slice3D',
        category: 'Interactive 3D Product Showcase',
        tagline: 'Let customers rotate and inspect products in 3D right in their browser.',
        description:
            'Turns CAD models and product sketches into fast, interactive browser showcases on phones and desktops — no app downloads or lag.',
        icon: <Boxes className="w-6 h-6 text-white" aria-hidden="true" />,
        benefits: [
            'Smooth interactive 3D rotation inside any modern browser',
            'Lightweight mobile performance without slowing down your site',
            'Built for lighting fixtures, real estate, architecture & luxury goods'
        ]
    },
    {
        id: 'slice-leads',
        infoPath: '/slice-leads',
        name: 'SliceLeads',
        category: 'Local B2B Lead Finder',
        tagline: 'Finds verified B2B prospects and drafts tailored conversation starters.',
        description:
            'Powers our Jax Growth Wing by discovering verified business contacts, checking deliverability, and drafting personalized first-touch pitches.',
        icon: <Zap className="w-6 h-6 text-white" aria-hidden="true" />,
        benefits: [
            'Discovers real target-industry businesses quickly',
            'Verifies contacts to protect domain reputation',
            'Eliminates hours of manual prospecting & copy-pasting'
        ]
    },
    {
        id: 'slice-mail',
        infoPath: '/slice-mail',
        name: 'SliceMail',
        category: 'Smart Outreach & Client Pitching',
        tagline: 'Automated personalized pitching and client updates with clean inbox deliverability.',
        description:
            'Dispatches tailored 1-to-1 pitches and regular partner updates directly from authenticated domains with proper SPF, DKIM, and DMARC.',
        icon: <Bot className="w-6 h-6 text-white" aria-hidden="true" />,
        benefits: [
            'Customized pitches tailored to each recipient’s business',
            'Built-in deliverability safeguards so emails land in primary inboxes',
            'Human-in-the-loop review before dispatch'
        ]
    },
    {
        id: 'slice-inbox',
        infoPath: '/slice-inbox',
        name: 'SliceInbox',
        category: 'Team Mailbox Triage Engine',
        tagline: 'Keeps shared company inboxes organized and drafts instant replies.',
        description:
            'Monitors shared inboxes around the clock, highlights urgent client inquiries, filters out noise, and prepares draft answers for your team.',
        icon: <Cpu className="w-6 h-6 text-white" aria-hidden="true" />,
        benefits: [
            'Flags urgent customer & vendor emails immediately',
            'Drafts accurate responses ready for one-click approval',
            'Self-hostable so your sensitive email stays under your control'
        ]
    },
    {
        id: 'slice-ppt',
        infoPath: '/slice-ppt',
        name: 'SlicePPT',
        category: 'Executive Presentation & BOQ Deck Engine',
        tagline: 'Turns raw notes and spreadsheets into polished 16:9 client decks.',
        description:
            'Converts structured notes, schedules, and specifications into clean executive presentation PDFs without late-night slide formatting.',
        icon: <Presentation className="w-6 h-6 text-white" aria-hidden="true" />,
        benefits: [
            'Converts Excel specs & briefs into client-ready 16:9 decks',
            'Enforces consistent typography and brand visual identity',
            'Saves hours of manual formatting across teams'
        ]
    },
    {
        id: 'slice-dam',
        infoPath: '/slice-dam',
        name: 'SliceDAM',
        category: 'Business Document & Contract Vault',
        tagline: 'Central searchable vault for proposals, NDAs, invoices, and brand assets.',
        description:
            'Organizes critical business documents, automates branded agreements and invoices, and stays self-hosted on infrastructure you own.',
        icon: <FolderKanban className="w-6 h-6 text-white" aria-hidden="true" />,
        benefits: [
            'Single vault for contracts, NDAs, proposals, and operational files',
            'Fast retrieval across multi-person teams',
            'Zero vendor lock-in'
        ]
    },
    {
        id: 'slice-class',
        infoPath: '/slice-class',
        name: 'SliceClass',
        category: 'Private Training & Academy Portal',
        tagline: 'Clean internal training and online course portal with simple phone OTP login.',
        description:
            'Ideal for onboarding staff or running private client academies — smooth HD video delivery and progress tracking with zero clutter.',
        icon: <GraduationCap className="w-6 h-6 text-white" aria-hidden="true" />,
        benefits: [
            'Simple phone OTP login — no forgotten password headaches',
            'Smooth video streaming on any connection',
            'Built-in module progress tracking'
        ]
    }
];

export const ProductsSection = () => {
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phone: '',
        company: '',
        category: '',
        message: ''
    });
    const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
    const [errorText, setErrorText] = useState('');

    const handleInquireProduct = (productName: string) => {
        setFormData((prev) => ({ ...prev, category: productName }));
        document.getElementById('prodx-inquiry')?.scrollIntoView({ behavior: 'smooth' });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('sending');
        setErrorText('');

        const result = await submitForm(formData, {
            subject: `Slice Engine Inquiry: ${formData.category || 'Slice Suite'} — ${formData.fullName}`,
            formType: 'Product Engine Inquiry'
        });

        if (result.success) {
            setStatus('sent');
            setFormData({ fullName: '', email: '', phone: '', company: '', category: '', message: '' });
        } else {
            setStatus('error');
            setErrorText(result.error || 'Could not reach our form server right now.');
        }
    };

    const whatsappFallback = buildWhatsAppFallbackUrl(
        `Hi A Generative Slice! I'm ${formData.fullName || '[Name]'} (${formData.phone || formData.email || '[Contact]'}). Interested in ${formData.category || 'Slice Suite'}: ${formData.message || '[Details]'}`
    );

    return (
        <section id="products" className="pt-28 pb-20 sm:pt-36 sm:pb-24 px-4 sm:px-6 lg:px-8 bg-[#fafafa] dark:bg-[#0a0a0a]">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="max-w-3xl mb-14">
                    <p className="text-xs font-extrabold uppercase tracking-widest text-[#EA580C] dark:text-orange-400 border-l-4 border-[#FF5C00] pl-3 mb-4">
                        In-House Technology Stack
                    </p>
                    <h1 className="text-4xl sm:text-5xl font-black text-[#0F172A] dark:text-white tracking-tight leading-tight mb-5">
                        The Slice Suite —{' '}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF5C00] to-[#EA580C]">
                            Internal Engines Powering Every AI Wing
                        </span>
                    </h1>
                    <p className="text-base sm:text-lg text-slate-600 dark:text-white/70 leading-relaxed">
                        Why does our Dedicated AI Wing move faster than traditional agencies? Because we already built and battle-tested seven proprietary automation engines that we deploy directly inside our partner companies.
                    </p>
                </div>

                {/* 7 Flagship Engines */}
                <h2 className="text-2xl sm:text-3xl font-black text-[#0F172A] dark:text-white tracking-tight mb-8">
                    Seven Proprietary Automation &amp; Product Engines
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-20">
                    {sliceProducts.map((product, idx) => (
                        <article
                            key={product.id}
                            className={`rounded-3xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#131313] p-7 flex flex-col justify-between shadow-sm hover:border-[#FF5C00]/50 transition-all ${
                                idx === 0 ? 'md:col-span-2' : ''
                            }`}
                        >
                            <div>
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#FF5C00] to-[#EA580C] flex items-center justify-center shrink-0">
                                        {product.icon}
                                    </div>
                                    <div>
                                        <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#EA580C] dark:text-orange-400 block">
                                            {product.category}
                                        </span>
                                        <h3 className="text-2xl font-black text-[#0F172A] dark:text-white">
                                            {product.name}
                                        </h3>
                                    </div>
                                </div>

                                <p className="text-sm font-semibold text-[#EA580C] dark:text-orange-400 mb-2">
                                    {product.tagline}
                                </p>
                                <p className="text-sm text-slate-600 dark:text-white/70 leading-relaxed mb-5">
                                    {product.description}
                                </p>

                                <ul className="space-y-2 mb-6 pt-4 border-t border-slate-100 dark:border-white/10">
                                    {product.benefits.map((benefit) => (
                                        <li key={benefit} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-white/80">
                                            <CheckCircle2 className="w-4 h-4 text-[#FF5C00] shrink-0 mt-0.5" aria-hidden="true" />
                                            <span>{benefit}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="pt-4 border-t border-slate-100 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
                                <button
                                    type="button"
                                    onClick={() => handleInquireProduct(product.name)}
                                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white font-bold text-xs transition-colors cursor-pointer"
                                >
                                    Deploy Inside Your AI Wing <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                                </button>
                                <a
                                    href={`https://agenerativeslice.info${product.infoPath}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 text-xs font-bold text-slate-600 dark:text-white/70 hover:text-[#EA580C]"
                                >
                                    View Sandbox on .info <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                                </a>
                            </div>
                        </article>
                    ))}
                </div>

                {/* Accessible Slimmed Inquiry Form */}
                <div id="prodx-inquiry" className="rounded-3xl border-2 border-[#FF5C00]/25 bg-white dark:bg-[#131313] p-7 sm:p-12 shadow-xl max-w-4xl mx-auto">
                    <div className="mb-8">
                        <p className="text-xs font-extrabold uppercase tracking-widest text-[#EA580C] dark:text-orange-400 mb-2">
                            Custom Rollout
                        </p>
                        <h2 className="text-2xl sm:text-3xl font-black text-[#0F172A] dark:text-white tracking-tight mb-2">
                            Plug a Slice Engine Into Your Company
                        </h2>
                        <p className="text-sm text-slate-600 dark:text-white/70">
                            Tell us which engine or workflow you want running for your team. We’ll reply within 24 hours.
                        </p>
                    </div>

                    {status === 'sent' ? (
                        <div role="status" className="rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-500/40 p-6 text-center">
                            <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto mb-3" aria-hidden="true" />
                            <h3 className="text-lg font-black text-slate-900 dark:text-white mb-1">Inquiry Received</h3>
                            <p className="text-sm text-slate-600 dark:text-white/70 mb-4">
                                {companyContacts.founder} will follow up within 24 hours with a tailored walkthrough.
                            </p>
                            <button
                                type="button"
                                onClick={() => setStatus('idle')}
                                className="px-5 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
                            >
                                Send Another Request
                            </button>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label htmlFor="prod-name" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-white/70 mb-1.5">
                                        Full Name *
                                    </label>
                                    <input
                                        id="prod-name"
                                        name="fullName"
                                        type="text"
                                        required
                                        autoComplete="name"
                                        value={formData.fullName}
                                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                                        className="w-full rounded-xl bg-[#F8FAFC] dark:bg-[#0a0a0a] border border-slate-300 dark:border-white/15 px-4 py-3.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#FF5C00]"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="prod-email" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-white/70 mb-1.5">
                                        Work Email *
                                    </label>
                                    <input
                                        id="prod-email"
                                        name="email"
                                        type="email"
                                        required
                                        autoComplete="email"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        className="w-full rounded-xl bg-[#F8FAFC] dark:bg-[#0a0a0a] border border-slate-300 dark:border-white/15 px-4 py-3.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#FF5C00]"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label htmlFor="prod-phone" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-white/70 mb-1.5">
                                        Mobile / WhatsApp *
                                    </label>
                                    <input
                                        id="prod-phone"
                                        name="phone"
                                        type="tel"
                                        required
                                        autoComplete="tel"
                                        value={formData.phone}
                                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                        className="w-full rounded-xl bg-[#F8FAFC] dark:bg-[#0a0a0a] border border-slate-300 dark:border-white/15 px-4 py-3.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#FF5C00]"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="prod-tool" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-white/70 mb-1.5">
                                        Target Engine / Requirement *
                                    </label>
                                    <input
                                        id="prod-tool"
                                        name="category"
                                        type="text"
                                        required
                                        value={formData.category}
                                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                        placeholder="e.g. SliceMail, SliceInbox, Full AI Wing"
                                        className="w-full rounded-xl bg-[#F8FAFC] dark:bg-[#0a0a0a] border border-slate-300 dark:border-white/15 px-4 py-3.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#FF5C00]"
                                    />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="prod-msg" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-white/70 mb-1.5">
                                    What workflow should we automate for your team? *
                                </label>
                                <textarea
                                    id="prod-msg"
                                    name="message"
                                    required
                                    rows={3}
                                    value={formData.message}
                                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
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
                                {status === 'sending' ? 'Submitting Request...' : <>Submit Engine Inquiry <Send className="w-4 h-4" aria-hidden="true" /></>}
                            </button>
                        </form>
                    )}
                </div>
            </div>
        </section>
    );
};
