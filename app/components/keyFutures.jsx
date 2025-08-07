"use client";
import { motion } from "framer-motion";
import Image from "next/image";

export default function KeyFeatures() {
  const features = [
    {
      title: "Smart Task Prioritization",
      desc: "Our AI analyzes your work patterns to automatically surface what needs your attention first, saving you hours of decision fatigue each week.",
      icon: (
        <svg className="w-12 h-12" viewBox="0 0 24 24" fill="none">
          <path
            d="M9 5H7C5.89543 5 5 5.89543 5 7V19C5 20.1046 5.89543 21 7 21H17C18.1046 21 19 20.1046 19 19V7C19 5.89543 18.1046 5 17 5H15"
            stroke="url(#priority-gradient)"
            strokeWidth="2"
          />
          <path
            d="M12 12L15 15M12 12L9 9M12 12L9 15M12 12L15 9"
            stroke="url(#priority-gradient)"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <defs>
            <linearGradient id="priority-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00ffcc" />
              <stop offset="100%" stopColor="#00aaff" />
            </linearGradient>
          </defs>
        </svg>
      ),
      image: "https://illustrations.popsy.co/amber/digital-nomad.svg",
      gradient: "from-[#00ffcc] to-[#00aaff]"
    },
    {
      title: "Intelligent Focus Modes",
      desc: "AI-curated environments that adapt to your current task, minimizing distractions and optimizing your mental state for deep work.",
      icon: (
        <svg className="w-12 h-12" viewBox="0 0 24 24" fill="none">
          <circle
            cx="12"
            cy="12"
            r="8"
            stroke="url(#focus-gradient)"
            strokeWidth="2"
          />
          <path
            d="M12 8V12L15 15"
            stroke="url(#focus-gradient)"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <defs>
            <linearGradient id="focus-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00aaff" />
              <stop offset="100%" stopColor="#00ff88" />
            </linearGradient>
          </defs>
        </svg>
      ),
      image: "https://illustrations.popsy.co/amber/designer.svg",
      reverse: true,
      gradient: "from-[#00aaff] to-[#00ff88]"
    },
    {
      title: "Seamless Integration",
      desc: "Two-way sync with all your tools creates a unified workspace that moves with you across platforms and devices.",
      icon: (
        <svg className="w-12 h-12" viewBox="0 0 24 24" fill="none">
          <path
            d="M8 12L12 12M12 12L16 12M12 12V8M12 12V16"
            stroke="url(#integration-gradient)"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2"
            stroke="url(#integration-gradient)"
            strokeWidth="2"
          />
          <defs>
            <linearGradient id="integration-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00ff88" />
              <stop offset="100%" stopColor="#00ffcc" />
            </linearGradient>
          </defs>
        </svg>
      ),
      image: "https://illustrations.popsy.co/amber/woman-on-laptop.svg",
      gradient: "from-[#00ff88] to-[#00ffcc]"
    }
  ];

  return (
    <section id="features" className="bg-gradient-to-b from-[#0a0a1a] to-[#0a0a0a] py-24 overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-1/4 w-64 h-64 bg-gradient-to-r from-[#00ffcc] to-[#00aaff] rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-1/4 w-48 h-48 bg-gradient-to-r from-[#00aaff] to-[#00ff88] rounded-full blur-3xl animate-pulse" />
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <motion.h2
            className="text-3xl md:text-5xl font-bold mb-6"
            initial={{ backgroundPosition: "0% 50%" }}
            whileInView={{ backgroundPosition: "100% 50%" }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "linear"
            }}
          >
            <span className="bg-gradient-to-r from-[#00ffcc] via-[#00aaff] to-[#00ff88] bg-clip-text text-transparent">
              AI-Powered Productivity
            </span>
          </motion.h2>
          
          <motion.p
            className="text-xl text-gray-400 max-w-3xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            Designed by neuroscientists and productivity experts to work the way your mind works
          </motion.p>
        </motion.div>

        {/* Feature Cards */}
        <div className="space-y-32">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              className={`flex flex-col ${feature.reverse ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-12 md:gap-16`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: i * 0.15, duration: 0.8 }}
            >
              {/* Image Container */}
              <motion.div 
                className="relative w-full md:w-1/2 h-72 md:h-[450px]"
                initial={{ scale: 0.9 }}
                whileInView={{ scale: 1 }}
                transition={{ 
                  delay: i * 0.2,
                  duration: 0.8,
                  type: "spring"
                }}
              >
                <Image
                  src={feature.image}
                  alt={feature.title}
                  fill
                  className="object-contain"
                />
                
                {/* Floating particles animation */}
                {[...Array(12)].map((_, j) => (
                  <motion.div
                    key={j}
                    className={`absolute rounded-full bg-gradient-to-r ${feature.gradient}`}
                    style={{
                      top: `${Math.random() * 80 + 10}%`,
                      left: `${Math.random() * 80 + 10}%`,
                      width: `${Math.random() * 8 + 4}px`,
                      height: `${Math.random() * 8 + 4}px`,
                      filter: 'blur(1px)'
                    }}
                    animate={{
                      y: [0, Math.random() * 60 - 30],
                      x: [0, Math.random() * 60 - 30],
                      opacity: [0.2, 0.8, 0.2],
                      scale: [1, 1.5, 1]
                    }}
                    transition={{
                      duration: Math.random() * 8 + 6,
                      repeat: Infinity,
                      delay: j * 0.5
                    }}
                  />
                ))}
              </motion.div>

              {/* Text Content with SVG Icon */}
              <motion.div 
                className="w-full md:w-1/2"
                initial={{ x: feature.reverse ? 50 : -50, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.1, duration: 0.8 }}
              >
                <div className="bg-gradient-to-br from-gray-900/50 to-gray-900/30 backdrop-blur-xl p-8 rounded-3xl border border-gray-800 hover:border-[#00ffcc]/30 transition-all duration-500 shadow-xl hover:shadow-[0_20px_50px_-15px_rgba(0,255,200,0.1)]">
                  <motion.div
                    className="inline-block mb-6 p-3 rounded-2xl bg-gray-900/50"
                    whileHover={{ 
                      scale: 1.1,
                      rotate: [0, 5, -5, 0]
                    }}
                    transition={{ 
                      duration: 0.8,
                      type: "spring"
                    }}
                  >
                    {feature.icon}
                  </motion.div>
                  
                  <motion.h3
                    className="text-3xl font-bold text-white mb-6"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 + i * 0.1 }}
                  >
                    {feature.title}
                  </motion.h3>
                  
                  <motion.p
                    className="text-gray-300 mb-8 text-lg leading-relaxed"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 + i * 0.1, duration: 0.6 }}
                  >
                    {feature.desc}
                  </motion.p>
                  
                  <motion.div
                    className="inline-flex items-center gap-3 px-6 py-3 rounded-xl bg-gray-900 hover:bg-gray-800 transition-colors cursor-pointer group"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6 + i * 0.1 }}
                    whileHover={{ x: 5 }}
                  >
                    <span className="font-medium bg-gradient-to-r from-[#00ffcc] to-[#00aaff] bg-clip-text text-transparent">
                      Learn more
                    </span>
                    <motion.svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      className="text-[#00aaff]"
                      animate={{ x: [0, 5, 0] }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity
                      }}
                    >
                      <path 
                        stroke="currentColor" 
                        strokeLinecap="round" 
                        strokeLinejoin="round" 
                        strokeWidth="2" 
                        d="M5 12h14M12 5l7 7-7 7" 
                      />
                    </motion.svg>
                  </motion.div>
                  
                  {/* Stats card */}
                  <motion.div 
                    className="mt-10 p-6 rounded-2xl border border-gray-800 bg-gradient-to-r from-gray-900/70 to-gray-900/40"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 + i * 0.1 }}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center bg-gradient-to-br ${feature.gradient}`}>
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-white">
                          {i === 0 ? "10+ hours" : i === 1 ? "35%+" : "50+ tools"}
                        </div>
                        <div className="text-gray-400">
                          {i === 0 ? "saved weekly" : i === 1 ? "productivity increase" : "integrated"}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}