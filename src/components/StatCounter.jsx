import React, { useEffect, useState } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const StatCounter = ({ end, duration = 2, suffix = '', title }) => {
    const [count, setCount] = useState(0);
    const { ref, inView } = useInView({ threshold: 0.5, triggerOnce: true });

    useEffect(() => {
        let start = 0;
        const increment = end / (duration * 60);

        if (inView) {
            const timer = setInterval(() => {
                start += increment;
                if (start >= end) {
                    clearInterval(timer);
                    setCount(end);
                } else {
                    setCount(Math.ceil(start));
                }
            }, 1000 / 60);
            return () => clearInterval(timer);
        }
    }, [inView, end, duration]);

    return (
        <div ref={ref} className="flex flex-col items-center justify-center p-4">
            <div className="text-4xl md:text-5xl font-bold text-[var(--text-primary)] mb-2 flex items-center">
                {count}
                <span className="text-[var(--accent)]">{suffix}</span>
            </div>
            <div className="text-sm md:text-base text-[var(--text-secondary)] font-medium text-center">
                {title}
            </div>
        </div>
    );
};

export default StatCounter;
