import React from 'react';
import { Shield, Sparkles, Clock, HeartPulse, Zap, Award, Users, Microscope } from 'lucide-react';
import { motion } from 'motion/react';

const services = [
  {
    title: 'Precision Care',
    description: 'AI-driven diagnostics for absolute accuracy.',
    icon: Shield,
    className: 'md:col-span-2 md:row-span-2 bg-emerald-500 text-slate-950',
    iconColor: 'text-slate-950',
  },
  {
    title: 'Aesthetics',
    description: 'Artisanal smile design.',
    icon: Sparkles,
    className: 'bg-white/5 backdrop-blur-xl border-white/10',
    iconColor: 'text-emerald-400',
  },
  {
    title: 'Urgent',
    description: 'Instant response protocols.',
    icon: Clock,
    className: 'bg-white/5 backdrop-blur-xl border-white/10',
    iconColor: 'text-emerald-400',
  },
  {
    title: 'Robotics',
    description: 'Automated precision milling for perfect fits.',
    icon: Microscope,
    className: 'md:col-span-2 bg-white text-slate-950',
    iconColor: 'text-emerald-600',
  },
  {
    title: 'Alignment',
    description: 'Invisible correction.',
    icon: Zap,
    className: 'bg-white/5 backdrop-blur-xl border-white/10',
    iconColor: 'text-emerald-400',
  },
  {
    title: 'Concierge',
    description: 'VIP patient experience.',
    icon: Users,
    className: 'bg-white/5 backdrop-blur-xl border-white/10',
    iconColor: 'text-emerald-400',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-64 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-32 space-y-8 md:space-y-0">
          <div className="max-w-3xl">
            <h2 className="text-6xl md:text-9xl font-black tracking-tighter mb-8 uppercase leading-none">
              The <br />
              <span className="text-emerald-500">Protocol.</span>
            </h2>
            <p className="text-2xl text-slate-400 font-light leading-relaxed">
              Our methodology is rooted in the future. We've replaced traditional dentistry with a high-tech protocol that prioritizes biological integrity and aesthetic perfection.
            </p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-[220px]">
          {services.map((service, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              className={`p-10 rounded-[3rem] flex flex-col justify-between border transition-all group hover:scale-[1.02] ${service.className}`}
            >
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:rotate-12 ${service.className.includes('bg-white/5') ? 'bg-white/10' : 'bg-black/10'}`}>
                <service.icon className={`w-7 h-7 ${service.iconColor}`} />
              </div>
              <div>
                <h3 className="text-2xl font-black mb-2 uppercase tracking-tighter">{service.title}</h3>
                <p className={`text-sm leading-relaxed font-medium ${service.className.includes('text-slate-950') ? 'opacity-70' : 'text-slate-500'}`}>
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
