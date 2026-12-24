import { Plus } from 'lucide-react';
import type { Faq } from '../data/contentTypes';

interface FaqAccordionProps {
    faqs: Faq[];
    title?: string;
    kicker?: string;
}

/* Native <details> editorial hairline accordion: FAQ text stays in DOM for crawlers & works without JS. */
export const FaqAccordion = ({ faqs, title = 'Frequently asked questions', kicker = 'FAQ' }: FaqAccordionProps) => {
    return (
        <section id="faq" className="scroll-mt-28">
            <div className="mb-10">
                <p className="font-mono-label text-[11px] uppercase tracking-[0.16em] text-[var(--signal)] mb-3">
                    {kicker}
                </p>
                <h2 className="display-section font-extrabold text-[var(--ink)]">{title}</h2>
            </div>
            <div className="divide-y divide-[var(--rule)] border-y border-[var(--rule)]">
                {faqs.map((faq, i) => (
                    <details key={faq.q} className="group">
                        <summary className="flex items-start justify-between gap-5 cursor-pointer list-none py-6 [&::-webkit-details-marker]:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--signal)]">
                            <div className="flex items-baseline gap-4 sm:gap-6">
                                <span className="font-mono-label text-xs text-[var(--ink-muted)] shrink-0">
                                    {String(i + 1).padStart(2, '0')}
                                </span>
                                <h3 className="text-base sm:text-lg font-bold text-[var(--ink)] group-hover:text-[var(--signal)] transition-colors leading-snug">
                                    {faq.q}
                                </h3>
                            </div>
                            <span className="shrink-0 w-8 h-8 border border-[var(--rule-strong)] flex items-center justify-center text-[var(--ink-muted)] group-open:bg-[var(--signal)] group-open:border-[var(--signal)] group-open:text-white group-open:rotate-45 transition-all duration-200 mt-0.5">
                                <Plus className="w-4 h-4" aria-hidden="true" />
                            </span>
                        </summary>
                        <div className="pb-6 pl-9 sm:pl-12 pr-6 max-w-[68ch]">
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
