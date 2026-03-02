import React from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiMapPin, FiCalendar } from 'react-icons/fi';

const Contact = () => {
    return (
        <section id="contact" className="py-24 w-full bg-[var(--bg-secondary)] border-t border-[var(--border)] relative overflow-hidden">
            {/* Abstract Background Element */}
            <div className="absolute bottom-0 left-[-10%] w-[500px] h-[500px] bg-blue-500/10 dark:bg-blue-500/5 rounded-full blur-[100px] pointer-events-none"></div>

            <div className="container mx-auto px-6 max-w-5xl relative z-10">
                <div className="glass rounded-[40px] p-8 md:p-16 border border-[var(--border)] relative overflow-hidden">

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                        <div className="space-y-8">
                            <div>
                                <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
                                    Ready to scale your <span className="text-gradient">organic traffic?</span>
                                </h2>
                                <p className="text-[var(--text-secondary)] text-lg">
                                    Let's discuss how we can build a resilient, high-converting SEO strategy for your business.
                                </p>
                            </div>

                            <div className="space-y-6">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-full bg-[var(--bg-primary)] border border-[var(--border)] shadow-sm flex items-center justify-center text-[var(--accent)] text-xl">
                                        <FiMail />
                                    </div>
                                    <div>
                                        <h5 className="font-semibold text-sm text-[var(--text-secondary)]">Email Me</h5>
                                        <p className="font-bold text-lg">ishanlathofficial@gmail.com</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-full bg-[var(--bg-primary)] border border-[var(--border)] shadow-sm flex items-center justify-center text-[var(--accent)] text-xl">
                                        <FiCalendar />
                                    </div>
                                    <div>
                                        <h5 className="font-semibold text-sm text-[var(--text-secondary)]">Consultation</h5>
                                        <p className="font-bold text-lg cursor-pointer hover:text-[var(--accent)] underline decoration-[var(--border)] underline-offset-4">Book a Discovery Call</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-full bg-[var(--bg-primary)] border border-[var(--border)] shadow-sm flex items-center justify-center text-[var(--accent)] text-xl">
                                        <FiMapPin />
                                    </div>
                                    <div>
                                        <h5 className="font-semibold text-sm text-[var(--text-secondary)]">Location</h5>
                                        <p className="font-bold text-lg">Available Globally / Remote</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5 }}
                            viewport={{ once: true }}
                            className="bg-[var(--bg-primary)] p-8 rounded-3xl border border-[var(--border)] shadow-xl"
                        >
                            <form className="space-y-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold ml-1">First Name</label>
                                        <input type="text" placeholder="John" className="w-full px-4 py-3 bg-[var(--bg-secondary)] border border-[var(--border)] rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--accent)] transition-all" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold ml-1">Last Name</label>
                                        <input type="text" placeholder="Doe" className="w-full px-4 py-3 bg-[var(--bg-secondary)] border border-[var(--border)] rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--accent)] transition-all" />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold ml-1">Work Email</label>
                                    <input type="email" placeholder="john@company.com" className="w-full px-4 py-3 bg-[var(--bg-secondary)] border border-[var(--border)] rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--accent)] transition-all" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold ml-1">How can I help you?</label>
                                    <textarea rows="4" placeholder="Tell me about your current SEO challenges..." className="w-full px-4 py-3 bg-[var(--bg-secondary)] border border-[var(--border)] rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--accent)] transition-all resize-none"></textarea>
                                </div>
                                <button type="button" className="w-full py-4 bg-[var(--accent)] text-white font-bold rounded-xl hover:bg-blue-700 transition shadow-lg mt-2">
                                    Send Message
                                </button>
                            </form>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
