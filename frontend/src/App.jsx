import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import HeroSection from './components/sections/HeroSection';
import FeaturesSection from './components/sections/FeaturesSection';
import HowItWorks from './components/sections/HowItWorks';
import LivePlayground from './components/sections/LivePlayground';
import EducationalSection from './components/sections/EducationalSection';
import LoadingScreen from './components/ui/LoadingScreen';
import FloatingParticles from './components/ui/FloatingParticles';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  const toggleDarkMode = () => {
    setDarkMode((prev) => !prev);
    document.documentElement.classList.toggle('dark');
  };

  if (loading) {
    return (
      <AnimatePresence mode="wait">
        <LoadingScreen key="loading" />
      </AnimatePresence>
    );
  }

  return (
    <div className="min-h-screen bg-cyber-black text-cyber-white relative scanline-effect">
      <FloatingParticles />
      <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} />

      <main className="relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <HeroSection />
          <FeaturesSection />
          <HowItWorks />
          <LivePlayground />
          <EducationalSection />
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}
