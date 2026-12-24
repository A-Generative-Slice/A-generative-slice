import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle, Phone } from 'lucide-react';
import { companyContacts } from '../data/config';
import { STUDIO_VISUALS } from '../data/aiWingData';

interface ConversionCtaProps {
    eyebrow?: string;
    title?: string;
    text?: string;
}

export const ConversionCta = ({
    eyebrow = 'Free First Walk-Through · Chennai Studio',
    title = 'Ready to hand off your company’s tech & AI?',
    text = 'Tell us what slows your team down — daily videos, lead follow-ups, or messy spreadsheets. Start with a quick free walk-through.'
}: ConversionCtaProps) => {
    return (
        <section className="rounded-3xl surface-obsidian p-7 sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7">
                    <p className="text-xs font-extrabold uppercase tracking-wider text-[#FF5C00] mb-2">
                        {eyebrow}
                    </p>
                    <h2 className="display-section font-extrabold text-white mb-3">{title}</h2>
                    <p className="text-sm sm:text-base text-[var(--obsidian-muted)] leading-relaxed max-w-xl mb-6">
                        {text}
                    </p>
                    <div className="flex flex-wrap gap-3">
                        <Link to="/contact/" className="studio-btn-signal">
                            Book Free Walk-Through
                            <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </Link>
                        <a
                            href={companyContacts.whatsappAuditUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2 min-h-[50px] px-5 py-3 rounded-xl border border-white/20 text-white text-sm font-bold hover:border-[#FF5C00] hover:text-[#FF5C00] transition-colors"
                        >
                            <MessageCircle className="w-4 h-4" aria-hidden="true" />
                            WhatsApp
                        </a>
                        <a
                            href={companyContacts.phones.telHref}
                            className="inline-flex items-center justify-center gap-2 min-h-[50px] px-5 py-3 rounded-xl border border-white/20 text-white text-sm font-bold hover:border-[#FF5C00] hover:text-[#FF5C00] transition-colors"
                        >
                            <Phone className="w-4 h-4" aria-hidden="true" />
                            {companyContacts.phones.primary}
                        </a>
                    </div>
                </div>
                <div className="lg:col-span-5 flex justify-center">
                    <picture className="block w-40 sm:w-48 animate-prop-float">
                        <source srcSet={STUDIO_VISUALS.propRocket.webp} type="image/webp" />
                        <img
                            src={STUDIO_VISUALS.propRocket.png}
                            alt={STUDIO_VISUALS.propRocket.alt}
                            width={STUDIO_VISUALS.propRocket.width}
                            height={STUDIO_VISUALS.propRocket.height}
                            loading="lazy"
                            className="w-full h-auto object-contain"
                        />
                    </picture>
                </div>
            </div>
        </section>
    );
};
