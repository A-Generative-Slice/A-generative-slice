import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Send, ArrowUpRight, ArrowRight, CheckCircle2, AlertTriangle, MessageCircle } from 'lucide-react';
import { ACTIVE_PARTNERS, PAST_BUILDS, STUDIO_VISUALS } from '../data/aiWingData';
import { companyContacts, buildWhatsAppFallbackUrl } from '../data/config';
import { submitForm } from '../utils/formSubmit';
import { useEditorialMotion } from '../hooks/useEditorialMotion';
import { InteractiveStage } from './InteractiveStage';

export const ProjectsSection = () => {
    const sectionRef = useRef<HTMLElement | null>(null);
    useEditorialMotion(sectionRef);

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
            { ...formData, category: 'Dedicated AI Wing Partnership' },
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
        `Hi A Generative Slice! I'm ${formData.fullName || '[Name]'} from ${formData.company || '[Company]'} (${formData.phone || formData.email || '[Contact]'}). Interested in working together: ${formData.message || '[Details]'}`
    );

    return (
        <section
            ref={sectionRef}
            id="projects"
            className="pt-24 pb-20 sm:pt-32 sm:pb-24 px-4 sm:px-6 lg:px-10 bg-[var(--paper)]"
        >
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pb-12 mb-14 border-b border-[var(--rule)]">
                    <div className="lg:col-span-8">
                        <p className="text-xs font-extrabold uppercase tracking-wider text-[var(--signal)] mb-3">
                            Client Work &amp; Active Partners
                        </p>
                        <h1 className="display-hero font-extrabold text-[var(--ink)] mb-4">
                            Real businesses we run{' '}
                            <span className="text-[var(--signal)]">every month.</span>
                        </h1>
                        <p className="text-base sm:text-lg text-[var(--ink-secondary)] leading-relaxed max-w-2xl">
                            Our main work today is acting as an ongoing AI &amp; Tech Wing for growing businesses — plus real production apps shipped around Chennai.
                        </p>
                    </div>
                    <div className="lg:col-span-4 flex justify-center">
                        <picture className="block w-52 animate-prop-float">
                            <source srcSet={STUDIO_VISUALS.propGears.webp} type="image/webp" />
                            <img
                                src={STUDIO_VISUALS.propGears.png}
                                alt={STUDIO_VISUALS.propGears.alt}
                                width={STUDIO_VISUALS.propGears.width}
                                height={STUDIO_VISUALS.propGears.height}
                                className="w-full h-auto object-contain drop-shadow-[0_18px_22px_rgba(20,20,20,0.2)]"
                            />
                        </picture>
                    </div>
                </div>

                {/* Active Partners */}
                <div className="space-y-6 mb-20">
                    {ACTIVE_PARTNERS.map((partner) => {
                        const char = STUDIO_VISUALS[partner.characterKey];
                        const prop = STUDIO_VISUALS[partner.propKey];
                        return (
                            <InteractiveStage key={partner.id}>
                                <article
                                    data-reveal
                                    className="rounded-3xl bg-[var(--paper-elevated)] border border-[var(--rule-strong)] p-6 sm:p-9 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
                                >
                                    <div className="lg:col-span-7">
                                        <div className="flex items-center gap-3.5 mb-4">
                                            <div className="w-12 h-12 rounded-xl bg-white border border-[var(--rule)] p-1.5 flex items-center justify-center shrink-0">
                                                <img
                                                    src={partner.logo}
                                                    alt={`${partner.name} logo`}
                                                    width={40}
                                                    height={40}
                                                    loading="lazy"
                                                    className="w-full h-full object-contain"
                                                />
                                            </div>
                                            <div>
                                                <span className="text-xs font-extrabold uppercase tracking-wider text-[var(--signal)] block">
                                                    {partner.tenure}
                                                </span>
                                                <h2 className="text-2xl font-extrabold text-[var(--ink)]">{partner.name}</h2>
                                            </div>
                                        </div>

                                        <p className="text-xs sm:text-sm font-medium text-[var(--ink-muted)] mb-3">
                                            {partner.industry} · {partner.location}
                                        </p>
                                        <p className="text-sm sm:text-base text-[var(--ink-secondary)] leading-relaxed mb-5">
                                            {partner.summary}
                                        </p>

                                        <ul className="space-y-2 text-sm text-[var(--ink)] mb-6">
                                            {partner.whatWeRun.map((item) => (
                                                <li key={item} className="flex items-start gap-2.5">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--signal)] shrink-0 mt-2" aria-hidden="true" />
                                                    <span>{item}</span>
                                                </li>
                                            ))}
                                        </ul>

                                        <div className="flex flex-wrap items-center gap-3">
                                            <a
                                                href={partner.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="studio-btn-primary text-sm"
                                            >
                                                Visit Live Site
                                                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                                            </a>
                                            <div className="flex flex-wrap gap-1.5">
                                                {partner.scopeTags.map((tag) => (
                                                    <span
                                                        key={tag}
                                                        className="px-2.5 py-1 rounded-lg bg-[var(--paper-tint)] text-xs font-bold text-[var(--ink-secondary)]"
                                                    >
                                                        {tag}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>

                                    <div className="lg:col-span-5 flex items-center justify-center relative">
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
                                                className="w-full h-auto object-contain"
                                            />
                                        </picture>
                                    </div>
                                </article>
                            </InteractiveStage>
                        );
                    })}
                </div>

                {/* Earlier Shipped Systems */}
                <div className="mb-20" data-reveal>
                    <h2 className="display-section font-extrabold text-[var(--ink)] mb-2">
                        Earlier Chennai Builds
                    </h2>
                    <p className="text-sm sm:text-base text-[var(--ink-secondary)] mb-8 max-w-2xl">
                        Apps, ERPs, and WhatsApp ordering systems shipped for local businesses across hospitality, trading, and events.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {PAST_BUILDS.map((build) => (
                            <article
                                key={build.id}
                                className="rounded-2xl bg-[var(--paper-elevated)] border border-[var(--rule)] hover:border-[var(--signal)] p-6 flex flex-col justify-between transition-colors"
                            >
                                <div>
                                    <div className="flex items-center gap-3 mb-3">
                                        {build.logo && (
                                            <img
                                                src={build.logo}
                                                alt={`${build.client} logo`}
                                                width={34}
                                                height={34}
                                                loading="lazy"
                                                className="w-9 h-9 rounded-lg object-contain bg-white p-1 border border-[var(--rule)] shrink-0"
                                            />
                                        )}
                                        <div>
                                            <span className="text-[11px] font-bold text-[var(--signal)] block">{build.vertical}</span>
                                            <h3 className="text-base font-extrabold text-[var(--ink)]">{build.client}</h3>
                                        </div>
                                    </div>
                                    <p className="text-sm font-bold text-[var(--ink)] mb-1.5">{build.deliverable}</p>
                                    <p className="text-sm text-[var(--ink-secondary)] leading-relaxed mb-4">{build.summary}</p>
                                </div>
                                <div className="pt-3 border-t border-[var(--rule)] flex items-center justify-between text-xs font-bold">
                                    {build.caseStudyPath ? (
                                        <Link to={build.caseStudyPath} className="text-[var(--signal)] hover:underline inline-flex items-center gap-1">
                                            Case Study <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                                        </Link>
                                    ) : (
                                        <span className="text-[var(--ink-muted)]">Live Build</span>
                                    )}
                                    {build.liveUrl && (
                                        <a href={build.liveUrl} target="_blank" rel="noopener noreferrer" className="text-[var(--ink)] hover:text-[var(--signal)] inline-flex items-center gap-1">
                                            Open <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                                        </a>
                                    )}
                                </div>
                            </article>
                        ))}
                    </div>
                </div>

                {/* Partner Inquiry Form */}
                <div id="project-brief" className="max-w-3xl mx-auto rounded-3xl bg-[var(--paper-elevated)] border border-[var(--rule-strong)] p-6 sm:p-10">
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--ink)] mb-2">
                        Want us to look at your company next?
                    </h2>
                    <p className="text-sm text-[var(--ink-secondary)] mb-6">
                        Drop your company name and biggest headache — Mohammed replies within 24 hours.
                    </p>

                    {status === 'sent' ? (
                        <div role="status" className="py-8 px-6 rounded-2xl border border-emerald-600/40 text-center">
                            <CheckCircle2 className="w-9 h-9 text-emerald-600 mx-auto mb-3" aria-hidden="true" />
                            <h3 className="text-lg font-extrabold text-[var(--ink)] mb-1">Inquiry Received</h3>
                            <p className="text-sm text-[var(--ink-secondary)] mb-5">
                                Thanks — {companyContacts.founder} will reply within 24 hours.
                            </p>
                            <button type="button" onClick={() => setStatus('idle')} className="studio-btn-outline text-xs">
                                Send Another Note
                            </button>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label htmlFor="proj-name" className="block text-xs font-bold text-[var(--ink-secondary)] mb-1">Full Name *</label>
                                    <input id="proj-name" name="fullName" type="text" required autoComplete="name" value={formData.fullName} onChange={(e) => setFormData({ ...formData, fullName: e.target.value })} placeholder="Your full name" className="studio-input" />
                                </div>
                                <div>
                                    <label htmlFor="proj-company" className="block text-xs font-bold text-[var(--ink-secondary)] mb-1">Company Name *</label>
                                    <input id="proj-company" name="company" type="text" required autoComplete="organization" value={formData.company} onChange={(e) => setFormData({ ...formData, company: e.target.value })} placeholder="Your company" className="studio-input" />
                                </div>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label htmlFor="proj-email" className="block text-xs font-bold text-[var(--ink-secondary)] mb-1">Email *</label>
                                    <input id="proj-email" name="email" type="email" required autoComplete="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} placeholder="you@company.com" className="studio-input" />
                                </div>
                                <div>
                                    <label htmlFor="proj-phone" className="block text-xs font-bold text-[var(--ink-secondary)] mb-1">Phone / WhatsApp *</label>
                                    <input id="proj-phone" name="phone" type="tel" required autoComplete="tel" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} placeholder="+91 98..." className="studio-input" />
                                </div>
                            </div>
                            <div>
                                <label htmlFor="proj-message" className="block text-xs font-bold text-[var(--ink-secondary)] mb-1">Biggest daily headache? *</label>
                                <textarea id="proj-message" name="message" required rows={3} value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} placeholder="Videos, slow follow-ups, manual Excel/BOQ..." className="studio-input resize-none" />
                            </div>
                            {status === 'error' && (
                                <div role="alert" className="rounded-xl border border-red-500/40 bg-red-500/5 p-4 text-sm text-red-700 dark:text-red-300">
                                    <p className="font-bold flex items-center gap-2 mb-3"><AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />{errorText}</p>
                                    <a href={whatsappFallback} target="_blank" rel="noopener noreferrer" className="studio-btn-primary text-xs"><MessageCircle className="w-4 h-4" aria-hidden="true" />Send on WhatsApp Instead</a>
                                </div>
                            )}
                            <button type="submit" disabled={status === 'sending'} className="studio-btn-signal w-full disabled:opacity-60">
                                {status === 'sending' ? 'Submitting…' : <>Book Free Business Walk-Through <Send className="w-4 h-4" aria-hidden="true" /></>}
                            </button>
                        </form>
                    )}
                </div>
            </div>
        </section>
    );
};
