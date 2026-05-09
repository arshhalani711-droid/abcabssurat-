/* src/components/Trust.tsx */
import React from 'react';
import { motion } from 'motion/react';
import { Quote, Star, Users, Award, ShieldCheck, MapPinned } from 'lucide-react';

const REVIEWS = [
  {
    name: "Vikram Mehta",
    role: "Business Traveler",
    text: "The most reliable cab service in Surat. Always punctual and the luxury fleet is well maintained. Perfect for my corporate meetings.",
    rating: 5
  },
  {
    name: "Anjali Patel",
    role: "Frequent Flyer",
    text: "Airport pickups are stress-free with AB CAB. The driver waits with a sign and the cars are super comfortable.",
    rating: 5
  },
  {
    name: "Rajesh Varma",
    role: "Local Resident",
    text: "Luxury service at very reasonable rates. Their drivers are professional and know every shortcut in the city.",
    rating: 4
  }
];

const STATS = [
  { label: 'Happy Clients', value: '10K+', icon: <Users size={20} /> },
  { label: 'Total Rides', value: '50K+', icon: <MapPinned size={20} /> },
  { label: 'Luxury Cars', value: '80+', icon: <Award size={20} /> },
  { label: 'Safety Rating', value: '4.9/5', icon: <ShieldCheck size={20} /> },
];

export default function Trust() {
  return (
    <section className="py-24 px-6 md:px-12 bg-black relative">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-20 items-center mb-24">
          <div>
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-gold font-bold tracking-[0.3em] uppercase text-xs mb-4"
            >
              Testimonials
            </motion.p>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-6xl font-display font-bold mb-8"
            >
              TRUSTED BY <span className="text-gold">SURAT RIDERS</span>
            </motion.h2>
            <p className="text-white/40 font-light text-lg leading-relaxed mb-10">
              We take pride in providing more than just transport. We deliver an experience that keeps our customers coming back journey after journey.
            </p>
            
            <div className="grid grid-cols-2 gap-8">
              {STATS.map((stat, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="space-y-2"
                >
                  <div className="text-gold flex items-center gap-2">
                    {stat.icon}
                    <span className="text-2xl font-display font-bold">{stat.value}</span>
                  </div>
                  <p className="text-[10px] text-white/30 uppercase tracking-widest">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            {REVIEWS.map((review, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="glass-panel p-8 rounded-3xl relative"
              >
                <Quote className="absolute top-6 right-8 text-gold opacity-10" size={48} />
                <div className="flex gap-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} size={14} fill="#D4AF37" className="text-gold" />
                  ))}
                </div>
                <p className="text-white/70 italic text-sm mb-6 leading-relaxed">"{review.text}"</p>
                <div>
                  <h4 className="font-bold text-white tracking-tight">{review.name}</h4>
                  <p className="text-gold text-[10px] uppercase font-bold tracking-widest">{review.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
