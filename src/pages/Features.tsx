import React from 'react';
import { motion } from 'motion/react';
import { GlassCard } from '../components/ui/GlassCard';
import { Navbar } from '../components/layout/Navbar';
import { 
  Camera, 
  BrainCircuit, 
  BellRing, 
  Map, 
  ShieldCheck, 
  CloudLightning,
  ChevronRight
} from 'lucide-react';

const FEATURES = [
  {
    title: "Real-time CCTV Monitoring",
    description: "Multi-stream UHD monitoring with automatic camera rotation and blind-spot detection.",
    icon: Camera,
    color: "from-cyan-400 to-blue-500"
  },
  {
    title: "AI Incident Detection",
    description: "Sophisticated neural networks identify accidents, fighting, or unauthorized perimeter entry in milliseconds.",
    icon: BrainCircuit,
    color: "from-purple-400 to-pink-500"
  },
  {
    title: "Traffic Flow Analytics",
    description: "Deep learning based vehicle counting, classification, and license plate recognition (ALPR).",
    icon: Map,
    color: "from-blue-400 to-indigo-500"
  },
  {
    title: "Instant Emergency Alerts",
    description: "Smart notification routing to local authorities based on event proximity and severity.",
    icon: BellRing,
    color: "from-red-400 to-orange-500"
  },
  {
    title: "Military-Grade Encryption",
    description: "End-to-end AES-256 encryption for all data streams, ensuring public privacy and data integrity.",
    icon: ShieldCheck,
    color: "from-green-400 to-emerald-500"
  },
  {
    title: "Hybrid Cloud Monitoring",
    description: "Seamless failover between on-premise storage and secure cloud backup for 100% uptime.",
    icon: CloudLightning,
    color: "from-amber-400 to-yellow-500"
  }
];

export default function Features() {
  return (
    <div className="bg-slate-950 min-h-screen pt-16">
      <Navbar />
      <section className="px-4 py-20">
        <div className="container mx-auto max-w-6xl">
          <div className="mb-16 text-center">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-4 text-4xl font-bold text-white md:text-6xl"
            >
              Engineered for <span className="text-cyan-400">Survival</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mx-auto max-w-2xl text-slate-400"
            >
              Our infrastructure is built on the latest advancements in artificial intelligence and network security to provide an uncompromised defensive layer for urban environments.
            </motion.p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <GlassCard className="group h-full p-8 hover:bg-white/10 transition-colors">
                  <div className={`mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${feature.color} p-3 text-white shadow-lg`}>
                    <feature.icon className="h-full w-full" />
                  </div>
                  <h3 className="mb-3 text-xl font-bold text-white group-hover:text-cyan-400 transition-colors">{feature.title}</h3>
                  <p className="mb-6 text-slate-400 leading-relaxed text-sm">
                    {feature.description}
                  </p>
                  <button className="flex items-center gap-2 text-xs font-bold text-white uppercase tracking-widest group-hover:gap-3 transition-all underline underline-offset-4 decoration-cyan-500/50">
                    Learn Technical Details
                    <ChevronRight className="h-3 w-3" />
                  </button>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
