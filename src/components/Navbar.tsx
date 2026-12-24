import { useState, useEffect } from 'react';
import { Menu, X, Moon, Sun, ArrowUpRight } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import logoImg from '../assets/logo.jpg';

interface NavbarProps {
    isDark: boolean;
    toggleTheme: () => void;
}

const PRIMARY_LINKS = [
    { name: 'AI Wing', path: '/services/' },
    { name: 'Partners', path: '/projects/' },
    { name: 'Chennai', path: '/chennai/' },
    { name: 'Insights', path: '/insights/' },
    { name: 'About', path: '/about/' }
];

export const Navbar = ({ isDark, toggleTheme }: NavbarProps) => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 18);
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const currentNormalized = location.pathname.replace(/\/+$/, '') || '/';

    const isLinkActive = (path: string) => {
        const clean = path.replace(/\/+$/, '') || '/';
        if (clean === '/') return currentNormalized === '/';
        return currentNormalized === clean || currentNormalized.startsWith(`${clean}/`);
    };

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 border-b ${
                scrolled
                    ? 'bg-[var(--paper)]/92 backdrop-blur-md border-[var(--rule)]'
                    : 'bg-[var(--paper)]/75 backdrop-blur-xs border-transparent'
            }`}
        >
            <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 h-16 sm:h-[74px] flex items-center justify-between gap-4">
                {/* Editorial Studio Wordmark */}
                <Link
                    to="/"
                    className="flex items-center gap-3 shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--signal)]"
                >
                    <div className="w-8 h-8 overflow-hidden border border-[var(--rule-strong)] shrink-0">
                        <img
                            src={logoImg}
                            alt="A Generative Slice — Dedicated AI & Tech Wing"
                            width={32}
                            height={32}
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <div className="flex items-baseline gap-2.5">
                        <span className="font-extrabold text-sm sm:text-[15px] tracking-[-0.02em] text-[var(--ink)] group-hover:text-[var(--signal)] transition-colors">
                            A Generative Slice
                        </span>
                        <span className="hidden md:inline font-mono-label text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                            / CHN
                        </span>
                    </div>
                </Link>

                {/* Always-visible Editorial Desktop Navigation */}
                <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-7">
                    {PRIMARY_LINKS.map((link) => {
                        const active = isLinkActive(link.path);
                        return (
                            <Link
                                key={link.name}
                                to={link.path}
                                aria-current={active ? 'page' : undefined}
                                className={`editorial-link py-1 text-[13px] font-semibold tracking-[-0.01em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--signal)] ${
                                    active
                                        ? 'text-[var(--signal)]'
                                        : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                                }`}
                            >
                                {active && (
                                    <span
                                        aria-hidden="true"
                                        className="w-1.5 h-1.5 bg-[var(--signal)] inline-block mr-1"
                                    />
                                )}
                                {link.name}
                            </Link>
                        );
                    })}
                </nav>

                {/* Right Controls */}
                <div className="flex items-center gap-2.5">
                    <button
                        type="button"
                        onClick={toggleTheme}
                        className="w-10 h-10 inline-flex items-center justify-center border border-[var(--rule)] text-[var(--ink-secondary)] hover:border-[var(--ink)] hover:text-[var(--ink)] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--signal)]"
                        aria-label={isDark ? 'Switch to light studio mode' : 'Switch to dark studio mode'}
                    >
                        {isDark ? <Sun className="w-4 h-4" aria-hidden="true" /> : <Moon className="w-4 h-4" aria-hidden="true" />}
                    </button>

                    <Link
                        to="/contact/"
                        className="hidden sm:inline-flex items-center gap-2 min-h-[40px] px-4 py-2 bg-[var(--ink)] hover:bg-[var(--signal)] text-[var(--paper-elevated)] hover:text-white text-xs font-bold uppercase tracking-[0.08em] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--signal)]"
                    >
                        Free AI Audit
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>

                    <button
                        type="button"
                        onClick={() => setMobileOpen((prev) => !prev)}
                        aria-expanded={mobileOpen}
                        aria-controls="mobile-nav-drawer"
                        aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                        className="lg:hidden w-10 h-10 inline-flex items-center justify-center border border-[var(--rule-strong)] text-[var(--ink)] hover:border-[var(--signal)] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--signal)]"
                    >
                        {mobileOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
                    </button>
                </div>
            </div>

            {/* Clean Editorial Mobile Drawer */}
            {mobileOpen && (
                <nav
                    id="mobile-nav-drawer"
                    aria-label="Mobile navigation"
                    className="lg:hidden bg-[var(--paper-elevated)] border-b border-[var(--rule)] px-5 pt-4 pb-7"
                >
                    <ul className="divide-y divide-[var(--rule)]">
                        {PRIMARY_LINKS.map((link, idx) => {
                            const active = isLinkActive(link.path);
                            return (
                                <li key={link.name}>
                                    <Link
                                        to={link.path}
                                        aria-current={active ? 'page' : undefined}
                                        onClick={() => setMobileOpen(false)}
                                        className={`flex items-center justify-between py-3.5 text-base font-bold transition-colors ${
                                            active ? 'text-[var(--signal)]' : 'text-[var(--ink)]'
                                        }`}
                                    >
                                        <span>{link.name}</span>
                                        <span className="font-mono-label text-[11px] text-[var(--ink-muted)]">
                                            0{idx + 1}
                                        </span>
                                    </Link>
                                </li>
                            );
                        })}
                        <li>
                            <Link
                                to="/products/"
                                onClick={() => setMobileOpen(false)}
                                className="flex items-center justify-between py-3.5 text-sm font-semibold text-[var(--ink-secondary)]"
                            >
                                <span>In-House Slice Engines</span>
                                <span className="font-mono-label text-[11px] text-[var(--ink-muted)]">06</span>
                            </Link>
                        </li>
                    </ul>
                    <div className="mt-5">
                        <Link
                            to="/contact/"
                            onClick={() => setMobileOpen(false)}
                            className="studio-btn-primary w-full"
                        >
                            Book Free Business AI Audit
                            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                        </Link>
                    </div>
                </nav>
            )}
        </header>
    );
};
