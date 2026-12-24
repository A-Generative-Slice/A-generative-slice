import { useMemo } from 'react';
import { Hero } from '../components/Hero';
import { AiWingShowcase } from '../components/AiWingShowcase';
import { HOME_FAQS } from '../data/aiWingData';
import { useJsonLd, faqPage } from '../utils/seo';

export const HomePage = () => {
    const homeFaqSchema = useMemo(() => faqPage(HOME_FAQS), []);
    useJsonLd('home-faq', homeFaqSchema);

    return (
        <div>
            <Hero />
            <AiWingShowcase />
        </div>
    );
};
