import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Shield, Zap, Globe, Cpu, AlertTriangle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { GlassCard } from '../components/ui/GlassCard';

export default function Home() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative flex min-h-[90vh] items-center justify-center overflow-hidden px-4">
        {/* Animated Background */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&q=80&w=2000" 
            alt="Smart Cityscape" 
            className="h-full w-full object-cover opacity-20"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-950/80 to-slate-950" />
          
          {/* Animated Glows */}
          <motion.div 
            animate={{ 
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{ duration: 8, repeat: Infinity }}
            className="absolute -left-1/4 top-1/4 h-[500px] w-[500px] rounded-full bg-cyan-500/20 blur-[120px]" 
          />
          <motion.div 
            animate={{ 
              scale: [1.2, 1, 1.2],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{ duration: 10, repeat: Infinity }}
            className="absolute -right-1/4 bottom-1/4 h-[500px] w-[500px] rounded-full bg-purple-500/20 blur-[120px]" 
          />
        </div>

        <div className="container relative z-10 mx-auto max-w-5xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1.5 backdrop-blur-sm">
              <Zap className="h-4 w-4 text-cyan-400" />
              <span className="text-xs font-semibold tracking-wider text-cyan-400 uppercase">AI-Dynamic Intelligence v4.0</span>
            </div>
            
            <h1 className="mb-6 text-5xl font-bold tracking-tight text-white md:text-7xl lg:text-8xl italic uppercase">
              AI-Powered <br />
              <span className="bg-gradient-to-r from-cyan-400 via-cyan-500 to-blue-600 bg-clip-text text-transparent">
                Surveillance
              </span>
            </h1>
            
            <p className="mx-auto mb-10 max-w-2xl text-base font-medium italic text-slate-500 uppercase tracking-widest">
              Centralized Monitoring System • Active Protection Node v4.0
            </p>

            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link 
                to="/dashboard"
                className="group flex w-full items-center justify-center gap-2 rounded bg-cyan-500 px-8 py-4 text-xs font-bold uppercase tracking-widest text-black transition-all hover:bg-cyan-400 hover:shadow-[0_0_20px_rgba(34,211,238,0.4)] sm:w-auto"
              >
                Launch Dashboard
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link 
                to="/features"
                className="w-full rounded border border-slate-700 bg-slate-800/50 px-8 py-4 text-xs font-bold uppercase tracking-widest text-white backdrop-blur-md transition-all hover:bg-slate-800 sm:w-auto"
              >
                System Specs
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Quick Stats / Tech Highlight */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div 
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            <motion.div variants={item}>
              <GlassCard className="h-full border-cyan-500/20">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400 ring-1 ring-cyan-500/30">
                  <Globe className="h-6 w-6" />
                </div>
                <h3 className="mb-2 text-xl font-bold text-white">Cloud Integration</h3>
                <p className="text-slate-400">Deep integration with city-wide IoT networks for seamless data flow and storage.</p>
              </GlassCard>
            </motion.div>
            
            <motion.div variants={item}>
              <GlassCard className="h-full border-purple-500/20">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400 ring-1 ring-purple-500/30">
                  <Cpu className="h-6 w-6" />
                </div>
                <h3 className="mb-2 text-xl font-bold text-white">Edge Computing</h3>
                <p className="text-slate-400">Processing high-bandwidth video streams locally for near-zero latency AI detection.</p>
              </GlassCard>
            </motion.div>

            <motion.div variants={item}>
              <GlassCard className="h-full border-red-500/20">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-red-500/10 text-red-400 ring-1 ring-red-500/30">
                  <AlertTriangle className="h-6 w-6" />
                </div>
                <h3 className="mb-2 text-xl font-bold text-white">Incident Priority</h3>
                <p className="text-slate-400">Smart urgency classification system to ensure first responders react to critical issues first.</p>
              </GlassCard>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
