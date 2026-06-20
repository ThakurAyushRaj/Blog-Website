import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Star, CircleCheck, CircleX, ExternalLink, Zap } from 'lucide-react';
import { getCRMById, crmCompanies } from '../data/crm-data';
import { CreepyButton } from '../components/CreepyButton';

const CRMDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const crm = getCRMById(id || '');

  if (!crm) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <p className="text-5xl mb-4">🔍</p>
          <h2 className="font-display text-2xl font-bold text-slate-900 mb-3">CRM Not Found</h2>
          <p className="text-slate-500 mb-6">We couldn't find the CRM you're looking for.</p>
          <Link to="/companies" className="px-5 py-2.5 rounded-xl bg-blue-600 text-white font-semibold">
            Back to All CRMs
          </Link>
        </div>
      </div>
    );
  }

  const related = crmCompanies.filter(c => c.id !== crm.id && c.category === crm.category).slice(0, 3);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="hero-gradient pt-32 pb-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div style={{ 
            '--cb-primary5': '#F8A348', 
            '--cb-primary6': '#F8A348',
            '--cb-black': '#1E1E1E',
            '--cb-text': '#E4E2DD'
          } as React.CSSProperties} className="mb-10 inline-block">
            <CreepyButton
              onClick={() => navigate(-1)}
            >
              <span className="flex items-center gap-2">
                <ArrowLeft className="w-4 h-4" />
                Back to Directory
              </span>
            </CreepyButton>
          </div>

          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-8 mb-12">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
              <div className="w-20 h-20 rounded-[28px] bg-white/5 backdrop-blur-xl flex items-center justify-center text-4xl border border-white/10 shadow-2xl">
                {crm.logo}
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-3 mb-2">
                  <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-white tracking-tighter">{crm.name}</h1>
                  <span className="px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-[10px] font-bold uppercase tracking-widest border border-indigo-500/30">
                    {crm.category}
                  </span>
                </div>
                <p className="text-white/50 text-xl font-medium italic">{crm.tagline}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2 bg-white/5 px-5 py-3 rounded-2xl border border-white/10">
                <Star className="w-4 h-4 text-indigo-400 fill-indigo-400" />
                <span className="text-white font-bold">{crm.rating}</span>
                <span className="text-white/30 text-xs font-medium tracking-wide">/ 5.0</span>
              </div>
              <a
                href={crm.website}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-8 py-3 rounded-2xl bg-white text-slate-900 font-bold hover:scale-105 transition-all shadow-xl"
              >
                Visit Website <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Overview */}
            <div className="bg-white rounded-2xl border border-slate-100 p-6">
              <h2 className="font-display text-xl font-bold text-slate-900 mb-4">Overview</h2>
              <p className="text-slate-600 leading-relaxed">{crm.overview}</p>
            </div>

            {/* Features */}
            <div className="bg-white rounded-2xl border border-slate-100 p-6">
              <div className="flex items-center gap-2 mb-5">
                <Zap className="w-5 h-5 text-blue-600" />
                <h2 className="font-display text-xl font-bold text-slate-900">Key Features</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {crm.keyFeatures.map((feature, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-blue-50 border border-blue-100">
                    <div className="w-2 h-2 rounded-full bg-blue-500 flex-shrink-0" />
                    <span className="text-sm font-medium text-slate-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Pros & Cons */}
            <div className="bg-white rounded-2xl border border-slate-100 p-6">
              <h2 className="font-display text-xl font-bold text-slate-900 mb-5">Pros & Cons</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-emerald-700 mb-3 flex items-center gap-1.5">
                    <CircleCheck className="w-4 h-4" /> Pros
                  </h3>
                  <ul className="space-y-2">
                    {crm.pros.map((pro, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <CircleCheck className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-slate-700">{pro}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-rose-700 mb-3 flex items-center gap-1.5">
                    <CircleX className="w-4 h-4" /> Cons
                  </h3>
                  <ul className="space-y-2">
                    {crm.cons.map((con, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <CircleX className="w-4 h-4 text-rose-400 flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-slate-700">{con}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Use Cases */}
            <div className="bg-white rounded-2xl border border-slate-100 p-6">
              <h2 className="font-display text-xl font-bold text-slate-900 mb-5">Best Use Cases</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {crm.useCases.map((uc, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
                    <span className="text-blue-600 font-bold text-lg leading-none">{String(i + 1).padStart(2, '0')}</span>
                    <span className="text-sm text-slate-700">{uc}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Pricing Card */}
            <div className="bg-white rounded-2xl border border-blue-100 p-6 shadow-sm shadow-blue-50">
              <h3 className="font-display font-bold text-slate-900 mb-4">Pricing</h3>
              <div className="text-3xl font-extrabold text-blue-600 mb-2">{crm.pricing}</div>
              <p className="text-sm text-slate-500 mb-5">{crm.pricingDetails}</p>
              <a
                href={crm.website}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold transition-colors"
              >
                Visit Website <ExternalLink className="w-4 h-4" />
              </a>
            </div>

            {/* Ideal For */}
            <div className="bg-white rounded-2xl border border-slate-100 p-6">
              <h3 className="font-display font-bold text-slate-900 mb-4">Ideal For</h3>
              <div className="flex flex-wrap gap-2">
                {crm.idealUsers.map((user, i) => (
                  <span key={i} className="px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-700 text-sm font-medium border border-emerald-100">
                    {user}
                  </span>
                ))}
              </div>
            </div>

            {/* Related */}
            {related.length > 0 && (
              <div className="bg-white rounded-2xl border border-slate-100 p-6">
                <h3 className="font-display font-bold text-slate-900 mb-4">Similar CRMs</h3>
                <div className="space-y-3">
                  {related.map((r) => (
                    <Link
                      key={r.id}
                      to={`/companies/${r.id}`}
                      className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors group"
                    >
                      <span className="text-xl">{r.logo}</span>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-slate-900 text-sm group-hover:text-blue-600 transition-colors">{r.name}</p>
                        <p className="text-xs text-slate-400">{r.pricing}</p>
                      </div>
                      <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                      <span className="text-xs font-bold text-slate-700">{r.rating}</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Back button */}
            <div className="w-full">
              <CreepyButton 
                className="w-full"
                onClick={() => navigate('/companies')}
              >
                <span className="flex items-center justify-center gap-2">
                  <ArrowLeft className="w-4 h-4" /> 
                  View All CRMs
                </span>
              </CreepyButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CRMDetailPage;
