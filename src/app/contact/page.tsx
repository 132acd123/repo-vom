'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, Send, Check } from 'lucide-react';

const CONTACT_INFO = [
  { icon: Mail, label: 'Email', value: 'concierge@luxe.store', desc: 'We respond within 2 hours' },
  { icon: Phone, label: 'Phone', value: '+1 (800) LUXE-000', desc: 'Mon–Sat, 9am–9pm EST' },
  { icon: MapPin, label: 'Showroom', value: '742 Fifth Avenue', desc: 'New York, NY 10022' },
  { icon: Clock, label: 'Hours', value: 'Mon–Sat: 10am–8pm', desc: 'Sunday: 12pm–6pm' },
];

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <div className="min-h-screen bg-background pt-20">
      {/* Header */}
      <div className="bg-obsidian py-16 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex items-center gap-3 mb-4"><div className="h-px w-8 bg-[#C9A84C]" /><span className="text-xs tracking-widest uppercase text-[#C9A84C]">Get in Touch</span></div>
            <h1 className="font-display text-5xl md:text-6xl font-light text-foreground">
              We're here<br />for <span className="text-gold-gradient italic">you.</span>
            </h1>
            <p className="mt-4 text-foreground/40 max-w-xl">Our concierge team is dedicated to ensuring your experience with LUXE is nothing short of extraordinary.</p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-6">
            {CONTACT_INFO.map(({ icon: Icon, label, value, desc }, i) => (
              <motion.div key={label} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }} className="flex items-start gap-4 p-5 rounded-2xl bg-white/3 border border-white/5 hover:border-[#C9A84C]/20 transition-all group">
                <div className="w-10 h-10 rounded-xl bg-[#C9A84C]/10 border border-[#C9A84C]/20 flex items-center justify-center flex-shrink-0 group-hover:bg-[#C9A84C]/20 transition-colors">
                  <Icon size={16} className="text-[#C9A84C]" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-foreground/30 mb-0.5">{label}</p>
                  <p className="font-medium text-foreground">{value}</p>
                  <p className="text-xs text-foreground/40 mt-0.5">{desc}</p>
                </div>
              </motion.div>
            ))}

            {/* Map placeholder */}
            <div className="rounded-2xl overflow-hidden h-40 bg-white/3 border border-white/5 relative">
              <img src="https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=800&q=80" alt="New York" className="w-full h-full object-cover opacity-30" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <MapPin size={24} className="text-[#C9A84C] mx-auto mb-1" />
                  <p className="text-xs text-foreground/60">742 Fifth Avenue, NYC</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} className="lg:col-span-3">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-2 gap-4">
                {['First Name', 'Last Name'].map((f) => (
                  <div key={f}>
                    <label className="block text-xs text-foreground/40 mb-1.5">{f}</label>
                    <input placeholder={f} className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm text-foreground placeholder:text-foreground/25 focus:outline-none focus:border-[#C9A84C]/40 transition-colors" />
                  </div>
                ))}
              </div>
              {['Email', 'Subject'].map((f) => (
                <div key={f}>
                  <label className="block text-xs text-foreground/40 mb-1.5">{f}</label>
                  <input type={f === 'Email' ? 'email' : 'text'} placeholder={f === 'Email' ? 'your@email.com' : 'How can we help?'} className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm text-foreground placeholder:text-foreground/25 focus:outline-none focus:border-[#C9A84C]/40 transition-colors" />
                </div>
              ))}
              <div>
                <label className="block text-xs text-foreground/40 mb-1.5">Message</label>
                <textarea rows={5} placeholder="Tell us how we can assist you..." className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm text-foreground placeholder:text-foreground/25 focus:outline-none focus:border-[#C9A84C]/40 transition-colors resize-none" />
              </div>

              {/* Topic selector */}
              <div>
                <label className="block text-xs text-foreground/40 mb-2">Topic</label>
                <div className="flex flex-wrap gap-2">
                  {['Order Support', 'Product Inquiry', 'Returns', 'Concierge', 'Partnership', 'Other'].map((t) => (
                    <button key={t} type="button" className="px-3 py-1.5 rounded-full text-xs border border-white/10 text-foreground/50 hover:border-[#C9A84C]/30 hover:text-[#C9A84C] transition-all">
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full flex items-center justify-center gap-2 py-4 rounded-xl font-semibold transition-all duration-300 ${
                  sent ? 'bg-green-500 text-white' : 'bg-gradient-to-r from-[#C9A84C] to-[#9A7A30] text-black hover:from-[#E4C67A] hover:to-[#C9A84C]'
                }`}
              >
                {sent ? <><Check size={16} /> Message Sent!</> : <><Send size={16} /> Send Message</>}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
