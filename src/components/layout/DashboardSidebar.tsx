import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  BarChart3, 
  Video, 
  Bell, 
  Settings, 
  LogOut,
  ChevronRight
} from 'lucide-react';
import { cn } from '../../lib/utils';

export const DashboardSidebar: React.FC = () => {
  const links = [
    { name: 'Overview', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Live Feeds', path: '/feeds', icon: Video },
    { name: 'Analytics', path: '/analytics', icon: BarChart3 },
    { name: 'Alerts', path: '/alerts', icon: Bell },
  ];

  return (
    <aside className="fixed left-0 top-16 hidden h-[calc(100vh-64px)] w-64 border-r border-slate-800 bg-brand-sidebar lg:block">
      <div className="flex h-full flex-col p-4">
        <div className="flex-1 space-y-2">
          {links.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) => cn(
                "flex items-center justify-between rounded-lg px-4 py-3 transition-all",
                isActive 
                  ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/30" 
                  : "text-slate-500 hover:bg-slate-800 hover:text-slate-200"
              )}
            >
              <div className="flex items-center gap-3">
                <link.icon className="h-4 w-4" />
                <span className="text-xs font-bold uppercase tracking-widest">{link.name}</span>
              </div>
              <ChevronRight className="h-3 w-3 opacity-30" />
            </NavLink>
          ))}
        </div>

        <div className="border-t border-slate-800 pt-4 space-y-2">
          <button className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-xs font-bold uppercase tracking-widest text-slate-500 transition-all hover:bg-slate-800 hover:text-white">
            <Settings className="h-4 w-4" />
            <span>Settings</span>
          </button>
          <button className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-xs font-bold uppercase tracking-widest text-red-400/80 transition-all hover:bg-red-500/10 hover:text-red-400">
            <LogOut className="h-4 w-4" />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </aside>
  );
};
