import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Clock, User } from 'lucide-react';
import { CreepyButton } from './CreepyButton';
import { articles } from '../data/blog-data';



const BlogSection: React.FC = () => {
  const buttonColors = [
    { p5: '#8B5CF6', p6: '#1E1E1E', text: '#E4E2DD' }, // Violet
    { p5: '#F8A348', p6: '#1E1E1E', text: '#E4E2DD' }, // Orange
    { p5: '#FF89A9', p6: '#1E1E1E', text: '#E4E2DD' }, // Pink
    { p5: '#6366F1', p6: '#1E1E1E', text: '#E4E2DD' }, // Blue
    { p5: '#10B981', p6: '#1E1E1E', text: '#E4E2DD' }, // Emerald
  ];

  return (
    <section className="bg-[#D9D6D0] py-40 border-y border-primary/10 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6">
        <div className="grid grid-cols-12 gap-12 lg:gap-24">
          {/* Left 8 cols: Headline */}
          <div className="col-span-12 lg:col-span-8">
            <button 
              className="px-6 py-2 bg-accent-orange text-white border-[1.5px] border-primary font-sans text-[10px] font-bold uppercase tracking-[0.4em] mb-12 shadow-[4px_4px_0px_0px_#1E1E1E] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_#1E1E1E] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all cursor-pointer"
              onClick={() => {/* Add functionality if needed */}}
            >
              Campaign 01
            </button>
            <h2 className="font-display text-[10vw] sm:text-[7vw] font-bold uppercase leading-[0.85] text-primary tracking-tighter">
              New <span className="italic font-medium">perspectives</span> <br />
              on growth & <br />
              <span className="text-accent-red">Modern</span> efficiency.
            </h2>
            
            <div className="mt-20 max-w-lg">
              <p className="font-sans text-xl text-primary/60 leading-tight">
                Stay ahead of the market with our expert analysis on technology, lead generation, and business growth.
              </p>
            </div>
          </div>

          {/* Right 4 cols: Vertical Stack */}
          <div className="col-span-12 lg:col-span-4 flex flex-col justify-end">
            <div className="border-t border-primary/20 pt-12 space-y-10">
              {articles.map((post, i) => {
                const colors = buttonColors[i % buttonColors.length];
                return (
                  <div key={i} className="flex flex-col">
                    <span className="font-sans text-[10px] font-extrabold text-primary/70 uppercase tracking-widest mb-3">
                      {post.category} — {post.readTime}
                    </span>
                    <Link to={`/article/${post.id || 'real-estate-crm'}`} className="block w-full">
                      <CreepyButton 
                        className="w-full"
                        style={{ 
                          '--cb-primary5': colors.p5,
                          '--cb-text': colors.text
                        } as React.CSSProperties}
                      >
                        <span className="font-sans text-sm font-bold uppercase tracking-tight">
                          {post.title}
                        </span>
                      </CreepyButton>
                    </Link>
                  </div>
                );
              })}
            </div>
            
            <div className="mt-20 pt-12 border-t border-primary/20">
              <Link to="/articles" className="block w-full">
                <CreepyButton className="w-full">
                  View All Articles
                </CreepyButton>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BlogSection;

