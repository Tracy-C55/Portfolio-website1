import { motion } from 'motion/react';
import { ArrowRight, Shield, Globe, Award } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-white">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-grey/50 -skew-x-12 translate-x-1/4 hidden lg:block" />
      <div className="absolute top-1/4 left-10 w-64 h-64 bg-brand-blue/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-brand-pink/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-blue/10 text-brand-dark text-xs font-bold uppercase tracking-wider mb-6">
            <span className="w-2 h-2 rounded-full bg-brand-blue animate-ping" />
            Available for Internships
          </div>
          
          <h1 className="text-5xl md:text-7xl font-display font-bold leading-[1.1] mb-6 flex items-center gap-4">
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.5 }}
              className="w-14 h-14 md:w-20 md:h-20 rounded-2xl overflow-hidden border-4 border-brand-pink shadow-lg shrink-0"
            >
               <img 
                src="/tracy.jpg" 
                alt="Tracy" 
                className="w-full h-full object-cover object-top"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "https://picsum.photos/seed/tracy-avatar/100/100";
                }}
              />
            </motion.div>
            <div className="flex flex-col">
              <span className="text-brand-dark">Tracy <span className="text-brand-pink">Celestina</span></span>
              <span className="text-brand-dark">Nworie</span>
            </div>
          </h1>
          
          <p className="text-xl md:text-2xl text-brand-dark/80 font-medium mb-8 leading-relaxed">
            Cybersecurity Enthusiast <span className="text-brand-blue">|</span> Digital Marketing Strategist <span className="text-brand-blue">|</span> Future GRC Specialist
          </p>
          
          <p className="text-gray-600 text-lg mb-10 max-w-xl leading-relaxed">
            I bridge the gap between business operations and IT security. Currently pursuing studies to build a career in Governance, Risk & Compliance (GRC).
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              to="/projects"
              className="bg-brand-dark text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-2 hover:bg-brand-pink transition-all shadow-lg shadow-brand-dark/20"
            >
              View Projects <ArrowRight size={20} />
            </Link>
            <Link
              to="/contact"
              className="bg-white text-brand-dark border-2 border-brand-dark/10 px-8 py-4 rounded-2xl font-bold hover:bg-brand-grey transition-all"
            >
              Contact Me
            </Link>
          </div>

          <div className="mt-12 flex items-center gap-8 border-t border-gray-100 pt-8">
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-brand-dark">10+</span>
              <span className="text-xs text-gray-500 uppercase tracking-widest font-bold">Certifications</span>
            </div>
            <div className="w-px h-10 bg-gray-200" />
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-brand-dark">3+</span>
              <span className="text-xs text-gray-500 uppercase tracking-widest font-bold">Years Exp.</span>
            </div>
            <div className="w-px h-10 bg-gray-200" />
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-brand-dark">Nigeria</span>
              <span className="text-xs text-gray-500 uppercase tracking-widest font-bold">Based</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative group"
        >
          <div className="relative z-10 rounded-[2rem] overflow-hidden shadow-2xl border-8 border-white aspect-[4/5] max-w-md mx-auto">
            <img
              src="/tracy.jpg"
              alt="Tracy Nworie"
              className="w-full h-full object-cover object-[center_20%] transition-transform duration-700 group-hover:scale-105"
              referrerPolicy="no-referrer"
              onError={(e) => {
                (e.target as HTMLImageElement).src = "https://picsum.photos/seed/tracy/800/1000";
              }}
            />
          </div>

          {/* Floating Cards */}
          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-6 -right-6 md:right-0 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-4 z-20 border border-gray-50"
          >
            <div className="w-12 h-12 bg-brand-pink/10 rounded-xl flex items-center justify-center text-brand-pink">
              <Globe size={24} />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Digital Marketing</p>
              <p className="font-bold text-brand-dark">Strategist</p>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 15, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute -bottom-6 -left-6 md:left-0 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-4 z-20 border border-gray-50"
          >
            <div className="w-12 h-12 bg-brand-yellow/10 rounded-xl flex items-center justify-center text-brand-yellow">
              <Award size={24} />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">3MTT Fellow</p>
              <p className="font-bold text-brand-dark">Cybersecurity</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
