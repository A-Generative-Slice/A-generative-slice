import { useEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Editorial GSAP ScrollTrigger choreography.
 * - Strictly opts in to motion only under `(prefers-reduced-motion: no-preference)`.
 * - Clears inline transform/opacity after reveal so DOM stays clean & accessible.
 * - Applies subtle scrubbed parallax ONLY on decorative media on large screens.
 */
export const useEditorialMotion = (scopeRef: RefObject<HTMLElement | null>) => {
    useEffect(() => {
        const container = scopeRef.current;
        if (!container) return;

        const mm = gsap.matchMedia();

        mm.add('(prefers-reduced-motion: no-preference)', () => {
            // Subtle upward editorial reveals for below-the-fold sections
            const revealEls = container.querySelectorAll<HTMLElement>('[data-reveal]');
            revealEls.forEach((el) => {
                const delay = Number(el.dataset.revealDelay || 0);
                gsap.from(el, {
                    opacity: 0,
                    y: 20,
                    duration: 0.72,
                    delay,
                    ease: 'power3.out',
                    clearProps: 'transform,opacity',
                    scrollTrigger: {
                        trigger: el,
                        start: 'top 90%',
                        once: true
                    }
                });
            });

            // Hairline rule draw-in animations
            const ruleEls = container.querySelectorAll<HTMLElement>('[data-rule-draw]');
            ruleEls.forEach((el) => {
                gsap.from(el, {
                    scaleX: 0,
                    transformOrigin: 'left center',
                    duration: 0.85,
                    ease: 'power3.out',
                    clearProps: 'transform',
                    scrollTrigger: {
                        trigger: el,
                        start: 'top 92%',
                        once: true
                    }
                });
            });
        });

        // Gentle depth parallax on desktop only (decorative visual figures, never body text)
        mm.add('(prefers-reduced-motion: no-preference) and (min-width: 1024px)', () => {
            const parallaxEls = container.querySelectorAll<HTMLElement>('[data-parallax]');
            parallaxEls.forEach((el) => {
                const shift = Number(el.dataset.parallax || -7);
                gsap.to(el, {
                    yPercent: shift,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: el.parentElement || el,
                        start: 'top bottom',
                        end: 'bottom top',
                        scrub: 0.65
                    }
                });
            });
        });

        return () => {
            mm.revert();
        };
    }, [scopeRef]);
};
