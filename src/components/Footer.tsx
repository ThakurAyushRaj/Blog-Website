import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowUpRight } from 'lucide-react';
import { CreepyButton } from './CreepyButton';

const Footer: React.FC = () => {
  return (
    <footer className="bg-primary text-base py-32 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 lg:gap-24">
          {/* Column 1: Brand */}
          <div className="space-y-8">
            <h2 className="font-display text-4xl font-bold uppercase tracking-tight">
              Estate <br /> Journal
            </h2>
            <div className="flex gap-6">
              {[Mail].map((Icon, i) => (
                <a key={i} href="#" className="hover:text-accent-red transition-colors">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Links */}
          <div className="space-y-8">
            <p className="font-sans text-[10px] font-bold text-base/40 uppercase tracking-[0.2em]">Platform</p>
            <ul className="space-y-4">
              {['Directory', 'Growth Hub', 'Insights', 'Guides'].map((link) => (
                <li key={link}>
                  <Link to="#" className="font-sans text-sm hover:text-accent-red transition-colors flex items-center gap-2 group">
                    {link} <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Company */}
          <div className="space-y-8">
            <p className="font-sans text-[10px] font-bold text-base/40 uppercase tracking-[0.2em]">Company</p>
            <ul className="space-y-4">
              {['About Us', 'Contact', 'Terms', 'Privacy'].map((link) => (
                <li key={link}>
                  <Link to="#" className="font-sans text-sm hover:text-accent-red transition-colors flex items-center gap-2 group">
                    {link} <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div className="space-y-8">
            <p className="font-sans text-[10px] font-bold text-base/40 uppercase tracking-[0.2em]">Newsletter</p>
            <div className="space-y-4">
              <input 
                type="email" 
                placeholder="YOUR EMAIL" 
                className="w-full bg-transparent border-b border-base/20 py-2 focus:outline-none focus:border-accent-red font-sans text-sm"
              />
              <div style={{ 
                '--cb-primary5': '#E4E2DD', 
                '--cb-primary6': '#DB4A2B',
                '--cb-black': '#E4E2DD',
                '--cb-text': '#1E1E1E'
              } as React.CSSProperties}>
                <CreepyButton>
                  Subscribe
                </CreepyButton>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-40 pt-10 border-t border-base/10 flex flex-col md:flex-row items-end justify-between gap-12">
          <div className="order-2 md:order-1">
            <p className="font-sans text-[10px] font-bold text-base/20 uppercase tracking-widest">
              © 2026 Estate Journal. All rights reserved.
            </p>
          </div>
          
          <div className="order-1 md:order-2">
            <h3 className="font-display text-[15vw] leading-none text-white/5 select-none pointer-events-none">
              2026
            </h3>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

