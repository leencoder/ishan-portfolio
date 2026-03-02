import React from 'react';
import { motion } from 'framer-motion';
import { FiTrendingUp, FiBriefcase, FiTarget, FiGlobe } from 'react-icons/fi';

const About = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.2 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
    };

    const industries = [
        { icon: <FiGlobe size={24} />, name: "B2B SaaS" },
        { icon: <FiTrendingUp size={24} />, name: "E-Commerce" },
        { icon: <FiTarget size={24} />, name: "FinTech" },
        { icon: <FiBriefcase size={24} />, name: "Enterprise Tech" }
    ];

    const experience = [
        {
            role: "SEO Head",
            company: "Finvasia Group",
            period: "2023 - Present",
            description: "Led a team of 15+ SEO specialists. Scaled organic traffic by 320% for flagship clients. Developed automated technical auditing frameworks."
        },
        {
            role: "SEO Lead",
            company: "Webomaze Technologies",
            period: "2020 - 2023",
            description: "Managed enterprise SEO campaigns. Achieved 7-figure revenue growth through targeted content strategy and CRO implementation."
        },
        {
            role: "SEO Analyst",
            company: "T Motions",
            period: "2019 - 2020",
            description: "Developed and executed SEO campaigns for SaaS clients, focusing on technical site health and strategic content gap analysis."
        },
        {
            role: "SEO Specialist",
            company: "Adreno Technologies",
            period: "2015 - 2019",
            description: "Executed comprehensive on-page optimizations, managed and built high-quality, authoritative backlinks, and conducted deep technical SEO audits."
        }
    ];

    return (
        <section id="about" className="py-24 w-full bg-[var(--bg-primary)] overflow-hidden">
            <div className="container mx-auto px-6 max-w-6xl">

                <div className="mb-20">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        variants={containerVariants}
                        className="grid grid-cols-1 lg:grid-cols-12 gap-12"
                    >
                        {/* Title Column */}
                        <motion.div variants={itemVariants} className="lg:col-span-4">
                            <h2 className="text-sm font-bold tracking-widest text-[var(--accent)] uppercase mb-4 flex items-center gap-4">
                                <span className="w-8 h-px bg-[var(--accent)]"></span> About Me
                            </h2>
                            <h3 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 leading-tight">
                                Translating Search Data into Revenue.
                            </h3>
                        </motion.div>

                        {/* Content & Industries Column */}
                        <motion.div variants={itemVariants} className="lg:col-span-8 flex flex-col gap-8">
                            <div className="text-lg text-[var(--text-secondary)] leading-relaxed space-y-6 max-w-2xl">
                                <p>
                                    I am an SEO Head with a passion for driving scalable organic growth. Over the past decade, I've partnered with ambitious startups and global enterprises to dominate search engine results.
                                </p>
                                <p>
                                    My approach blends deep technical SEO expertise with data-driven content strategies. I don't just chase rankings; I focus on capturing high-intent search traffic that directly translates to pipeline and revenue growth.
                                </p>
                            </div>

                            <div className="pt-4 mt-4 border-t border-[var(--border)] max-w-2xl">
                                <h4 className="font-semibold text-[var(--text-primary)] mb-6 text-sm uppercase tracking-wider">Industries I've Mastered</h4>
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                    {industries.map((ind, idx) => (
                                        <div key={idx} className="flex flex-col items-center justify-center p-6 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border)] hover:border-[var(--accent)] hover:shadow-lg transition-all duration-300 group cursor-default">
                                            <div className="text-[var(--text-secondary)] group-hover:text-[var(--accent)] transition-colors mb-4">
                                                {ind.icon}
                                            </div>
                                            <span className="font-semibold text-xs text-center text-[var(--text-primary)]">{ind.name}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>

                {/* Career Journey Modern Grid */}
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={containerVariants}
                    className="mt-24 relative"
                >
                    <motion.div variants={itemVariants} className="flex justify-between items-end border-b border-[var(--border)] pb-6 mb-12">
                        <h4 className="text-2xl font-bold flex items-center gap-3">
                            <span className="p-3 rounded-xl bg-[var(--bg-secondary)] text-[var(--accent)]">
                                <FiBriefcase size={20} />
                            </span>
                            Career Journey
                        </h4>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {experience.map((exp, idx) => (
                            <motion.div
                                key={idx}
                                variants={itemVariants}
                                className="flex flex-col p-8 rounded-[2rem] bg-gradient-to-b from-[var(--bg-secondary)] to-[var(--bg-primary)] border border-[var(--border)] hover:border-[var(--accent)] group transition-all duration-500 hover:-translate-y-2 relative overflow-hidden"
                            >
                                {/* Decorative subtle glow */}
                                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 dark:bg-blue-500/5 rounded-full blur-[40px] -mr-10 -mt-10 transition-all duration-500 group-hover:bg-blue-500/20"></div>

                                <div className="mb-8 relative z-10">
                                    <span className="inline-block px-4 py-1.5 rounded-full bg-[var(--bg-primary)] border border-[var(--border)] text-xs font-bold text-[var(--accent)] uppercase tracking-wider mb-4">
                                        {exp.period}
                                    </span>
                                    <h5 className="font-bold text-2xl text-[var(--text-primary)] mb-2 mt-2">{exp.role}</h5>
                                    <div className="text-[var(--text-secondary)] font-medium text-sm flex items-center gap-2">
                                        <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]"></div>
                                        {exp.company}
                                    </div>
                                </div>
                                <p className="text-[var(--text-secondary)] leading-relaxed mt-auto relative z-10 text-sm">
                                    {exp.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
