import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Footer: React.FC = () => {
  const [showTopBtn, setShowTopBtn] = useState(false);

  // --- SCROLL EVENT LISTENER ---
  // This watches the window to see how far down the user has scrolled
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 500) {
        setShowTopBtn(true);
      } else {
        setShowTopBtn(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Smooth scroll back to the hero section
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer className="relative bg-slate-950 text-slate-400 py-16 mt-20 overflow-hidden">
      
      {/* --- THE SVG WAVE DIVIDER --- */}
      {/* This perfectly matches the bg-slate-50 of your Contact section above it */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none">
        <svg 
          className="relative block w-full h-[50px] md:h-[80px]" 
          xmlns="http://www.w3.org/2000/svg" 
          viewBox="0 0 1200 120" 
          preserveAspectRatio="none"
        >
          <path 
            d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" 
            className="fill-slate-50"
          ></path>
        </svg>
      </div>

      {/* --- THE MASSIVE WATERMARK --- */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden z-0">
        <h1 className="text-[12vw] font-black text-white opacity-[0.02] tracking-widest whitespace-nowrap">
          YOGESH SIKHWAL
        </h1>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-8 flex flex-col items-center justify-center space-y-6 mt-10">
        
        {/* Logo / Brand Name */}
        <div className="text-2xl font-extrabold text-white tracking-tight">
          Yogesh<span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-500 to-fuchsia-500">.dev</span>
        </div>

        {/* Short Bio */}
        <p className="text-center max-w-md text-slate-500 text-sm leading-relaxed">
          Building responsive, scalable, and beautifully designed digital experiences. Always learning, always shipping.
        </p>

        <hr className="w-full max-w-sm border-slate-800 my-4" />

        {/* Copyright */}
        <div className="flex flex-col md:flex-row items-center justify-between w-full max-w-md text-xs text-slate-600 font-medium">
          <p>© {new Date().getFullYear()} Yogesh Sikhwal. All rights reserved.</p>
          <p className="mt-2 md:mt-0">
            Built with <span className="text-sky-400">React</span> & <span className="text-violet-400">Tailwind</span>
          </p>
        </div>
      </div>

      {/* --- INTERACTIVE 'BACK TO TOP' BUTTON --- */}
      <AnimatePresence>
        {showTopBtn && (
          <motion.button
            initial={{ opacity: 0, y: 40, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.8 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 z-50 p-3 rounded-2xl bg-slate-900/80 backdrop-blur-md border border-slate-700 text-white shadow-xl hover:bg-violet-600 hover:border-violet-500 transition-colors group"
            aria-label="Scroll to top"
          >
            <svg 
              className="w-6 h-6 group-hover:-translate-y-1 transition-transform" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
            </svg>
          </motion.button>
        )}
      </AnimatePresence>

    </footer>
  );
};

export default Footer;