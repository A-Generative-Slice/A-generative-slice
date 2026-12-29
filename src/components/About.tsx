import { motion } from 'framer-motion';
import { Target, ShieldCheck, GraduationCap, MapPin, Building } from 'lucide-react';

export const About = () => {
    return (
        <section id="about" className="py-32 px-6 relative z-10 bg-[#fafafa] dark:bg-[#0a0a0a]">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[1px] bg-gradient-to-r from-transparent via-black/10 dark:via-white/10 to-transparent" />

            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-24 max-w-4xl mx-auto">
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 text-orange-500 font-bold tracking-widest uppercase text-sm mb-4"
                    >
                        <Target className="w-4 h-4" />
                        Our Story & Mission
                    </motion.div>
                    <motion.h1 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl font-black text-black dark:text-white mb-6 tracking-tight"
                    >
                        We built <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">A Generative Slice</span> to be your embedded AI &amp; Tech Wing.
                    </motion.h1>
                </div>

                {/* Story Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-32">
                    <motion.div 
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="space-y-8"
                    >
                        <div className="bg-white dark:bg-[#111] p-8 rounded-3xl border border-black/5 dark:border-white/5 shadow-xl h-full">
                            <div className="w-12 h-12 rounded-full bg-orange-500/10 flex items-center justify-center mb-6">
                                <ShieldCheck className="w-6 h-6 text-orange-500" />
                            </div>
                            <h3 className="text-2xl font-black text-black dark:text-white mb-4">Partnerships, Not Hit-and-Run Projects</h3>
                            <p className="text-black/60 dark:text-white/60 leading-relaxed">
                                Too many businesses juggle three disconnected vendors or overpay for one-off software that quietly stops working. Founded by Mohammed Hussain (MSME <strong>UDYAM-TN-02-0471493</strong>), we plug into growing companies every month — starting with a <strong>Free Business AI Audit</strong>, NDAs on request, and full client ownership of every domain, account, and repository.
                            </p>
                        </div>
                    </motion.div>

                    <motion.div 
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="space-y-8"
                    >
                        <div className="bg-white dark:bg-[#111] p-8 rounded-3xl border border-black/5 dark:border-white/5 shadow-xl h-full">
                            <div className="w-12 h-12 rounded-full bg-orange-500/10 flex items-center justify-center mb-6">
                                <GraduationCap className="w-6 h-6 text-orange-500" />
                            </div>
                            <h3 className="text-2xl font-black text-black dark:text-white mb-4">Student Mentorship & AI Awareness</h3>
                            <p className="text-black/60 dark:text-white/60 leading-relaxed">
                                Thousands of brilliant students struggle to land jobs because the education system doesn't teach modern, deployable tech. 
                                We are bridging this gap by actively providing 1-on-1 mentorship. We teach students how to build real products, identify their core strengths, and spread deep awareness of Artificial Intelligence to anyone passionate enough to learn.
                            </p>
                        </div>
                    </motion.div>
                </div>

                {/* Headquarters & Map */}
                <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="bg-white dark:bg-[#111] rounded-[3rem] border border-black/5 dark:border-white/5 overflow-hidden shadow-2xl"
                >
                    <div className="grid grid-cols-1 lg:grid-cols-2">
                        {/* Studio Visual & Insignia */}
                        <div className="h-[400px] lg:h-auto relative bg-gradient-to-br from-[#1c1c1c] via-[#121212] to-[#0a0a0a] flex items-center justify-center p-8 overflow-hidden min-h-[360px]">
                            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,92,0,0.18),transparent_70%)] pointer-events-none" />
                            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />
                            
                            <div className="relative z-10 flex flex-col items-center text-center p-6">
                                <div className="w-24 h-24 rounded-3xl overflow-hidden border-2 border-orange-500/40 shadow-2xl mb-6 shadow-orange-500/20 bg-black/40 backdrop-blur-md">
                                    <img src="/logo.jpg" alt="A Generative Slice Insignia" className="w-full h-full object-cover" />
                                </div>
                                <div className="inline-flex items-center gap-2 bg-orange-500 text-white px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
                                    <Building className="w-3.5 h-3.5" /> Chennai Engineering Hub
                                </div>
                                <h3 className="text-white text-3xl font-black tracking-tight mb-2">A Generative Slice Labs</h3>
                                <p className="text-white/60 text-sm max-w-xs font-mono">13.05692° N, 80.24248° E • Chennai, India</p>
                            </div>
                        </div>

                        {/* Location Info */}
                        <div className="p-10 md:p-16 flex flex-col justify-center">
                            <div className="inline-flex items-center gap-3 text-orange-500 font-bold mb-6 bg-orange-500/10 px-4 py-2 rounded-xl w-fit">
                                <MapPin className="w-5 h-5" /> Visit Our Office
                            </div>
                            <h3 className="text-3xl font-black text-black dark:text-white mb-6">Based in the heart of Chennai.</h3>
                            
                            <div className="bg-gray-50 dark:bg-[#0a0a0a] p-6 rounded-2xl border border-black/5 dark:border-white/5 mb-8">
                                <p className="text-lg font-medium text-black dark:text-white leading-relaxed">
                                    No: 144, Valluvar Kottam High Rd, <br />
                                    Nungambakkam, Chennai,<br />
                                    Tamil Nadu 600034
                                </p>
                                <a
                                    href="https://www.google.com/maps/place/?q=place_id:ChIJe2hSqp1nUjoRsJ4PWE7ZEBs"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-block mt-3 text-xs font-bold text-orange-600 dark:text-orange-400 hover:underline"
                                >
                                    Open Verified Google Business Profile →
                                </a>
                            </div>

                            {/* Embedded Map */}
                            <div className="w-full h-[200px] rounded-2xl overflow-hidden border border-black/5 dark:border-white/10 shadow-inner">
                                <iframe 
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.6343516082496!2d80.24350107570494!3d13.058914612958431!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a526640c4a45a6d%3A0x6b4f707f18b14a60!2sValluvar%20Kottam%20High%20Rd%2C%20Nungambakkam%2C%20Chennai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1714809240321!5m2!1sen!2sin" 
                                    width="100%" 
                                    height="100%" 
                                    style={{ border: 0 }} 
                                    allowFullScreen={false} 
                                    loading="lazy" 
                                    referrerPolicy="no-referrer-when-downgrade"
                                    title="A Generative Slice Office Location"
                                ></iframe>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
