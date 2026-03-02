import React from 'react';
import { motion } from 'framer-motion';
import { FiClock, FiArrowRight } from 'react-icons/fi';

const Insights = () => {
    const posts = [
        {
            category: "Technical SEO",
            title: "How to Actually Fix Faceted Navigation in 2024",
            excerpt: "Stop relying on robots.txt. Here's exactly how to handle crawl budget blockades using canonicals and parameter handling.",
            readTime: "6 min read",
            date: "Oct 12",
            image: "linear-gradient(135deg, #3b82f6 0%, #2dd4bf 100%)"
        },
        {
            category: "Content Strategy",
            title: "Building Programmatic SEO Engines That Don't Get Penalized",
            excerpt: "Scaling local or template-driven pages while maintaining high E-E-A-T standards.",
            readTime: "8 min read",
            date: "Sep 28",
            image: "linear-gradient(135deg, #8b5cf6 0%, #f43f5e 100%)"
        },
        {
            category: "Analytics",
            title: "GA4 Custom Event Tracking for Content ROI",
            excerpt: "Measure actual pipeline value from blog posts instead of just tracking pageviews and bounce rates.",
            readTime: "5 min read",
            date: "Sep 15",
            image: "linear-gradient(135deg, #f59e0b 0%, #ef4444 100%)"
        }
    ];

    return (
        <section id="insights" className="py-24 w-full">
            <div className="container mx-auto px-6 max-w-6xl">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                    <div className="max-w-xl">
                        <h2 className="text-sm font-bold tracking-widest text-[var(--accent)] uppercase mb-2">Thoughts & Strategies</h2>
                        <h3 className="text-3xl md:text-4xl font-bold tracking-tight">
                            Latest Insights
                        </h3>
                    </div>
                    <button className="text-[var(--accent)] font-semibold flex items-center gap-2 hover:gap-3 transition-all">
                        View All Posts <FiArrowRight />
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {posts.map((post, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: idx * 0.1 }}
                            viewport={{ once: true, margin: "-50px" }}
                            className="group cursor-pointer flex flex-col h-full"
                        >
                            <div
                                className="w-full h-48 rounded-3xl mb-6 shadow-md transition-transform duration-500 group-hover:scale-[1.02]"
                                style={{ background: post.image }}
                            ></div>
                            <div className="flex items-center gap-4 text-xs font-semibold text-[var(--text-secondary)] mb-3 uppercase tracking-wider">
                                <span className="text-[var(--accent)]">{post.category}</span>
                                <span className="flex items-center gap-1"><FiClock /> {post.readTime}</span>
                            </div>
                            <h4 className="text-xl font-bold mb-3 group-hover:text-[var(--accent)] transition-colors line-clamp-2">
                                {post.title}
                            </h4>
                            <p className="text-[var(--text-secondary)] text-sm mb-4 line-clamp-3 flex-1">
                                {post.excerpt}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Insights;
