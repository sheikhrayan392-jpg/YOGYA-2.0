// Navbar Component - Indian GovTech Header
window.Navbar = function Navbar({ activeTab, setActiveTab, profile, onSelectDemoProfile, matchCount, totalCount }) {
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [personaOpen, setPersonaOpen] = React.useState(false);

  const scoreDisplay = profile.score_type === "CGPA" || (profile.percentage_cgpa <= 10.0 && profile.score_type !== "Percentage")
    ? `CGPA: ${profile.percentage_cgpa} / 10`
    : `${profile.percentage_cgpa}%`;

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-xs">
      <div className="tricolor-ribbon"></div>
      
      {/* Top Gov Announcement Ribbon */}
      <div className="bg-slate-900 text-slate-200 text-xs py-1.5 px-4 sm:px-8 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <span className="bg-amber-400 text-slate-950 font-extrabold px-2 py-0.5 rounded text-[10px] tracking-wider uppercase">
            GovTech Matching Engine
          </span>
          <span className="hidden sm:inline text-slate-300">
            YOGYA 🇮🇳 — National Opportunity & Deterministic Eligibility Discovery Platform
          </span>
          <span className="sm:hidden text-slate-300">YOGYA 🇮🇳 Platform</span>
        </div>
        <div className="flex items-center space-x-4">
          <span className="text-slate-400 text-[11px] hidden lg:inline">
            🔒 Demo Data — Always verify on official portals
          </span>
          <div className="flex items-center space-x-1 text-slate-300 bg-slate-800 px-2 py-0.5 rounded border border-slate-700 text-[11px]">
            <span>🇮🇳 EN</span>
            <span className="text-slate-500">|</span>
            <span className="text-slate-400">HI</span>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo & Brand */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('home')}>
            <div className="w-10 h-10 rounded-lg bg-gradient-to-tr from-blue-800 to-indigo-900 flex items-center justify-center text-white shadow-md border border-blue-700">
              <span className="text-xl font-black">🏛️</span>
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="text-xl font-extrabold tracking-tight text-slate-900">YOGYA</span>
                <span className="text-xs px-1.5 py-0.5 rounded bg-blue-100 text-blue-900 font-bold border border-blue-200">🇮🇳 INDIA</span>
              </div>
              <p className="text-[11px] font-medium text-slate-500 tracking-wide uppercase">One Profile. Every Opportunity.</p>
            </div>
          </div>

          {/* Desktop Nav Items */}
          <nav className="hidden md:flex items-center space-x-1">
            <button
              onClick={() => setActiveTab('home')}
              className={`px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
                activeTab === 'home' ? 'bg-blue-50 text-blue-800 font-bold' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              Home
            </button>
            <button
              onClick={() => setActiveTab('wizard')}
              className={`px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
                activeTab === 'wizard' ? 'bg-blue-50 text-blue-800 font-bold' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              Profile Builder
            </button>
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`px-3 py-2 rounded-lg text-sm font-semibold transition-colors flex items-center space-x-2 ${
                activeTab === 'dashboard' ? 'bg-blue-50 text-blue-800 font-bold' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <span>My Matches</span>
              <span className="bg-emerald-600 text-white text-[11px] px-2 py-0.2 rounded-full font-extrabold shadow-2xs">
                {matchCount} / {totalCount || 20}
              </span>
            </button>
            <button
              onClick={() => setActiveTab('deadlines')}
              className={`px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
                activeTab === 'deadlines' ? 'bg-blue-50 text-blue-800 font-bold' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              Deadlines
            </button>
            <button
              onClick={() => setActiveTab('documents')}
              className={`px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
                activeTab === 'documents' ? 'bg-blue-50 text-blue-800 font-bold' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              Document Locker
            </button>
            <button
              onClick={() => setActiveTab('assistant')}
              className={`px-3 py-2 rounded-lg text-sm font-semibold transition-colors flex items-center space-x-1.5 ${
                activeTab === 'assistant' ? 'bg-indigo-50 text-indigo-700 border border-indigo-200 font-bold' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <span>Ask AI 🤖</span>
            </button>
            <button
              onClick={() => setActiveTab('admin')}
              className={`px-2.5 py-2 rounded-lg text-xs font-semibold transition-colors text-slate-400 hover:text-slate-700 hover:bg-slate-100`}
              title="Admin & Scheme Management Portal"
            >
              ⚙️ Admin
            </button>
          </nav>

          {/* Quick Demo Switcher & Active User Badge */}
          <div className="hidden lg:flex items-center space-x-3">
            <div className="relative">
              <button
                onClick={() => setPersonaOpen(!personaOpen)}
                className="flex items-center space-x-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold px-3 py-2 rounded-lg border border-slate-300 transition-all shadow-xs"
              >
                <span>👤 Switch Demo Persona</span>
                <span className="text-slate-500">▼</span>
              </button>

              {personaOpen && (
                <div className="absolute right-0 mt-2 w-72 bg-white rounded-xl shadow-xl border border-slate-200 py-2 z-50 animate-fade-in">
                  <div className="px-3 py-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100">
                    Pre-Configured Demo Personas
                  </div>
                  {window.DEMO_PROFILES.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => {
                        onSelectDemoProfile(p);
                        setPersonaOpen(false);
                      }}
                      className="w-full text-left px-3 py-2 text-xs hover:bg-blue-50 flex flex-col transition-colors border-b border-slate-50 last:border-0"
                    >
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-slate-800">{p.label}</span>
                        <span className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded font-medium">{p.category}</span>
                      </div>
                      <span className="text-slate-500 text-[11px]">{p.badge} • ₹{p.annual_family_income/100000}L Income</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Current Active Profile Pill */}
            <div
              onClick={() => setActiveTab('wizard')}
              className="flex items-center space-x-2 bg-blue-50 hover:bg-blue-100 border border-blue-200 text-blue-900 px-3 py-1.5 rounded-lg cursor-pointer transition-colors"
            >
              <div className="w-6 h-6 rounded-full bg-blue-700 text-white flex items-center justify-center font-bold text-xs">
                {profile.full_name ? profile.full_name[0] : 'U'}
              </div>
              <div className="text-left">
                <p className="text-xs font-bold leading-tight">{profile.full_name || 'My Profile'}</p>
                <p className="text-[10px] text-blue-700 leading-tight">
                  {profile.category} • {profile.highest_qualification} ({scoreDisplay})
                </p>
              </div>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center space-x-2">
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2 rounded-lg text-slate-700 hover:bg-slate-100 focus:outline-none"
            >
              <span className="text-xl">{mobileOpen ? '✕' : '☰'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-4 space-y-2 animate-fade-in">
          <button
            onClick={() => { setActiveTab('home'); setMobileOpen(false); }}
            className="w-full text-left px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 hover:bg-slate-100"
          >
            🏠 Home
          </button>
          <button
            onClick={() => { setActiveTab('wizard'); setMobileOpen(false); }}
            className="w-full text-left px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 hover:bg-slate-100"
          >
            📝 Profile Builder
          </button>
          <button
            onClick={() => { setActiveTab('dashboard'); setMobileOpen(false); }}
            className="w-full text-left px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 hover:bg-slate-100 flex justify-between items-center"
          >
            <span>🎯 My Matches</span>
            <span className="bg-emerald-600 text-white text-xs px-2 py-0.5 rounded-full font-bold">
              {matchCount} / {totalCount || 20}
            </span>
          </button>
          <button
            onClick={() => { setActiveTab('deadlines'); setMobileOpen(false); }}
            className="w-full text-left px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 hover:bg-slate-100"
          >
            ⏰ Deadlines & Tracker
          </button>
          <button
            onClick={() => { setActiveTab('documents'); setMobileOpen(false); }}
            className="w-full text-left px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 hover:bg-slate-100"
          >
            📄 Document Locker
          </button>
          <button
            onClick={() => { setActiveTab('assistant'); setMobileOpen(false); }}
            className="w-full text-left px-3 py-2 rounded-lg text-sm font-semibold text-indigo-700 bg-indigo-50"
          >
            🤖 Ask YOGYA AI
          </button>
          <button
            onClick={() => { setActiveTab('admin'); setMobileOpen(false); }}
            className="w-full text-left px-3 py-2 rounded-lg text-sm font-semibold text-slate-500 hover:bg-slate-100"
          >
            ⚙️ Admin Panel
          </button>
        </div>
      )}
    </header>
  );
};
