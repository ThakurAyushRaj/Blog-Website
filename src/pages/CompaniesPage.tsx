import React, { useState } from 'react';
import { Search, SlidersHorizontal, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { crmCompanies } from '../data/crm-data';
import CRMCard from '../components/CRMCard';
import { CreepyButton } from '../components/CreepyButton';

const categories = ['All', 'Team CRM', 'All-in-One Platform', 'AI-Powered CRM', 'Budget CRM', 'Enterprise CRM', 'General CRM', 'Pipeline CRM', 'Lead Gen + CRM', 'Simple CRM', 'Relationship CRM', 'Marketing CRM'];

const CompaniesPage: React.FC = () => {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const navigate = useNavigate();

  const filtered = crmCompanies.filter((crm) => {
    const matchesSearch =
      crm.name.toLowerCase().includes(search.toLowerCase()) ||
      crm.description.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || crm.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-base pt-32 pb-24 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6">
        
        {/* Top Back Button */}
        <div className="mb-12">
          <div style={{ 
            '--cb-primary5': '#F8A348', 
            '--cb-primary6': '#F8A348',
            '--cb-black': '#1E1E1E',
            '--cb-text': '#E4E2DD'
          } as React.CSSProperties} className="inline-block">
            <CreepyButton onClick={() => navigate(-1)}>
              <span className="flex items-center gap-2">
                <ArrowLeft className="w-4 h-4" />
                Go Back
              </span>
            </CreepyButton>
          </div>
        </div>

        {/* Hero */}
        <div className="mb-20">
          <div className="max-w-3xl">
            <span className="font-sans text-[10px] font-bold text-accent-red uppercase tracking-[0.4em] mb-6 block">The Directory</span>
            <h1 className="font-display text-[12vw] sm:text-[8vw] font-bold uppercase text-primary leading-[0.8] tracking-tighter mb-8">
              CRM <span className="text-accent-red italic">Index</span>
            </h1>
            <p className="font-sans text-xl sm:text-2xl font-medium leading-tight text-primary/80 mb-12 max-w-2xl">
              Our comprehensive, unbiased analysis of the 20 most influential CRM platforms in today's real estate market.
            </p>

            {/* Search and Filter */}
            <div className="flex flex-col sm:flex-row gap-6 max-w-2xl">
              <div className="relative flex-1 group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-primary/50 group-focus-within:text-primary transition-colors" />
                <input
                  type="text"
                  placeholder="Search by name or feature..."
                  className="w-full pl-12 pr-4 py-4 bg-white border-[1.5px] border-primary text-primary placeholder-primary/40 focus:outline-none focus:ring-0 shadow-[4px_4px_0px_0px_#1E1E1E] transition-all font-sans font-medium rounded-none"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <div className="relative group">
                <SlidersHorizontal className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-primary/50 group-focus-within:text-primary transition-colors pointer-events-none" />
                <select
                  className="appearance-none pl-12 pr-10 py-4 bg-white border-[1.5px] border-primary text-primary focus:outline-none focus:ring-0 shadow-[4px_4px_0px_0px_#1E1E1E] transition-all cursor-pointer font-sans font-medium rounded-none"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 mb-12 border-b border-primary/10 pb-4">
          <span className="font-sans text-[10px] font-bold text-primary/60 uppercase tracking-widest">{filtered.length} results found</span>
        </div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-24 mb-32">
            {filtered.map((crm) => (
              <CRMCard key={crm.id} crm={crm} featured={crm.featured} />
            ))}
          </div>
        ) : (
          <div className="text-center py-32 border-[1.5px] border-primary/20 bg-white shadow-[8px_8px_0px_0px_#1E1E1E]">
            <p className="text-6xl mb-6">🔍</p>
            <h3 className="font-display text-4xl font-bold uppercase text-primary mb-4 tracking-tight">No results found</h3>
            <p className="font-sans text-xl text-primary/60">Try a different search term or category filter.</p>
          </div>
        )}

        {/* Bottom Back Button */}
        <div className="flex justify-center border-t border-primary/10 pt-20">
          <div style={{ 
            '--cb-primary5': '#F8A348', 
            '--cb-primary6': '#F8A348',
            '--cb-black': '#1E1E1E',
            '--cb-text': '#E4E2DD'
          } as React.CSSProperties}>
            <CreepyButton onClick={() => navigate(-1)}>
              <span className="flex items-center gap-2">
                <ArrowLeft className="w-4 h-4" />
                Go Back
              </span>
            </CreepyButton>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompaniesPage;
