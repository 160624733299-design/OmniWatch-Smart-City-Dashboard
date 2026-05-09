import React from 'react';
import { Shield, Twitter, Github, Linkedin, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-white/5 bg-slate-950 px-4 py-20 overflow-hidden relative">
      {/* Decorative Blur */}
      <div className="absolute -right-20 -bottom-20 h-80 w-80 rounded-full bg-cyan-500/5 blur-[120px]" />
      
      <div className="container mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-4">
          {/* Brand Col */}
          <div className="lg:col-span-1">
            <Link to="/" className="mb-6 flex items-center gap-2">
              <div className="rounded-lg bg-cyan-500 p-1.5 shadow-lg shadow-cyan-500/20">
                <Shield className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tighter text-white">
                OMNI<span className="text-cyan-400">WATCH</span>
              </span>
            </Link>
            <p className="mb-8 text-sm text-slate-400 leading-relaxed">
              Pioneering the future of urban security through sophisticated AI surveillance and decentralized monitoring systems. Serving smart cities globally.
            </p>
            <div className="flex gap-4">
              {[Twitter, Github, Linkedin].map((Icon, i) => (
                <button key={i} className="text-slate-500 transition-colors hover:text-cyan-400">
                  <Icon className="h-5 w-5" />
                </button>
              ))}
            </div>
          </div>

          {/* Links Col 1 */}
          <div>
            <h4 className="mb-6 text-sm font-bold uppercase tracking-widest text-white">Platform</h4>
            <ul className="space-y-4 text-sm text-slate-400">
              <li><Link to="/features" className="hover:text-cyan-400 transition-colors">Surveillance Mesh</Link></li>
              <li><Link to="/features" className="hover:text-cyan-400 transition-colors">AI Processing</Link></li>
              <li><Link to="/dashboard" className="hover:text-cyan-400 transition-colors">Active Dashboard</Link></li>
              <li><Link to="/analytics" className="hover:text-cyan-400 transition-colors">City Analytics</Link></li>
            </ul>
          </div>

          {/* Links Col 2 */}
          <div>
            <h4 className="mb-6 text-sm font-bold uppercase tracking-widest text-white">Company</h4>
            <ul className="space-y-4 text-sm text-slate-400">
              <li><Link to="/contact" className="hover:text-cyan-400 transition-colors">About Mission</Link></li>
              <li><Link to="/contact" className="hover:text-cyan-400 transition-colors">Government Relations</Link></li>
              <li><Link to="/contact" className="hover:text-cyan-400 transition-colors">Press Inquiries</Link></li>
              <li><Link to="/contact" className="hover:text-cyan-400 transition-colors">Status Network</Link></li>
            </ul>
          </div>

          {/* Contact Col */}
          <div>
            <h4 className="mb-6 text-sm font-bold uppercase tracking-widest text-white">Contact</h4>
            <ul className="space-y-4 text-sm text-slate-400">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-cyan-500" />
                <span>support@omniwatch.city</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-cyan-500" />
                <span>+1 (800) OMNI-CITY</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-1 h-4 w-4 text-cyan-500" />
                <span>Innovation Gateway, <br />Sector-99, Smart City</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-20 flex flex-col items-center justify-between gap-6 border-t border-white/5 pt-8 md:flex-row">
          <p className="text-xs text-slate-500">
            © 2026 OmniWatch Surveillance Systems. All rights reserved by HighSec Urban Group.
          </p>
          <div className="flex gap-8 text-xs text-slate-500">
            <button className="hover:text-white transition-colors text-slate-400">Privacy Policy</button>
            <button className="hover:text-white transition-colors text-slate-400">Security Invariant</button>
            <button className="hover:text-white transition-colors text-slate-400">Legal Disclosure</button>
          </div>
        </div>
      </div>
    </footer>
  );
};
