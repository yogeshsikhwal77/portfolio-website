import React from 'react';

const Navbar: React.FC = () => {
  // Added fixed positioning, z-index to stay above hero blurs, 
  // and a glassmorphism effect matching the slate-50 background 
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-slate-50/80 backdrop-blur-md border-b border-slate-200/50 transition-all duration-300">
      <div className="flex justify-between items-center px-8 py-4 max-w-5xl mx-auto">
        
        {/* Logo matching the slate-900 text theme */}
        <div className="font-extrabold text-xl tracking-tight text-slate-900 cursor-pointer">
           Yogesh<span className="text-violet-600">Sikhwal</span>.
        </div>
        
        {/* Links matching the slate-600 text theme used in the Hero paragraph */}
        <div className="hidden md:flex space-x-8 text-sm font-medium text-slate-600">
          <a href="#about" className="hover:text-violet-600 hover:scale-105 transition-transform inline-block">About</a>
          <a href="#skills" className="hover:text-violet-600 hover:scale-105 transition-transform inline-block">Skills</a>
          <a href="#education" className="hover:text-violet-600 hover:scale-105 transition-transform inline-block">Education</a>
          <a href="#projects" className="hover:text-violet-600 hover:scale-105 transition-transform inline-block">Projects</a>
          <a href="#contact" className="hover:text-violet-600 hover:scale-105 transition-transform inline-block">Contact</a>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;