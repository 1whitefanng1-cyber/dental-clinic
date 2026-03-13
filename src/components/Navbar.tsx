import React from 'react';
import { Menu, X, Calendar, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <nav className="fixed top-8 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-5xl">
      <div className="bg-white/5 backdrop-blur-3xl border border-white/10 rounded-full px-8 py-4 flex justify-between items-center shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
        <div className="flex items-center">
          <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center mr-3">
            <span className="text-slate-950 font-black text-lg">P</span>
          </div>
          <span className="text-lg font-black tracking-tighter uppercase hidden sm:block">PearlWhite</span>
        </div>
        
        <div className="hidden md:flex items-center space-x-10">
          <a href="#" className="text-sm font-bold uppercase tracking-widest hover:text-emerald-400 transition-colors">Protocol</a>
          <a href="#services" className="text-sm font-bold uppercase tracking-widest hover:text-emerald-400 transition-colors">Services</a>
          <a href="#about" className="text-sm font-bold uppercase tracking-widest hover:text-emerald-400 transition-colors">Philosophy</a>
          <a href="#contact" className="text-sm font-bold uppercase tracking-widest hover:text-emerald-400 transition-colors">Contact</a>
        </div>
        
        <div className="flex items-center space-x-4">
          <button className="p-2 text-white/50 hover:text-white transition-colors">
            <Search className="w-5 h-5" />
          </button>
          <button className="bg-emerald-500 text-slate-950 px-6 py-2 rounded-full font-black text-xs uppercase tracking-widest hover:scale-105 transition-transform">
            Book Now
          </button>
          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-white">
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="absolute top-full left-0 right-0 mt-4 bg-slate-900/90 backdrop-blur-3xl border border-white/10 rounded-[2rem] overflow-hidden p-8"
          >
            <div className="flex flex-col space-y-6 text-center">
              <a href="#" className="text-2xl font-black uppercase tracking-tighter">Protocol</a>
              <a href="#services" className="text-2xl font-black uppercase tracking-tighter">Services</a>
              <a href="#about" className="text-2xl font-black uppercase tracking-tighter">Philosophy</a>
              <a href="#contact" className="text-2xl font-black uppercase tracking-tighter">Contact</a>
              <button className="w-full bg-emerald-500 text-slate-950 px-6 py-4 rounded-2xl font-black text-lg uppercase tracking-widest">
                Book Appointment
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
