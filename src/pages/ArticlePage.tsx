import React, { useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, User, Calendar, Share2 } from 'lucide-react';
import { CreepyButton } from '../components/CreepyButton';

const ArticlePage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#D9D6D0] selection:bg-accent-red selection:text-[#D9D6D0] animate-in fade-in duration-700">
      {/* Article Header (Brutalist) */}
      <div className="pt-40 pb-20 px-6 border-b border-primary/20">
        <div className="max-w-[1440px] mx-auto">
          <div className="max-w-4xl">
            <div style={{ 
              '--cb-primary5': '#F8A348', 
              '--cb-primary6': '#F8A348',
              '--cb-black': '#1E1E1E',
              '--cb-text': '#E4E2DD'
            } as React.CSSProperties} className="mb-12 inline-block">
              <CreepyButton onClick={() => navigate(-1)}>
                <span className="flex items-center gap-2">
                  <ArrowLeft className="w-4 h-4" />
                  Go Back
                </span>
              </CreepyButton>
            </div>

            <div className="flex flex-wrap items-center gap-4 mb-8 font-sans text-[10px] font-bold text-primary/40 uppercase tracking-widest">
              <span className="px-3 py-1 border border-primary/20 rounded-full">Guides</span>
              <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> 8 min read</span>
              <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> Oct 24, 2026</span>
              <span className="flex items-center gap-1"><User className="w-3 h-3" /> Estate Journal Editorial</span>
            </div>

            <h1 className="font-display text-[8vw] sm:text-[5vw] font-bold uppercase leading-none text-primary tracking-tighter mb-8">
              Real Estate CRM: <br />
              <span className="italic font-medium">How</span> to Use, <br />
              <span className="text-accent-red">Why</span> We Use It, <br />
              & All You Need.
            </h1>
            
            <p className="font-sans text-xl sm:text-2xl text-primary/70 leading-tight max-w-2xl font-medium">
              A comprehensive deep dive into leveraging customer relationship management systems to scale your real estate business in brutal, unyielding efficiency.
            </p>
          </div>
        </div>
      </div>

      {/* Featured Image */}
      <div className="w-full h-[50vh] sm:h-[70vh] bg-primary relative overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=2000" 
          alt="Brutalist Architecture"
          className="w-full h-full object-cover opacity-80 mix-blend-luminosity hover:mix-blend-normal transition-all duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#D9D6D0] to-transparent mix-blend-multiply"></div>
      </div>

      {/* Article Content */}
      <div className="max-w-[1440px] mx-auto px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">
          
          {/* Sidebar / Meta */}
          <div className="lg:col-span-3 lg:col-start-1 order-2 lg:order-1">
            <div className="sticky top-32 space-y-12 border-t border-primary/20 pt-8">
              <div>
                <p className="font-sans text-[10px] font-bold text-primary/40 uppercase tracking-widest mb-4">Share Article</p>
                <div className="flex gap-4">
                  <button className="w-10 h-10 rounded-full border border-primary/20 flex items-center justify-center text-primary hover:bg-primary hover:text-[#D9D6D0] hover:border-primary transition-all">
                    <Share2 className="w-4 h-4" />
                  </button>
                  {/* Additional social placeholders */}
                  <div className="w-10 h-10 rounded-full border border-primary/20 flex items-center justify-center text-primary font-bold text-xs hover:bg-primary hover:text-[#D9D6D0] transition-all cursor-pointer">X</div>
                  <div className="w-10 h-10 rounded-full border border-primary/20 flex items-center justify-center text-primary font-bold text-xs hover:bg-primary hover:text-[#D9D6D0] transition-all cursor-pointer">IN</div>
                </div>
              </div>

              <div>
                <p className="font-sans text-[10px] font-bold text-primary/40 uppercase tracking-widest mb-4">In this Article</p>
                <ul className="space-y-3 font-sans text-sm font-semibold text-primary/70">
                  <li className="hover:text-accent-red cursor-pointer transition-colors">01. The Brutal Truth About CRMs</li>
                  <li className="hover:text-accent-red cursor-pointer transition-colors">02. Why We Should Use It</li>
                  <li className="hover:text-accent-red cursor-pointer transition-colors">03. How to Use It Effectively</li>
                  <li className="hover:text-accent-red cursor-pointer transition-colors">04. Core Best Practices</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Main Body */}
          <div className="lg:col-span-8 order-1 lg:order-2">
            <article className="max-w-none">
              <div className="space-y-16">
                <section>
                  <h2 className="font-display text-4xl font-bold uppercase tracking-tighter text-primary mb-8 leading-none">
                    01. The Brutal Truth About CRMs
                  </h2>
                  <div className="font-sans text-lg text-primary/80 leading-relaxed space-y-6">
                    <p>
                      In the raw, uncompromising world of real estate, your network isn't just your net worth—it's your survival. A <strong>Real Estate CRM (Customer Relationship Management)</strong> system is not just another piece of bloated software. It is the architectural foundation of your operations. It strips away the chaos of spreadsheets, sticky notes, and forgotten follow-ups, replacing them with a stark, structured system of truth.
                    </p>
                    <p>
                      A CRM takes the chaotic human element of lead generation and standardizes it into a predictable pipeline. If you aren't using one, you aren't running a business; you are just participating in a series of disjointed transactions.
                    </p>
                  </div>
                </section>

                <hr className="border-primary/10" />

                <section>
                  <h2 className="font-display text-4xl font-bold uppercase tracking-tighter text-primary mb-8 leading-none">
                    02. Why We Should Use It
                  </h2>
                  <div className="font-sans text-lg text-primary/80 leading-relaxed space-y-6">
                    <p>
                      The industry operates on margins and momentum. Losing a lead because you forgot to email them is an unacceptable failure of process. Here is why adopting a CRM is mandatory:
                    </p>
                    <ul className="space-y-4 list-none pl-0">
                      <li className="flex gap-4">
                        <span className="text-accent-red font-bold">/</span>
                        <span><strong>Relentless Follow-up:</strong> The system doesn't sleep, forget, or get distracted. It automates your touchpoints ensuring no lead goes cold.</span>
                      </li>
                      <li className="flex gap-4">
                        <span className="text-accent-red font-bold">/</span>
                        <span><strong>Centralized Intelligence:</strong> Every text, email, property viewed, and phone call is recorded in one singular location. You always have context.</span>
                      </li>
                      <li className="flex gap-4">
                        <span className="text-accent-red font-bold">/</span>
                        <span><strong>Predictable Forecasting:</strong> A CRM turns subjective feelings about "how business is going" into cold, hard data. You know your pipeline value at any exact moment.</span>
                      </li>
                      <li className="flex gap-4">
                        <span className="text-accent-red font-bold">/</span>
                        <span><strong>Scalability:</strong> You cannot scale yourself. A CRM allows you to manage 500 relationships with the same energy it takes to manage 50.</span>
                      </li>
                    </ul>
                  </div>
                </section>

                <blockquote className="border-l-8 border-accent-red pl-12 py-4 italic font-display text-4xl text-primary leading-tight tracking-tighter uppercase">
                  "Without a CRM, most agents lose 70–80% of their potential business simply due to poor follow-up. The system is the solution."
                </blockquote>

                <hr className="border-primary/10" />

                <section>
                  <h2 className="font-display text-4xl font-bold uppercase tracking-tighter text-primary mb-8 leading-none">
                    03. How to Use It Effectively
                  </h2>
                  <div className="font-sans text-lg text-primary/80 leading-relaxed space-y-12">
                    <div>
                      <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-primary mb-4 italic">Step 1: Data Brutalism</h3>
                      <p>
                        Garbage in, garbage out. The moment a contact is made, it enters the system. No exceptions. Tag them immediately by source, buyer/seller status, and urgency. Segment your database into cold, warm, and hot leads.
                      </p>
                    </div>

                    <div>
                      <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-primary mb-4 italic">Step 2: Automate the Mundane</h3>
                      <p>
                        Use the CRM to automate the initial 10 days of contact. Set up Drip Campaigns for open house visitors, past clients, and online leads. Let the machine do the heavy lifting while you focus on high-leverage human interactions.
                      </p>
                    </div>

                    <div>
                      <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-primary mb-4 italic">Step 3: Live in the Pipeline</h3>
                      <p>
                        Your daily workflow must begin and end in the CRM dashboard. Look at your tasks. Clear them. Move contacts from 'Lead' to 'Appointment Set' to 'Under Contract'. The visual pipeline is your objective reality.
                      </p>
                    </div>
                  </div>
                </section>

                <hr className="border-primary/10" />

                <section>
                  <h2 className="font-display text-4xl font-bold uppercase tracking-tighter text-primary mb-8 leading-none">
                    04. Core Best Practices & All You Need
                  </h2>
                  <div className="font-sans text-lg text-primary/80 leading-relaxed space-y-6">
                    <p>
                      To fully dominate your market, your CRM usage must evolve from a contact book to a weapon of mass conversion.
                    </p>
                    <ul className="space-y-4 list-none pl-0">
                      <li className="flex gap-4">
                        <span className="text-accent-red font-bold">/</span>
                        <span><strong>Integration is Everything:</strong> Connect your CRM to your website, your email, your calendar, and your lead sources (Zillow, Realtor.com, etc.).</span>
                      </li>
                      <li className="flex gap-4">
                        <span className="text-accent-red font-bold">/</span>
                        <span><strong>The 5-Minute Rule:</strong> When a new internet lead enters the system, call them within 5 minutes. The CRM will notify you instantly—act on it.</span>
                      </li>
                      <li className="flex gap-4">
                        <span className="text-accent-red font-bold">/</span>
                        <span><strong>Clean the Machine:</strong> Every quarter, run a purge. Archive dead leads, update missing phone numbers, and ensure your data remains pure and actionable.</span>
                      </li>
                    </ul>
                    
                    <p className="pt-8 border-t border-primary/5 font-bold text-primary uppercase tracking-widest text-sm">
                      In conclusion, a Real Estate CRM is the dividing line between amateurs and professionals. Adopt it, master it, and let the system propel your growth.
                    </p>
                  </div>
                </section>
              </div>
            </article>

            {/* Next Steps / CTA */}
            <div className="mt-20 pt-12 border-t border-primary/20">
              <div className="bg-primary p-12 text-[#D9D6D0]">
                <h3 className="font-display text-4xl font-bold uppercase tracking-tighter mb-4">Ready to Architect Your System?</h3>
                <p className="font-sans text-xl opacity-80 mb-8 max-w-xl">
                  Explore our curated directory of the industry's most powerful CRM platforms.
                </p>
                <Link to="/companies">
                  <CreepyButton>
                    Browse Directory
                  </CreepyButton>
                </Link>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ArticlePage;
