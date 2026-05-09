import React from 'react';
import { motion } from 'motion/react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts';
import { DashboardSidebar } from '../components/layout/DashboardSidebar';
import { GlassCard } from '../components/ui/GlassCard';
import { TRAFFIC_HISTORY, INCIDENT_DISTRIBUTION } from '../constants';
import { Download, Filter, TrendingUp, Calendar } from 'lucide-react';

const COLORS = ['#06b6d4', '#8b5cf6', '#ef4444', '#f59e0b', '#10b981'];

export default function Analytics() {
  return (
    <div className="flex bg-slate-950 pt-16 min-h-screen">
      <DashboardSidebar />
      
      <main className="flex-1 px-4 py-8 lg:ml-64 lg:px-8">
        <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-white">System Analytics</h1>
            <p className="text-slate-400">Data-driven insights for city management</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 rounded-lg bg-white/5 px-4 py-2 text-sm font-medium text-white transition-all hover:bg-white/10">
              <Calendar className="h-4 w-4" />
              Last 24 Hours
            </button>
            <button className="flex items-center gap-2 rounded-lg bg-cyan-500 px-4 py-2 text-sm font-medium text-white transition-all hover:bg-cyan-600">
              <Download className="h-4 w-4" />
              Export
            </button>
          </div>
        </header>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Traffic Density Area Chart */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <GlassCard className="h-[400px]">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-white">Traffic Density Flow</h3>
                  <p className="text-xs text-slate-500">Hourly density measured by sensor nodes</p>
                </div>
                <TrendingUp className="h-5 w-5 text-cyan-400" />
              </div>
              <div className="h-[280px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={TRAFFIC_HISTORY}>
                    <defs>
                      <linearGradient id="colorDensity" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                    <XAxis 
                      dataKey="time" 
                      stroke="#475569" 
                      fontSize={10} 
                      tickLine={false} 
                      axisLine={false}
                    />
                    <YAxis 
                      stroke="#475569" 
                      fontSize={10} 
                      tickLine={false} 
                      axisLine={false}
                      tickFormatter={(value) => `${value}%`}
                    />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#020617', 
                        border: '1px solid rgba(255,255,255,0.1)',
                        borderRadius: '8px',
                        fontSize: '12px'
                      }}
                      itemStyle={{ color: '#06b6d4' }}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="density" 
                      stroke="#06b6d4" 
                      strokeWidth={2}
                      fillOpacity={1} 
                      fill="url(#colorDensity)" 
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </GlassCard>
          </motion.div>

          {/* Incident Bar Chart */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
          >
            <GlassCard className="h-[400px]">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-white">Incident Timeline</h3>
                  <p className="text-xs text-slate-500">Frequency of reported incidents</p>
                </div>
                <Filter className="h-5 w-5 text-purple-400" />
              </div>
              <div className="h-[280px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={TRAFFIC_HISTORY}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                    <XAxis 
                      dataKey="time" 
                      stroke="#475569" 
                      fontSize={10} 
                      tickLine={false} 
                      axisLine={false}
                    />
                    <YAxis 
                      stroke="#475569" 
                      fontSize={10} 
                      tickLine={false} 
                      axisLine={false}
                    />
                    <Tooltip 
                      cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                      contentStyle={{ 
                        backgroundColor: '#020617', 
                        border: '1px solid rgba(255,255,255,0.1)',
                        borderRadius: '8px',
                        fontSize: '12px'
                      }}
                      itemStyle={{ color: '#8b5cf6' }}
                    />
                    <Bar 
                      dataKey="incidents" 
                      fill="#8b5cf6" 
                      radius={[4, 4, 0, 0]} 
                      barSize={20}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </GlassCard>
          </motion.div>

          {/* Incident Type Distribution */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-1"
          >
            <GlassCard className="h-[400px]">
              <h3 className="mb-2 text-lg font-bold text-white">Distribution by Type</h3>
              <p className="mb-6 text-xs text-slate-500">Incident categorization breakdown</p>
              <div className="h-[250px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={INCIDENT_DISTRIBUTION}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {INCIDENT_DISTRIBUTION.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip 
                       contentStyle={{ 
                        backgroundColor: '#020617', 
                        border: '1px solid rgba(255,255,255,0.1)',
                        borderRadius: '8px',
                        fontSize: '12px'
                      }}
                    />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </GlassCard>
          </motion.div>

          {/* Predictive Analysis Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-1"
          >
            <GlassCard className="h-[400px] flex flex-col justify-center text-center">
              <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-cyan-500/10 ring-4 ring-cyan-500/20">
                <Activity className="h-10 w-10 text-cyan-400" />
              </div>
              <h3 className="mb-2 text-xl font-bold text-white">AI-Predictive Engine</h3>
              <p className="mx-auto max-w-xs text-sm text-slate-400">
                Analyzing historical data trends to predict potential bottlenecks and security vulnerabilities before they occur.
              </p>
              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="rounded-xl border border-white/5 bg-white/5 p-4">
                  <p className="text-[10px] font-bold text-slate-500 uppercase">Congestion Prob.</p>
                  <p className="text-xl font-bold text-white">82%</p>
                </div>
                <div className="rounded-xl border border-white/5 bg-white/5 p-4">
                  <p className="text-[10px] font-bold text-slate-500 uppercase">Response Time</p>
                  <p className="text-xl font-bold text-white">-4.2m</p>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </main>
    </div>
  );
}

// Simple Activity icon import for local usage
import { Activity as ActivityIcon } from 'lucide-react';
const Activity = ActivityIcon;
