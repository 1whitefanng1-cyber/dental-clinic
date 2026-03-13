import React from 'react';
import Navbar from './components/Navbar';
import Hero3D from './components/Hero3D';
import Services from './components/Services';
import Contact from './components/Contact';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { ArrowRight, Star, CheckCircle2, Sparkles, Shield, Zap } from 'lucide-react';

export default function App() {
  const { scrollYProgress } = useScroll();
  
  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 0.8]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  return (
    <div className="relative min-h-screen bg-slate-950 font-sans text-white overflow-x-hidden selection:bg-emerald-500 selection:text-white">
      <Navbar />
      
      {/* Cinematic Overlays */}
      <div className="fixed inset-0 pointer-events-none z-[100] opacity-[0.03]">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] brightness-100 contrast-150" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%]" />
      </div>

      {/* Persistent 3D Background */}
      <Hero3D />

      <main className="relative z-10">
        {/* Hero Section */}
        <section className="h-screen flex flex-col items-center justify-center text-center px-4">
          <motion.div
            style={{ scale: heroScale, opacity: heroOpacity }}
            className="max-w-5xl"
          >
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: "circOut" }}
            >
              <h1 className="text-[12vw] lg:text-[10vw] font-black leading-[0.8] tracking-tighter uppercase mb-8">
                Future <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-blue-500">Smiles.</span>
              </h1>
            </motion.div>
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 1 }}
              className="text-xl md:text-2xl text-slate-400 max-w-2xl mx-auto mb-12 font-light tracking-wide"
            >
              We don't just fix teeth. We engineer confidence. Experience the intersection of high-art and medical precision.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8 }}
              className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6"
            >
              <button className="group relative px-10 py-5 bg-emerald-500 text-slate-950 font-black text-xl rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95">
                <span className="relative z-10">BOOK THE FUTURE</span>
                <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              </button>
              <button className="px-10 py-5 border border-white/20 rounded-full font-bold text-xl hover:bg-white/10 transition-all">
                EXPLORE TECH
              </button>
            </motion.div>
          </motion.div>
          
          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 text-slate-500"
          >
            <p className="text-xs uppercase tracking-[0.5em] mb-2">Scroll to discover</p>
            <div className="w-px h-12 bg-gradient-to-b from-emerald-500 to-transparent mx-auto" />
          </motion.div>
        </section>

        {/* Immersive Storytelling Section */}
        <section className="py-64 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-32 items-center">
            <div className="relative group">
              <motion.div 
                whileHover={{ scale: 1.02 }}
                className="relative z-10 rounded-[4rem] overflow-hidden border border-white/10 aspect-[3/4]"
              >
                <img 
                  src="https://picsum.photos/seed/dental-robot/1200/1600" 
                  alt="Microscopic Precision" 
                  className="w-full h-full object-cover grayscale brightness-50 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-1000"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
              </motion.div>
              
              {/* Floating UI Elements */}
              <motion.div 
                animate={{ y: [0, -20, 0] }}
                transition={{ repeat: Infinity, duration: 4 }}
                className="absolute -top-10 -right-10 p-8 bg-white/5 backdrop-blur-2xl rounded-3xl border border-white/10 z-20"
              >
                <Zap className="text-emerald-400 w-8 h-8 mb-4" />
                <p className="text-2xl font-black">0.01mm</p>
                <p className="text-xs text-slate-500 uppercase tracking-widest">Precision Threshold</p>
              </motion.div>
            </div>
            
            <div className="space-y-12">
              <h2 className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.8] uppercase">
                Beyond <br />
                <span className="text-emerald-500 italic">Imagination.</span>
              </h2>
              <p className="text-2xl text-slate-400 font-light leading-relaxed">
                Our lab is where biology meets digital fabrication. We use AI-driven diagnostics and robotic milling to create restorations that are indistinguishable from nature.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {[
                  { icon: Sparkles, title: "Artistry", desc: "Hand-finished aesthetics." },
                  { icon: Shield, title: "Durability", desc: "Aerospace-grade materials." }
                ].map((item, i) => (
                  <div key={i} className="p-8 bg-white/5 rounded-3xl border border-white/10 hover:bg-white/10 transition-all">
                    <item.icon className="text-emerald-400 w-8 h-8 mb-4" />
                    <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                    <p className="text-slate-500 text-sm">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Dynamic Services Grid */}
        <Services />

        {/* Cinematic CTA */}
        <section className="py-64 relative overflow-hidden">
          <div className="absolute inset-0 -z-20">
            <img 
              src="https://picsum.photos/seed/identity/1920/1080?blur=10" 
              alt="Atmospheric Background" 
              className="w-full h-full object-cover opacity-20"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute inset-0 bg-emerald-600/20 blur-[200px] -z-10" />
          <div className="max-w-7xl mx-auto px-4 text-center">
            <motion.h2 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              className="text-7xl md:text-[12vw] font-black tracking-tighter uppercase leading-none mb-16"
            >
              Your New <br />
              <span className="outline-text">Identity.</span>
            </motion.h2>
            <button className="px-16 py-8 bg-white text-slate-950 font-black text-2xl rounded-full hover:scale-110 transition-transform shadow-[0_0_50px_rgba(16,185,129,0.3)]">
              START THE TRANSFORMATION
            </button>
          </div>
        </section>

        <Contact />
      </main>

      <footer className="bg-slate-950 py-32 border-t border-white/5 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end space-y-12 md:space-y-0">
            <div>
              <div className="flex items-center mb-8">
                <div className="w-12 h-12 bg-emerald-500 rounded-2xl flex items-center justify-center mr-4">
                  <span className="text-slate-950 font-black text-2xl">P</span>
                </div>
                <span className="text-3xl font-black tracking-tighter uppercase">PearlWhite</span>
              </div>
              <p className="text-slate-500 max-w-sm text-lg">
                The future of dental aesthetics. <br />
                San Francisco • London • Dubai
              </p>
            </div>
            
            <div className="text-right">
              <p className="text-slate-500 mb-4 uppercase tracking-widest text-xs">Stay Connected</p>
              <div className="flex space-x-8 text-2xl font-black tracking-tighter uppercase">
                <a href="#" className="hover:text-emerald-500 transition-colors">Instagram</a>
                <a href="#" className="hover:text-emerald-500 transition-colors">Behance</a>
                <a href="#" className="hover:text-emerald-500 transition-colors">Vimeo</a>
              </div>
            </div>
          </div>
          <div className="mt-32 pt-8 border-t border-white/5 flex justify-between items-center text-slate-600 text-xs uppercase tracking-widest">
            <p>© 2026 PearlWhite. Engineered for Perfection.</p>
            <p>Designed by AI Studio</p>
          </div>
        </div>
      </footer>

      <style>{`
        .outline-text {
          color: transparent;
          -webkit-text-stroke: 1px rgba(255,255,255,0.3);
        }
        @media (min-width: 1024px) {
          .outline-text {
            -webkit-text-stroke: 2px rgba(255,255,255,0.3);
          }
        }
      `}</style>
    </div>
  );
}
