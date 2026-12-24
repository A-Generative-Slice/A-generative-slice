import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle, Phone } from 'lucide-react';
import { companyContacts } from '../data/config';

interface ConversionCtaProps {
    eyebrow?: string;
    title?: string;
    text?: string;
}

/* Shared conversion card used across Chennai service pages, insights, and secondary pages. */
export const ConversionCta = ({
    eyebrow = 'Free Business AI Audit · Dedicated Monthly AI Wing · Chennai Studio',
    title = 'Ready to plug in your dedicated AI & Tech Wing?',
    text = 'Tell us the manual bottlenecks, content gaps, or lead follow-ups slowing your company down. Start with a free audit and get a clear monthly plan tailored to your team.'
}: ConversionCtaProps) => {
    return (
        <div className="relative overflow-hidden rounded-3xl bg-[#0F172A] border border-white/10 p-8 md:p-12 shadow-2xl">
            <div
                aria-hidden="true"
                className="absolute inset-0 bg-[radial-gradient(circle_at_85%_0%,rgba(255,92,0,0.2),transparent_55%)] pointer-events-none"
            />
            <div
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff06_1px,transparent_1px),linear-gradient(to_bottom,#ffffff06_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none"
            />

            <div className="relative z-10 text-center max-w-2xl mx-auto">
                <p className="text-orange-400 text-xs font-extrabold uppercase tracking-widest mb-4">{eyebrow}</p>
                <h2 className="text-2xl md:text-4xl font-black text-white tracking-tight mb-4">{title}</h2>
                <p className="text-slate-300 text-sm md:text-base mb-8 leading-relaxed">{text}</p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                    <Link
                        to="/contact/"
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm font-bold shadow-lg shadow-orange-500/25 transition-all"
                    >
                        Book a Free AI Audit
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                    <a
                        href={companyContacts.whatsappAuditUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-white/10 border border-white/20 text-white text-sm font-bold hover:bg-white/15 transition-all"
                    >
                        <MessageCircle className="w-4 h-4" aria-hidden="true" />
                        WhatsApp Us
                    </a>
                    <a
                        href={companyContacts.phones.telHref}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-white/10 border border-white/20 text-white text-sm font-bold hover:bg-white/15 transition-all"
                    >
                        <Phone className="w-4 h-4" aria-hidden="true" />
                        {companyContacts.phones.primary}
                    </a>
                </div>
                <p className="mt-6 text-slate-400 text-xs font-mono">
                    {companyContacts.address.line1}, {companyContacts.address.area} · {companyContacts.address.stateZip}
                </p>
            </div>
        </div>
    );
};
