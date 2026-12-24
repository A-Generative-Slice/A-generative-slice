import { useState, useRef } from 'react';
import { Send, MessageCircle, AlertTriangle, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { SERVICE_TRACKS, STUDIO_VISUALS } from '../data/aiWingData';
import { companyContacts, buildWhatsAppFallbackUrl } from '../data/config';
import { submitForm } from '../utils/formSubmit';
import { useEditorialMotion } from '../hooks/useEditorialMotion';
import { InteractiveStage } from './InteractiveStage';

const CORE_CAPABILITIES = [
    {
        title: 'Daily AI Videos & Reels',
        description:
            'We set up an AI video pipeline around your brand so fresh reels go out every single day — no studio shoots needed.'
    },
    {
        title: 'Client Pitching & Outreach',
        description:
            'We find verified buyers in your niche and send personal outreach every week so fresh inquiries land in your inbox.'
    },
    {
        title: 'Team Work & Excel Automation',
        description:
            'We audit Planning, Design, BOQ, Accounts, and HR to cut out boring manual typing and spreadsheet copy-pasting.'
    },
    {
        title: 'Websites & Ordering Stores',
        description:
            'Fast, phone-friendly websites and ordering hubs built around how your real buyers actually browse and call.'
    },
    {
        title: 'Google SEO & Local Visibility',
        description:
            'Clean site structure and Chennai local SEO so people searching on Google or ChatGPT actually find your business.'
    },
    {
        title: 'Meta Ads & WhatsApp Follow-Up',
        description:
            'Clean ad campaigns connected straight to instant Tamil & English WhatsApp replies so ad clicks become paying customers.'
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
            className="pt-24 pb-20 sm:pt-32 sm:pb-24 px-4 sm:px-6 lg:px-10 bg-[var(--paper)]"
        >
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pb-12 mb-14 border-b border-[var(--rule)]">
                    <div className="lg:col-span-8">
                        <p className="text-xs font-extrabold uppercase tracking-wider text-[var(--signal)] mb-3">
                            What Our Monthly Team Runs
                        </p>
                        <h1 className="display-hero font-extrabold text-[var(--ink)] mb-4">
                            One monthly team for your{' '}
                            <span className="text-[var(--signal)]">entire tech side.</span>
                        </h1>
                        <p className="text-base sm:text-lg text-[var(--ink-secondary)] leading-relaxed max-w-2xl">
                            No more juggling four freelancers who don’t talk to each other. We step in as your monthly AI &amp; Tech Wing — running videos, websites, client pitching, and internal automation together.
                        </p>
                    </div>
                    <div className="lg:col-span-4 flex justify-center">
                        <picture className="block w-48 sm:w-56 animate-prop-float">
                            <source srcSet={STUDIO_VISUALS.propRocket.webp} type="image/webp" />
                            <img
                                src={STUDIO_VISUALS.propRocket.png}
                                alt={STUDIO_VISUALS.propRocket.alt}
                                width={STUDIO_VISUALS.propRocket.width}
                                height={STUDIO_VISUALS.propRocket.height}
                                className="w-full h-auto object-contain drop-shadow-[0_18px_22px_rgba(20,20,20,0.2)]"
                            />
                        </picture>
                    </div>
                </div>

                {/* 3 Core Areas With Distinct 3D Character Poses & Props */}
                <div className="space-y-6 mb-20">
                    {SERVICE_TRACKS.map((track, idx) => {
                        const char = STUDIO_VISUALS[track.characterKey];
                        const prop = STUDIO_VISUALS[track.propKey];
                        return (
                            <InteractiveStage key={track.id}>
                                <article
                                    data-reveal
                                    className="rounded-3xl bg-[var(--paper-elevated)] border border-[var(--rule-strong)] p-6 sm:p-9 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
                                >
                                    <div className={`lg:col-span-4 flex items-center justify-center relative ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                                        <picture className="block">
                                            <source srcSet={char.webp} type="image/webp" />
                                            <img
                                                src={char.png}
                                                alt={char.alt}
                                                width={char.width}
                                                height={char.height}
                                                loading="lazy"
                                                className="h-60 sm:h-72 w-auto object-contain drop-shadow-[0_18px_22px_rgba(20,20,20,0.16)]"
                                            />
                                        </picture>
                                        <picture className="w-20 sm:w-24 absolute right-2 bottom-2 animate-prop-float pointer-events-none">
                                            <source srcSet={prop.webp} type="image/webp" />
                                            <img
                                                src={prop.png}
                                                alt={prop.alt}
                                                width={prop.width}
                                                height={prop.height}
                                                loading="lazy"
                                                className="w-full h-auto object-contain drop-shadow-[0_12px_16px_rgba(20,20,20,0.2)]"
                                            />
                                        </picture>
                                    </div>

                                    <div className="lg:col-span-8">
                                        <p className="text-xs font-extrabold uppercase tracking-wider text-[var(--signal)] mb-1.5">
                                            0{idx + 1} · {track.kicker}
                                        </p>
                                        <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--ink)] mb-2">
                                            {track.title}
                                        </h2>
                                        <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed mb-5 max-w-2xl">
                                            {track.description}
                                        </p>
                                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[var(--ink)] mb-4">
                                            {track.capabilities.map((cap) => (
                                                <li key={cap} className="flex items-start gap-2.5">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--signal)] shrink-0 mt-2" aria-hidden="true" />
                                                    <span>{cap}</span>
                                                </li>
                                            ))}
                                        </ul>
                                        <p className="text-xs font-bold text-[var(--ink-muted)] pt-3 border-t border-[var(--rule)]">
                                            {track.provenWith}
                                        </p>
                                    </div>
                                </article>
                            </InteractiveStage>
                        );
                    })}
                </div>

                {/* 6 Everyday Capabilities */}
                <div className="mb-20" data-reveal>
                    <div className="max-w-2xl mb-8">
                        <p className="text-xs font-extrabold uppercase tracking-wider text-[var(--signal)] mb-2">
                            Mix &amp; Match
                        </p>
                        <h2 className="display-section font-extrabold text-[var(--ink)] mb-2">
                            Start with one headache, grow from there.
                        </h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {CORE_CAPABILITIES.map((service) => (
                            <div
                                key={service.title}
                                className="p-6 rounded-2xl bg-[var(--paper-elevated)] border border-[var(--rule)] hover:border-[var(--signal)] transition-colors"
                            >
                                <h3 className="text-lg font-extrabold text-[var(--ink)] mb-2">{service.title}</h3>
                                <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">{service.description}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Free Business Walk-Through Form */}
                <div className="rounded-3xl surface-obsidian p-6 sm:p-10 lg:p-12">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                        <div className="lg:col-span-5">
                            <picture className="block mb-5">
                                <source srcSet={STUDIO_VISUALS.audit.webp} type="image/webp" />
                                <img
                                    src={STUDIO_VISUALS.audit.png}
                                    alt={STUDIO_VISUALS.audit.alt}
                                    width={160}
                                    height={260}
                                    loading="lazy"
                                    className="h-44 w-auto object-contain"
                                />
                            </picture>
                            <p className="text-xs font-extrabold uppercase tracking-wider text-[#FF5C00] mb-2">
                                Free First Step
                            </p>
                            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">
                                Book a Free Walk-Through
                            </h2>
                            <p className="text-sm text-[var(--obsidian-muted)] leading-relaxed mb-6">
                                Every company is different — so we never force rigid packages. We look at your real bottlenecks first and give you a straight, private monthly plan.
                            </p>
                            <a
                                href={companyContacts.whatsappAuditUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/20 text-white text-sm font-bold hover:border-[#FF5C00] hover:text-[#FF5C00] transition-colors"
                            >
                                WhatsApp Us ({companyContacts.phones.primary})
                                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                            </a>
                        </div>

                        <div className="lg:col-span-7 rounded-2xl bg-[#FFFDF9] dark:bg-[#1C1C22] text-[#141414] dark:text-[#F6F3EC] p-6 sm:p-8">
                            {status === 'sent' ? (
                                <div role="status" className="py-8 px-4 rounded-xl border border-emerald-600/40 text-center">
                                    <CheckCircle2 className="w-9 h-9 text-emerald-600 mx-auto mb-3" aria-hidden="true" />
                                    <h3 className="text-lg font-extrabold mb-1">Request Received</h3>
                                    <p className="text-sm text-[var(--ink-secondary)] mb-5">
                                        We’ll reply on your preferred channel within 24 hours.
                                    </p>
                                    <button type="button" onClick={() => setStatus('idle')} className="studio-btn-outline text-xs">
                                        Submit Another Request
                                    </button>
                                </div>
                            ) : (
                                <form onSubmit={handleConsultSubmit} className="space-y-4">
                                    <div>
                                        <label htmlFor="svc-name" className="block text-xs font-bold text-[var(--ink-secondary)] mb-1">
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

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div>
                                            <label htmlFor="svc-email" className="block text-xs font-bold text-[var(--ink-secondary)] mb-1">
                                                Email *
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
                                            <label htmlFor="svc-phone" className="block text-xs font-bold text-[var(--ink-secondary)] mb-1">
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
                                        <label htmlFor="svc-idea" className="block text-xs font-bold text-[var(--ink-secondary)] mb-1">
                                            What should we look at first? *
                                        </label>
                                        <textarea
                                            id="svc-idea"
                                            name="projectIdea"
                                            required
                                            rows={3}
                                            value={formData.projectIdea}
                                            onChange={(e) => setFormData({ ...formData, projectIdea: e.target.value })}
                                            placeholder="Team size, daily manual work, videos, or lead follow-ups..."
                                            className="studio-input resize-none"
                                        />
                                    </div>

                                    <fieldset>
                                        <legend className="text-xs font-bold text-[var(--ink-secondary)] mb-2">
                                            Best way to reach you
                                        </legend>
                                        <div className="grid grid-cols-3 gap-2">
                                            {['whatsapp', 'call', 'email'].map((channel) => (
                                                <button
                                                    key={channel}
                                                    type="button"
                                                    onClick={() => setFormData({ ...formData, contactPref: channel })}
                                                    aria-pressed={formData.contactPref === channel}
                                                    className={`py-2.5 rounded-xl border text-xs font-bold uppercase cursor-pointer transition-colors ${
                                                        formData.contactPref === channel
                                                            ? 'bg-[var(--ink)] text-[var(--paper-elevated)] border-[var(--ink)]'
                                                            : 'bg-[var(--paper)] border-[var(--rule-strong)] text-[var(--ink-secondary)]'
                                                    }`}
                                                >
                                                    {channel}
                                                </button>
                                            ))}
                                        </div>
                                    </fieldset>

                                    {status === 'error' && (
                                        <div role="alert" className="rounded-xl border border-red-500/40 bg-red-500/5 p-4 text-sm text-red-700 dark:text-red-300">
                                            <p className="font-bold flex items-center gap-2 mb-3">
                                                <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
                                                {errorText}
                                            </p>
                                            <a href={whatsappFallback} target="_blank" rel="noopener noreferrer" className="studio-btn-primary text-xs">
                                                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                                                Send on WhatsApp Instead
                                            </a>
                                        </div>
                                    )}

                                    <button type="submit" disabled={status === 'sending'} className="studio-btn-signal w-full disabled:opacity-60">
                                        {status === 'sending' ? 'Sending…' : <>Book Free Walk-Through <Send className="w-4 h-4" aria-hidden="true" /></>}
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
