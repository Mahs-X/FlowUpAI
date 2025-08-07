"use client";
import { motion } from "framer-motion";

export default function CallToAction() {
  return (
    <section className="relative bg-gradient-to-br from-[#0a0a1a] to-[#0a0a0a] py-24 overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-10 left-1/4 w-80 h-80 bg-gradient-to-r from-[#00ffcc] to-[#00aaff] rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-10 right-1/4 w-72 h-72 bg-gradient-to-r from-[#00aaff] to-[#00ff88] rounded-full blur-[100px] animate-pulse" />
      </div>
      
      {/* Grid Pattern */}
      <div className="absolute inset-0 opacity-5 bg-[length:40px_40px] bg-grid" />
      
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <motion.h2
            className="text-3xl md:text-5xl font-extrabold text-white mb-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            Transform Your <span className="bg-gradient-to-r from-[#00ffcc] via-[#00aaff] to-[#00ff88] bg-clip-text text-transparent">Productivity</span> Today
          </motion.h2>
          
          <motion.p
            className="text-xl text-gray-300 max-w-2xl mx-auto mb-10"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
          >
            Join thousands of professionals already achieving more with less effort
          </motion.p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <motion.button
              className="relative px-8 py-4 rounded-xl font-bold text-lg group"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-[#00ffcc] to-[#00aaff] rounded-xl opacity-100 group-hover:opacity-90 transition-opacity" />
              <div className="absolute inset-0 rounded-xl bg-white opacity-0 group-hover:opacity-10 transition-opacity" />
              <span className="relative z-10 text-white">Get Early Access</span>
            </motion.button>
            
            <motion.button
              className="relative px-8 py-4 rounded-xl font-bold text-lg border border-gray-700 group"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7 }}
            >
              <div className="absolute inset-0 bg-gray-900 rounded-xl opacity-100 group-hover:opacity-80 transition-opacity" />
              <span className="relative z-10 text-white">View Demo</span>
            </motion.button>
          </div>
          
          <motion.div
            className="mt-8 flex flex-wrap justify-center gap-4 text-gray-400 text-sm"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8 }}
          >
            <div className="flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-400 mr-2" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>No credit card required</span>
            </div>
            <div className="flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-400 mr-2" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>Free during early access</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
      
      {/* Floating Elements */}
      <motion.div 
        className="absolute top-1/4 left-1/5 w-6 h-6 rounded-full bg-[#00ffcc] blur-md"
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div 
        className="absolute top-1/3 right-1/4 w-4 h-4 rounded-full bg-[#00aaff] blur-md"
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
      />
    </section>
  );
}