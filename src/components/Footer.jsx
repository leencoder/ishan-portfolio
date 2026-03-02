import React from 'react';
import { FiLinkedin, FiTwitter, FiMail, FiArrowUp } from 'react-icons/fi';
import { animateScroll as scroll } from 'react-scroll';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="w-full bg-[var(--bg-secondary)] border-t border-[var(--border)] py-12 pb-6 mt-20 relative">
            <div className="container mx-auto px-6 max-w-6xl">
                <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-8 border-b border-[var(--border)] pb-10">
                    <div className="flex flex-col items-center md:items-start max-w-sm text-center md:text-left">
                        <div className="text-2xl font-bold tracking-tighter mb-4">
                            <span className="text-[var(--accent)]">I</span>L
                            <span className="text-sm font-normal text-[var(--text-secondary)] ml-2">SEO Head</span>
                        </div>
                        <p className="text-[var(--text-secondary)] text-sm mb-6">
                            Driving organic growth and solving complex technical SEO challenges for global brands. Let's scale your traffic exponentially.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="p-2 rounded-full bg-[var(--bg-primary)] text-[var(--text-secondary)] hover:text-[var(--accent)] border border-[var(--border)] transition-colors">
                                <FiLinkedin size={18} />
                            </a>
                            <a href="#" className="p-2 rounded-full bg-[var(--bg-primary)] text-[var(--text-secondary)] hover:text-[var(--accent)] border border-[var(--border)] transition-colors">
                                <FiTwitter size={18} />
                            </a>
                            <a href="mailto:contact@example.com" className="p-2 rounded-full bg-[var(--bg-primary)] text-[var(--text-secondary)] hover:text-[var(--accent)] border border-[var(--border)] transition-colors">
                                <FiMail size={18} />
                            </a>
                        </div>
                    </div>

                    <div className="flex gap-16 text-sm">
                        <div className="flex flex-col gap-3">
                            <h4 className="font-semibold text-[var(--text-primary)] mb-2">Links</h4>
                            <a href="#about" className="text-[var(--text-secondary)] hover:text-[var(--accent)] transition">About</a>
                            <a href="#expertise" className="text-[var(--text-secondary)] hover:text-[var(--accent)] transition">Expertise</a>
                            <a href="#case-studies" className="text-[var(--text-secondary)] hover:text-[var(--accent)] transition">Case Studies</a>
                        </div>
                        <div className="flex flex-col gap-3">
                            <h4 className="font-semibold text-[var(--text-primary)] mb-2">Legal</h4>
                            <a href="#" className="text-[var(--text-secondary)] hover:text-[var(--accent)] transition">Privacy Policy</a>
                            <a href="#" className="text-[var(--text-secondary)] hover:text-[var(--accent)] transition">Terms of Service</a>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col md:flex-row justify-between items-center mt-6 text-xs text-[var(--text-secondary)]">
                    <p>&copy; {currentYear} Ishan Lath. All Rights Reserved.</p>
                    <button
                        onClick={() => scroll.scrollToTop()}
                        className="mt-4 md:mt-0 flex items-center gap-2 hover:text-[var(--accent)] transition"
                    >
                        Back to top <FiArrowUp size={14} />
                    </button>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
