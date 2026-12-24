import { useEffect, useRef, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SmoothScrollContext, type SmoothScrollContextValue } from '../context/smoothScrollContext';

gsap.registerPlugin(ScrollTrigger);

export const SmoothScrollProvider = ({ children }: { children: ReactNode }) => {
    const lenisRef = useRef<Lenis | null>(null);
    const progressBarRef = useRef<HTMLDivElement | null>(null);
    const location = useLocation();

    useEffect(() => {
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        const updateProgress = (progress: number) => {
            if (progressBarRef.current) {
                progressBarRef.current.style.transform = `scaleX(${Math.min(Math.max(progress, 0), 1)})`;
            }
        };

        if (prefersReducedMotion) {
            const onNativeScroll = () => {
                const max = document.documentElement.scrollHeight - window.innerHeight;
                updateProgress(max > 0 ? window.scrollY / max : 0);
            };
            window.addEventListener('scroll', onNativeScroll, { passive: true });
            onNativeScroll();
            return () => window.removeEventListener('scroll', onNativeScroll);
        }

        const lenis = new Lenis({
            lerp: 0.085,
            smoothWheel: true,
            anchors: { offset: -76 }
        });
        lenisRef.current = lenis;

        lenis.on('scroll', (instance: Lenis) => {
            ScrollTrigger.update();
            updateProgress(instance.progress);
        });

        const raf = (time: number) => {
            lenis.raf(time * 1000);
        };

        gsap.ticker.add(raf);
        gsap.ticker.lagSmoothing(0);

        return () => {
            gsap.ticker.remove(raf);
            lenis.destroy();
            lenisRef.current = null;
        };
    }, []);

    // Reset scroll position and refresh GSAP triggers cleanly on route navigation
    useEffect(() => {
        if (lenisRef.current) {
            lenisRef.current.scrollTo(0, { immediate: true });
        } else {
            window.scrollTo(0, 0);
        }
        const timer = window.setTimeout(() => {
            ScrollTrigger.refresh();
        }, 120);
        return () => window.clearTimeout(timer);
    }, [location.pathname]);

    const scrollTo: SmoothScrollContextValue['scrollTo'] = (target, options) => {
        if (lenisRef.current) {
            lenisRef.current.scrollTo(target, {
                offset: options?.offset ?? -76,
                immediate: options?.immediate ?? false
            });
            return;
        }
        if (typeof target === 'number') {
            window.scrollTo({ top: target, behavior: options?.immediate ? 'auto' : 'smooth' });
        } else if (typeof target === 'string') {
            const el = document.querySelector(target);
            el?.scrollIntoView({ behavior: options?.immediate ? 'auto' : 'smooth' });
        } else {
            target.scrollIntoView({ behavior: options?.immediate ? 'auto' : 'smooth' });
        }
    };

    return (
        <SmoothScrollContext.Provider value={{ scrollTo }}>
            {/* 1.5px editorial scroll progress hairline */}
            <div
                aria-hidden="true"
                className="fixed top-0 left-0 right-0 h-[2px] z-[60] pointer-events-none bg-transparent"
            >
                <div
                    ref={progressBarRef}
                    className="h-full w-full origin-left bg-[#E84D00] dark:bg-[#FF5C00] will-change-transform"
                    style={{ transform: 'scaleX(0)' }}
                />
            </div>
            {children}
        </SmoothScrollContext.Provider>
    );
};
