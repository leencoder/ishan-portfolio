import React from 'react';
import { motion } from 'framer-motion';

const Tools = () => {
    const tools = [
        { name: 'Ahrefs', color: 'text-orange-500' },
        { name: 'SEMrush', color: 'text-orange-400' },
        { name: 'Google Analytics 4', color: 'text-amber-500' },
        { name: 'Google Search Console', color: 'text-blue-500' },
        { name: 'Screaming Frog', color: 'text-green-600' },
        { name: 'Looker Studio', color: 'text-blue-400' },
        { name: 'Surfer SEO', color: 'text-violet-500' },
        { name: 'Clearscope', color: 'text-indigo-400' },
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, scale: 0.8 },
        visible: { opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 100 } }
    };

    return (
        <section id="tools" className="py-24 w-full">
            <div className="container mx-auto px-6 max-w-5xl">
                <div className="text-center max-w-2xl mx-auto mb-12">
                    <h2 className="text-sm font-bold tracking-widest text-[var(--accent)] uppercase mb-2">My Stack</h2>
                    <h3 className="text-3xl font-bold tracking-tight">
                        Tools & Platforms
                    </h3>
                </div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="flex flex-wrap justify-center gap-4 m-auto max-w-4xl"
                >
                    {tools.map((tool, idx) => (
                        <motion.div
                            key={idx}
                            variants={itemVariants}
                            className="px-6 py-4 glass rounded-2xl border border-[var(--border)] hover:border-[var(--accent)] transition-colors hover:shadow-md cursor-default group"
                        >
                            <span className={`font-bold text-lg tracking-tight ${tool.color} group-hover:opacity-100 dark:opacity-90 transition-opacity`}>
                                {tool.name}
                            </span>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Tools;
