import React from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  return (
    <section className="relative w-full overflow-hidden">
      
      {/* 1. THE VIDEO BACKGROUND */}
      <video 
        autoPlay 
        loop 
        muted 
        playsInline 
        className="absolute top-0 left-0 w-full h-full object-cover z-0"
      >
        <source src="/background.mp4" type="video/mp4" />
      </video>

      {/* 2. THE OVERLAY */}
      
      <div className="absolute inset-0 bg-gradient-to-r from-slate-50/95 via-slate-50/70 to-slate-50/20 z-0"></div>

      {/* 3. YOUR ORIGINAL HERO CONTENT */}
      {/* Added 'relative z-10 w-full' so it floats above the video and overlay */}
      <header className="relative z-10 w-full px-8 py-32 max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-16 overflow-visible">
        
        {/* Decorative Background Blurs */}
        <div className="absolute top-0 left-[-10%] w-72 h-72 bg-violet-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 z-0 pointer-events-none"></div>
        <div className="absolute top-0 right-[-10%] w-72 h-72 bg-fuchsia-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 z-0 pointer-events-none"></div>

        {/* Left Column: Text Content */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex-1 space-y-8 z-10"
        >
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-block px-4 py-1.5 rounded-full bg-violet-50 border border-violet-200 text-violet-700 font-bold tracking-wide text-xs uppercase shadow-sm"
          >
            🚀 First-Year Student & Builder
          </motion.div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight text-slate-900 tracking-tight">
            I code ideas <br />
            into <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-fuchsia-500">reality.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-600 leading-relaxed max-w-lg">
            <h1 className="text-6xl font-bold">
               Hi, I'm <span className="bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">Yogesh</span>
            </h1>I'm passionate about software engineering, startups, and building products that solve real problems. 
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            {/* PRIMARY CTA: Huge pop, glow effect, vibrant color */}
            <a href="#projects" className="flex items-center justify-center gap-2 bg-violet-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-violet-700 transition-all shadow-lg shadow-violet-500/40 hover:shadow-xl hover:shadow-violet-500/50 hover:-translate-y-1">
              View My Work
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
            </a>
            
            {/* SECONDARY CTA: Calm, fades into the background until hovered */}
            <a href="#contact" className="flex items-center justify-center bg-white text-slate-700 border-2 border-slate-200 px-8 py-4 rounded-xl font-bold hover:border-violet-200 hover:bg-violet-50 hover:text-violet-700 transition-all">
              Let's Talk
            </a>
          </div>
        </motion.div>
        
        {/* Right Column: Animated Photo */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
          className="flex-1 flex justify-center relative z-10 w-full"
        >
          {/* Continuous Floating Animation */}
          <motion.div 
            animate={{ y: [0, -20, 0] }}
            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
            className="relative w-80 h-80"
          >
             {/* Angled Background Shadow Shape */}
             <div className="absolute inset-0 bg-gradient-to-tr from-blue-200 to-indigo-100 rounded-3xl rotate-6 scale-105 opacity-60"></div>
             
             {/* Main Image Container */}
             <div className="absolute inset-0 bg-white rounded-3xl border-4 border-white shadow-xl flex items-center justify-center overflow-hidden z-10">
                <img src="/src/Photo/profile.jpg" alt="Yogesh Sikhwal" className="w-full h-full object-cover" />
             </div>
          </motion.div>
        </motion.div>
        
      </header>
    </section>
  );
};

export default Hero;