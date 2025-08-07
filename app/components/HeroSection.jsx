// HeroSection.jsx with Professional Ultra-Glowing Liquid Effects
"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import HeroImage from "@/public/HeroImage.gif";

export default function HeroSection() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center bg-dark text-white overflow-hidden pt-16">
      {/* Background with Enhanced Darkness */}
      <div className="absolute inset-0 w-full bg-[#0a0a0a] h-full">
        <Image
          src={HeroImage}
          alt="FlowUp AI background"
          layout="fill"
          objectFit="cover"
          quality={100}
          priority
          className="opacity-10"
        />
      </div>
      
      {/* Ultra-Glowing Liquid Particles */}
      <div className="absolute inset-0 z-10 overflow-hidden">
        {[...Array(30)].map((_, i) => ( // Reduced to 30 for better performance
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              width: `${Math.random() * 8 + 2}px`,
              height: `${Math.random() * 8 + 2}px`,
              background: `radial-gradient(circle, 
                rgba(100,255,200,0.9) 0%, 
                rgba(0,255,150,0.8) 50%, 
                transparent 100%)`,
              boxShadow: `0 0 15px 2px rgba(100,255,200,0.7)`,
              filter: 'blur(0.5px)'
            }}
            animate={{
              y: [0, -80, 0],
              x: [0, Math.random() * 100 - 50, 0],
              opacity: [0, 0.9, 0],
              scale: [1, 1.5, 1],
              borderRadius: [
                `${Math.random() * 50 + 30}% ${Math.random() * 50 + 30}%`,
                `${Math.random() * 70 + 10}% ${Math.random() * 70 + 10}%`,
                `${Math.random() * 50 + 30}% ${Math.random() * 50 + 30}%`
              ]
            }}
            transition={{
              duration: Math.random() * 12 + 8,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>
      
      {/* Water Surface Ripple Effect */}
      <motion.div 
        className="absolute inset-0 z-10 pointer-events-none"
        animate={{
          background: `radial-gradient(circle at 20% 30%, 
            transparent 95%, 
            rgba(100,255,200,0.03) 96%, 
            transparent 100%)`,
          backgroundSize: '200% 200%'
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          repeatType: "reverse"
        }}
      />
      
      {/* Content */}
      <motion.div 
        className="relative z-20 max-w-7xl mx-auto px-6 py-24 grid grid-cols-1 md:grid-cols-2 gap-10 items-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <div className="text-center md:text-left">
          <motion.h1
            className="text-4xl md:text-6xl font-extrabold mb-6"
            initial={{ 
              backgroundImage: 'linear-gradient(90deg, #00ffcc 0%, #00aaff 50%, #00ff88 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              color: 'transparent',
            }}
            animate={{
              backgroundImage: [
                'linear-gradient(90deg, #00ffcc 0%, #00aaff 50%, #00ff88 100%)',
                'linear-gradient(90deg, #00ff88 0%, #00ffcc 50%, #00aaff 100%)',
                'linear-gradient(90deg, #00aaff 0%, #00ff88 50%, #00ffcc 100%)',
                'linear-gradient(90deg, #00ffcc 0%, #00aaff 50%, #00ff88 100%)'
              ]
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "linear"
            }}
          >
            Master Your Workflow with AI
          </motion.h1>
          
          <motion.p
            className="text-lg md:text-xl text-gray-300 max-w-xl mx-auto md:mx-0 mb-8"
            initial={{ opacity: 0 }}
            animate={{ 
              opacity: 1,
              textShadow: '0 0 8px rgba(200,255,200,0.2)'
            }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            FlowUp AI intelligently organizes your tasks, eliminates distractions, and optimizes your productivity.
          </motion.p>
          
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <motion.button
              className="bg-gradient-to-r from-[#00ffaa] to-[#00aaff] px-8 py-4 rounded-xl font-semibold shadow-[0_0_25px_#00ffaa] hover:shadow-[0_0_40px_#00aaff] transition-all relative overflow-hidden cursor-pointer"
              whileHover={{ 
                scale: 1.05,
                boxShadow: '0 0 30px #00ffaa'
              }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="relative z-10">Start Free Trial</span>
              <motion.div 
                className="absolute inset-0 bg-gradient-to-r from-[#00ffaa]/40 to-[#00aaff]/40"
                animate={{
                  x: [0, 200, 0],
                  opacity: [0, 0.4, 0],
                  backgroundSize: ['100% 100%', '200% 200%', '100% 100%']
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity
                }}
              />
            </motion.button>
            
            <motion.button
              className="border-2 border-[#00ffaa] px-8 py-4 rounded-xl font-semibold text-white hover:bg-[#00ffaa]/10 transition-colors relative overflow-hidden group cursor-pointer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="relative z-10">View Demo</span>
              <div className="absolute inset-0 overflow-hidden rounded-xl">
                {[...Array(5)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute top-0 h-1 bg-[#00ffaa]"
                    style={{
                      left: `${i * 20}%`,
                      width: '15%',
                      filter: 'blur(1px)'
                    }}
                    animate={{
                      y: ['-100%', '120%', '-100%'],
                      opacity: [0, 0.8, 0]
                    }}
                    transition={{
                      duration: 3,
                      delay: i * 0.3,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />
                ))}
              </div>
            </motion.button>
          </motion.div>

          {/* Trust indicators */}
          <motion.div 
            className="mt-10 flex flex-wrap justify-center md:justify-start gap-4 text-gray-400"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            <div className="flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[#00ffaa] mr-2" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>Trusted by 10,000+ professionals</span>
            </div>
            <div className="flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[#00ffaa] mr-2" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>Free 14-day trial</span>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="flex justify-center cursor-pointer" // Added cursor pointer for the entire container
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
        >
          <div className="relative">
            {/* Ultra-Glowing Liquid Orb */}
            <motion.div 
              className="absolute inset-0 bg-gradient-to-r from-[#00ffaa]/20 to-[#00aaff]/20 rounded-3xl blur-xl"
              animate={{ 
                opacity: [0.2, 0.6, 0.2],
                borderRadius: [
                  "30% 70% 70% 30% / 30% 30% 70% 70%",
                  "50% 50% 50% 50% / 50% 50% 50% 50%",
                  "70% 30% 30% 70% / 70% 70% 30% 30%"
                ],
                boxShadow: [
                  '0 0 50px 10px rgba(0,255,200,0.1)',
                  '0 0 80px 20px rgba(0,200,255,0.2)',
                  '0 0 50px 10px rgba(0,255,200,0.1)'
                ]
              }}
              transition={{ 
                duration: 12,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            
            <div className="relative bg-[#0a0a0a] border-2 border-[#00ffaa]/40 rounded-3xl w-full max-w-md h-80 md:h-96 flex items-center justify-center overflow-hidden">
              {/* Central Animated Icon */}
              <motion.div
                className="absolute inset-0 flex items-center justify-center"
                animate={{
                  scale: [1, 1.1, 1],
                  rotate: [0, 5, -5, 0]
                }}
                transition={{
                  duration: 10,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <div className="text-8xl bg-gradient-to-r from-[#00ffcc] to-[#00aaff] bg-clip-text text-transparent">
                  ⚡
                </div>
              </motion.div>
              
              {/* Floating Liquid UI Elements */}
              <motion.div
                className="absolute top-10 left-10 bg-[#0a0a0a] p-4 rounded-lg shadow-lg w-32 border border-[#00ffaa]/40 cursor-pointer" // Added cursor pointer
                animate={{ 
                  y: [0, -20, 0],
                  borderRadius: [
                    "15px 15px 15px 15px",
                    "50% 50% 15px 15px",
                    "15px 15px 50% 50%",
                    "15px 15px 15px 15px"
                  ],
                  boxShadow: [
                    '0 0 10px rgba(0,255,200,0.2)',
                    '0 0 20px rgba(0,255,200,0.4)',
                    '0 0 10px rgba(0,255,200,0.2)'
                  ]
                }}
                transition={{ 
                  duration: 8,
                  repeat: Infinity
                }}
              >
                <div className="h-2 bg-[#00ffaa]/40 rounded-full mb-2 w-3/4"></div>
                <div className="h-2 bg-[#00ffaa]/40 rounded-full w-1/2"></div>
              </motion.div>
              
              <motion.div
                className="absolute bottom-10 right-10 bg-[#0a0a0a] p-4 rounded-lg shadow-lg w-36 border border-[#00aaff]/40 cursor-pointer" // Added cursor pointer
                animate={{ 
                  y: [0, 20, 0],
                  borderRadius: [
                    "15px 15px 15px 15px",
                    "15px 50% 50% 15px",
                    "50% 15px 15px 50%",
                    "15px 15px 15px 15px"
                  ],
                  boxShadow: [
                    '0 0 10px rgba(0,200,255,0.2)',
                    '0 0 20px rgba(0,200,255,0.4)',
                    '0 0 10px rgba(0,200,255,0.2)'
                  ]
                }}
                transition={{ 
                  duration: 10,
                  repeat: Infinity,
                  delay: 2
                }}
              >
                <div className="h-2 bg-[#00aaff]/40 rounded-full mb-2 w-full"></div>
                <div className="h-2 bg-[#00aaff]/40 rounded-full w-2/3"></div>
              </motion.div>
              
              {/* Micro Liquid Droplets */}
              {[...Array(10)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute rounded-full bg-[#00ffaa]"
                  style={{
                    top: `${Math.random() * 80 + 10}%`,
                    left: `${Math.random() * 80 + 10}%`,
                    width: `${Math.random() * 4 + 1}px`,
                    height: `${Math.random() * 4 + 1}px`,
                    filter: 'blur(0.5px)',
                    opacity: 0.6
                  }}
                  animate={{
                    y: [0, Math.random() * 40 - 20, 0],
                    x: [0, Math.random() * 40 - 20, 0],
                    opacity: [0.3, 0.8, 0.3]
                  }}
                  transition={{
                    duration: Math.random() * 10 + 5,
                    repeat: Infinity,
                    delay: Math.random() * 3
                  }}
                />
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 cursor-pointer"
        animate={{ y: [0, 10, 0] }}
        transition={{ 
          duration: 1.5, 
          repeat: Infinity, 
          ease: "easeInOut" 
        }}
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </motion.div>
    </section>
  );
}