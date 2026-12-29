import { motion } from 'framer-motion';
import { LayoutTemplate, Code, Rocket } from 'lucide-react';

export const HowItWorks = () => {
    const steps = [
        {
            num: "01",
            title: "Free Walk-Through",
            subtitle: "Zero Sales Pressure",
            description: "We sit down in Chennai or on a quick call, look at how your teams actually work day to day, and spot the 2–3 bottlenecks costing the most time or leads.",
            icon: <LayoutTemplate className="w-8 h-8 text-orange-500" />
        },
        {
            num: "02",
            title: "First 30-Day Win",
            subtitle: "Real Relief Fast",
            description: "No bloated six-month decks. We tackle your biggest headache first — daily AI videos, a fast website, WhatsApp pitching, or cleaning up slow Excel and BOQ sheets.",
            icon: <Code className="w-8 h-8 text-orange-500" />
        },
        {
            num: "03",
            title: "Monthly Tech Wing",
            subtitle: "We Stay & Keep Building",
            description: "We stay plugged into your business every month — keeping content, ads, pitching, and internal tools running smoothly while automating the next task on your list.",
            icon: <Rocket className="w-8 h-8 text-orange-500" />
        }
    ];

    return (
        <section id="process" className="py-32 px-6 relative bg-[#fafafa] dark:bg-[#0a0a0a]">
            {/* Top Border Gradient */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[1px] bg-gradient-to-r from-transparent via-black/10 dark:via-white/10 to-transparent" />

            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-32 max-w-3xl mx-auto">
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 text-orange-500 font-bold tracking-widest uppercase text-sm mb-4"
                    >
                        How We Work
                    </motion.div>
                    <motion.h2 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-6xl font-black text-black dark:text-white tracking-tight"
                    >
                        From <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">First Audit</span> to Your Ongoing AI Wing
                    </motion.h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8 relative">
                    {/* Connection Line */}
                    <div className="hidden md:block absolute top-12 left-1/6 right-1/6 w-2/3 mx-auto h-[2px] bg-gradient-to-r from-transparent via-orange-500/20 to-transparent z-0" />

                    {steps.map((step, i) => (
                        <motion.div
                            key={step.num}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.2 }}
                            className="relative z-10 flex flex-col items-center text-center group"
                        >
                            {/* Giant Background Number overlapping the icon perfectly */}
                            <div className="absolute -top-12 left-1/2 -translate-x-1/2 text-[8rem] md:text-[10rem] font-black text-black/5 dark:text-white/5 pointer-events-none group-hover:text-orange-500/10 transition-colors duration-500 z-[-1]">
                                {step.num}
                            </div>

                            <div className="w-24 h-24 mb-10 rounded-full bg-white dark:bg-[#111111] border border-black/10 dark:border-white/10 flex items-center justify-center shadow-xl group-hover:scale-110 group-hover:border-orange-500/50 group-hover:shadow-orange-500/20 transition-all duration-500 relative">
                                {step.icon}
                            </div>

                            <h3 className="text-3xl font-black text-black dark:text-white mb-1 tracking-tight">
                                {step.title}
                            </h3>
                            <span className="text-xs uppercase font-bold tracking-widest text-orange-500 mb-3 block">
                                {step.subtitle}
                            </span>
                            <p className="text-black/60 dark:text-white/60 text-sm leading-relaxed max-w-sm mx-auto">
                                {step.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
