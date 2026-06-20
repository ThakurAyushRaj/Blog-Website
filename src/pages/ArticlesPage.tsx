import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Clock, User, ArrowUpRight } from 'lucide-react';
import { CreepyButton } from '../components/CreepyButton';
import { articles } from '../data/blog-data';

const ArticlesPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#D9D6D0] selection:bg-accent-red selection:text-[#D9D6D0]">
      <div className="pt-40 pb-24 px-6">
        <div className="max-w-[1440px] mx-auto">
          
          {/* Back Button */}
          <div className="mb-20">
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

          {/* Hero Header */}
          <div className="mb-32">
            <span className="font-sans text-[10px] font-bold text-accent-red uppercase tracking-[0.4em] mb-8 block">Archive 01</span>
            <h1 className="font-display text-[12vw] sm:text-[9vw] font-bold uppercase leading-[0.8] text-primary tracking-tighter mb-12">
              Insights & <br />
              <span className="italic font-medium">Perspectives</span>
            </h1>
            <p className="font-sans text-xl sm:text-2xl text-primary/60 max-w-2xl font-medium leading-tight">
              A curated collection of deep dives into real estate technology, strategy, and the future of relationship management.
            </p>
          </div>

          {/* Articles List */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-32">
            {articles.map((article) => (
              <Link to={`/article/${article.id}`} key={article.id} className="group block">
                <div className="aspect-[16/10] bg-primary mb-8 overflow-hidden relative">
                  <img 
                    src={article.image} 
                    alt={article.title}
                    className="w-full h-full object-cover opacity-80 mix-blend-luminosity group-hover:mix-blend-normal group-hover:scale-105 transition-all duration-700"
                  />
                  <div className="absolute top-6 right-6 w-12 h-12 rounded-full bg-[#D9D6D0] border border-primary flex items-center justify-center -rotate-45 group-hover:rotate-0 transition-transform duration-500">
                    <ArrowUpRight className="w-6 h-6 text-primary" />
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center gap-4 font-sans text-[10px] font-bold text-primary/40 uppercase tracking-widest">
                    <span>{article.category}</span>
                    <span className="w-1 h-1 rounded-full bg-primary/20" />
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {article.readTime}</span>
                  </div>
                  
                  <h2 className="font-display text-4xl sm:text-5xl font-bold uppercase tracking-tighter leading-[0.9] text-primary group-hover:text-accent-red transition-colors">
                    {article.title}
                  </h2>
                  
                  <p className="font-sans text-lg text-primary/60 leading-tight max-w-lg">
                    {article.summary}
                  </p>
                </div>
              </Link>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
};

export default ArticlesPage;
