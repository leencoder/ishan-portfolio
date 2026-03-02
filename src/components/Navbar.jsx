import React, { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { FiSun, FiMoon, FiMenu, FiX } from 'react-icons/fi';

const Navbar = ({ theme, toggleTheme }) => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'About', to: 'about' },
        { name: 'Expertise', to: 'expertise' },
        { name: 'Case Studies', to: 'case-studies' },
        { name: 'Tools', to: 'tools' },
    ];

    return (
        <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'glass py-3' : 'bg-transparent py-5'}`}>
            <div className="container mx-auto px-6 max-w-6xl flex justify-between items-center">
                {/* Logo */}
                <div className="flex items-center gap-2 cursor-pointer text-2xl font-bold tracking-tighter">
                    <span className="text-[var(--accent)]">I</span>L
                    <span className="text-sm font-normal text-[var(--text-secondary)] ml-2 hidden sm:inline-block">SEO Head</span>
                </div>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.to}
                            to={link.to}
                            smooth={true}
                            duration={500}
                            className="text-[var(--text-primary)] hover:text-[var(--accent)] font-medium text-sm cursor-pointer transition-colors"
                        >
                            {link.name}
                        </Link>
                    ))}

                    <button
                        onClick={toggleTheme}
                        className="p-2 rounded-full bg-[var(--bg-secondary)] text-[var(--text-primary)] hover:bg-[var(--border)] transition-colors"
                        aria-label="Toggle Theme"
                    >
                        {theme === 'dark' ? <FiSun size={18} /> : <FiMoon size={18} />}
                    </button>

                    <Link
                        to="contact"
                        smooth={true}
                        duration={500}
                        className="px-5 py-2 bg-[var(--accent)] text-white text-sm font-medium rounded-full hover:opacity-90 transition cursor-pointer"
                    >
                        Let's Talk
                    </Link>
                </nav>

                {/* Mobile Toggle */}
                <div className="md:hidden flex items-center gap-4">
                    <button
                        onClick={toggleTheme}
                        className="p-2 rounded-full bg-[var(--bg-secondary)] text-[var(--text-primary)]"
                    >
                        {theme === 'dark' ? <FiSun size={18} /> : <FiMoon size={18} />}
                    </button>
                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="text-[var(--text-primary)] p-2"
                    >
                        {mobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div className="md:hidden glass absolute top-full left-0 w-full border-t border-[var(--border)] py-4 px-6 flex flex-col gap-4 shadow-xl">
                    {navLinks.map((link) => (
                        <Link
                            key={link.to}
                            to={link.to}
                            smooth={true}
                            duration={500}
                            onClick={() => setMobileMenuOpen(false)}
                            className="text-[var(--text-primary)] font-medium text-lg py-2 border-b border-[var(--border)]"
                        >
                            {link.name}
                        </Link>
                    ))}
                    <Link
                        to="contact"
                        smooth={true}
                        duration={500}
                        onClick={() => setMobileMenuOpen(false)}
                        className="mt-4 text-center px-5 py-3 bg-[var(--accent)] text-white font-medium rounded-full"
                    >
                        Let's Talk
                    </Link>
                </div>
            )}
        </header>
    );
};

export default Navbar;
