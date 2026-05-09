/* src/components/Fleet.tsx */
import React from 'react';
import { motion, useSpring } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '../lib/utils';

const FLEET_DATA = [
  { 
    id: 'sedan', 
    name: 'PREMIUM SEDAN', 
    price: '₹12/km', 
    color: '#D4AF37', 
  },
  { 
    id: 'suv', 
    name: 'ELITE PERFORMANCE', 
    price: '₹15/km', 
    color: '#1a1a1a', 
  },
  { 
    id: 'innova', 
    name: 'LUXURY MPV', 
    price: '₹22/km', 
    color: '#f0f0f0', 
  }
];

function FleetCard({ item }: { item: any, idx: number }) {
  const [hovered, setHovered] = React.useState(false);
  const mouseX = useSpring(0);
  const mouseY = useSpring(0);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x * 10);
    mouseY.set(y * -10);
  };

  return (
    <motion.div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => { 
        setHovered(false);
        mouseX.set(0); 
        mouseY.set(0); 
      }}
      onMouseMove={handleMouseMove}
      style={{ rotateX: mouseY, rotateY: mouseX, transformStyle: 'preserve-3d' }}
      whileHover={{ y: -15, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={cn(
        "glass-panel p-8 rounded-[3rem] border-white/5 relative group h-[350px] flex flex-col justify-end overflow-hidden transition-shadow duration-500",
        hovered ? "shadow-[0_20px_50px_rgba(212,175,55,0.15)] border-gold/20" : ""
      )}
    >
      {/* Decorative background glow */}
      <div 
        className="absolute top-0 right-0 w-64 h-64 blur-[100px] -translate-y-1/2 translate-x-1/2 transition-opacity duration-500"
        style={{ 
          backgroundColor: item.color === '#1a1a1a' ? '#D4AF37' : item.color, 
          opacity: hovered ? 0.15 : 0.05 
        }}
      ></div>

      <div className="relative z-10">
        <h3 className="text-xl font-display font-medium text-white/50 mb-1">{item.name}</h3>
        <p className="text-3xl font-bold text-gold">{item.price}</p>
        <p className="text-[10px] text-white/30 uppercase tracking-[0.3em] mt-4 font-bold">Chauffeur Driven • Premium Service</p>
      </div>
      
      <motion.button 
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="absolute bottom-8 right-8 w-12 h-12 rounded-full bg-gold text-matte-black flex items-center justify-center z-10"
      >
        <ArrowUpRight size={20} />
      </motion.button>
    </motion.div>
  );
}

export default function Fleet() {
  return (
    <section id="fleet" className="py-32 px-6 bg-matte-black overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-6xl font-display font-bold">OUR <span className="text-gold">FLEET</span></h2>
          <div className="h-px w-32 bg-gold/50 mt-4" />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {FLEET_DATA.map((item, idx) => (
            <FleetCard key={item.id} item={item} idx={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
