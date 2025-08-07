// app/components/Testimonials.jsx
"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const pauseTimeoutRef = useRef(null);
  
  const testimonials = [
    {
      id: 1,
      name: "David Johnson",
      role: "Product Director, TechCorp",
      quote: "FlowUp has fundamentally changed how our team operates. The AI prioritization saves us 10+ hours weekly, allowing us to focus on strategic work instead of task management.",
      image: "/images/img1.jpeg",
      accent: "#00FFCC"
    },
    {
      id: 2,
      name: "Michael Chen",
      role: "Founder, StartupHub",
      quote: "The focus modes have been revolutionary for our remote team. We've seen a 35% increase in productivity since implementing FlowUp's distraction management system.",
      image: "/images/img2.png",
      accent: "#00AAFF"
    },
    {
      id: 3,
      name: "Robert Sharma",
      role: "Creative Director, DesignStudio",
      quote: "I was skeptical about AI tools, but FlowUp's intuitive interface and seamless integrations won me over. It's become the central hub for our creative workflows.",
      image: "/images/img3.png",
      accent: "#00FF88"
    }
  ];

  // Auto-rotate testimonials with pause/resume functionality
  useEffect(() => {
    if (isPaused) return;
    
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    
    return () => clearInterval(interval);
  }, [testimonials.length, isPaused]);

  // Handle pause when user interacts
  const handleUserInteraction = () => {
    setIsPaused(true);
    
    // Clear any existing timeout
    if (pauseTimeoutRef.current) {
      clearTimeout(pauseTimeoutRef.current);
    }
    
    // Resume after 10 seconds of inactivity
    pauseTimeoutRef.current = setTimeout(() => {
      setIsPaused(false);
    }, 10000);
  };

  const handleTestimonialChange = (index) => {
    setActiveIndex(index);
    handleUserInteraction();
  };

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (pauseTimeoutRef.current) {
        clearTimeout(pauseTimeoutRef.current);
      }
    };
  }, []);

  return (
    <section 
      className="py-20 bg-gradient-to-b from-[#0a0a1a] to-[#0a0a0a]"
      onMouseEnter={handleUserInteraction}
      onTouchStart={handleUserInteraction}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <motion.h2 
            className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-[#00ffcc] via-[#00aaff] to-[#00ff88] bg-clip-text text-transparent"
            initial={{ backgroundPosition: "0% 50%" }}
            animate={{ backgroundPosition: "100% 50%" }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "linear"
            }}
          >
            Trusted by Industry Leaders
          </motion.h2>
          
          <motion.p
            className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            Professionals across industries transformed their workflow with FlowUp
          </motion.p>
        </motion.div>

        {/* Testimonials carousel */}
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          {/* Image navigation */}
          <motion.div 
            className="flex lg:flex-col gap-6 order-2 lg:order-1"
            initial="hidden"
            animate="visible"
          >
            {testimonials.map((testimonial, index) => (
              <motion.button
                key={testimonial.id}
                className={`relative w-20 h-20 rounded-full overflow-hidden transition-all duration-300 ${
                  activeIndex === index 
                    ? "ring-3 scale-110" 
                    : "opacity-70 hover:opacity-100"
                }`}
                style={{
                  borderColor: testimonial.accent,
                  zIndex: activeIndex === index ? 10 : 1
                }}
                onClick={() => handleTestimonialChange(index)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                aria-label={`View testimonial from ${testimonial.name}`}
              >
                <div className="relative w-full h-full">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    width={80}
                    height={80}
                    className="object-cover w-full h-full"
                    priority={index === activeIndex}
                  />
                  {activeIndex === index && (
                    <motion.div 
                      className="absolute inset-0 rounded-full border-2"
                      style={{ borderColor: testimonial.accent }}
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ 
                        scale: [1, 1.1, 1],
                        opacity: [0.3, 0.7, 0.3]
                      }}
                      transition={{ 
                        duration: 2, 
                        repeat: Infinity 
                      }}
                    />
                  )}
                </div>
              </motion.button>
            ))}
          </motion.div>

          {/* Testimonial content */}
          <div 
            className="flex-1 order-1 lg:order-2 min-h-[300px]"
            onMouseEnter={handleUserInteraction}
            onTouchStart={handleUserInteraction}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="h-full"
              >
                <div 
                  className="bg-[#111] rounded-2xl p-8 border border-gray-800 relative overflow-hidden h-full"
                  style={{
                    boxShadow: `0 10px 30px -10px ${testimonials[activeIndex].accent}20`
                  }}
                >
                  {/* Decorative gradient */}
                  <div 
                    className="absolute top-0 left-0 w-full h-1"
                    style={{ 
                      background: `linear-gradient(90deg, transparent, ${testimonials[activeIndex].accent}, transparent)` 
                    }}
                  />
                  
                  {/* Quote icon */}
                  <div 
                    className="text-7xl opacity-10 mb-4 absolute top-4 right-6"
                    style={{ color: testimonials[activeIndex].accent }}
                  >
                    &ldquo;
                  </div>
                  
                  {/* Testimonial text */}
                  <blockquote className="text-lg md:text-xl text-gray-200 mb-8 leading-relaxed pt-4">
                    {testimonials[activeIndex].quote}
                  </blockquote>
                  
                  {/* Author info */}
                  <div className="flex items-center mt-6">
                    <div className="relative w-16 h-16 rounded-full overflow-hidden mr-4 border-2" 
                      style={{ borderColor: testimonials[activeIndex].accent }}>
                      <Image
                        src={testimonials[activeIndex].image}
                        alt={testimonials[activeIndex].name}
                        width={64}
                        height={64}
                        className="object-cover w-full h-full"
                      />
                    </div>
                    <div>
                      <div 
                        className="text-lg font-bold"
                        style={{ color: testimonials[activeIndex].accent }}
                      >
                        {testimonials[activeIndex].name}
                      </div>
                      <div className="text-gray-400">{testimonials[activeIndex].role}</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Progress indicators */}
          <motion.div 
            className="flex lg:flex-col gap-4 order-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            {testimonials.map((_, index) => (
              <button
                key={index}
                className={`w-4 h-4 rounded-full transition-all ${activeIndex === index ? "opacity-100 scale-125" : "opacity-30 hover:opacity-70"}`}
                style={{ backgroundColor: testimonials[activeIndex].accent }}
                onClick={() => handleTestimonialChange(index)}
                aria-label={`View testimonial ${index + 1}`}
              />
            ))}
          </motion.div>
        </div>

    
      </div>
    </section>
  );
}