import React from 'react';
import { motion } from 'motion/react';
import { 
  Activity, 
  AlertCircle, 
  MapPin, 
  Users, 
  Car, 
  MoreVertical,
  CheckCircle2,
  Clock
} from 'lucide-react';
import { GlassCard } from '../components/ui/GlassCard';
import { CAMERA_FEEDS, INCIDENTS } from '../constants';
import { DashboardSidebar } from '../components/layout/DashboardSidebar';

export default function Dashboard() {
  return (
    <div className="flex bg-slate-950 pt-16">
      <DashboardSidebar />
      
      <main className="flex-1 px-4 py-8 lg:ml-64 lg:px-8">
        <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-slate-800 pb-6">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-white uppercase italic">Centralized Monitoring</h1>
            <p className="text-slate-500 text-sm font-medium italic">OmniWatch Node v2.4.0 • Active System Gate</p>
          </div>
          <div className="flex items-center gap-3">
             <div className="flex items-center gap-2 px-3 py-1 bg-green-500/10 rounded border border-green-500/20">
              <span className="flex h-2 w-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-[10px] font-bold text-green-500 uppercase tracking-widest">Link Active</span>
            </div>
            <div className="text-[10px] font-mono text-slate-500">LATENCY: 12ms</div>
          </div>
        </header>

        {/* Stats Grid */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: 'Total Cameras', value: '1,284', icon: Activity, color: 'text-cyan-400', bg: 'bg-cyan-500/10' },
            { label: 'Active Incidents', value: '12', icon: AlertCircle, color: 'text-red-400', bg: 'bg-red-500/10' },
            { label: 'DailyFootfall', value: '45.2k', icon: Users, color: 'text-purple-400', bg: 'bg-purple-500/10' },
            { label: 'Traffic Density', value: '68%', icon: Car, color: 'text-amber-400', bg: 'bg-amber-500/10' },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <GlassCard className="p-4" gradient>
                <div className="flex items-center justify-between space-x-4">
                  <div>
                    <p className="text-sm font-medium text-slate-400">{stat.label}</p>
                    <p className="text-2xl font-bold text-white">{stat.value}</p>
                  </div>
                  <div className={`rounded-xl ${stat.bg} p-2 ${stat.color}`}>
                    <stat.icon className="h-6 w-6" />
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Live Feeds Section */}
          <div className="lg:col-span-2">
            <div className="mb-4 flex items-center justify-between border-l-4 border-cyan-500 pl-4">
              <h2 className="text-xl font-bold text-white uppercase tracking-tighter italic">Live Feeds</h2>
              <button className="text-[10px] font-bold uppercase tracking-widest text-cyan-400 hover:underline">Expand View</button>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {CAMERA_FEEDS.map((cam, i) => (
                <motion.div
                  key={cam.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                >
                  <GlassCard className="p-0 overflow-hidden group">
                    <div className="relative aspect-video w-full overflow-hidden">
                      <img 
                        src={cam.videoUrl} 
                        alt={cam.location} 
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute left-3 top-3 flex items-center gap-2 rounded-full bg-slate-950/60 px-2 py-1 backdrop-blur-md">
                        <span className={`h-2 w-2 rounded-full ${
                          cam.status === 'active' ? 'bg-green-500' : 
                          cam.status === 'warning' ? 'bg-amber-500' : 'bg-red-500'
                        }`} />
                        <span className="text-[10px] font-bold text-white uppercase tracking-wider">{cam.id}</span>
                      </div>
                      <div className="absolute right-3 top-3">
                        <button className="rounded-full bg-slate-950/60 p-1 text-white backdrop-blur-md hover:bg-slate-950">
                          <MoreVertical className="h-4 w-4" />
                        </button>
                      </div>
                      {/* Scanline Effect Overlay */}
                      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.1)_50%),linear-gradient(90deg,rgba(255,0,0,0.02),rgba(0,255,0,0.01),rgba(0,0,255,0.02))] bg-[length:100%_2px,3px_100%]" />
                    </div>
                    <div className="p-4">
                      <div className="mb-1 flex items-center gap-1.5 text-slate-400">
                        <MapPin className="h-3.5 w-3.5" />
                        <span className="text-xs font-medium">{cam.location}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-slate-500">{cam.type.charAt(0).toUpperCase() + cam.type.slice(1)} Feed</span>
                        <span className="text-[10px] text-slate-500">{cam.lastUpdate}</span>
                      </div>
                    </div>
                  </GlassCard>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Incident Timeline */}
          <div className="lg:col-span-1">
            <div className="mb-4 flex items-center justify-between border-l-4 border-purple-500 pl-4">
              <h2 className="text-xl font-bold text-white uppercase tracking-tighter italic">Security Log</h2>
              <button className="text-[10px] font-bold uppercase tracking-widest text-purple-400 hover:underline">Full Audit</button>
            </div>
            <GlassCard className="h-[calc(100%-44px)] space-y-6">
              {INCIDENTS.map((incident, i) => (
                <div key={incident.id} className="relative flex gap-4">
                  {i !== INCIDENTS.length - 1 && (
                    <div className="absolute left-[15px] top-10 h-full w-[2px] bg-white/5" />
                  )}
                  <div className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 ${
                    incident.severity === 'high' ? 'bg-red-500/10 text-red-400 ring-2 ring-red-400/20' :
                    incident.severity === 'medium' ? 'bg-amber-500/10 text-amber-400' :
                    'bg-green-500/10 text-green-400'
                  }`}>
                    {incident.status === 'resolved' ? <CheckCircle2 className="h-4 w-4" /> : <Clock className="h-4 w-4" />}
                  </div>
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">{incident.id}</span>
                      <span className="text-[10px] text-slate-500">{incident.timestamp.split(' ')[1]}</span>
                    </div>
                    <h4 className="text-sm font-bold text-white leading-tight">{incident.type}</h4>
                    <p className="text-xs text-slate-400">{incident.location}</p>
                    <p className="mt-2 text-xs leading-relaxed text-slate-500">
                      {incident.description}
                    </p>
                  </div>
                </div>
              ))}
              <button className="mt-4 w-full rounded-xl border border-white/5 bg-white/5 py-3 text-xs font-semibold text-white transition-all hover:bg-white/10">
                Generate Report
              </button>
            </GlassCard>
          </div>
        </div>
      </main>
    </div>
  );
}
