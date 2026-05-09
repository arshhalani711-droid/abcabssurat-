/* src/components/Contact.tsx */
import React from 'react';
import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Instagram, Facebook, Twitter, MessageCircle, Send } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 md:px-12 bg-matte-black relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold/5 blur-[120px] -z-10"></div>
      
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
          >
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-6 uppercase tracking-tighter">GET IN <span className="text-gold">TOUCH</span></h2>
            <p className="text-white/40 font-light mb-12 max-w-md">
              Have questions or need a specific booking? Reach out to us through any of these channels or visit our headquarters.
            </p>

            <div className="space-y-8 mb-12">
              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-2xl bg-gold/10 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-matte-black transition-all">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-[10px] text-white/30 uppercase tracking-widest font-bold">Call Concierge</p>
                  <p className="text-xl font-display font-bold">9904200020</p>
                </div>
              </div>
              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-2xl bg-gold/10 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-matte-black transition-all">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-[10px] text-white/30 uppercase tracking-widest font-bold">Email Us</p>
                  <p className="text-xl font-display font-bold">abcabssurat@gmail.com</p>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              {[
                { Icon: Instagram, href: "https://instagram.com", label: "Instagram" },
                { Icon: Facebook, href: "https://facebook.com", label: "Facebook" },
                { Icon: Twitter, href: "https://twitter.com", label: "Twitter" },
                { Icon: MessageCircle, href: "https://wa.me/919904200020", label: "WhatsApp" }
              ].map((item, idx) => (
                <motion.a
                  key={idx}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  whileHover={{ y: -5, color: '#D4AF37' }}
                  className="w-12 h-12 rounded-xl border border-white/10 flex items-center justify-center text-white/50 hover:border-gold transition-all"
                >
                  <item.Icon size={20} />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="glass-panel p-10 rounded-[3rem] border-white/5"
          >
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold text-gold tracking-widest ml-1">Full Name</label>
                  <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-4 focus:outline-none focus:border-gold/50 transition-all text-sm" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold text-gold tracking-widest ml-1">Email</label>
                  <input type="email" className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-4 focus:outline-none focus:border-gold/50 transition-all text-sm" placeholder="john@example.com" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold text-gold tracking-widest ml-1">Subject</label>
                <select className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-4 focus:outline-none focus:border-gold/50 transition-all text-sm">
                  <option>Corporate Contract</option>
                  <option>Event Booking</option>
                  <option>Feedback/Issue</option>
                  <option>General Inquiry</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold text-gold tracking-widest ml-1">Message</label>
                <textarea rows={4} className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-4 focus:outline-none focus:border-gold/50 transition-all text-sm resize-none" placeholder="How can we help you?"></textarea>
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-gold text-matte-black font-bold py-5 rounded-xl flex items-center justify-center gap-3 gold-glow"
              >
                SEND MESSAGE <Send size={18} />
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
