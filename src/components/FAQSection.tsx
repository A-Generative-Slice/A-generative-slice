import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HelpCircle, ChevronDown } from 'lucide-react';
import { useJsonLd, faqPage } from '../utils/seo';

const HOME_FAQS = [
    {
        q: 'What do you actually run for my business every month?',
        a: 'Think of us as your own AI and tech department without hiring four full-time roles. Depending on what hurts most, we run daily AI videos, your website, local SEO, Meta Ads, client pitching, WhatsApp follow-ups, and internal multi-team automations — and stay reachable every week.'
    },
    {
        q: 'What kind of companies work best with A Generative Slice?',
        a: 'Growing businesses (typically 5 to 50+ people) with real daily headaches — inconsistent content, slow lead follow-ups, or staff stuck in repetitive Excel, PDF, and email work. Right now we work monthly with LiteLab Design Consultants, NAS Design & Construction, and Your Huckleberry.'
    },
    {
        q: 'Do my staff or I need to understand AI or coding?',
        a: 'Not at all. We work in plain English (and Tamil whenever your team prefers). Everything runs inside clean browser screens, WhatsApp, or your existing sheets — and when something needs a tweak, you just message us.'
    },
    {
        q: 'Why aren’t fixed prices listed on the website?',
        a: 'Because a 35-person lighting firm automating three internal teams needs a very different setup from a bakery running daily videos and Meta Ads. We start with a free Business AI Audit and share a clear monthly scope privately.'
    },
    {
        q: 'Can we start with just one problem first?',
        a: 'Yes. Most partners start with one clear bottleneck — like daily video content, a new ordering site, or one messy department workflow — see results in the first month, and expand from there.'
    },
    {
        q: 'Who owns our website, ad accounts, and tools?',
        a: 'You do. Every domain, ad account, spreadsheet, and custom tool stays under your name with NDA protection. You stay because the monthly work pays off — never because you are locked in.'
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
