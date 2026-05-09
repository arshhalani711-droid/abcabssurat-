/* src/components/Footer.tsx */
import React from 'react';
import Logo from './Logo';
import { motion } from 'motion/react';
import { ArrowRight, Smartphone, Apple } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-black pt-24 pb-12 px-6 md:px-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-4 gap-12 mb-20">
          <div className="lg:col-span-2">
            <Logo className="mb-8" />
            <p className="text-white/40 font-light leading-relaxed max-w-sm mb-8">
              Surat's premier luxury cab agency, providing futuristic mobility solutions with a commitment to safety, comfort, and technological excellence.
            </p>
            <div className="flex gap-4">
              <motion.a 
                href="https://play.google.com"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -5 }}
                className="bg-white/5 border border-white/10 p-3 rounded-xl flex items-center gap-3 px-6 cursor-pointer"
              >
                <Smartphone size={20} className="text-gold" />
                <div className="text-left">
                  <span className="text-[8px] uppercase block text-white/40">Download on</span>
                  <span className="text-xs font-bold whitespace-nowrap">Google Play</span>
                </div>
              </motion.a>
              <motion.a 
                href="https://apple.com/app-store"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -5 }}
                className="bg-white/5 border border-white/10 p-3 rounded-xl flex items-center gap-3 px-6 cursor-pointer"
              >
                <Apple size={20} className="text-gold" />
                <div className="text-left">
                  <span className="text-[8px] uppercase block text-white/40">Download on</span>
                  <span className="text-xs font-bold whitespace-nowrap">App Store</span>
                </div>
              </motion.a>
            </div>
          </div>

          <div>
            <h4 className="text-gold font-bold uppercase tracking-widest text-xs mb-8">Quick Navigation</h4>
            <ul className="space-y-4">
              {['Home', 'Fleet', 'Services', 'Contact'].map(link => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} className="text-sm text-white/40 hover:text-white transition-colors">{link}</a>
                </li>
              ))}
              <li>
                <a href="/admin" className="text-[10px] text-white/10 hover:text-gold transition-colors uppercase font-bold tracking-[0.2em]">Admin Interface</a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-gold font-bold uppercase tracking-widest text-xs mb-8">Newsletter</h4>
            <p className="text-xs text-white/30 mb-6 font-light">Get luxury travel updates and exclusive offers across Surat.</p>
            <div className="relative">
              <input 
                type="email" 
                placeholder="Email Address" 
                className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-4 pr-12 focus:outline-none focus:border-gold/50 transition-all text-xs"
              />
              <button className="absolute right-4 top-1/2 -translate-y-1/2 text-gold">
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs text-white/20">© 2024 AB CAB SURAT. All Excellence Reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="text-[10px] uppercase font-bold tracking-widest text-white/20 hover:text-white transition-all">Privacy Policy</a>
            <a href="#" className="text-[10px] uppercase font-bold tracking-widest text-white/20 hover:text-white transition-all">Terms of Service</a>
            <a href="#" className="text-[10px] uppercase font-bold tracking-widest text-white/20 hover:text-white transition-all">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
