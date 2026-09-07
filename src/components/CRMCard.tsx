import React from 'react';
import { Link } from 'react-router-dom';
import { Star, ArrowRight } from 'lucide-react';
import type { CRMCompany } from '../data/crm-data';

interface CRMCardProps {
  crm: CRMCompany;
  featured?: boolean;
}

const CRMCard: React.FC<CRMCardProps> = ({ crm }) => {
  return (
    <Link 
      to={`/companies/${crm.id}`}
      className="group block fade-in-up"
    >
      <div className="relative aspect-square bg-primary/5 overflow-hidden mb-6">
        <div className="absolute inset-0 flex items-center justify-center text-8xl grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110">
          {crm.logo}
        </div>
        
        {/* Hover Accent Overlay */}
        <div className="absolute inset-0 bg-accent-pink/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out mix-blend-multiply" />
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <p className="font-sans text-[10px] font-bold text-primary/40 uppercase tracking-[0.2em]">
            {crm.category}
          </p>
          <div className="flex items-center gap-1">
            <Star className="w-3 h-3 text-accent-red fill-accent-red" />
            <span className="text-[10px] font-bold text-primary">{crm.rating}</span>
          </div>
        </div>

        <h3 className="font-sans text-sm font-bold uppercase tracking-[0.15em] text-primary group-hover:text-accent-pink transition-colors">
          {crm.name}
        </h3>

        <div className="flex items-center justify-between pt-2 border-t border-primary/5">
          <p className="font-sans text-xs font-medium text-[#444444]">
            Starts at {crm.pricing}
          </p>
          <ArrowRight className="w-4 h-4 text-primary opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
        </div>
      </div>
    </Link>
  );
};

export default CRMCard;

//xyz