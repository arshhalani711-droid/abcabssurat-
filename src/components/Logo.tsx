/* src/components/Logo.tsx */
import React from 'react';
import { motion } from 'motion/react';

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`flex items-center gap-2 ${className}`}
    >
      <div className="relative w-10 h-10 flex items-center justify-center">
        <div className="absolute inset-0 bg-gold rounded-xl rotate-45 opacity-20 gold-glow animate-pulse"></div>
        <svg viewBox="0 0 100 100" className="w-8 h-8 fill-gold z-10">
          <path d="M20 50 L50 20 L80 50 L50 80 Z" className="opacity-50" />
          <path d="M35 50 L50 35 L65 50 L50 65 Z" />
          <text x="50" y="55" fontSize="30" textAnchor="middle" fill="white" fontWeight="bold" fontFamily="sans-serif">AB</text>
        </svg>
      </div>
      <div className="flex flex-col">
        <span className="text-xl font-display font-bold tracking-tighter leading-none text-gold-gradient">
          AB CAB
        </span>
        <span className="text-[10px] tracking-[0.3em] font-medium text-white/60 uppercase leading-none mt-1">
          Surat • Luxury
        </span>
      </div>
    </motion.div>
  );
}
