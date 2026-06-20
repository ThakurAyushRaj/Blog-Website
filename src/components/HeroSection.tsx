import React from 'react';
import { ArrowRight } from 'lucide-react';
import { ImageTrail } from './ImageTrail';
import { CreepyButton } from './CreepyButton';

const HeroSection: React.FC = () => {
  const trailImages = [
    'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1600607687931-ce8e0026e671?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1600607687644-aac4c1566905?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1600566752355-35792bedcfea?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
  ];

  return (
    <section className="relative min-h-screen flex items-center pt-32 lg:pt-40 overflow-hidden bg-base">
      <ImageTrail items={trailImages} variant={4} threshold={80} />

      {/* Animated Gradient Blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="blob bg-accent-red top-[-10%] right-[-10%] animate-pulse-slow" />
        <div className="blob bg-accent-orange bottom-[-20%] left-[-10%] animate-pulse-slow" style={{ animationDelay: '2s' }} />
        <div className="blob bg-accent-pink top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-30 blur-[200px]" />
      </div>

      <div className="relative w-full max-w-[1440px] mx-auto px-6 z-10 pointer-events-none mt-12 md:mt-24">
        <div className="flex flex-col gap-12">
          {/* Main Headline */}
          <div className="fade-in-up">
            <h1 className="text-[13vw] lg:text-[14vw] xl:text-[13vw] font-display font-bold uppercase leading-[0.8] text-primary tracking-[-0.05em] whitespace-nowrap">
              Estate <br />
              <span className="pl-[8vw] md:pl-[12vw] lg:pl-[10vw] text-accent-red italic font-medium">Journal</span>
            </h1>
          </div>

          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-12 fade-in-up" style={{ animationDelay: '0.2s' }}>
            {/* Subtext */}
            <div className="max-w-[400px]">
              <p className="font-sans text-xl sm:text-2xl font-medium leading-tight text-primary/80">
                A brutalist collection of CRM insights and strategies for the modern real estate vanguard.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-start gap-4 w-full sm:w-auto pointer-events-auto">
              <CreepyButton onClick={() => window.location.href = '/articles'}>
                Start Exploring
              </CreepyButton>
              <CreepyButton onClick={() => window.location.href = '/companies'}>
                Review Directory
              </CreepyButton>
            </div>
          </div>
        </div>

        {/* Bottom Bar Stats */}
        <div className="mt-32 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-primary/10 pt-10 fade-in-up" style={{ animationDelay: '0.4s' }}>
          {[
            { label: 'CRM Reviews', value: '20+' },
            { label: 'Weekly Insights', value: '12' },
            { label: 'Active Readers', value: '5k+' },
            { label: 'Expert Guides', value: '45' },
          ].map((stat, i) => (
            <div key={i}>
              <p className="text-3xl font-display font-bold text-primary mb-1">{stat.value}</p>
              <p className="text-[10px] font-sans font-bold uppercase tracking-[0.2em] text-primary/40">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

