import { useState, useEffect } from 'react';
import { Menu, X, Moon, Sun, ArrowRight } from 'lucide-react';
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
        const onScroll = () => setScrolled(window.scrollY > 16);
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
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
                scrolled
                    ? 'bg-white/90 dark:bg-[#0a0a0a]/90 backdrop-blur-xl border-b border-slate-200/80 dark:border-white/10 shadow-sm'
                    : 'bg-[#fafafa]/80 dark:bg-[#0a0a0a]/75 backdrop-blur-md border-b border-transparent'
            }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
                {/* Brand */}
                <Link
                    to="/"
                    className="flex items-center gap-3 shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5C00] rounded-xl"
                >
                    <div className="w-10 h-10 rounded-xl overflow-hidden border border-slate-200 dark:border-white/15 shadow-sm shrink-0">
                        <img
                            src={logoImg}
                            alt="A Generative Slice — Dedicated AI & Tech Wing"
                            width={40}
                            height={40}
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <div className="leading-tight">
                        <span className="block font-black text-sm sm:text-base tracking-tight text-slate-900 dark:text-white group-hover:text-[#FF5C00] transition-colors">
                            A Generative Slice
                        </span>
                        <span className="hidden sm:block text-[10px] font-bold uppercase tracking-widest text-slate-500 dark:text-white/50">
                            Dedicated AI &amp; Tech Wing · Chennai
                        </span>
                    </div>
                </Link>

                {/* Always-visible Desktop Navigation */}
                <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-1">
                    {PRIMARY_LINKS.map((link) => {
                        const active = isLinkActive(link.path);
                        return (
                            <Link
                                key={link.name}
                                to={link.path}
                                aria-current={active ? 'page' : undefined}
                                className={`px-3.5 py-2 rounded-xl text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5C00] ${
                                    active
                                        ? 'text-[#EA580C] dark:text-orange-400 bg-orange-500/10'
                                        : 'text-slate-700 dark:text-white/75 hover:text-[#EA580C] dark:hover:text-orange-400 hover:bg-orange-500/5'
                                }`}
                            >
                                {link.name}
                            </Link>
                        );
                    })}
                </nav>

                {/* Desktop Right Actions */}
                <div className="flex items-center gap-2 sm:gap-3">
                    <button
                        type="button"
                        onClick={toggleTheme}
                        className="p-2.5 rounded-xl border border-slate-200/80 dark:border-white/10 text-slate-700 dark:text-white/75 hover:border-[#FF5C00]/50 hover:text-[#EA580C] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5C00]"
                        aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                    >
                        {isDark ? <Sun className="w-4 h-4" aria-hidden="true" /> : <Moon className="w-4 h-4" aria-hidden="true" />}
                    </button>

                    <Link
                        to="/contact/"
                        className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm font-bold shadow-md shadow-orange-500/20 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#EA580C]"
                    >
                        Book Free AI Audit
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>

                    <button
                        type="button"
                        onClick={() => setMobileOpen((prev) => !prev)}
                        aria-expanded={mobileOpen}
                        aria-controls="mobile-nav-drawer"
                        aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                        className="lg:hidden p-2.5 rounded-xl border border-slate-200 dark:border-white/15 text-slate-800 dark:text-white hover:border-[#FF5C00] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5C00]"
                    >
                        {mobileOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
                    </button>
                </div>
            </div>

            {/* Responsive Mobile Navigation Drawer */}
            {mobileOpen && (
                <nav
                    id="mobile-nav-drawer"
                    aria-label="Mobile navigation"
                    className="lg:hidden bg-white dark:bg-[#0f0f0f] border-b border-slate-200 dark:border-white/10 px-4 pt-3 pb-6 shadow-xl"
                >
                    <ul className="space-y-1">
                        {PRIMARY_LINKS.map((link) => {
                            const active = isLinkActive(link.path);
                            return (
                                <li key={link.name}>
                                    <Link
                                        to={link.path}
                                        aria-current={active ? 'page' : undefined}
                                        onClick={() => setMobileOpen(false)}
                                        className={`block px-4 py-3 rounded-xl text-sm font-bold transition-colors ${
                                            active
                                                ? 'text-[#EA580C] bg-orange-500/10'
                                                : 'text-slate-800 dark:text-white/80 hover:bg-slate-100 dark:hover:bg-white/5'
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
                                className="block px-4 py-3 rounded-xl text-sm font-semibold text-slate-600 dark:text-white/60 hover:bg-slate-100 dark:hover:bg-white/5"
                            >
                                In-House Slice Engines
                            </Link>
                        </li>
                    </ul>
                    <div className="mt-4 pt-4 border-t border-slate-200 dark:border-white/10">
                        <Link
                            to="/contact/"
                            onClick={() => setMobileOpen(false)}
                            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm font-bold shadow-md"
                        >
                            Book Free Business AI Audit
                            <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </Link>
                    </div>
                </nav>
            )}
        </header>
    );
};
