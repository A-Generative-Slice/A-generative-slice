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
                { label: 'How Our AI Wing Works', to: '/services/' },
                { label: 'Active Partners & Work', to: '/projects/' },
                { label: 'About Our Studio', to: '/about/' },
                { label: 'Book Free AI Audit', to: '/contact/' },
                { label: 'Careers', to: '/careers/' }
            ]
        },
        {
            heading: 'Engines & Archive',
            links: [
                { label: 'Slice Suite Engines', to: '/products/' },
                { label: 'Insights & Case Studies', to: '/insights/' },
                { label: 'Free Student AI Workshops', to: '/ai-for-humans/' },
                { label: 'Sree Ambal Case Study', to: '/insights/sree-ambal-catering/' },
                { label: 'Rose Chemicals Case Study', to: '/insights/rose-chemicals/' }
            ]
        },
        {
            heading: 'Chennai Practice',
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
        <footer className="surface-elevated border-t border-[var(--rule-strong)] pt-16 pb-12 px-5 sm:px-8 lg:px-12">
            <div className="max-w-[1380px] mx-auto">
                {/* Editorial Masthead Bar */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 mb-10 border-b border-[var(--rule)]">
                    <div>
                        <p className="font-mono-label text-[11px] uppercase tracking-[0.16em] text-[var(--signal)] mb-2">
                            Chennai · Dedicated Embedded AI &amp; Tech Wing
                        </p>
                        <p className="font-editorial text-4xl sm:text-5xl text-[var(--ink)] leading-none">
                            A Generative Slice
                        </p>
                    </div>
                    <Link
                        to="/contact/"
                        className="studio-btn-primary self-start md:self-auto"
                    >
                        Book Free Business Audit
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                </div>

                {/* Middle Grid: Visible Local NAP Colophon + Sitemap Columns */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 mb-8 border-b border-[var(--rule)]">
                    <div className="lg:col-span-4 space-y-5">
                        <Link to="/" className="inline-flex items-center gap-3">
                            <div className="w-8 h-8 overflow-hidden border border-[var(--rule-strong)]">
                                <img
                                    src={logoImg}
                                    alt="A Generative Slice"
                                    width={32}
                                    height={32}
                                    loading="lazy"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <span className="font-mono-label text-xs uppercase tracking-[0.14em] text-[var(--ink)] font-semibold">
                                MSME · {companyContacts.msmeUdyam}
                            </span>
                        </Link>
                        <p className="text-sm text-[var(--ink-secondary)] leading-relaxed max-w-sm">
                            Plugging into growing businesses as their dedicated monthly AI &amp; Tech Wing — daily AI content, client pitching, lead conversion, and multi-team internal automation.
                        </p>
                        <address className="not-italic space-y-1.5 text-xs text-[var(--ink-secondary)]">
                            <p>
                                <a
                                    href={companyContacts.mapsUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="hover:text-[var(--signal)] transition-colors"
                                >
                                    {companyContacts.address.line1}, {companyContacts.address.area}, {companyContacts.address.stateZip}
                                </a>
                            </p>
                            <p className="font-mono-label">
                                <a href={companyContacts.phones.telHref} className="text-[var(--ink)] font-semibold hover:text-[var(--signal)] transition-colors">
                                    {companyContacts.phones.primary}
                                </a>
                                {' · '}
                                <a href={`mailto:${companyContacts.emails.primary}`} className="hover:text-[var(--signal)] transition-colors">
                                    {companyContacts.emails.primary}
                                </a>
                            </p>
                            <p className="pt-1">
                                <a
                                    href={companyContacts.googleReviewUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="editorial-link font-mono-label text-[11px] uppercase tracking-[0.1em] text-[var(--signal)]"
                                >
                                    Verified on Google · Leave a Review
                                    <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                                </a>
                            </p>
                        </address>
                    </div>

                    <nav aria-label="Footer sitemap" className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-8">
                        {sitemap.map((col) => (
                            <div key={col.heading}>
                                <p className="font-mono-label text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)] mb-4">
                                    {col.heading}
                                </p>
                                <ul className="space-y-2.5">
                                    {col.links.map((l) => (
                                        <li key={l.to}>
                                            <Link
                                                to={l.to}
                                                className="editorial-link text-sm text-[var(--ink-secondary)] hover:text-[var(--signal)] transition-colors"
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

                {/* Bottom Colophon Row */}
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-5">
                        <a
                            href={companyContacts.socials.instagram}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="A Generative Slice on Instagram"
                            className="text-[var(--ink-muted)] hover:text-[var(--signal)] transition-colors p-1"
                        >
                            <FaInstagram className="w-4 h-4" aria-hidden="true" />
                        </a>
                        <a
                            href={companyContacts.socials.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="A Generative Slice on LinkedIn"
                            className="text-[var(--ink-muted)] hover:text-[var(--signal)] transition-colors p-1"
                        >
                            <FaLinkedin className="w-4 h-4" aria-hidden="true" />
                        </a>
                        <a
                            href={companyContacts.socials.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="A Generative Slice on GitHub"
                            className="text-[var(--ink-muted)] hover:text-[var(--signal)] transition-colors p-1"
                        >
                            <FaGithub className="w-4 h-4" aria-hidden="true" />
                        </a>
                        <a
                            href={companyContacts.whatsappAuditUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Message A Generative Slice on WhatsApp"
                            className="text-[var(--ink-muted)] hover:text-[var(--signal)] transition-colors p-1"
                        >
                            <FaWhatsapp className="w-4 h-4" aria-hidden="true" />
                        </a>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-6 font-mono-label text-[11px] text-[var(--ink-muted)]">
                        <nav aria-label="Legal" className="flex items-center gap-4">
                            <Link to="/privacy/" className="hover:text-[var(--ink)] transition-colors">
                                Privacy
                            </Link>
                            <Link to="/terms/" className="hover:text-[var(--ink)] transition-colors">
                                Terms
                            </Link>
                            <Link to="/data-deletion/" className="hover:text-[var(--ink)] transition-colors">
                                Data Deletion
                            </Link>
                        </nav>
                        <p>© {new Date().getFullYear()} A Generative Slice · Chennai</p>
                    </div>
                </div>
            </div>
        </footer>
    );
};
