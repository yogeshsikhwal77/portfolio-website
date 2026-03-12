import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
// Update this path if your data folder is somewhere else!
import { PROJECTS } from '../data/projects'; 

// --- 1. NEW 3D TILT CARD COMPONENT ---
const TiltCard = ({ project, index }: { project: any, index: number }) => {
  const ref = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);
  
  const glareX = useTransform(mouseXSpring, [-0.5, 0.5], ["0%", "100%"]);
  const glareY = useTransform(mouseYSpring, [-0.5, 0.5], ["0%", "100%"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    
    const width = rect.width;
    const height = rect.height;
    
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="relative flex flex-col h-full rounded-3xl group cursor-pointer"
      // FIXED: Merged into a single style attribute
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
        perspective: "1000px"
      }}
    >
      {/* The Actual Card Surface */}
      <motion.div 
         className="flex flex-col h-full p-8 bg-white border border-slate-100 shadow-sm hover:shadow-2xl hover:border-violet-200 transition-all duration-300 rounded-3xl overflow-hidden relative"
         style={{ transformStyle: "preserve-3d" }}
      >
        {/* MAGIC GLARE EFFECT */}
        <motion.div 
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-50 mix-blend-overlay"
          style={{
            background: `radial-gradient(circle at ${glareX} ${glareY}, rgba(255,255,255,0.8) 0%, rgba(255,255,255,0) 80%)`
          }}
        />

        {/* Card Header */}
        <div 
           className="flex justify-between items-start mb-6 z-10" 
           style={{ transform: "translateZ(30px)" }} 
        >
          <div className="text-violet-600 font-black text-xl opacity-50 group-hover:opacity-100 transition-opacity">
            0{index + 1}
          </div>
          <div className="flex gap-3">
             {project.githubLink && (
               <a href={project.githubLink} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-violet-600 transition-colors">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.699-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.161 22 16.418 22 12c0-5.523-4.477-10-10-10z" /></svg>
               </a>
             )}
          </div>
        </div>

        {/* Content */}
        <div style={{ transform: "translateZ(40px)" }} className="z-10 flex-1">
          <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-violet-600 transition-colors">
            {project.title}
          </h3>
          <p className="text-slate-600 leading-relaxed mb-6">
            {project.description}
          </p>
        </div>

        {/* Tags */}
        <div style={{ transform: "translateZ(50px)" }} className="flex flex-wrap gap-2 mt-auto pt-6 z-10">
          {project.tech?.map((techItem: string, i: number) => (
            <span 
              key={i} 
              className="text-xs font-bold bg-violet-50 text-violet-700 px-3 py-1.5 rounded-full border border-violet-100"
            >
              {techItem}
            </span>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};

// --- 2. MAIN PROJECTS COMPONENT ---
const Projects: React.FC = () => {
  return (
    <section id="projects" className="bg-slate-50 py-24 border-y border-slate-200 overflow-hidden">
      <div className="max-w-5xl mx-auto px-8">
        
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-3 tracking-tight">
            Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-fuchsia-500">Work.</span>
          </h2>
          <p className="text-slate-600 text-lg">Things I'm building, hacking, and shipping.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PROJECTS.map((project, index) => (
            <TiltCard key={project.id} project={project} index={index} />
          ))}
        </div>

      </div>
    </section>
  );
};

export default Projects;