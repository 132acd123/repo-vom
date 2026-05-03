'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, EyeOff, ArrowRight, Check } from 'lucide-react';
import Link from 'next/link';

function Field({ label, type = 'text', placeholder }: { label: string; type?: string; placeholder: string }) {
  const [show, setShow] = useState(false);
  const isPassword = type === 'password';
  return (
    <div>
      <label className="block text-xs font-medium text-foreground/50 mb-1.5 tracking-wide">{label}</label>
      <div className="relative">
        <input
          type={isPassword && show ? 'text' : type}
          placeholder={placeholder}
          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm text-foreground placeholder:text-foreground/25 focus:outline-none focus:border-[#C9A84C]/40 transition-colors pr-10"
        />
        {isPassword && (
          <button onClick={() => setShow(!show)} className="absolute right-3 top-1/2 -translate-y-1/2 text-foreground/30 hover:text-foreground transition-colors">
            {show ? <EyeOff size={15} /> : <Eye size={15} />}
          </button>
        )}
      </div>
    </div>
  );
}

export default function LoginPage() {
  const [mode, setMode] = useState<'login' | 'register'>('login');

  const perks = ['Early access to exclusive drops', 'Member-only pricing', 'Free express shipping', 'Dedicated concierge support'];

  return (
    <div className="min-h-screen bg-obsidian pt-20 flex">
      {/* Left panel - decorative */}
      <div className="hidden lg:flex flex-col justify-between w-1/2 p-16 relative overflow-hidden bg-gradient-to-br from-obsidian to-[#0D0D1A]">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&q=80" alt="" className="w-full h-full object-cover opacity-10" />
          <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/80 to-transparent" />
        </div>
        <div className="relative z-10">
          <Link href="/"><span className="font-display text-3xl tracking-[0.2em] text-gold-gradient">LUXE</span></Link>
        </div>
        <div className="relative z-10">
          <h2 className="font-display text-4xl font-light text-foreground mb-4 leading-tight">
            The Inner Circle<br /><span className="text-gold-gradient italic">awaits you.</span>
          </h2>
          <div className="mt-8 space-y-3">
            {perks.map((perk) => (
              <div key={perk} className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-[#C9A84C]/20 border border-[#C9A84C]/40 flex items-center justify-center flex-shrink-0">
                  <Check size={10} className="text-[#C9A84C]" />
                </div>
                <p className="text-sm text-foreground/60">{perk}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="relative z-10">
          <p className="text-xs text-foreground/20">© 2025 LUXE. All rights reserved.</p>
        </div>
      </div>

      {/* Right panel - form */}
      <div className="flex-1 flex items-center justify-center px-6 py-16">
        <div className="w-full max-w-md">
          {/* Mode toggle */}
          <div className="flex p-1 bg-white/5 border border-white/10 rounded-full mb-10">
            {(['login', 'register'] as const).map((m) => (
              <motion.button
                key={m}
                onClick={() => setMode(m)}
                className={`flex-1 py-2.5 rounded-full text-sm font-medium transition-all capitalize ${mode === m ? 'bg-[#C9A84C] text-black' : 'text-foreground/50 hover:text-foreground'}`}
              >
                {m === 'login' ? 'Sign In' : 'Create Account'}
              </motion.button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div key={mode} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.25 }}>
              <h1 className="font-display text-3xl font-light text-foreground mb-2">
                {mode === 'login' ? 'Welcome back' : 'Join LUXE'}
              </h1>
              <p className="text-sm text-foreground/40 mb-8">
                {mode === 'login' ? 'Sign in to your account' : 'Create your account today'}
              </p>

              <div className="space-y-4">
                {mode === 'register' && (
                  <div className="grid grid-cols-2 gap-3">
                    <Field label="First Name" placeholder="John" />
                    <Field label="Last Name" placeholder="Doe" />
                  </div>
                )}
                <Field label="Email" type="email" placeholder="john@example.com" />
                <Field label="Password" type="password" placeholder="••••••••" />
                {mode === 'register' && <Field label="Confirm Password" type="password" placeholder="••••••••" />}
              </div>

              {mode === 'login' && (
                <div className="flex justify-end mt-2">
                  <button className="text-xs text-foreground/40 hover:text-[#C9A84C] transition-colors">Forgot password?</button>
                </div>
              )}

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="mt-8 w-full flex items-center justify-center gap-2 py-4 bg-gradient-to-r from-[#C9A84C] to-[#9A7A30] text-black font-semibold rounded-xl hover:from-[#E4C67A] hover:to-[#C9A84C] transition-all"
              >
                {mode === 'login' ? 'Sign In' : 'Create Account'}
                <ArrowRight size={16} />
              </motion.button>

              <div className="relative my-8">
                <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/10" /></div>
                <div className="relative flex justify-center"><span className="px-4 text-xs text-foreground/30 bg-obsidian">or continue with</span></div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {['Google', 'Apple'].map((provider) => (
                  <motion.button key={provider} whileHover={{ scale: 1.02 }} className="flex items-center justify-center gap-2 py-3 border border-white/10 rounded-xl text-sm font-medium text-foreground/60 hover:border-white/25 hover:text-foreground transition-all">
                    {provider}
                  </motion.button>
                ))}
              </div>

              {mode === 'register' && (
                <p className="mt-6 text-center text-xs text-foreground/30">
                  By creating an account, you agree to our{' '}
                  <Link href="#" className="text-[#C9A84C] hover:underline">Terms of Service</Link> and{' '}
                  <Link href="#" className="text-[#C9A84C] hover:underline">Privacy Policy</Link>
                </p>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
