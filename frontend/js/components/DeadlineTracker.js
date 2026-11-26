// DeadlineTracker Component - Closing Soon & Saved Bookmarks
window.DeadlineTracker = function DeadlineTracker({ matches, bookmarks, onToggleBookmark, onViewDetails }) {
  const [activeSubTab, setActiveSubTab] = React.useState('closing_soon');

  const closingSoonList = matches
    .filter(m => m.opportunity.is_closing_soon || (m.opportunity.days_left !== null && m.opportunity.days_left <= 25))
    .sort((a, b) => (a.opportunity.days_left || 999) - (b.opportunity.days_left || 999));

  const bookmarkedList = matches.filter(m => (bookmarks || []).includes(m.opportunity_id));

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fade-in">
      
      {/* Header */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-800 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="space-y-1">
          <span className="bg-rose-600 text-white text-[10px] font-black uppercase px-2 py-0.5 rounded">
            Urgent Action Center
          </span>
          <h1 className="text-2xl sm:text-3xl font-black">Deadline Tracker & Saved Opportunities</h1>
          <p className="text-slate-300 text-xs sm:text-sm">
            Never miss an exam application window or scholarship deadline.
          </p>
        </div>

        {/* Sub-tab switcher */}
        <div className="flex bg-slate-800 p-1.5 rounded-xl border border-slate-700 space-x-1 shrink-0">
          <button
            onClick={() => setActiveSubTab('closing_soon')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeSubTab === 'closing_soon' ? 'bg-rose-600 text-white shadow-xs' : 'text-slate-300 hover:text-white'
            }`}
          >
            🔥 Closing Soon ({closingSoonList.length})
          </button>
          <button
            onClick={() => setActiveSubTab('bookmarks')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeSubTab === 'bookmarks' ? 'bg-amber-500 text-slate-950 shadow-xs' : 'text-slate-300 hover:text-white'
            }`}
          >
            ⭐ Saved ({bookmarkedList.length})
          </button>
        </div>
      </div>

      {/* Content based on sub-tab */}
      {activeSubTab === 'closing_soon' && (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-extrabold text-slate-900">High Priority Deadlines (&lt; 25 Days Left)</h2>
            <span className="text-xs font-semibold text-slate-500">Sorted by urgency</span>
          </div>

          <div className="space-y-3">
            {closingSoonList.map((mr) => {
              const { opportunity: opp, match_score, is_eligible } = mr;
              const isUrgent = (opp.days_left || 0) <= 5;
              const isMedium = (opp.days_left || 0) > 5 && (opp.days_left || 0) <= 15;

              return (
                <div
                  key={opp.id}
                  className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs hover:shadow-md transition-all flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
                >
                  <div className="flex items-start space-x-4">
                    <div className={`w-12 h-12 rounded-2xl flex flex-col items-center justify-center font-black shrink-0 ${
                      isUrgent ? 'bg-rose-100 text-rose-700 border border-rose-200' :
                      isMedium ? 'bg-amber-100 text-amber-800 border border-amber-200' :
                      'bg-blue-100 text-blue-800 border border-blue-200'
                    }`}>
                      <span className="text-base leading-none">{opp.days_left}</span>
                      <span className="text-[9px] uppercase font-extrabold">days</span>
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                          {opp.organization}
                        </span>
                        <span className="text-slate-300">•</span>
                        <span className="text-[10px] font-extrabold text-emerald-700 bg-emerald-50 px-1.5 py-0.2 rounded">
                          {match_score}% Match
                        </span>
                      </div>
                      <h3 className="text-base font-extrabold text-slate-900 hover:text-blue-700 cursor-pointer" onClick={() => onViewDetails(opp.id)}>
                        {opp.title}
                      </h3>
                      <p className="text-xs text-slate-500">
                        Deadline: <span className="font-bold text-slate-800">{opp.deadline}</span> • Benefit: {opp.benefit_summary}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 w-full sm:w-auto shrink-0">
                    <button
                      onClick={() => onViewDetails(opp.id)}
                      className="flex-1 sm:flex-initial bg-blue-700 hover:bg-blue-800 text-white font-bold text-xs px-4 py-2 rounded-lg shadow-2xs transition-colors"
                    >
                      Why You Match
                    </button>
                    <a
                      href={opp.official_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 sm:flex-initial bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs px-3 py-2 rounded-lg border border-slate-300 transition-colors text-center"
                    >
                      Official Link ↗
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Bookmarks Tab */}
      {activeSubTab === 'bookmarks' && (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-extrabold text-slate-900">Your Saved Bookmarks</h2>
            <span className="text-xs font-semibold text-slate-500">{bookmarkedList.length} Opportunities Saved</span>
          </div>

          {bookmarkedList.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {bookmarkedList.map((mr) => (
                <window.OpportunityCard
                  key={mr.opportunity_id}
                  matchResult={mr}
                  onViewDetails={onViewDetails}
                  onToggleBookmark={onToggleBookmark}
                  isBookmarked={true}
                />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-3">
              <span className="text-4xl">⭐</span>
              <h3 className="text-base font-bold text-slate-800">No saved opportunities yet</h3>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                Click the bookmark star icon on any opportunity card to save it here for quick tracking.
              </p>
            </div>
          )}
        </div>
      )}

    </div>
  );
};
