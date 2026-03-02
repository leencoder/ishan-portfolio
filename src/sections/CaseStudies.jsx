import React from 'react';
import { motion } from 'framer-motion';
import { FiArrowRight, FiTrendingUp, FiDollarSign, FiSearch } from 'react-icons/fi';

const CaseStudies = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.2 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
    };

    const studies = [
        {
            client: "Enterprise SaaS Platform",
            category: "B2B Tech",
            title: "Scaling Organic Traffic by 320% in 12 Months",
            description: "Implemented a programmatic SEO strategy and comprehensive content gap analysis for an enterprise HR platform.",
            metrics: [
                { label: "Traffic Growth", value: "+320%", icon: <FiTrendingUp /> },
                { label: "New Pipeline", value: "$1.2M", icon: <FiDollarSign /> },
            ],
            color: "from-blue-600 to-cyan-500"
        },
        {
            client: "Global E-Commerce Brand",
            category: "Retail",
            title: "Recovering from a Core Update Drop",
            description: "Conducted a massive technical audit solving faceted navigation issues and thin content, restoring and surpassing previous peak traffic.",
            metrics: [
                { label: "Revenue Recovered", value: "7-Figure", icon: <FiDollarSign /> },
                { label: "Keywords on Pg 1", value: "500+", icon: <FiSearch /> },
            ],
            color: "from-purple-600 to-indigo-500"
        }
    ];

    return (
        <section id="case-studies" className="py-24 w-full bg-[var(--bg-secondary)] border-y border-[var(--border)] relative overflow-hidden">
            {/* Abstract Background Element */}
            <div className="absolute top-0 right-[-10%] w-[500px] h-[500px] bg-indigo-500/10 dark:bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none"></div>

            <div className="container mx-auto px-6 max-w-6xl relative z-10">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-sm font-bold tracking-widest text-[var(--accent)] uppercase mb-2">Case Studies</h2>
                    <h3 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
                        Proven Results & ROI
                    </h3>
                    <p className="text-[var(--text-secondary)]">
                        Explore how I've transformed search visibility into measurable business growth through advanced SEO strategies.
                    </p>
                </div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-8"
                >
                    {studies.map((study, idx) => (
                        <motion.div
                            key={idx}
                            variants={itemVariants}
                            className="glass rounded-3xl overflow-hidden group hover:shadow-2xl transition-all duration-300 border border-[var(--border)] flex flex-col"
                        >
                            <div className={`h-3 w-full bg-gradient-to-r ${study.color}`}></div>
                            <div className="p-8 flex-1 flex flex-col">
                                <div className="flex justify-between items-start mb-4">
                                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-[var(--bg-primary)] border border-[var(--border)] text-[var(--text-secondary)] uppercase tracking-wider">
                                        {study.category}
                                    </span>
                                </div>

                                <h4 className="text-2xl font-bold mb-3 group-hover:text-[var(--accent)] transition-colors">
                                    {study.title}
                                </h4>

                                <p className="text-[var(--text-secondary)] text-sm mb-8 flex-1">
                                    {study.description}
                                </p>

                                <div className="grid grid-cols-2 gap-4 mb-8">
                                    {study.metrics.map((metric, i) => (
                                        <div key={i} className="bg-[var(--bg-primary)] p-4 rounded-2xl border border-[var(--border)] border-dashed">
                                            <div className="text-[var(--accent)] mb-2">{metric.icon}</div>
                                            <div className="text-2xl font-black text-[var(--text-primary)] mb-1">{metric.value}</div>
                                            <div className="text-xs text-[var(--text-secondary)] font-medium uppercase">{metric.label}</div>
                                        </div>
                                    ))}
                                </div>

                                <button className="flex items-center gap-2 text-sm font-bold text-[var(--accent)] mt-auto hover:gap-3 transition-all duration-300 w-fit">
                                    Read Full Study <FiArrowRight />
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default CaseStudies;
