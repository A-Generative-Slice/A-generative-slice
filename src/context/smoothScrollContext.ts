import { createContext, useContext } from 'react';

export interface SmoothScrollContextValue {
    scrollTo: (target: string | number | HTMLElement, options?: { offset?: number; immediate?: boolean }) => void;
}

export const SmoothScrollContext = createContext<SmoothScrollContextValue>({
    scrollTo: (target) => {
        if (typeof target === 'number') {
            window.scrollTo({ top: target });
        } else if (typeof target === 'string') {
            const el = document.querySelector(target);
            el?.scrollIntoView({ behavior: 'smooth' });
        } else {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    }
});

export const useSmoothScroll = () => useContext(SmoothScrollContext);
