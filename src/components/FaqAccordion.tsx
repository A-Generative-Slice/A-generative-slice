import { Plus } from 'lucide-react';
import type { Faq } from '../data/contentTypes';

interface FaqAccordionProps {
    faqs: Faq[];
    title?: string;
    kicker?: string;
}

/* Native <details> accordion: stays in DOM for Google & AI crawlers and works cleanly on mobile. */
export const FaqAccordion = ({ faqs, title = 'Frequently asked questions', kicker = 'FAQ' }: FaqAccordionProps) => {
    return (
        <section id="faq" className="scroll-mt-28">
            <div className="mb-8">
                <p className="text-xs font-extrabold uppercase tracking-wider text-[var(--signal)] mb-2">{kicker}</p>
                <h2 className="display-section font-extrabold text-[var(--ink)]">{title}</h2>
            </div>
            <div className="space-y-3">
                {faqs.map((faq) => (
                    <details
                        key={faq.q}
                        className="group rounded-2xl bg-[var(--paper-elevated)] border border-[var(--rule)] open:border-[var(--signal)] transition-colors"
                    >
                        <summary className="flex items-center justify-between gap-4 cursor-pointer list-none p-5 sm:p-6 [&::-webkit-details-marker]:hidden">
                            <h3 className="text-sm sm:text-base font-extrabold text-[var(--ink)] group-hover:text-[var(--signal)] transition-colors leading-snug">
                                {faq.q}
                            </h3>
                            <span className="shrink-0 w-8 h-8 rounded-xl border border-[var(--rule-strong)] flex items-center justify-center text-[var(--ink-muted)] group-open:bg-[var(--signal)] group-open:border-[var(--signal)] group-open:text-white group-open:rotate-45 transition-all duration-200">
                                <Plus className="w-4 h-4" aria-hidden="true" />
                            </span>
                        </summary>
                        <div className="px-5 sm:px-6 pb-5 sm:pb-6 -mt-1 max-w-[68ch]">
                            <p className="text-sm sm:text-[15px] leading-relaxed text-[var(--ink-secondary)]">
                                {faq.a}
                            </p>
                        </div>
                    </details>
                ))}
            </div>
        </section>
    );
};
