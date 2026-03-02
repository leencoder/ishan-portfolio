import React from 'react';
import { motion } from 'framer-motion';
import { FiStar } from 'react-icons/fi';

const Testimonials = () => {
    const testimonials = [
        {
            name: "Sarah Jenkins",
            title: "CMO, TechFlow SaaS",
            text: "Ishan completely transformed our organic pipeline. His technical depth combined with a revenue-first approach to content strategy resulted in a 3x increase in qualified leads within 6 months. He doesn't just chase vanity metrics; he brings business results."
        },
        {
            name: "David Chen",
            title: "Founder, Peak Retail",
            text: "After we suffered a massive drop from a core update, Ishan diagnosed and fixed canonical and faceted navigation issues that multiple agencies missed. Traffic recovered in weeks, and we're now at all-time highs."
        },
        {
            name: "Emma Roberts",
            title: "VP of Marketing, HealthCare Plus",
            text: "Working with Ishan gave us a massive competitive edge. His ability to build authoritative backlinks at scale and structure our site architecture is unparalleled. A true SEO mastermind."
        }
    ];

    return (
        <section id="testimonials" className="py-24 w-full bg-[var(--bg-secondary)] border-y border-[var(--border)] overflow-hidden">
            <div className="container mx-auto px-6 max-w-6xl">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-sm font-bold tracking-widest text-[var(--accent)] uppercase mb-2">Testimonials</h2>
                    <h3 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
                        Trusted by Industry Leaders
                    </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((test, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: idx * 0.2 }}
                            viewport={{ once: true, margin: "-50px" }}
                            className="glass p-8 rounded-3xl border border-[var(--border)] relative"
                        >
                            <div className="flex text-amber-500 mb-6 gap-1">
                                <FiStar className="fill-current" />
                                <FiStar className="fill-current" />
                                <FiStar className="fill-current" />
                                <FiStar className="fill-current" />
                                <FiStar className="fill-current" />
                            </div>
                            <p className="text-[var(--text-secondary)] italic mb-8 leading-relaxed relative z-10">
                                "{test.text}"
                            </p>
                            <div className="mt-auto">
                                <h5 className="font-bold text-[var(--text-primary)]">{test.name}</h5>
                                <p className="text-sm text-[var(--text-secondary)]">{test.title}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
