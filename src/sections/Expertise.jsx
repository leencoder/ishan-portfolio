import React from 'react';
import { motion } from 'framer-motion';
import { FiCode, FiFileText, FiLink, FiPieChart, FiTrendingUp, FiSearch } from 'react-icons/fi';

const Expertise = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
    };

    const skills = [
        {
            title: "Technical SEO",
            description: "Site architecture, crawl optimization, JavaScript SEO, Core Web Vitals, and complex technical audits.",
            icon: <FiCode size={28} className="text-blue-500" />
        },
        {
            title: "Content Strategy",
            description: "Data-driven topic clusters, keyword gap analysis, and content life-cycle management.",
            icon: <FiFileText size={28} className="text-indigo-500" />
        },
        {
            title: "Off-Page & PR",
            description: "High-authority link building, digital PR campaigns, and toxic backlink auditing.",
            icon: <FiLink size={28} className="text-purple-500" />
        },
        {
            title: "On-Page Optimization",
            description: "Entity optimization, internal linking strategies, schema markup, and metadata tuning.",
            icon: <FiSearch size={28} className="text-emerald-500" />
        },
        {
            title: "Data Analytics",
            description: "GA4, GSC, Looker Studio dashboards, custom event tracking, and ROI attribution.",
            icon: <FiPieChart size={28} className="text-orange-500" />
        },
        {
            title: "Conversion Rate (CRO)",
            description: "A/B testing, user journey analysis, and turning organic traffic into qualified leads.",
            icon: <FiTrendingUp size={28} className="text-rose-500" />
        }
    ];

    return (
        <section id="expertise" className="py-24 w-full">
            <div className="container mx-auto px-6 max-w-5xl">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-sm font-bold tracking-widest text-[var(--accent)] uppercase mb-2">Core Expertise</h2>
                    <h3 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
                        Mastering the Complete Search Ecosystem
                    </h3>
                    <p className="text-[var(--text-secondary)]">
                        A holistic approach to SEO that combines technical perfection, authoritative content, and measurable conversion goals.
                    </p>
                </div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                    {skills.map((skill, index) => (
                        <motion.div
                            key={index}
                            variants={itemVariants}
                            className="glass p-8 rounded-3xl hover:-translate-y-2 transition-transform duration-300 group"
                        >
                            <div className="w-14 h-14 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border)] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                {skill.icon}
                            </div>
                            <h4 className="text-xl font-bold mb-3">{skill.title}</h4>
                            <p className="text-[var(--text-secondary)] leading-relaxed text-sm">
                                {skill.description}
                            </p>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Expertise;
