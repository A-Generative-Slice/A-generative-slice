import { Hero } from '../components/Hero';
import { HowItWorks } from '../components/HowItWorks';
import { TechStack } from '../components/TechStack';
import { HomeDepth } from '../components/HomeDepth';
import { FAQSection } from '../components/FAQSection';

export const HomePage = () => {
    return (
        <div>
            <Hero />
            <HowItWorks />
            <TechStack />
            <HomeDepth />
            <FAQSection />
        </div>
    );
};
