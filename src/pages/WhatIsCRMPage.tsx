import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Building2, Users, Briefcase, CircleQuestionMark } from 'lucide-react';
import { CreepyButton } from '../components/CreepyButton';

const WhatIsCRMPage: React.FC = () => {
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
          <span className="text-[10px] font-bold text-indigo-300 uppercase tracking-[0.2em] mb-6 block">The Fundamentals</span>
          <h1 className="font-display text-5xl sm:text-7xl font-extrabold text-white mb-8 tracking-tighter">
            Defining the <span className="text-indigo-400 italic">Modern CRM</span>
          </h1>
          <p className="text-white/50 text-xl max-w-2xl leading-relaxed font-medium">
            An essential guide for real estate professionals looking to master their relationship management and scale their operations.
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16">
        {/* Definition */}
        <div className="mb-14">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
              <CircleQuestionMark className="w-5 h-5 text-blue-600" />
            </div>
            <h2 className="font-display text-2xl font-bold text-slate-900">The Simple Definition</h2>
          </div>
          <div className="prose-content">
            <p>
              A <strong>Real Estate CRM (Customer Relationship Management)</strong> is a specialized software platform designed to help real estate professionals manage their leads, clients, properties, and communications — all in one centralized system.
            </p>
            <p>
              Think of it as your digital command center. Instead of juggling spreadsheets, sticky notes, email threads, and separate calendar apps, a CRM brings everything together so you always know who to call, when to follow up, and where each deal stands.
            </p>
            <p>
              Unlike generic CRM tools, <strong>Real Estate CRMs</strong> are built specifically for the unique workflows of agents and brokers — with features like MLS integration, IDX websites, transaction tracking, and automated showing follow-ups baked right in.
            </p>
          </div>
        </div>

        {/* Why Used */}
        <div className="mb-14 p-6 rounded-2xl bg-slate-50 border border-slate-100">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center">
              <Briefcase className="w-5 h-5 text-indigo-600" />
            </div>
            <h2 className="font-display text-2xl font-bold text-slate-900">Why is it Used?</h2>
          </div>
          <div className="prose-content">
            <p>Real estate is a relationship-driven business. The agents who close the most deals aren't just the best negotiators — they're the best at staying top of mind, following up consistently, and managing dozens of relationships simultaneously.</p>
            <p>A CRM makes this possible by:</p>
            <ul>
              <li><strong>Automating follow-up</strong> — So no lead ever goes cold due to neglect</li>
              <li><strong>Centralizing contact data</strong> — All client info, notes, and history in one place</li>
              <li><strong>Tracking the pipeline</strong> — See exactly where every deal is in the buying/selling journey</li>
              <li><strong>Providing analytics</strong> — Understand which lead sources generate the best ROI</li>
              <li><strong>Enabling team collaboration</strong> — Assign leads, share notes, and track team performance</li>
            </ul>
            <p>Without a CRM, most agents lose 70–80% of their potential business simply due to poor follow-up. A good CRM closes that gap dramatically.</p>
          </div>
        </div>

        {/* Who Uses It */}
        <div className="mb-14">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center">
              <Users className="w-5 h-5 text-emerald-600" />
            </div>
            <h2 className="font-display text-2xl font-bold text-slate-900">Who Uses Real Estate CRM?</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {[
              {
                title: 'Individual Agents',
                icon: '🧑‍💼',
                description: 'Solo practitioners use CRMs to manage their full book of business — tracking leads, scheduling follow-ups, and organizing transactions without an assistant.',
                color: 'border-blue-100 bg-blue-50/50',
              },
              {
                title: 'Real Estate Teams',
                icon: '👥',
                description: 'Team leaders use CRMs to distribute leads fairly, track agent performance, automate nurture sequences, and keep everyone accountable with shared pipelines.',
                color: 'border-violet-100 bg-violet-50/50',
              },
              {
                title: 'Brokerages',
                icon: '🏢',
                description: 'Brokerage owners deploy CRM platforms across their entire agent roster to standardize processes, recruit talent, and gain visibility into company-wide performance.',
                color: 'border-emerald-100 bg-emerald-50/50',
              },
            ].map((user, i) => (
              <div key={i} className={`p-5 rounded-2xl border ${user.color}`}>
                <div className="text-3xl mb-3">{user.icon}</div>
                <h3 className="font-display font-bold text-slate-900 text-lg mb-2">{user.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{user.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Key Features */}
        <div className="mb-14">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center">
              <Building2 className="w-5 h-5 text-amber-600" />
            </div>
            <h2 className="font-display text-2xl font-bold text-slate-900">Core Features of a Real Estate CRM</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { feature: 'Contact & Lead Management', desc: 'Store all client data, interaction history, and notes in structured profiles.' },
              { feature: 'Pipeline Tracking', desc: 'Visualize every deal across custom stages from first contact to closing.' },
              { feature: 'Email & SMS Automation', desc: 'Send personalized messages at the right moment without manual effort.' },
              { feature: 'MLS & IDX Integration', desc: 'Connect to your MLS to match buyers with listings automatically.' },
              { feature: 'Transaction Management', desc: 'Track deadlines, documents, and milestones for every active deal.' },
              { feature: 'Analytics & Reporting', desc: 'Measure lead sources, conversion rates, and agent performance metrics.' },
            ].map((item, i) => (
              <div key={i} className="flex gap-4 p-3 rounded-xl border border-slate-100 bg-white hover:border-blue-100 hover:shadow-sm transition-all">
                <div className="w-2 h-2 rounded-full bg-blue-500 mt-2 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-slate-900 text-sm mb-1">{item.feature}</p>
                  <p className="text-slate-500 text-sm">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 p-8 text-center">
          <h3 className="font-display text-2xl font-bold text-white mb-3">Ready to choose your CRM?</h3>
          <p className="text-white/75 mb-6">Browse all 20 Real Estate CRM companies with in-depth reviews.</p>
          <Link to="/companies" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-blue-600 font-bold hover:bg-blue-50 transition-colors">
            Compare CRM Platforms <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default WhatIsCRMPage;
