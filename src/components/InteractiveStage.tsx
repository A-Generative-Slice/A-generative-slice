import { useRef, type ReactNode } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

interface InteractiveStageProps {
    children: ReactNode;
    className?: string;
}

/**
 * Mouse-reactive 3D stage wrapper: gently tilts on desktop pointer movement
 * using spring physics and stays completely rock-steady on touch devices.
 */
export const InteractiveStage = ({ children, className = '' }: InteractiveStageProps) => {
    const ref = useRef<HTMLDivElement | null>(null);
    const rawX = useMotionValue(0);
    const rawY = useMotionValue(0);

    const springConfig = { stiffness: 160, damping: 20, mass: 0.6 };
    const x = useSpring(rawX, springConfig);
    const y = useSpring(rawY, springConfig);

    const rotateY = useTransform(x, [-0.5, 0.5], [-6, 6]);
    const rotateX = useTransform(y, [-0.5, 0.5], [5, -5]);

    const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
        if (e.pointerType !== 'mouse' || !ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        rawX.set((e.clientX - rect.left) / rect.width - 0.5);
        rawY.set((e.clientY - rect.top) / rect.height - 0.5);
    };

    const handlePointerLeave = () => {
        rawX.set(0);
        rawY.set(0);
    };

    return (
        <div
            ref={ref}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            style={{ perspective: 1100 }}
            className={className}
        >
            <motion.div
                style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
                className="w-full h-full"
            >
                {children}
            </motion.div>
        </div>
    );
};
