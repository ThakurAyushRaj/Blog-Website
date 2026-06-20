import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { getFeaturedCRMs } from '../data/crm-data';
import CRMCard from './CRMCard';
import { CreepyButton } from './CreepyButton';

const FeaturedCRMs: React.FC = () => {
  const featured = getFeaturedCRMs();
  const navigate = useNavigate();

  return (
    <section className="bg-base overflow-hidden">
      {/* Category Divider */}
      <div className="w-full py-32 flex items-center justify-end px-6 border-b border-primary/5">
        <h2 className="font-display text-[12vw] uppercase leading-none text-primary/10 tracking-tighter select-none">
          Directory
        </h2>
      </div>

      <div className="max-w-[1440px] mx-auto px-6 py-24">
        {/* Header Metadata */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-12 mb-20">
          <div className="max-w-2xl">
            <p className="font-sans text-[10px] font-bold text-accent-red uppercase tracking-[0.3em] mb-4">Selection 01</p>
            <h3 className="font-display text-5xl sm:text-6xl font-bold text-primary mb-6">
              Curated <span className="italic font-medium text-accent-red">Excellence</span>
            </h3>
            <p className="font-sans text-lg text-primary/60 max-w-lg">
              A brutalist curation of real estate CRM platforms that define the modern industry standard.
            </p>
          </div>

          <Link to="/companies" className="flex items-center gap-3 text-primary font-bold uppercase tracking-widest text-sm group">
            Browse All
            <div className="w-10 h-10 rounded-full border border-primary flex items-center justify-center transition-all group-hover:bg-primary group-hover:text-base">
              <ArrowRight className="w-5 h-5" />
            </div>
          </Link>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-24">
          {featured.map((crm) => (
            <CRMCard key={crm.id} crm={crm} />
          ))}
          
          {/* View All Button */}
          <div className="flex items-center justify-center min-h-[300px]">
            <div style={{ 
              '--cb-primary5': '#E4E2DD', 
              '--cb-primary6': '#F8A348',
              '--cb-black': '#1E1E1E',
              '--cb-text': '#1E1E1E'
            } as React.CSSProperties}>
              <CreepyButton onClick={() => navigate('/companies')}>
                View All Directory
              </CreepyButton>
            </div>
          </div>
        </div>

        {/* Massive Footer CTA */}
        <div className="mt-40 py-40 border-t border-primary/5 flex flex-col items-center text-center">
          <h4 className="font-display text-[8vw] sm:text-[6vw] uppercase leading-[0.8] text-primary mb-12 tracking-tighter">
            Ready to <span className="text-accent-red italic">Scale?</span>
          </h4>
          <CreepyButton onClick={() => navigate('/companies')}>
            Access Full Directory
          </CreepyButton>
        </div>
      </div>
    </section>
  );
};

export default FeaturedCRMs;

