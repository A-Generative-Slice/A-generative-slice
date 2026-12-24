import { FaInstagram, FaLinkedin, FaGithub, FaWhatsapp } from 'react-icons/fa';
import { MapPin, Phone, Mail, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import logoImg from '../assets/logo.jpg';
import { companyContacts } from '../data/config';

export const Footer = () => {
    const sitemap = [
        {
            heading: 'AI Wing',
            links: [
                { label: 'How Our AI Wing Works', to: '/services/' },
                { label: 'Active Partners & Work', to: '/projects/' },
                { label: 'About Our Studio', to: '/about/' },
                { label: 'Book Free AI Audit', to: '/contact/' },
                { label: 'Careers', to: '/careers/' }
            ]
        },
        {
            heading: 'In-House & Community',
            links: [
                { label: 'Slice Suite Engines', to: '/products/' },
                { label: 'Insights & Case Studies', to: '/insights/' },
                { label: 'Free Student AI Workshops', to: '/ai-for-humans/' },
                { label: 'Sree Ambal Case Study', to: '/insights/sree-ambal-catering/' },
                { label: 'Rose Chemicals Case Study', to: '/insights/rose-chemicals/' }
            ]
        },
        {
            heading: 'Chennai Services',
            links: [
                { label: 'Chennai Studio Hub', to: '/chennai/' },
                { label: 'AI Automation in Chennai', to: '/chennai/ai-automation/' },
                { label: 'Custom Software in Chennai', to: '/chennai/custom-software/' },
                { label: 'Web Development in Chennai', to: '/chennai/web-development/' },
                { label: 'ERP & CRM in Chennai', to: '/chennai/erp-crm/' },
                { label: 'WhatsApp Automation', to: '/chennai/whatsapp-automation/' },
                { label: 'AI Chatbots in Chennai', to: '/chennai/ai-chatbots/' }
            ]
        }
    ];

    return (
        <footer className="py-14 px-4 sm:px-6 lg:px-8 border-t border-slate-200 dark:border-white/10 bg-[#fafafa] dark:bg-[#050505]">
            <div className="max-w-7xl mx-auto">
                {/* Top Grid: Visible Global NAP + Sitemap Columns */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-10 mb-8 border-b border-slate-200/80 dark:border-white/10">
                    {/* Visible Local NAP & Identity (Every Route) */}
                    <div className="lg:col-span-4 space-y-4">
                        <Link to="/" className="inline-flex items-center gap-3">
                            <div className="w-9 h-9 rounded-xl overflow-hidden shadow-sm border border-slate-200 dark:border-white/10">
                                <img
                                    src={logoImg}
                                    alt="A Generative Slice"
                                    width={36}
                                    height={36}
                                    loading="lazy"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <span className="text-slate-900 dark:text-white font-black text-sm uppercase tracking-wider">
                                A Generative Slice
                            </span>
                        </Link>
                        <p className="text-xs sm:text-sm text-slate-600 dark:text-white/60 leading-relaxed max-w-sm">
                            Your company’s dedicated AI &amp; Tech Wing — handling content creation, client pitching, lead conversion, and multi-team automation on a stable monthly partnership.
                        </p>
                        <address className="not-italic space-y-2 text-xs text-slate-600 dark:text-white/65">
                            <p className="flex items-start gap-2">
                                <MapPin className="w-3.5 h-3.5 text-[#FF5C00] shrink-0 mt-0.5" aria-hidden="true" />
                                <a
                                    href={companyContacts.mapsUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="hover:text-[#EA580C] transition-colors"
                                >
                                    {companyContacts.address.line1}, {companyContacts.address.area}, {companyContacts.address.stateZip}
                                </a>
                            </p>
                            <p className="flex items-center gap-2">
                                <Phone className="w-3.5 h-3.5 text-[#FF5C00] shrink-0" aria-hidden="true" />
                                <a href={companyContacts.phones.telHref} className="font-semibold hover:text-[#EA580C] transition-colors">
                                    {companyContacts.phones.primary}
                                </a>
                            </p>
                            <p className="flex items-center gap-2">
                                <Mail className="w-3.5 h-3.5 text-[#FF5C00] shrink-0" aria-hidden="true" />
                                <a href={`mailto:${companyContacts.emails.primary}`} className="hover:text-[#EA580C] transition-colors">
                                    {companyContacts.emails.primary}
                                </a>
                            </p>
                            <p className="flex items-center gap-2 text-slate-500 dark:text-white/50">
                                <ShieldCheck className="w-3.5 h-3.5 text-[#FF5C00] shrink-0" aria-hidden="true" />
                                <span>MSME Registered · {companyContacts.msmeUdyam}</span>
                            </p>
                        </address>
                    </div>

                    {/* Sitemap Columns */}
                    <nav aria-label="Footer sitemap" className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-8">
                        {sitemap.map((col) => (
                            <div key={col.heading}>
                                <p className="text-[11px] font-black uppercase tracking-widest text-slate-500 dark:text-white/45 mb-3">
                                    {col.heading}
                                </p>
                                <ul className="space-y-2">
                                    {col.links.map((l) => (
                                        <li key={l.to}>
                                            <Link
                                                to={l.to}
                                                className="text-xs sm:text-sm font-medium text-slate-600 dark:text-white/60 hover:text-[#EA580C] dark:hover:text-orange-400 transition-colors"
                                            >
                                                {l.label}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </nav>
                </div>

                {/* Bottom Row: Socials + Trailing-Slash Legal Links */}
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-5">
                        <a
                            href={companyContacts.socials.instagram}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="A Generative Slice on Instagram"
                            className="text-slate-500 dark:text-white/50 hover:text-pink-500 transition-colors p-1"
                        >
                            <FaInstagram className="w-5 h-5" aria-hidden="true" />
                        </a>
                        <a
                            href={companyContacts.socials.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="A Generative Slice on LinkedIn"
                            className="text-slate-500 dark:text-white/50 hover:text-blue-600 transition-colors p-1"
                        >
                            <FaLinkedin className="w-5 h-5" aria-hidden="true" />
                        </a>
                        <a
                            href={companyContacts.socials.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="A Generative Slice on GitHub"
                            className="text-slate-500 dark:text-white/50 hover:text-slate-900 dark:hover:text-white transition-colors p-1"
                        >
                            <FaGithub className="w-5 h-5" aria-hidden="true" />
                        </a>
                        <a
                            href={companyContacts.whatsappAuditUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Message A Generative Slice on WhatsApp"
                            className="text-slate-500 dark:text-white/50 hover:text-emerald-600 transition-colors p-1"
                        >
                            <FaWhatsapp className="w-5 h-5" aria-hidden="true" />
                        </a>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-5 text-xs text-slate-500 dark:text-white/45">
                        <nav aria-label="Legal" className="flex items-center gap-3 font-medium">
                            <Link to="/privacy/" className="hover:text-slate-900 dark:hover:text-white transition-colors">
                                Privacy Policy
                            </Link>
                            <span aria-hidden="true">·</span>
                            <Link to="/terms/" className="hover:text-slate-900 dark:hover:text-white transition-colors">
                                Terms of Service
                            </Link>
                            <span aria-hidden="true">·</span>
                            <Link to="/data-deletion/" className="hover:text-slate-900 dark:hover:text-white transition-colors">
                                Data Deletion
                            </Link>
                        </nav>
                        <p>© {new Date().getFullYear()} A Generative Slice. All rights reserved.</p>
                    </div>
                </div>
            </div>
        </footer>
    );
};
