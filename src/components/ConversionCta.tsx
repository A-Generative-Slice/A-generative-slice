import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Phone } from 'lucide-react';
import { companyContacts } from '../data/config';

interface ConversionCtaProps {
    eyebrow?: string;
    title?: string;
    text?: string;
}

/* Shared editorial studio CTA band used across Chennai hubs, insights, and inner pages. */
export const ConversionCta = ({
    eyebrow = 'Free Business AI Audit · Dedicated Monthly AI Wing · Chennai Studio',
    title = 'Ready to plug in your dedicated AI & Tech Wing?',
    text = 'Tell us the manual bottlenecks, content gaps, or lead follow-ups slowing your company down. Start with a free audit and get a clear monthly plan tailored to your team.'
}: ConversionCtaProps) => {
    return (
        <section className="surface-obsidian border border-[var(--obsidian-rule)] p-8 sm:p-12 lg:p-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
                <div className="lg:col-span-7">
                    <p className="font-mono-label text-[11px] uppercase tracking-[0.16em] text-[#FF5C00] mb-4">
                        {eyebrow}
                    </p>
                    <h2 className="display-section font-extrabold text-[var(--obsidian-ink)] mb-4">
                        {title}
                    </h2>
                    <p className="text-sm sm:text-base text-[var(--obsidian-muted)] leading-relaxed max-w-[54ch]">
                        {text}
                    </p>
                </div>

                <div className="lg:col-span-5 flex flex-col gap-3">
                    <Link to="/contact/" className="studio-btn-signal w-full">
                        Book a Free AI Audit
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <a
                            href={companyContacts.whatsappAuditUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2 min-h-[46px] px-4 py-2.5 border border-[var(--obsidian-rule)] text-[var(--obsidian-ink)] hover:border-[#FF5C00] hover:text-[#FF5C00] text-xs font-mono-label uppercase tracking-[0.1em] transition-colors"
                        >
                            WhatsApp Us
                            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                        <a
                            href={companyContacts.phones.telHref}
                            className="inline-flex items-center justify-center gap-2 min-h-[46px] px-4 py-2.5 border border-[var(--obsidian-rule)] text-[var(--obsidian-ink)] hover:border-[#FF5C00] hover:text-[#FF5C00] text-xs font-mono-label uppercase tracking-[0.1em] transition-colors"
                        >
                            <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                            {companyContacts.phones.primary}
                        </a>
                    </div>
                    <p className="font-mono-label text-[10px] uppercase tracking-[0.12em] text-[var(--obsidian-muted)] pt-2">
                        {companyContacts.address.line1}, {companyContacts.address.area} · {companyContacts.address.stateZip}
                    </p>
                </div>
            </div>
        </section>
    );
};
