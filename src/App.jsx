import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './sections/Hero';
import About from './sections/About';
import Expertise from './sections/Expertise';
import CaseStudies from './sections/CaseStudies';
import Tools from './sections/Tools';
import Testimonials from './sections/Testimonials';
import Insights from './sections/Insights';
import Contact from './sections/Contact';

function App() {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
      setTheme('dark');
      document.documentElement.classList.add('dark');
    } else {
      setTheme('light');
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleTheme = () => {
    if (theme === 'light') {
      setTheme('dark');
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      setTheme('light');
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] font-sans transition-colors duration-300">
      <Navbar theme={theme} toggleTheme={toggleTheme} />

      <main className="flex flex-col items-center w-full">
        <Hero />
        <About />
        <Expertise />
        <CaseStudies />
        <Tools />
        <Testimonials />
        <Insights />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;
