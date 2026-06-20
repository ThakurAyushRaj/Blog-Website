import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, TrendingUp, Zap, HeartHandshake, Clock, ChartBarStacked, Users, CircleCheck } from 'lucide-react';
import { CreepyButton } from '../components/CreepyButton';

const benefits = [
  {
    icon: TrendingUp,
    title: 'Supercharged Lead Management',
    color: 'from-blue-500 to-blue-600',
    bg: 'bg-blue-50',
    iconColor: 'text-blue-600',
    points: [
      'Capture leads from 200+ sources automatically',
      'Score and prioritize leads with AI',
      'Never miss a follow-up with smart reminders',
      'Route leads to the right agent instantly',
    ],
    description: 'A Real Estate CRM acts as your lead command center. Instead of manually entering leads from Zillow, Realtor.com, Facebook ads, and your website, a CRM aggregates them all automatically — then helps you prioritize who to contact first based on lead behavior and buying signals.',
  },
  {
    icon: Zap,
    title: 'Intelligent Workflow Automation',
    color: 'from-violet-500 to-violet-600',
    bg: 'bg-violet-50',
    iconColor: 'text-violet-600',
    points: [
      'Send automated email & text sequences',
      'Trigger tasks based on lead activity',
      'Schedule market report delivery',
      'Automate appointment confirmations',
    ],
    description: 'Automation is where CRMs deliver their biggest ROI. A well-configured CRM can handle your entire lead nurture process — sending the right message at the right time based on what a prospect does (or doesn\'t do). This keeps your pipeline moving without constant manual effort.',
  },
  {
    icon: HeartHandshake,
    title: 'Deeper Client Relationships',
    color: 'from-rose-500 to-rose-600',
    bg: 'bg-rose-50',
    iconColor: 'text-rose-600',
    points: [
      'Full conversation history at a glance',
      'Birthday and anniversary reminders',
      'Personalized follow-up suggestions',
      'Track client preferences and notes',
    ],
    description: 'The best agents remember the little things. CRMs make this effortless by storing every interaction, preference, and personal detail. When you call a past client on their home anniversary or remember their daughter\'s name, you build the kind of trust that generates referrals for years.',
  },
  {
    icon: Clock,
    title: 'Time & Efficiency Gains',
    color: 'from-amber-500 to-orange-500',
    bg: 'bg-amber-50',
    iconColor: 'text-amber-600',
    points: [
      'Reduce admin work by up to 60%',
      'Templates for common communications',
      'Bulk email and text capabilities',
      'Integrated calendar management',
    ],
    description: 'The average agent wastes 2–3 hours per day on administrative tasks that a CRM can automate. That time reclaimed means more prospecting, more appointments, and more closings. Agents using CRMs consistently report 40–60% reductions in time spent on routine tasks.',
  },
  {
    icon: ChartBarStacked,
    title: 'Data-Driven Decision Making',
    color: 'from-emerald-500 to-teal-600',
    bg: 'bg-emerald-50',
    iconColor: 'text-emerald-600',
    points: [
      'Track lead source ROI clearly',
      'Monitor pipeline health in real time',
      'Forecast revenue with confidence',
      'Identify best-performing agents',
    ],
    description: 'What gets measured gets improved. CRM analytics give you a clear view of where your leads come from, which sources convert best, and where deals are getting stuck. This data allows you to double down on what\'s working and stop wasting money on what isn\'t.',
  },
  {
    icon: Users,
    title: 'Seamless Team Collaboration',
    color: 'from-cyan-500 to-blue-500',
    bg: 'bg-cyan-50',
    iconColor: 'text-cyan-600',
    points: [
      'Transparent lead ownership rules',
      'Shared team calendar visibility',
      'Agent performance dashboards',
      'Role-based access control',
    ],
    description: 'For teams and brokerages, a CRM creates a single source of truth that keeps everyone aligned. Lead distribution rules ensure fair routing, shared notes prevent duplicated outreach, and performance dashboards give team leaders clear visibility into what each agent is working on.',
  },
];

const BenefitsPage: React.FC = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <div className="hero-gradient pt-40 pb-24">
        <div className="max-w-4xl mx-auto px-4">
          <div style={{ 
            '--cb-primary5': '#F8A348', 
            '--cb-primary6': '#F8A348',
            '--cb-black': '#1E1E1E',
            '--cb-text': '#E4E2DD'
          } as React.CSSProperties} className="mb-10 inline-block">
            <CreepyButton onClick={() => navigate(-1)}>
              <span className="flex items-center gap-2">
                <ArrowLeft className="w-4 h-4" />
                Go Back
              </span>
            </CreepyButton>
          </div>
          <span className="text-[10px] font-bold text-indigo-300 uppercase tracking-[0.2em] mb-6 block">The Value Proposition</span>
          <h1 className="font-display text-5xl sm:text-7xl font-extrabold text-white mb-8 tracking-tighter">
            The <span className="text-indigo-400 italic">Competitive Edge</span>
          </h1>
          <p className="text-white/50 text-xl max-w-2xl leading-relaxed font-medium">
            Discover how the right CRM infrastructure transforms standard practices into high-performance business outcomes.
          </p>
        </div>
      </div>

      {/* Intro stat bar */}
      <div className="bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
            {[
              { value: '60%', label: 'Less admin time' },
              { value: '3x', label: 'More lead conversions' },
              { value: '40%', label: 'Revenue increase' },
              { value: '5x', label: 'Better client retention' },
            ].map((stat, i) => (
              <div key={i}>
                <p className="font-display text-3xl font-bold text-blue-400 mb-1">{stat.value}</p>
                <p className="text-slate-400 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Benefits */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 space-y-14">
        {benefits.map((benefit, i) => {
          const Icon = benefit.icon;
          return (
            <div key={i} className={`rounded-2xl border p-6 ${i % 2 === 0 ? 'bg-white border-slate-100' : 'bg-slate-50 border-slate-100'}`}>
              <div className="flex items-center gap-4 mb-5">
                <div className={`w-12 h-12 rounded-xl ${benefit.bg} flex items-center justify-center`}>
                  <Icon className={`w-6 h-6 ${benefit.iconColor}`} />
                </div>
                <div>
                  <span className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Benefit {i + 1}</span>
                  <h2 className="font-display text-2xl font-bold text-slate-900">{benefit.title}</h2>
                </div>
              </div>
              <p className="text-slate-600 leading-relaxed mb-6">{benefit.description}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {benefit.points.map((point, j) => (
                  <div key={j} className="flex items-center gap-2.5">
                    <CircleCheck className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                    <span className="text-sm text-slate-700">{point}</span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* CTA */}
      <div className="max-w-3xl mx-auto px-4 pb-20 text-center">
        <div className="rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 p-10">
          <h3 className="font-display text-2xl font-bold text-white mb-3">Start getting these benefits today</h3>
          <p className="text-white/75 mb-6">Find the perfect Real Estate CRM for your business size and goals.</p>
          <Link to="/companies" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-blue-600 font-bold hover:bg-blue-50 transition-colors">
            Browse CRM Companies <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default BenefitsPage;
