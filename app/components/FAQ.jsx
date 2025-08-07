"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const faqs = [
  {
    q: "What exactly is FlowUp AI?",
    a: "FlowUp AI is an intelligent productivity assistant designed to help you prioritize tasks, minimize distractions, and streamline your workflow using advanced artificial intelligence.",
  },
  {
    q: "Is FlowUp AI suitable for teams?",
    a: "While FlowUp AI currently focuses on individual productivity, we are actively developing team collaboration features that will be rolled out in future updates.",
  },
  {
    q: "How much does FlowUp AI cost?",
    a: "During our early access phase, FlowUp AI is completely free to use. We will announce our pricing plans closer to the official launch, with early access users receiving special benefits.",
  },
  {
    q: "Does FlowUp AI integrate with other tools?",
    a: "Yes, FlowUp AI integrates seamlessly with popular tools like Slack, Google Calendar, Trello, and Microsoft Teams through our API ecosystem.",
  },
  {
    q: "What platforms does FlowUp support?",
    a: "FlowUp is available as a web application and has native apps for macOS, Windows, iOS, and Android. All platforms sync in real-time.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  // Animation variants
  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.4 }
    }
  };

  const content = {
    hidden: { height: 0, opacity: 0 },
    visible: { 
      height: "auto", 
      opacity: 1,
      transition: { 
        duration: 0.4, 
        ease: "easeInOut" 
      }
    },
    exit: { 
      height: 0, 
      opacity: 0,
      transition: { 
        duration: 0.3, 
        ease: "easeIn" 
      } 
    }
  };

  return (
    <section className="bg-gradient-to-b from-[#0a0a1a] to-[#0a0a0a] py-20 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-64 h-64 bg-gradient-to-r from-[#00ffcc] to-[#00aaff] rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-10 right-10 w-48 h-48 bg-gradient-to-r from-[#00aaff] to-[#00ff88] rounded-full blur-3xl animate-pulse" />
      </div>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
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
            Clear Answers to Common Questions
          </motion.h2>
          
          <motion.p
            className="text-xl text-gray-400 max-w-3xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            Everything you need to know about FlowUp AI
          </motion.p>
        </motion.div>

        <motion.div 
          className="space-y-4"
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              className="bg-[#111] border border-gray-800 rounded-xl overflow-hidden"
              variants={item}
            >
              <button
                className="w-full flex justify-between items-center p-6 text-left"
                onClick={() => toggleFAQ(i)}
                aria-expanded={openIndex === i}
                aria-controls={`faq-content-${i}`}
              >
                <h3 className="text-lg md:text-xl font-medium text-white pr-4">
                  {faq.q}
                </h3>
                <div className="flex-shrink-0 ml-4">
                  <motion.div
                    animate={{ rotate: openIndex === i ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <svg 
                      className="w-6 h-6 text-gray-400" 
                      fill="none" 
                      viewBox="0 0 24 24" 
                      stroke="currentColor"
                    >
                      <path 
                        strokeLinecap="round" 
                        strokeLinejoin="round" 
                        strokeWidth={2} 
                        d="M19 9l-7 7-7-7" 
                      />
                    </svg>
                  </motion.div>
                </div>
              </button>
              
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    id={`faq-content-${i}`}
                    className="px-6 pb-6 text-gray-300"
                    variants={content}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    style={{ overflow: "hidden" }}
                  >
                    {faq.a}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h3 className="text-xl md:text-2xl font-semibold text-white mb-4">
            Still have questions?
          </h3>
          <p className="text-gray-400 max-w-2xl mx-auto mb-6">
            Our support team is ready to help you get the most out of FlowUp AI
          </p>
          <button className="px-6 py-3 bg-gradient-to-r from-[#00ffcc] to-[#00aaff] text-white font-medium rounded-lg hover:opacity-90 transition-opacity">
            Contact Support
          </button>
        </motion.div>
        {/* CTA Section End */}
      </div>
    </section>
  )}