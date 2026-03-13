import React from 'react';
import { Mail, Phone, MapPin, Clock, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';

export default function Contact() {
  return (
    <section id="contact" className="py-64 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-32">
          <div>
            <h2 className="text-6xl md:text-9xl font-black tracking-tighter uppercase leading-none mb-12">
              Join the <br />
              <span className="text-emerald-500 italic">Elite.</span>
            </h2>
            <p className="text-2xl text-slate-400 font-light mb-16 leading-relaxed">
              We operate on a limited patient basis to ensure absolute focus. Apply for your consultation today.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="space-y-2">
                <p className="text-xs uppercase tracking-[0.3em] text-slate-500 font-bold">Direct Line</p>
                <p className="text-2xl font-black">+1 (888) SMILE-AI</p>
              </div>
              <div className="space-y-2">
                <p className="text-xs uppercase tracking-[0.3em] text-slate-500 font-bold">Inquiries</p>
                <p className="text-2xl font-black">concierge@pearlwhite.ai</p>
              </div>
              <div className="space-y-2">
                <p className="text-xs uppercase tracking-[0.3em] text-slate-500 font-bold">Studio</p>
                <p className="text-2xl font-black">77 Future Way, SF</p>
              </div>
              <div className="space-y-2">
                <p className="text-xs uppercase tracking-[0.3em] text-slate-500 font-bold">Availability</p>
                <p className="text-2xl font-black">By Appointment Only</p>
              </div>
            </div>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white/5 backdrop-blur-3xl p-12 rounded-[4rem] border border-white/10"
          >
            <form className="space-y-10">
              <div className="space-y-6">
                <input type="text" className="w-full bg-transparent border-b border-white/20 py-4 text-2xl font-light focus:border-emerald-500 outline-none transition-colors placeholder:text-white/20" placeholder="YOUR NAME" />
                <input type="email" className="w-full bg-transparent border-b border-white/20 py-4 text-2xl font-light focus:border-emerald-500 outline-none transition-colors placeholder:text-white/20" placeholder="EMAIL ADDRESS" />
                <textarea rows={3} className="w-full bg-transparent border-b border-white/20 py-4 text-2xl font-light focus:border-emerald-500 outline-none transition-colors placeholder:text-white/20" placeholder="YOUR VISION"></textarea>
              </div>
              <button type="submit" className="group flex items-center space-x-4 text-4xl font-black tracking-tighter uppercase hover:text-emerald-500 transition-colors">
                <span>Submit Application</span>
                <ArrowUpRight className="w-10 h-10 group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
