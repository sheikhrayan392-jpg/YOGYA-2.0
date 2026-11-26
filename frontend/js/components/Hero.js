// Hero Component
window.Hero = function Hero({ onStartProfile, onExplore, onSelectPersona, matchCount, totalCount, profile }) {
  return (
    <div className="space-y-16 pb-12">
      {/* Main Hero Header */}
      <section className="relative overflow-hidden bg-gradient-to-b from-blue-50/70 via-white to-slate-50 border-b border-slate-200 py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto space-y-6">
            
            {/* Trust & Methodology Badge */}
            <div className="inline-flex items-center space-x-2 bg-white px-4 py-1.5 rounded-full border border-slate-200 shadow-xs text-xs font-bold text-slate-700">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>Deterministic Eligibility Engine • Prototype Indexing 20 Opportunities</span>
            </div>

            {/* Title */}
            <h1 className="text-4xl sm:text-6xl font-black text-slate-950 tracking-tight leading-tight">
              YOGYA <span className="text-blue-700">🇮🇳</span>
              <span className="block text-2xl sm:text-4xl font-extrabold text-slate-700 mt-2">
                One Profile. Every Opportunity.
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-xl text-slate-600 font-medium leading-relaxed max-w-2xl mx-auto">
              Discover government exams, scholarships, schemes and opportunities matched specifically to your profile parameters.
            </p>

            {/* Core USP Banner */}
            <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white p-4 rounded-2xl shadow-lg border border-blue-800 max-w-xl mx-auto">
              <p className="text-xs uppercase tracking-widest text-blue-300 font-bold">The Core Philosophy</p>
              <p className="text-base sm:text-lg font-bold text-amber-300 mt-0.5">
                "Don't search for opportunities. Let the opportunities find you."
              </p>
            </div>

            {/* Official Disclaimer Banner */}
            <div className="bg-amber-50/90 border border-amber-300 rounded-xl p-3 text-xs text-amber-950 font-medium max-w-2xl mx-auto shadow-2xs">
              <span className="font-bold">⚠️ Official Source Disclaimer: </span>
              YOGYA provides discovery and matching assistance. Always verify current eligibility, deadlines and application instructions on the official government source.
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <button
                onClick={onStartProfile}
                className="w-full sm:w-auto bg-blue-700 hover:bg-blue-800 text-white font-extrabold px-8 py-3.5 rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center space-x-2 text-base"
              >
                <span>🚀 Create My Profile</span>
                <span>➔</span>
              </button>
              <button
                onClick={onExplore}
                className="w-full sm:w-auto bg-white hover:bg-slate-100 text-slate-800 font-extrabold px-8 py-3.5 rounded-xl border border-slate-300 shadow-xs transition-all text-base"
              >
                <span>🔍 Explore Opportunities ({matchCount} Eligible / {totalCount || 20} Total)</span>
              </button>
            </div>

            {/* Quick Demo Personas Selector */}
            <div className="pt-6 border-t border-slate-200/80 max-w-2xl mx-auto">
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2.5">
                ⚡ Try Demo Personas (1-Click Instant Profile Load)
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {window.DEMO_PROFILES.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => onSelectPersona(p)}
                    className="p-2.5 rounded-lg bg-white border border-slate-200 hover:border-blue-400 hover:bg-blue-50/50 text-left transition-all group shadow-2xs"
                  >
                    <p className="text-xs font-bold text-slate-900 group-hover:text-blue-700 truncate">{p.label}</p>
                    <p className="text-[10px] text-slate-500 truncate">{p.badge}</p>
                  </button>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Visual Workflow Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
            How The Engine Works
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2">
            Deterministic Rule-Based Eligibility Engine
          </h2>
          <p className="text-slate-600 text-xs sm:text-sm max-w-xl mx-auto mt-1">
            Zero black-box AI guessing. Eligibility is verified deterministically against published requirements.
          </p>
        </div>

        {/* 3 Step Flowchart Visual */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm relative hover:border-blue-300 transition-all">
            <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-800 flex items-center justify-center font-black text-xl mb-4">
              1
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-1">Citizen Profile</h3>
            <p className="text-slate-600 text-xs leading-relaxed">
              Enter your age, educational qualifications, academic score (CGPA/Percentage), family income, and state domicile once.
            </p>
            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center text-[11px] font-semibold text-blue-700">
              <span>✓ Single Profile Entry</span>
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-900 to-indigo-950 text-white rounded-2xl p-6 border border-blue-800 shadow-md relative">
            <div className="w-12 h-12 rounded-xl bg-blue-500/20 border border-blue-400 text-amber-400 flex items-center justify-center font-black text-xl mb-4">
              2
            </div>
            <h3 className="text-lg font-bold text-white mb-1">Eligibility Engine</h3>
            <p className="text-blue-100 text-xs leading-relaxed">
              Evaluates age limits, category relaxations (OBC/SC/ST/PwD), income caps, state domicile, and quotas in milliseconds.
            </p>
            <div className="mt-4 pt-3 border-t border-blue-800 flex items-center text-[11px] font-semibold text-amber-300">
              <span>⚡ 100% Explainable Rule Evaluation</span>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm relative hover:border-emerald-300 transition-all">
            <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-black text-xl mb-4">
              3
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-1">Personalized Matches</h3>
            <p className="text-slate-600 text-xs leading-relaxed">
              Receive ranked opportunities with transparent match percentages, deadline countdowns, and direct official source links.
            </p>
            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center text-[11px] font-semibold text-emerald-700">
              <span>🎯 Direct Official Source Links</span>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Core Opportunity Categories */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-extrabold text-slate-900">
            Four Pillars of Opportunity Discovery
          </h2>
          <p className="text-slate-600 text-xs mt-1">
            Organized systematically for Indian citizens across all education & livelihood stages
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-xl border border-slate-200 hover:border-blue-400 transition-all shadow-xs">
            <div className="text-3xl mb-3">🎓</div>
            <h3 className="font-bold text-slate-900 text-sm">Government Exams</h3>
            <p className="text-slate-500 text-xs mt-1">UPSC, SSC CGL, IBPS PO, RRB Railways, State PSCs with age relaxation checks.</p>
          </div>

          <div className="bg-white p-5 rounded-xl border border-slate-200 hover:border-purple-400 transition-all shadow-xs">
            <div className="text-3xl mb-3">📚</div>
            <h3 className="font-bold text-slate-900 text-sm">Scholarships</h3>
            <p className="text-slate-500 text-xs mt-1">PM Vidya Lakshmi, NSP Post-Matric, PM YASASVI, AICTE Pragati & Merit schemes.</p>
          </div>

          <div className="bg-white p-5 rounded-xl border border-slate-200 hover:border-emerald-400 transition-all shadow-xs">
            <div className="text-3xl mb-3">🏛️</div>
            <h3 className="font-bold text-slate-900 text-sm">Government Schemes</h3>
            <p className="text-slate-500 text-xs mt-1">PM SVANidhi, Stand-Up India, Startup India Seed Fund, PM Vishwakarma & State welfare.</p>
          </div>

          <div className="bg-white p-5 rounded-xl border border-slate-200 hover:border-amber-400 transition-all shadow-xs">
            <div className="text-3xl mb-3">💼</div>
            <h3 className="font-bold text-slate-900 text-sm">Jobs / Fellowships / Other</h3>
            <p className="text-slate-500 text-xs mt-1">Prime Minister's Research Fellowship (PMRF), DRDO JRF, NITI Aayog, Teach for India & SBI Fellowships.</p>
          </div>
        </div>
      </section>

      {/* Official Portals & Verification Disclaimer Section */}
      <section className="bg-slate-100 border-y border-slate-200 py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center space-y-4">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">
            Linked to Verified Government & Partner Portals
          </p>
          <div className="flex flex-wrap justify-center items-center gap-4 text-slate-600 font-bold text-xs">
            <span className="bg-white px-3 py-1.5 rounded-lg border border-slate-300 shadow-2xs">upsc.gov.in</span>
            <span className="bg-white px-3 py-1.5 rounded-lg border border-slate-300 shadow-2xs">ssc.gov.in</span>
            <span className="bg-white px-3 py-1.5 rounded-lg border border-slate-300 shadow-2xs">scholarships.gov.in (NSP)</span>
            <span className="bg-white px-3 py-1.5 rounded-lg border border-slate-300 shadow-2xs">pmvidyalaxmi.gov.in</span>
            <span className="bg-white px-3 py-1.5 rounded-lg border border-slate-300 shadow-2xs">standupmitra.in</span>
            <span className="bg-white px-3 py-1.5 rounded-lg border border-slate-300 shadow-2xs">pmrf.in</span>
          </div>
          <div className="bg-white p-4 rounded-xl border border-slate-200 max-w-2xl mx-auto text-xs text-slate-600 text-left space-y-1 shadow-2xs">
            <p className="font-bold text-slate-900">🛡️ Important Hackathon Prototype Note:</p>
            <p>
              All opportunities in this prototype are indexed with demo metadata based on standard published guidelines. 
              <strong> YOGYA provides discovery and matching assistance. Always verify current eligibility, deadlines and application instructions on the official government source.</strong>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
