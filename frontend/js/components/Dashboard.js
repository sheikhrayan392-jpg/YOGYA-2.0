// Dashboard Component - Personalized Citizen Hub
window.Dashboard = function Dashboard({
  profile,
  matches,
  onViewDetails,
  onToggleBookmark,
  bookmarks,
  onEditProfile,
  setActiveTab
}) {
  const [selectedCategory, setSelectedCategory] = React.useState('all');
  const [eligibilityFilter, setEligibilityFilter] = React.useState('eligible_only'); // 'eligible_only', 'all'
  const [sortBy, setSortBy] = React.useState('best_match');
  const [searchQuery, setSearchQuery] = React.useState('');

  const totalIndexed = matches.length;
  const totalEligible = matches.filter(m => m.is_eligible).length;

  // Category counts (Eligible vs Total)
  const examTotal = matches.filter(m => m.opportunity.category === 'exam').length;
  const examEligible = matches.filter(m => m.opportunity.category === 'exam' && m.is_eligible).length;

  const scholarshipTotal = matches.filter(m => m.opportunity.category === 'scholarship').length;
  const scholarshipEligible = matches.filter(m => m.opportunity.category === 'scholarship' && m.is_eligible).length;

  const schemeTotal = matches.filter(m => m.opportunity.category === 'scheme').length;
  const schemeEligible = matches.filter(m => m.opportunity.category === 'scheme' && m.is_eligible).length;

  const jobTotal = matches.filter(m => m.opportunity.category === 'job_fellowship').length;
  const jobEligible = matches.filter(m => m.opportunity.category === 'job_fellowship' && m.is_eligible).length;

  const closingSoonMatches = matches.filter(m => m.opportunity.is_closing_soon || (m.opportunity.days_left && m.opportunity.days_left <= 15));

  const scoreDisplay = profile.score_type === "CGPA" || (profile.percentage_cgpa <= 10.0 && profile.score_type !== "Percentage")
    ? `CGPA: ${profile.percentage_cgpa} / 10`
    : `${profile.percentage_cgpa}%`;

  // Filter & Sort matches
  let filtered = matches.filter(m => {
    if (eligibilityFilter === 'eligible_only' && !m.is_eligible) {
      return false;
    }
    if (selectedCategory !== 'all' && m.opportunity.category !== selectedCategory) {
      return false;
    }
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return m.opportunity.title.toLowerCase().includes(q) ||
             m.opportunity.organization.toLowerCase().includes(q) ||
             m.opportunity.description.toLowerCase().includes(q);
    }
    return true;
  });

  filtered.sort((a, b) => {
    if (sortBy === 'best_match') {
      return (b.is_eligible ? 1 : 0) - (a.is_eligible ? 1 : 0) || b.match_score - a.match_score;
    } else if (sortBy === 'deadline') {
      return (a.opportunity.days_left || 999) - (b.opportunity.days_left || 999);
    } else if (sortBy === 'recent') {
      return b.opportunity.last_verified_date.localeCompare(a.opportunity.last_verified_date);
    }
    return 0;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fade-in">
      
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-blue-800 relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center space-x-2 bg-blue-800/60 px-3 py-1 rounded-full text-xs font-semibold text-blue-200 border border-blue-700">
              <span>🇮🇳 Citizen Opportunity Dossier</span>
              <span>•</span>
              <span>{profile.state} Domicile</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-black tracking-tight">
              Welcome, {profile.full_name || 'Citizen'} 👋
            </h1>
            <p className="text-blue-100 text-sm max-w-2xl font-medium">
              We evaluated <strong>{totalIndexed} government opportunities</strong> against your profile rules. You have <span className="text-emerald-300 font-extrabold">{totalEligible} Eligible Matches</span>.
            </p>
          </div>

          <div className="flex items-center space-x-3 shrink-0">
            <button
              onClick={onEditProfile}
              className="bg-white/10 hover:bg-white/20 border border-white/30 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition-all flex items-center space-x-1.5 shadow-sm"
            >
              <span>✏️ Edit Profile</span>
            </button>
            <button
              onClick={() => setActiveTab('assistant')}
              className="bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs px-5 py-2.5 rounded-xl transition-all shadow-md flex items-center space-x-1.5"
            >
              <span>Ask AI Assistant 🤖</span>
            </button>
          </div>
        </div>

        {/* Profile Snapshot Micro-Pills */}
        <div className="relative z-10 mt-6 pt-4 border-t border-blue-800/80 flex flex-wrap gap-2 text-xs">
          <span className="bg-blue-950/60 text-blue-200 px-3 py-1 rounded-lg border border-blue-800 font-medium">
            👤 {profile.age} Years
          </span>
          <span className="bg-blue-950/60 text-blue-200 px-3 py-1 rounded-lg border border-blue-800 font-medium">
            🎓 {profile.highest_qualification} — {profile.degree_course} ({scoreDisplay})
          </span>
          <span className="bg-blue-950/60 text-blue-200 px-3 py-1 rounded-lg border border-blue-800 font-medium">
            🏷️ Category: {profile.category}
          </span>
          <span className="bg-blue-950/60 text-blue-200 px-3 py-1 rounded-lg border border-blue-800 font-medium">
            💰 Income: ₹{((profile.annual_family_income || 0)/100000).toFixed(1)}L / yr
          </span>
          <span className="bg-blue-950/60 text-blue-200 px-3 py-1 rounded-lg border border-blue-800 font-medium">
            📍 {profile.state}
          </span>
        </div>
      </div>

      {/* Mandatory Disclaimer */}
      <div className="bg-amber-50/90 border border-amber-300 rounded-xl p-3.5 text-xs text-amber-950 flex items-start space-x-2 shadow-2xs">
        <span className="text-base shrink-0">ℹ️</span>
        <div>
          <span className="font-extrabold">Official Source Disclaimer: </span>
          YOGYA provides discovery and matching assistance. Always verify current eligibility, deadlines and application instructions on the official government source.
        </div>
      </div>

      {/* Top 4 Category Statistics with Clear Eligible vs Total Distinction */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div
          onClick={() => setSelectedCategory('exam')}
          className={`p-5 rounded-2xl border transition-all cursor-pointer shadow-xs ${
            selectedCategory === 'exam' ? 'bg-blue-50 border-blue-500 ring-2 ring-blue-500/20' : 'bg-white border-slate-200 hover:border-blue-300'
          }`}
        >
          <div className="flex justify-between items-center mb-2">
            <span className="text-2xl">🎓</span>
            <span className="text-xs font-bold text-blue-800 bg-blue-100 px-2 py-0.5 rounded-full">Exams</span>
          </div>
          <div className="flex items-baseline space-x-1.5">
            <span className="text-2xl sm:text-3xl font-black text-slate-900">{examEligible}</span>
            <span className="text-xs font-bold text-slate-500">/ {examTotal} Total</span>
          </div>
          <p className="text-xs text-slate-500 font-medium mt-0.5">Eligible Govt Exams</p>
        </div>

        <div
          onClick={() => setSelectedCategory('scholarship')}
          className={`p-5 rounded-2xl border transition-all cursor-pointer shadow-xs ${
            selectedCategory === 'scholarship' ? 'bg-purple-50 border-purple-500 ring-2 ring-purple-500/20' : 'bg-white border-slate-200 hover:border-purple-300'
          }`}
        >
          <div className="flex justify-between items-center mb-2">
            <span className="text-2xl">📚</span>
            <span className="text-xs font-bold text-purple-800 bg-purple-100 px-2 py-0.5 rounded-full">Scholarships</span>
          </div>
          <div className="flex items-baseline space-x-1.5">
            <span className="text-2xl sm:text-3xl font-black text-slate-900">{scholarshipEligible}</span>
            <span className="text-xs font-bold text-slate-500">/ {scholarshipTotal} Total</span>
          </div>
          <p className="text-xs text-slate-500 font-medium mt-0.5">Eligible Scholarships</p>
        </div>

        <div
          onClick={() => setSelectedCategory('scheme')}
          className={`p-5 rounded-2xl border transition-all cursor-pointer shadow-xs ${
            selectedCategory === 'scheme' ? 'bg-emerald-50 border-emerald-500 ring-2 ring-emerald-500/20' : 'bg-white border-slate-200 hover:border-emerald-300'
          }`}
        >
          <div className="flex justify-between items-center mb-2">
            <span className="text-2xl">🏛️</span>
            <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full">Schemes</span>
          </div>
          <div className="flex items-baseline space-x-1.5">
            <span className="text-2xl sm:text-3xl font-black text-slate-900">{schemeEligible}</span>
            <span className="text-xs font-bold text-slate-500">/ {schemeTotal} Total</span>
          </div>
          <p className="text-xs text-slate-500 font-medium mt-0.5">Govt Welfare Schemes</p>
        </div>

        <div
          onClick={() => setSelectedCategory('job_fellowship')}
          className={`p-5 rounded-2xl border transition-all cursor-pointer shadow-xs ${
            selectedCategory === 'job_fellowship' ? 'bg-amber-50 border-amber-500 ring-2 ring-amber-500/20' : 'bg-white border-slate-200 hover:border-amber-300'
          }`}
        >
          <div className="flex justify-between items-center mb-2">
            <span className="text-2xl">💼</span>
            <span className="text-xs font-bold text-amber-800 bg-amber-100 px-2 py-0.5 rounded-full">Other</span>
          </div>
          <div className="flex items-baseline space-x-1.5">
            <span className="text-2xl sm:text-3xl font-black text-slate-900">{jobEligible}</span>
            <span className="text-xs font-bold text-slate-500">/ {jobTotal} Total</span>
          </div>
          <p className="text-xs text-slate-500 font-medium mt-0.5">Jobs & Fellowships</p>
        </div>
      </div>

      {/* Urgent Attention Alert Banners */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-rose-50 border border-rose-200 rounded-2xl p-4 flex items-center justify-between shadow-2xs">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center text-xl font-bold">
              🔥
            </div>
            <div>
              <p className="text-xs font-black text-rose-900 uppercase tracking-wide">Closing Soon Deadlines</p>
              <p className="text-xs text-rose-700 font-medium">{closingSoonMatches.length} opportunities expiring in &lt; 15 days</p>
            </div>
          </div>
          <button
            onClick={() => setActiveTab('deadlines')}
            className="text-xs font-bold bg-rose-600 hover:bg-rose-700 text-white px-3.5 py-2 rounded-lg transition-colors shrink-0"
          >
            View Deadlines ➔
          </button>
        </div>

        <div className="bg-indigo-50 border border-indigo-200 rounded-2xl p-4 flex items-center justify-between shadow-2xs">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center text-xl font-bold">
              📄
            </div>
            <div>
              <p className="text-xs font-black text-indigo-900 uppercase tracking-wide">Document Readiness Locker</p>
              <p className="text-xs text-indigo-700 font-medium">Verify certificates before applying on official portals</p>
            </div>
          </div>
          <button
            onClick={() => setActiveTab('documents')}
            className="text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white px-3.5 py-2 rounded-lg transition-colors shrink-0"
          >
            Check Locker ➔
          </button>
        </div>
      </div>

      {/* Filter & Sort Controls */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4">
        {/* Category Pills & Eligibility Toggle */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Eligibility Toggle */}
          <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs font-bold mr-2">
            <button
              onClick={() => setEligibilityFilter('eligible_only')}
              className={`px-3 py-1 rounded-lg transition-all ${
                eligibilityFilter === 'eligible_only' ? 'bg-emerald-600 text-white shadow-2xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              ✅ Eligible Matches ({totalEligible})
            </button>
            <button
              onClick={() => setEligibilityFilter('all')}
              className={`px-3 py-1 rounded-lg transition-all ${
                eligibilityFilter === 'all' ? 'bg-slate-800 text-white shadow-2xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              All Indexed ({totalIndexed})
            </button>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-1">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                selectedCategory === 'all' ? 'bg-slate-900 text-white shadow-xs' : 'bg-slate-50 text-slate-600 hover:bg-slate-200 border border-slate-200'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setSelectedCategory('exam')}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                selectedCategory === 'exam' ? 'bg-blue-700 text-white shadow-xs' : 'bg-slate-50 text-slate-600 hover:bg-slate-200 border border-slate-200'
              }`}
            >
              Exams ({examTotal})
            </button>
            <button
              onClick={() => setSelectedCategory('scholarship')}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                selectedCategory === 'scholarship' ? 'bg-purple-700 text-white shadow-xs' : 'bg-slate-50 text-slate-600 hover:bg-slate-200 border border-slate-200'
              }`}
            >
              Scholarships ({scholarshipTotal})
            </button>
            <button
              onClick={() => setSelectedCategory('scheme')}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                selectedCategory === 'scheme' ? 'bg-emerald-700 text-white shadow-xs' : 'bg-slate-50 text-slate-600 hover:bg-slate-200 border border-slate-200'
              }`}
            >
              Schemes ({schemeTotal})
            </button>
            <button
              onClick={() => setSelectedCategory('job_fellowship')}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                selectedCategory === 'job_fellowship' ? 'bg-amber-700 text-white shadow-xs' : 'bg-slate-50 text-slate-600 hover:bg-slate-200 border border-slate-200'
              }`}
            >
              Other ({jobTotal})
            </button>
          </div>
        </div>

        {/* Search & Sort Dropdowns */}
        <div className="flex items-center space-x-2">
          <div className="relative flex-1 sm:w-52">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by keyword..."
              className="w-full pl-8 pr-3 py-1.5 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
            <span className="absolute left-2.5 top-2 text-slate-400 text-xs">🔍</span>
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-2.5 py-1.5 text-xs font-bold border border-slate-300 rounded-lg bg-white text-slate-700 focus:ring-2 focus:ring-blue-500 focus:outline-none"
          >
            <option value="best_match">Sort: Best Fit Score</option>
            <option value="deadline">Sort: Closest Deadline</option>
            <option value="recent">Sort: Recently Verified</option>
          </select>
        </div>
      </div>

      {/* Opportunities Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((mr) => (
            <window.OpportunityCard
              key={mr.opportunity_id}
              matchResult={mr}
              onViewDetails={onViewDetails}
              onToggleBookmark={onToggleBookmark}
              isBookmarked={(bookmarks || []).includes(mr.opportunity_id)}
            />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-3">
          <span className="text-4xl">🔍</span>
          <h3 className="text-base font-bold text-slate-800">No opportunities match the selected criteria</h3>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Try switching to "All Indexed" opportunities or reset your search filter.
          </p>
          <button
            onClick={() => { setSelectedCategory('all'); setEligibilityFilter('all'); setSearchQuery(''); }}
            className="mt-2 bg-blue-700 text-white text-xs font-bold px-4 py-2 rounded-lg"
          >
            Show All Opportunities
          </button>
        </div>
      )}

    </div>
  );
};
