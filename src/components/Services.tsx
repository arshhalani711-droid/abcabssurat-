/* src/components/Services.tsx */
import React from 'react';
import { motion } from 'motion/react';
import { Plane, Building2, Map, Heart, Clock, ShieldCheck, Zap, PhoneCall } from 'lucide-react';
import { cn } from '../lib/utils';

const SERVICES = [
  {
    icon: <Plane size={32} />,
    title: "AIRPORT PICKUP",
    desc: "Fixed price airport transfers with flight tracking and 45 mins free waiting time."
  },
  {
    icon: <Building2 size={32} />,
    title: "CORPORATE TRAVEL",
    desc: "Tailored mobility solutions for businesses, monthly billing and priority support."
  },
  {
    icon: <Map size={32} />,
    title: "OUTSTATION TRIPS",
    desc: "Safe and comfortable long-distance travel to nearby cities with verified drivers."
  },
  {
    icon: <Heart size={32} />,
    title: "WEDDING CARS",
    desc: "Make your special day more memorable with our decorated luxury car fleet."
  },
  {
    icon: <Clock size={32} />,
    title: "24/7 EMERGENCY",
    desc: "Reliable rides at any hour. Rapid response system for urgent travel needs."
  },
  {
    icon: <ShieldCheck size={32} />,
    title: "CITY TOUR",
    desc: "Explore Surat's heritage and business hubs with local expert drivers who know every corner."
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 px-6 md:px-12 bg-black relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.05)_0%,transparent_70%)]"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-gold font-bold tracking-[0.3em] uppercase text-xs mb-4"
          >
            Exclusive Solutions
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-display font-bold mb-6"
          >
            BEYOND JUST A <span className="text-gold">RIDE</span>
          </motion.h2>
          <div className="w-24 h-1 bg-gold mx-auto rounded-full mb-8"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ 
                y: -5,
                background: "rgba(255, 255, 255, 0.03)"
              }}
              className="p-8 rounded-[2.5rem] bg-white/[0.02] border border-white/5 group transition-all duration-500"
            >
              <div className="mb-6 inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gold/10 text-gold group-hover:bg-gold group-hover:text-matte-black transition-all duration-500 gold-glow">
                {service.icon}
              </div>
              <h3 className="text-xl font-display font-bold mb-4 tracking-tight group-hover:text-gold transition-colors">
                {service.title}
              </h3>
              <p className="text-sm text-white/40 font-light leading-relaxed mb-6">
                {service.desc}
              </p>
              <motion.button 
                whileHover={{ gap: '12px' }}
                className="flex items-center gap-2 text-[10px] font-bold text-gold uppercase tracking-[0.2em]"
              >
                Learn More <Zap size={12} />
              </motion.button>
            </motion.div>
          ))}
        </div>
        
        {/* Support Banner */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="mt-20 glass-panel rounded-[3rem] p-10 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8 border-gold/20"
        >
          <div className="max-w-xl text-center md:text-left">
            <h3 className="text-3xl font-display font-bold mb-4">Need a Custom Solution?</h3>
            <p className="text-white/50 font-light leading-relaxed">
              Contact our concierge desk for tailored corporate contracts, event transportation, or specialized travel requirements across Gujarat.
            </p>
          </div>
          <div className="flex gap-4">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gold text-matte-black px-8 py-4 rounded-full font-bold flex items-center gap-3 gold-glow"
            >
              <PhoneCall size={20} />
              CALL NOW
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              className="px-8 py-4 rounded-full border border-white/10 font-bold hover:bg-white/5 transition-all"
            >
              WHATSAPP
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
