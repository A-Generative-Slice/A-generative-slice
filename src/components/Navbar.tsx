import { useState, useEffect } from 'react';
import { Menu, X, Moon, Sun, ArrowUpRight } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import logoImg from '../assets/logo.jpg';

interface NavbarProps {
    isDark: boolean;
    toggleTheme: () => void;
}

const PRIMARY_LINKS = [
    { name: 'What We Run', path: '/services/' },
    { name: 'Client Work', path: '/projects/' },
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
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
                scrolled
                    ? 'bg-[var(--paper)]/92 backdrop-blur-lg border-[var(--rule)] shadow-xs'
                    : 'bg-[var(--paper)]/75 backdrop-blur-sm border-transparent'
            }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-16 sm:h-[74px] flex items-center justify-between gap-4">
                <Link
                    to="/"
                    className="flex items-center gap-3 shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--signal)] rounded-xl"
                >
                    <div className="w-9 h-9 rounded-xl overflow-hidden border border-[var(--rule-strong)] shrink-0 shadow-xs">
                        <img
                            src={logoImg}
                            alt="A Generative Slice"
                            width={36}
                            height={36}
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <span className="font-display font-extrabold text-base sm:text-lg tracking-tight text-[var(--ink)] group-hover:text-[var(--signal)] transition-colors">
                        A Generative Slice
                    </span>
                </Link>

                <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-7">
                    {PRIMARY_LINKS.map((link) => {
                        const active = isLinkActive(link.path);
                        return (
                            <Link
                                key={link.name}
                                to={link.path}
                                aria-current={active ? 'page' : undefined}
                                className={`editorial-link py-1 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--signal)] ${
                                    active
                                        ? 'text-[var(--signal)]'
                                        : 'text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                                }`}
                            >
                                {link.name}
                            </Link>
                        );
                    })}
                </nav>

                <div className="flex items-center gap-2.5">
                    <button
                        type="button"
                        onClick={toggleTheme}
                        className="w-10 h-10 rounded-xl inline-flex items-center justify-center border border-[var(--rule-strong)] bg-[var(--paper-elevated)] text-[var(--ink-secondary)] hover:border-[var(--signal)] hover:text-[var(--signal)] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--signal)]"
                        aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                    >
                        {isDark ? <Sun className="w-4 h-4" aria-hidden="true" /> : <Moon className="w-4 h-4" aria-hidden="true" />}
                    </button>

                    <Link
                        to="/contact/"
                        className="hidden sm:inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-xl bg-[var(--ink)] hover:bg-[var(--signal)] text-[var(--paper-elevated)] hover:text-white text-sm font-bold transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--signal)]"
                    >
                        Free Audit
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </Link>

                    <button
                        type="button"
                        onClick={() => setMobileOpen((prev) => !prev)}
                        aria-expanded={mobileOpen}
                        aria-controls="mobile-nav-drawer"
                        aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                        className="lg:hidden w-10 h-10 rounded-xl inline-flex items-center justify-center border border-[var(--rule-strong)] bg-[var(--paper-elevated)] text-[var(--ink)] hover:border-[var(--signal)] transition-colors cursor-pointer"
                    >
                        {mobileOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
                    </button>
                </div>
            </div>

            {mobileOpen && (
                <nav
                    id="mobile-nav-drawer"
                    aria-label="Mobile navigation"
                    className="lg:hidden bg-[var(--paper-elevated)] border-b border-[var(--rule)] px-5 pt-3 pb-6 shadow-xl"
                >
                    <ul className="divide-y divide-[var(--rule)]">
                        {PRIMARY_LINKS.map((link) => {
                            const active = isLinkActive(link.path);
                            return (
                                <li key={link.name}>
                                    <Link
                                        to={link.path}
                                        aria-current={active ? 'page' : undefined}
                                        onClick={() => setMobileOpen(false)}
                                        className={`block py-3.5 text-base font-bold transition-colors ${
                                            active ? 'text-[var(--signal)]' : 'text-[var(--ink)]'
                                        }`}
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            );
                        })}
                        <li>
                            <Link
                                to="/products/"
                                onClick={() => setMobileOpen(false)}
                                className="block py-3.5 text-sm font-semibold text-[var(--ink-secondary)]"
                            >
                                In-House Slice Tools
                            </Link>
                        </li>
                    </ul>
                    <div className="mt-4">
                        <Link
                            to="/contact/"
                            onClick={() => setMobileOpen(false)}
                            className="studio-btn-signal w-full"
                        >
                            Book Free Business Audit
                            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                        </Link>
                    </div>
                </nav>
            )}
        </header>
    );
};
