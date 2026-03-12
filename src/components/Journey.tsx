import React, { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

// 1. UPDATED DATA: Shift from academic grades to startup traction/milestones
const journeyData = [
  {
    id: 1,
    title: "Scaling & Monetization",
    metric: "Reached 1,000+ Active Users",
    date: "Present",
    highlight: "15% MoM Growth",
    description: [
      "Optimized cloud infrastructure to handle increasing concurrent user load.",
      "Launched the premium subscription tier, validating our revenue model.",
      "Currently in talks with early-stage angel investors to scale operations."
    ]  
  },
  {
    id: 2,
    title: "Version 1.0 Public Launch",
    metric: "Product Hunt & Social Launch",
    date: "Q4 2023",
    highlight: "Top 5 Product of the Day",
    description: [
        "Transitioned from closed beta to a full public release.",
        "Refined the UI/UX based on intense feedback loops from our initial early adopters."
    ]
  },
  {
    id: 3,
    title: "The Inception & MVP",
    metric: "First 100 Beta Users",
    date: "Q2 2023",
    highlight: "Zero Marketing Spend",
    description: "Identified a core market inefficiency, hacked together the initial prototype, and manually onboarded our first 100 users to test the thesis."
  }
];

const Journey: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    // UPDATED ID to "journey"
    <section id="journey" className="py-24 px-8 max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        {/* UPDATED HEADER */}
        <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight mb-12">
          Startup <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-fuchsia-500">Milestones.</span>
        </h2>

        <div ref={containerRef} className="relative ml-3 md:ml-4 pb-10">
          
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-slate-200 rounded-full"></div>
          <motion.div 
            className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-violet-600 to-fuchsia-500 origin-top rounded-full z-10"
            style={{ scaleY }}
          />

          {journeyData.map((item, index) => (
            <motion.div 
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="mb-10 ml-8 md:ml-10 relative"
            >
              <div className="absolute -left-[41px] md:-left-[49px] top-1.5 w-5 h-5 bg-violet-600 rounded-full border-4 border-slate-50 shadow-sm z-20"></div>
              
              <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-[0_0_30px_rgba(124,58,237,0.1)] hover:border-violet-200 transition-all group">
                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-2 mb-2">
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-violet-600 transition-colors">
                    {/* UPDATED VARIABLE */}
                    {item.title}
                  </h3>
                  <span className="inline-block px-3 py-1 bg-violet-50 text-violet-700 text-sm font-medium rounded-full whitespace-nowrap">
                    {/* UPDATED VARIABLE */}
                    {item.date}
                  </span>
                </div>
                
                <h4 className="text-lg font-medium text-slate-700 mb-1">
                  {/* UPDATED VARIABLE */}
                  {item.metric}
                </h4>
                
                {/* UPDATED VARIABLE */}
                {item.highlight && (
                  <p className="text-sm font-semibold text-fuchsia-500 mb-3">
                    {item.highlight}
                  </p>
                )}
                
                <div className="text-slate-600 leading-relaxed">
                  {Array.isArray(item.description) ? (
                    item.description.map((paragraph, i) => (
                      <p key={i} className="mb-3 last:mb-0">
                        {paragraph}
                      </p>
                    ))
                  ) : (
                    <p>{item.description}</p>
                  )}
                </div>
              </div>
            </motion.div>
          ))}

        </div>
      </motion.div>
    </section>
  );
};

export default Journey;