import { FaInstagram, FaLinkedin, FaGithub, FaWhatsapp } from 'react-icons/fa';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import logoImg from '../assets/logo.jpg';
import { companyContacts } from '../data/config';

export const Footer = () => {
    const sitemap = [
        {
            heading: 'AI Wing',
            links: [
                { label: 'What We Run', to: '/services/' },
                { label: 'Client Work', to: '/projects/' },
                { label: 'About Us', to: '/about/' },
                { label: 'Free Audit', to: '/contact/' },
                { label: 'Careers', to: '/careers/' }
            ]
        },
        {
            heading: 'Tools & Guides',
            links: [
                { label: 'In-House Slice Tools', to: '/products/' },
                { label: 'Insights & Case Studies', to: '/insights/' },
                { label: 'Free Student Workshops', to: '/ai-for-humans/' },
                { label: 'Sree Ambal Case Study', to: '/insights/sree-ambal-catering/' },
                { label: 'Rose Chemicals Case Study', to: '/insights/rose-chemicals/' }
            ]
        },
        {
            heading: 'Chennai Local',
            links: [
                { label: 'Chennai Studio Hub', to: '/chennai/' },
                { label: 'AI Automation Chennai', to: '/chennai/ai-automation/' },
                { label: 'Custom Software Chennai', to: '/chennai/custom-software/' },
                { label: 'Web Development Chennai', to: '/chennai/web-development/' },
                { label: 'ERP & CRM Chennai', to: '/chennai/erp-crm/' },
                { label: 'WhatsApp Automation', to: '/chennai/whatsapp-automation/' },
                { label: 'AI Chatbots Chennai', to: '/chennai/ai-chatbots/' }
            ]
        }
    ];

    return (
        <footer className="surface-elevated border-t border-[var(--rule)] pt-14 pb-10 px-4 sm:px-6 lg:px-10">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-10 mb-8 border-b border-[var(--rule)]">
                    <div className="lg:col-span-4 space-y-4">
                        <Link to="/" className="inline-flex items-center gap-3">
                            <div className="w-9 h-9 rounded-xl overflow-hidden border border-[var(--rule-strong)]">
                                <img src={logoImg} alt="A Generative Slice" width={36} height={36} loading="lazy" className="w-full h-full object-cover" />
                            </div>
                            <span className="font-display font-extrabold text-base text-[var(--ink)]">
                                A Generative Slice
                            </span>
                        </Link>
                        <p className="text-sm text-[var(--ink-secondary)] leading-relaxed max-w-sm">
                            Your monthly AI &amp; Tech Wing in Chennai — running daily videos, websites, client pitching, WhatsApp sales, and team automation.
                        </p>
                        <address className="not-italic space-y-1.5 text-xs text-[var(--ink-secondary)]">
                            <p>
                                <a href={companyContacts.mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--signal)]">
                                    {companyContacts.address.line1}, {companyContacts.address.area}, {companyContacts.address.stateZip}
                                </a>
                            </p>
                            <p>
                                <a href={companyContacts.phones.telHref} className="font-bold text-[var(--ink)] hover:text-[var(--signal)]">
                                    {companyContacts.phones.primary}
                                </a>
                                {' · '}
                                <a href={`mailto:${companyContacts.emails.primary}`} className="hover:text-[var(--signal)]">
                                    {companyContacts.emails.primary}
                                </a>
                            </p>
                            <p className="text-[var(--ink-muted)]">MSME Registered · {companyContacts.msmeUdyam}</p>
                            <p className="pt-1">
                                <a href={companyContacts.googleReviewUrl} target="_blank" rel="noopener noreferrer" className="editorial-link font-bold text-[var(--signal)]">
                                    Verified on Google · Leave a Review
                                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                                </a>
                            </p>
                        </address>
                    </div>

                    <nav aria-label="Footer sitemap" className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-8">
                        {sitemap.map((col) => (
                            <div key={col.heading}>
                                <p className="text-xs font-extrabold uppercase tracking-wider text-[var(--ink-muted)] mb-3.5">
                                    {col.heading}
                                </p>
                                <ul className="space-y-2.5">
                                    {col.links.map((l) => (
                                        <li key={l.to}>
                                            <Link to={l.to} className="editorial-link text-sm text-[var(--ink-secondary)] hover:text-[var(--signal)]">
                                                {l.label}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </nav>
                </div>

                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-5">
                        <a href={companyContacts.socials.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-[var(--ink-muted)] hover:text-[var(--signal)] p-1"><FaInstagram className="w-4 h-4" aria-hidden="true" /></a>
                        <a href={companyContacts.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-[var(--ink-muted)] hover:text-[var(--signal)] p-1"><FaLinkedin className="w-4 h-4" aria-hidden="true" /></a>
                        <a href={companyContacts.socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="text-[var(--ink-muted)] hover:text-[var(--signal)] p-1"><FaGithub className="w-4 h-4" aria-hidden="true" /></a>
                        <a href={companyContacts.whatsappAuditUrl} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="text-[var(--ink-muted)] hover:text-[var(--signal)] p-1"><FaWhatsapp className="w-4 h-4" aria-hidden="true" /></a>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-5 text-xs text-[var(--ink-muted)]">
                        <nav aria-label="Legal" className="flex items-center gap-4 font-medium">
                            <Link to="/privacy/" className="hover:text-[var(--ink)]">Privacy</Link>
                            <Link to="/terms/" className="hover:text-[var(--ink)]">Terms</Link>
                            <Link to="/data-deletion/" className="hover:text-[var(--ink)]">Data Deletion</Link>
                        </nav>
                        <p>© {new Date().getFullYear()} A Generative Slice · Chennai</p>
                    </div>
                </div>
            </div>
        </footer>
    );
};
