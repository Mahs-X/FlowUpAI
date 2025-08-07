// app/components/HowItWorks.jsx
"use client";
import { motion } from "framer-motion";
import { useState } from "react";

export default function HowItWorks() {
  const [hoveredStep, setHoveredStep] = useState(null);
  
  const steps = [
    {
      id: 1,
      title: "Sign Up & Onboard",
      description: "Create your account in minutes with our intuitive onboarding process. Personalize your settings to match your workflow.",
      icon: (
        <svg className="w-12 h-12" viewBox="0 0 24 24" fill="none">
          <path d="M12 12C14.21 12 16 10.21 16 8C16 5.79 14.21 4 12 4C9.79 4 8 5.79 8 8C8 10.21 9.79 12 12 12Z" stroke="#00FFCC" strokeWidth="2" />
          <path d="M4 18C4 15.34 7.33 14 12 14C16.67 14 20 15.34 20 18" stroke="#00FFCC" strokeWidth="2" strokeLinecap="round" />
        </svg>
      ),
      accentColor: "#00FFCC"
    },
    {
      id: 2,
      title: "Connect Your Tools",
      description: "Seamlessly integrate with your favorite productivity tools. Our AI connects with 50+ apps to create a unified workflow.",
      icon: (
        <svg className="w-12 h-12" viewBox="0 0 24 24" fill="none">
          <path d="M18 6L20 8L18 10" stroke="#00AAFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M6 18L4 16L6 14" stroke="#00AAFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M8 6L16 18" stroke="#00AAFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M16 6L8 18" stroke="#00AAFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
      accentColor: "#00AAFF"
    },
    {
      id: 3,
      title: "Experience Flow State",
      description: "Let our AI optimize your workflow. Experience deep focus, reduced distractions, and enhanced productivity.",
      icon: (
        <svg className="w-12 h-12" viewBox="0 0 24 24" fill="none">
          <path d="M12 3V6" stroke="#00FF88" strokeWidth="2" strokeLinecap="round" />
          <path d="M12 18V21" stroke="#00FF88" strokeWidth="2" strokeLinecap="round" />
          <path d="M3 12H6" stroke="#00FF88" strokeWidth="2" strokeLinecap="round" />
          <path d="M18 12H21" stroke="#00FF88" strokeWidth="2" strokeLinecap="round" />
          <circle cx="12" cy="12" r="4" stroke="#00FF88" strokeWidth="2" />
          <motion.circle 
            cx="12" cy="12" r="2" fill="#00FF88"
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </svg>
      ),
      accentColor: "#00FF88"
    }
  ];

  // Animation variants
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const item = {
    hidden: { y: 20, opacity: 0 },
    show: { y: 0, opacity: 1 }
  };

  return (
    <section className="py-20 bg-gradient-to-b from-[#0a0a1a] to-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header with UX principles */}
        <div className="text-center mb-16">
          <motion.h2 
            className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-[#00ffcc] via-[#00aaff] to-[#00ff88] bg-clip-text text-transparent"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            How FlowUp Works
          </motion.h2>
          
          <motion.p
            className="text-xl text-gray-400 max-w-3xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            Transform your productivity with our intuitive three-step process designed for maximum efficiency
          </motion.p>
        </div>

        {/* Visual process indicator */}
        <div className="hidden md:flex justify-center mb-12 relative">
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gray-800 transform -translate-y-1/2 z-0"></div>
          
          {steps.map((step, index) => (
            <div key={step.id} className="relative z-10 mx-auto flex flex-col items-center">
              <motion.div
                className="w-16 h-16 rounded-full flex items-center justify-center mb-4 border-2 border-gray-700"
                style={{ 
                  background: hoveredStep === step.id ? `${step.accentColor}20` : 'transparent',
                  borderColor: hoveredStep === step.id ? step.accentColor : '#333'
                }}
                whileHover={{ scale: 1.1, backgroundColor: `${step.accentColor}30` }}
                onHoverStart={() => setHoveredStep(step.id)}
                onHoverEnd={() => setHoveredStep(null)}
              >
                {step.icon}
              </motion.div>
              {index < steps.length - 1 && (
                <motion.div 
                  className="absolute top-8 -right-24 w-24 h-0.5 bg-gray-700"
                  animate={{ backgroundColor: hoveredStep === step.id ? step.accentColor : '#333' }}
                />
              )}
            </div>
          ))}
        </div>

        {/* Steps grid - follows UX best practices */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
        >
          {steps.map((step) => (
            <motion.div
              key={step.id}
              className="group"
              variants={item}
            >
              <div 
                className="h-full bg-[#111] rounded-2xl p-6 border border-gray-800 transition-all duration-300 group-hover:border-[#00ffcc]"
                onMouseEnter={() => setHoveredStep(step.id)}
                onMouseLeave={() => setHoveredStep(null)}
              >
                <div className="flex items-center mb-6">
                  <motion.div
                    className="w-14 h-14 rounded-full flex items-center justify-center mr-4 border-2"
                    style={{ 
                      backgroundColor: `${step.accentColor}10`,
                      borderColor: step.accentColor
                    }}
                    animate={{ 
                      scale: hoveredStep === step.id ? 1.1 : 1,
                      backgroundColor: hoveredStep === step.id ? `${step.accentColor}20` : `${step.accentColor}10`
                    }}
                  >
                    {step.icon}
                  </motion.div>
                  <motion.div 
                    className="text-5xl font-bold opacity-20"
                    animate={{ color: hoveredStep === step.id ? step.accentColor : '#333' }}
                  >
                    0{step.id}
                  </motion.div>
                </div>
                
                <motion.h3 
                  className="text-xl font-bold mb-3"
                  animate={{ color: hoveredStep === step.id ? step.accentColor : '#fff' }}
                >
                  {step.title}
                </motion.h3>
                
                <p className="text-gray-400 mb-6 leading-relaxed">
                  {step.description}
                </p>
                
                <motion.div
                  className="flex items-center text-sm font-medium"
                  animate={{ color: step.accentColor }}
                >
                  Learn more
                  <svg 
                    className="ml-2 transition-transform duration-300 group-hover:translate-x-1" 
                    width="16" 
                    height="16" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke="currentColor"
                  >
                    <path d="M5 12H19M12 5L19 12L12 19" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>

   
      </div>
    </section>
  );
}