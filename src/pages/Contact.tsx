import React from 'react';
import { motion } from 'motion/react';
import { Navbar } from '../components/layout/Navbar';
import { GlassCard } from '../components/ui/GlassCard';
import { Send, MapPin, Mail, Phone, Twitter, Github, Linkedin } from 'lucide-react';

export default function Contact() {
  const [submitted, setSubmitted] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="bg-slate-950 min-h-screen pt-16">
      <Navbar />
      <section className="px-4 py-20">
        <div className="container mx-auto max-w-6xl">
          <div className="mb-16 grid gap-12 lg:grid-cols-2">
            
            {/* Info Column */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <h1 className="mb-6 text-5xl font-bold text-white md:text-6xl">
                Get in <span className="text-cyan-400">Touch</span>
              </h1>
              <p className="mb-12 text-slate-400 leading-relaxed max-w-md">
                Interested in deploying OmniWatch in your city? Reach out to our government relations team for a full system demonstration and regional assessment.
              </p>

              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="rounded-xl bg-cyan-500/10 p-3 text-cyan-400">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white">Global Headquarters</h4>
                    <p className="text-slate-400 text-sm">Tech Tower, Sector-99, Innovation City, IC 50021</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="rounded-xl bg-purple-500/10 p-3 text-purple-400">
                    <Mail className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white">Contact Email</h4>
                    <p className="text-slate-400 text-sm">government@omniwatch.city</p>
                    <p className="text-slate-400 text-sm">media@omniwatch.city</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="rounded-xl bg-blue-500/10 p-3 text-blue-400">
                    <Phone className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white">Emergency Support</h4>
                    <p className="text-slate-400 text-sm">+1 (800) OMNI-CITY</p>
                  </div>
                </div>
              </div>

              {/* Socials */}
              <div className="mt-12 flex gap-4">
                {[Twitter, Github, Linkedin].map((Icon, i) => (
                  <button key={i} className="rounded-full bg-white/5 p-3 text-slate-400 hover:bg-cyan-500/10 hover:text-cyan-400 transition-all">
                    <Icon className="h-5 w-5" />
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Form Column */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <GlassCard className="p-8">
                {submitted ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center py-20 text-center"
                  >
                    <div className="mb-4 rounded-full bg-green-500/20 p-4 text-green-500">
                      <Send className="h-8 w-8" />
                    </div>
                    <h3 className="text-2xl font-bold text-white">Transmission Received</h3>
                    <p className="text-slate-400">Our team will respond within 24 standard earth cycles.</p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid gap-6 md:grid-cols-2">
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Full Name</label>
                        <input 
                          required
                          type="text" 
                          placeholder="John Doe"
                          className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Email Address</label>
                        <input 
                          required
                          type="email" 
                          placeholder="john@city.gov"
                          className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Entity / City</label>
                      <input 
                        type="text" 
                        placeholder="Metropolis Government"
                        className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Inquiry Message</label>
                      <textarea 
                        required
                        rows={5}
                        placeholder="Tell us about your city's surveillance needs..."
                        className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 resize-none"
                      />
                    </div>
                    <button 
                      type="submit"
                      className="w-full rounded-xl bg-cyan-500 py-4 font-bold text-white transition-all hover:bg-cyan-600 shadow-lg shadow-cyan-500/20 active:scale-[0.98]"
                    >
                      Process Inquiry
                    </button>
                  </form>
                )}
              </GlassCard>
            </motion.div>

          </div>
        </div>
      </section>
    </div>
  );
}
