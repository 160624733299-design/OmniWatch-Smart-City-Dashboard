import React from 'react';
import { cn } from '../../lib/utils';

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  gradient?: boolean;
}

export const GlassCard: React.FC<GlassCardProps> = ({ 
  children, 
  className, 
  gradient = false,
  ...props 
}) => {
  return (
    <div 
      className={cn(
        "relative overflow-hidden rounded-xl border border-slate-800 bg-brand-sidebar shadow-2xl",
        gradient && "bg-gradient-to-br from-brand-sidebar to-brand-bg",
        className
      )}
      {...props}
    >
      <div className="relative z-10 p-6">
        {children}
      </div>
      {/* Decorative subtle grid or accents */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#22d3ee 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
    </div>
  );
};
