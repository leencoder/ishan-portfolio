import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import StatCounter from '../components/StatCounter';

const Hero = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.2, delayChildren: 0.3 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 50 } }
    };

    return (
        <section id="hero" className="relative min-h-screen w-full flex flex-col justify-center items-center pt-20 pb-10 overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-[128px] opacity-20 dark:opacity-10 animate-blob"></div>
            <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-[128px] opacity-20 dark:opacity-10 animate-blob animation-delay-2000"></div>

            <div className="container mx-auto px-6 max-w-5xl z-10">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="text-center"
                >
                    <motion.div variants={itemVariants} className="inline-block mb-4 px-4 py-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-secondary)] text-sm font-medium text-[var(--text-secondary)]">
                        <span className="w-2 h-2 inline-block rounded-full bg-green-500 mr-2 animate-pulse"></span>
                        Available for Global Projects
                    </motion.div>

                    <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight mb-6 leading-tight">
                        Ishan <span className="text-gradient">Lath</span>
                    </motion.h1>

                    <motion.p variants={itemVariants} className="text-xl md:text-2xl text-[var(--text-secondary)] max-w-3xl mx-auto mb-10 font-medium leading-relaxed">
                        Data-driven <span className="text-[var(--text-primary)]">SEO Head</span> & Organic Growth Strategist delivering
                        scalable pipeline and revenue for enterprise brands.
                    </motion.p>

                    <motion.div variants={itemVariants} className="flex flex-col sm:flex-row justify-center gap-4 mb-16">
                        <Link
                            to="case-studies"
                            smooth={true}
                            duration={500}
                            className="px-8 py-4 bg-[var(--accent)] text-white rounded-full font-semibold hover:bg-blue-700 transition shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:shadow-[0_0_30px_rgba(37,99,235,0.6)] cursor-pointer"
                        >
                            View Case Studies
                        </Link>
                        <Link
                            to="contact"
                            smooth={true}
                            duration={500}
                            className="px-8 py-4 bg-transparent border-2 border-[var(--border)] text-[var(--text-primary)] rounded-full font-semibold hover:bg-[var(--bg-secondary)] transition cursor-pointer"
                        >
                            Book a Consultation
                        </Link>
                    </motion.div>

                    <motion.div variants={itemVariants} className="glass rounded-3xl p-8 max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-[var(--border)]">
                        <StatCounter end={10} suffix="+" title="Years Experience" />
                        <StatCounter end={320} suffix="%" title="Max Traffic Growth" />
                        <StatCounter end={500} suffix="+" title="Page 1 Keywords" />
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
