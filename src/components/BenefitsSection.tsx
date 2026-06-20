import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, TrendingUp, Clock, ChartBarStacked, Users, Zap, HeartHandshake } from 'lucide-react';

const benefits = [
  {
    icon: TrendingUp,
    title: 'Lead Management',
    description: 'Capture, track, and nurture leads from multiple sources in one unified dashboard.',
    color: 'text-indigo-600',
    bg: 'bg-indigo-50',
  },
  {
    icon: Zap,
    title: 'Workflow Automation',
    description: 'Automate repetitive tasks — follow-up emails, appointment reminders, and status updates.',
    color: 'text-indigo-600',
    bg: 'bg-indigo-50',
  },
  {
    icon: HeartHandshake,
    title: 'Client Relationships',
    description: 'Build deeper connections with personalized communication histories and reminders.',
    color: 'text-indigo-600',
    bg: 'bg-indigo-50',
  },
  {
    icon: Clock,
    title: 'Time Efficiency',
    description: 'Reduce admin work by up to 60% with smart templates and calendar integrations.',
    color: 'text-indigo-600',
    bg: 'bg-indigo-50',
  },
  {
    icon: ChartBarStacked,
    title: 'Data & Analytics',
    description: 'Gain actionable insights into your pipeline health and revenue forecasts.',
    color: 'text-indigo-600',
    bg: 'bg-indigo-50',
  },
  {
    icon: Users,
    title: 'Team Collaboration',
    description: 'Assign leads, share notes, and track team performance with shared pipelines.',
    color: 'text-indigo-600',
    bg: 'bg-indigo-50',
  },
];

const BenefitsSection: React.FC = () => {
  return (
    <section className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-20">
          <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-[0.2em] mb-4 block">The Value</span>
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">
            Strategic <span className="italic font-medium text-slate-500">Advantages</span>
          </h2>
          <p className="text-slate-500 text-lg leading-relaxed">
            A comprehensive overview of how professional CRM integration redefines efficiency and relationship management in real estate.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 mb-20">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div
                key={index}
                className="group cursor-default"
              >
                <div className={`w-14 h-14 rounded-2xl ${benefit.bg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500`}>
                  <Icon className={`w-6 h-6 ${benefit.color}`} />
                </div>
                <h3 className="font-display font-bold text-slate-900 text-xl mb-3 tracking-tight group-hover:text-indigo-600 transition-colors">
                  {benefit.title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed font-medium">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link
            to="/benefits"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white font-semibold transition-all duration-200"
          >
            Explore All Benefits <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
