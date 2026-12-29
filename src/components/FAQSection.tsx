import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HelpCircle, ChevronDown } from 'lucide-react';
import { useJsonLd, faqPage } from '../utils/seo';

const HOME_FAQS = [
    {
        q: 'What do you actually do in a simple sentence?',
        a: 'We step into your business like an extra tech and AI department. We find whatever eats the most hours every week, like PPT decks, Tally entries, daily reels, outreach emails, or order tracking, and build simple systems that run fast.'
    },
    {
        q: 'Can you share real examples of what you automate?',
        a: 'At LiteLab Design Consultants, our PPT pipeline cut three people’s full-day deck work down to 20 minutes, and our Excel-to-Tally workflow compressed 15 days of manual entry into one prompt. At NAS Design & Construction, we publish one researched 2D or 3D reel daily and hit 20,000 reach in Month 1. At Your Huckleberry, we run their ordering website, kitchen admin panel, local SEO, and roughly 80 pitch emails a day.'
    },
    {
        q: 'I have zero clue about AI or coding. Can I still call you?',
        a: 'Yes, please do. Calls are free and we genuinely enjoy explaining how things work in plain English or Tamil. You can ask any rough question and leave with a clearer picture.'
    },
    {
        q: 'Why are prices not listed on the website?',
        a: 'A 35-person lighting firm running Tally and PPT pipelines needs something completely different from a 10-person cake kitchen sending 80 daily pitches. We review your work first and share a clear monthly scope privately.'
    },
    {
        q: 'Can we start with just one slow task first?',
        a: 'Yes. Most partners begin with one clear pain point in Month 1, see it save real hours or bring leads, and expand from there.'
    },
    {
        q: 'Who owns our website, ad accounts, and tools?',
        a: 'You do. Every domain, ad account, spreadsheet, and custom repository stays under your name with NDA protection on request.'
    }
];

export const FAQSection = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);
    const schema = useMemo(() => faqPage(HOME_FAQS), []);
    useJsonLd('home-faq', schema);

    return (
        <section className="py-32 px-6 bg-white dark:bg-[#050505]">
            <div className="max-w-3xl mx-auto">
                <div className="text-center mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 text-orange-500 font-bold tracking-widest uppercase text-sm mb-4"
                    >
                        <HelpCircle className="w-4 h-4" />
                        Common Questions
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl font-black text-black dark:text-white"
                    >
                        Frequently Asked Questions
                    </motion.h2>
                </div>

                <div className="space-y-4">
                    {HOME_FAQS.map((faq, i) => (
                        <motion.div
                            key={faq.q}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.08 }}
                            className="bg-gray-50 dark:bg-[#111111] border border-black/5 dark:border-white/10 rounded-2xl overflow-hidden"
                        >
                            <button
                                type="button"
                                aria-expanded={openIndex === i}
                                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                                className="w-full flex items-center justify-between p-6 text-left gap-4"
                            >
                                <span className="font-bold text-lg text-black dark:text-white">{faq.q}</span>
                                <motion.div animate={{ rotate: openIndex === i ? 180 : 0 }} className="shrink-0">
                                    <ChevronDown className="w-5 h-5 text-orange-500" />
                                </motion.div>
                            </button>
                            <AnimatePresence initial={false}>
                                {openIndex === i && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        className="px-6 pb-6"
                                    >
                                        <p className="text-black/60 dark:text-white/60 leading-relaxed">
                                            {faq.a}
                                        </p>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
