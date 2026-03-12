import React from 'react';
import { motion, useMotionTemplate, useMotionValue, type Variants } from 'framer-motion';

// --- SUB-COMPONENT: The Dark Spotlight Card ---
const SpotlightCard = ({ skill }: { skill: any }) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <div
      onMouseMove={handleMouseMove}
      className={`relative group bg-slate-900 border ${skill.borderColor} rounded-2xl p-6 shadow-lg transition-all duration-300 ${skill.bgHover} hover:-translate-y-1 cursor-default overflow-hidden`}
    >
      {/* THE MAGIC SPOTLIGHT GLOW (Much more visible in dark mode!) */}
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              400px circle at ${mouseX}px ${mouseY}px,
              rgba(139, 92, 246, 0.25), /* Violet glow boosted for dark mode */
              transparent 80%
            )
          `,
        }}
      />
      
      {/* THE ACTUAL CONTENT */}
      <div className="relative z-10">
        <h4 className={`text-xl font-bold mb-3 ${skill.color}`}>
          {skill.name}
        </h4>
        <p className="text-slate-400 text-sm leading-relaxed font-medium group-hover:text-slate-300 transition-colors">
          {skill.expertise}
        </p>
      </div>
    </div>
  );
};


const Skills: React.FC = () => {
  // Updated all colors to pop in dark mode (400/500 variants instead of 600)
  const skillsData = [
    { 
      category: "Frontend Development",
      description: "Building responsive, interactive, and visually appealing user interfaces.",
      skills: [
        { 
          name: "React", 
          expertise: "Can build interactive single-page applications, manage state using Hooks, and break down complex UIs into reusable components.",
          color: "text-blue-400", 
          bgHover: "hover:bg-blue-500/10",
          borderColor: "border-slate-800 hover:border-blue-500/30"
        },
        { 
          name: "HTML/CSS & Tailwind", 
          expertise: "Strong grasp of semantic web structure. Proficient in rapidly styling responsive and modern layouts using Tailwind CSS.",
          color: "text-teal-400", 
          bgHover: "hover:bg-teal-500/10",
          borderColor: "border-slate-800 hover:border-teal-500/30"
        },
        { 
          name: "JavaScript", 
          expertise: "Solid understanding of ES6+ syntax, DOM manipulation, asynchronous programming (Promises/Async-Await), and fetching APIs.",
          color: "text-yellow-400", 
          bgHover: "hover:bg-yellow-500/10",
          borderColor: "border-slate-800 hover:border-yellow-500/30"
        }
      ]
    },
    { 
      category: "Backend & Databases",
      description: "Handling server-side logic, routing, and database management.",
      skills: [
        { 
          name: "Node.js & Express", 
          expertise: "Can set up servers, create RESTful APIs, handle routing, and manage middleware for web applications.",
          color: "text-green-400", 
          bgHover: "hover:bg-green-500/10",
          borderColor: "border-slate-800 hover:border-green-500/30"
        },
        { 
          name: "PHP & MySQL", 
          expertise: "Experience writing server-side scripts, connecting to relational databases, and writing SQL queries for data management.",
          color: "text-indigo-400", 
          bgHover: "hover:bg-indigo-500/10",
          borderColor: "border-slate-800 hover:border-indigo-500/30"
        }
      ]
    },
    { 
      category: "Core Programming & Tools",
      description: "Problem solving and development workflow.",
      skills: [
        { 
          name: "C / C++", 
          expertise: "Strong foundation in core programming logic, memory management, and currently learning Data Structures and Algorithms (DSA).",
          color: "text-purple-400", 
          bgHover: "hover:bg-purple-500/10",
          borderColor: "border-slate-800 hover:border-purple-500/30"
        },
        { 
          name: "Git & GitHub", 
          expertise: "Comfortable with version control, tracking changes, pushing/pulling code, and managing project repositories.",
          color: "text-orange-400", 
          bgHover: "hover:bg-orange-500/10",
          borderColor: "border-slate-800 hover:border-orange-500/30"
        }
      ]
    },
    { 
      category: "Startup & Product Management",
      description: "Turning ideas into viable products, understanding user needs, and the business side of tech.",
      skills: [
        { 
          name: "Product Strategy & SaaS", 
          expertise: "Conceptualizing scalable SaaS platforms (like ERP systems), defining MVP features, and planning long-term product roadmaps.",
          color: "text-rose-400", 
          bgHover: "hover:bg-rose-500/10",
          borderColor: "border-slate-800 hover:border-rose-500/30"
        },
        { 
          name: "Problem Solving & Ideation", 
          expertise: "Identifying real-world inefficiencies and designing tech-driven, scalable solutions to address them effectively.",
          color: "text-pink-400", 
          bgHover: "hover:bg-pink-500/10",
          borderColor: "border-slate-800 hover:border-pink-500/30"
        }
      ]
    }
  ];

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.5, ease: "easeOut" } 
    }
  };

  return (
    <section id="skills" className="py-24 bg-slate-950 selection:bg-violet-500/30 relative overflow-hidden">
      
      {/* Subtle background glow to tie it into the other sections */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-lg h-[400px] bg-violet-600/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto px-8 relative z-10">
        
        {/* Header Section */}
        <div className="text-center mb-20 space-y-4">
          <div className="inline-block px-4 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-slate-300 font-bold tracking-wide text-xs uppercase shadow-sm">
            ⚡ Tech Stack
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            My <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-fuchsia-400">Skills</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
            A comprehensive look at the technologies I work with and my practical understanding of each.
          </p>
        </div>

        {/* The "Big Brackets" / Categories */}
        <div className="space-y-16">
          {skillsData.map((category, index) => (
            <motion.div 
              key={index}
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              className="bg-slate-900/50 backdrop-blur-md border border-slate-800 rounded-3xl p-8 md:p-10 shadow-2xl"
            >
              {/* Category Title */}
              <div className="mb-8 border-b border-slate-800 pb-6">
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">{category.category}</h3>
                <p className="text-slate-400">{category.description}</p>
              </div>

              {/* The Grid mapping to our new SpotlightCard */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.skills.map((skill, idx) => (
                  <motion.div key={idx} variants={itemVariants}>
                    <SpotlightCard skill={skill} />
                  </motion.div>
                ))}
              </div>
              
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;