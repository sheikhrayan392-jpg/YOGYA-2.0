// OpportunityCard Component - Professional GovTech Card
window.OpportunityCard = function OpportunityCard({ matchResult, onViewDetails, onToggleBookmark, isBookmarked }) {
  const { opportunity: opp, match_score, is_eligible, satisfied_reasons, unmet_reasons, missing_documents, possessed_documents, document_readiness_percentage } = matchResult;

  const getCategoryBadgeClass = (cat) => {
    switch (cat) {
      case 'exam': return 'gov-badge-exam';
      case 'scholarship': return 'gov-badge-scholarship';
      case 'scheme': return 'gov-badge-scheme';
      case 'job_fellowship': return 'gov-badge-job';
      default: return 'gov-badge-exam';
    }
  };

  const getCategoryIcon = (cat) => {
    switch (cat) {
      case 'exam': return '🎓';
      case 'scholarship': return '📚';
      case 'scheme': return '🏛️';
      case 'job_fellowship': return '💼';
      default: return '📜';
    }
  };

  const getScoreColor = (score) => {
    if (score >= 90) return 'bg-emerald-600 text-white';
    if (score >= 75) return 'bg-blue-600 text-white';
    if (score >= 50) return 'bg-amber-600 text-white';
    return 'bg-slate-600 text-white';
  };

  const officialLinkLabel = opp.is_government !== false 
    ? 'Official Government Website' 
    : 'Official Source';

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-xs hover:shadow-md transition-all p-5 flex flex-col justify-between card-hover relative">
      {/* Top Meta Bar */}
      <div>
        <div className="flex justify-between items-start gap-2 mb-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className={`gov-badge ${getCategoryBadgeClass(opp.category)}`}>
              <span>{getCategoryIcon(opp.category)}</span>
              <span>{opp.category_label}</span>
            </span>
            <span className="bg-amber-50 text-amber-900 border border-amber-200 text-[10px] font-bold px-2 py-0.5 rounded-full">
              Demo Data
            </span>
          </div>

          <div className="flex items-center space-x-1.5 shrink-0">
            {/* Bookmark button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                onToggleBookmark(opp.id);
              }}
              className={`p-1.5 rounded-lg border text-xs transition-colors ${
                isBookmarked ? 'bg-amber-50 border-amber-300 text-amber-600' : 'bg-slate-50 border-slate-200 text-slate-400 hover:text-slate-700'
              }`}
              title={isBookmarked ? 'Bookmarked' : 'Bookmark opportunity'}
            >
              {isBookmarked ? '★' : '☆'}
            </button>

            {/* Profile Fit Score Badge */}
            <div className={`px-2.5 py-1 rounded-lg text-xs font-black flex items-center space-x-1 shadow-2xs ${getScoreColor(match_score)}`} title="Weighted profile relevance alignment">
              <span>⭐</span>
              <span>{match_score}% Fit</span>
            </div>
          </div>
        </div>

        {/* Deterministic Eligibility Status Banner */}
        <div className="my-2">
          {is_eligible ? (
            <div className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-300 text-[11px] font-extrabold">
              <span>✅</span>
              <span>ELIGIBLE (Rule Criteria Satisfied)</span>
            </div>
          ) : (
            <div className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-md bg-rose-50 text-rose-800 border border-rose-300 text-[11px] font-extrabold">
              <span>❌</span>
              <span>NOT ELIGIBLE (Criteria Threshold Unmet)</span>
            </div>
          )}
        </div>

        {/* Organization Name */}
        <p className="text-[11px] font-bold text-blue-900 uppercase tracking-wide truncate">
          {opp.organization}
        </p>

        {/* Title */}
        <h3 className="text-base font-extrabold text-slate-900 mt-1 leading-snug hover:text-blue-700 cursor-pointer" onClick={() => onViewDetails(opp.id)}>
          {opp.title}
        </h3>

        {/* Benefit Summary */}
        <div className="bg-slate-50 rounded-xl p-2.5 my-3 border border-slate-100 text-xs text-slate-700">
          <span className="font-bold text-slate-900">Benefit: </span>
          <span>{opp.benefit_summary}</span>
        </div>

        {/* Live Deterministic Eligibility Checks Breakdown */}
        <div className="space-y-1.5 my-3 text-xs">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Rule Engine Assessment:</p>
          {satisfied_reasons && satisfied_reasons.slice(0, 2).map((r, i) => (
            <div key={i} className="flex items-start space-x-1.5 text-emerald-800 text-[11px]">
              <span className="font-bold text-emerald-600">✓</span>
              <span className="leading-tight">{r}</span>
            </div>
          ))}
          {unmet_reasons && unmet_reasons.slice(0, 1).map((ur, i) => (
            <div key={i} className="flex items-start space-x-1.5 text-rose-800 text-[11px]">
              <span className="font-bold text-rose-600">✗</span>
              <span className="leading-tight">{ur}</span>
            </div>
          ))}
        </div>

        {/* Document Checklist Pill Summary */}
        <div className="my-3 pt-2 border-t border-slate-100 text-[11px]">
          <div className="flex justify-between items-center text-slate-500 mb-1 font-medium">
            <span>Documents Required</span>
            <span className={`font-bold ${document_readiness_percentage === 100 ? 'text-emerald-700' : 'text-amber-700'}`}>
              {document_readiness_percentage}% Ready
            </span>
          </div>
          <div className="flex flex-wrap gap-1">
            {possessed_documents && possessed_documents.slice(0, 2).map((d, i) => (
              <span key={i} className="px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 text-[10px] font-semibold border border-emerald-200">
                ✓ {d.split(' ')[0]}
              </span>
            ))}
            {missing_documents && missing_documents.slice(0, 2).map((md, i) => (
              <span key={i} className="px-1.5 py-0.5 rounded bg-rose-50 text-rose-700 text-[10px] font-semibold border border-rose-200">
                ✗ {md.split(' ')[0]}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Footer / Actions */}
      <div className="mt-4 pt-3 border-t border-slate-100">
        <div className="flex justify-between items-center mb-3">
          <div className="text-[11px]">
            <span className="text-slate-400 font-medium">Deadline: </span>
            <span className={`font-bold ${opp.is_closing_soon ? 'text-rose-600' : 'text-slate-800'}`}>
              {opp.deadline}
            </span>
          </div>
          {opp.days_left !== null && opp.days_left !== undefined && (
            <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${
              opp.days_left <= 5 ? 'bg-rose-100 text-rose-800 border border-rose-200' :
              opp.days_left <= 15 ? 'bg-amber-100 text-amber-800 border border-amber-200' :
              'bg-slate-100 text-slate-700'
            }`}>
              {opp.days_left <= 5 ? '🔴' : opp.days_left <= 15 ? '🟠' : '🟢'} {opp.days_left}d left
            </span>
          )}
        </div>

        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => onViewDetails(opp.id)}
            className="w-full bg-blue-700 hover:bg-blue-800 text-white font-bold text-xs py-2 px-3 rounded-lg shadow-2xs transition-colors flex items-center justify-center space-x-1"
          >
            <span>Why You Match</span>
            <span>➔</span>
          </button>
          <a
            href={opp.official_url}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs py-2 px-3 rounded-lg border border-slate-300 transition-colors flex items-center justify-center space-x-1 truncate"
            title={`Open ${officialLinkLabel} in new tab`}
          >
            <span className="truncate">{officialLinkLabel}</span>
            <span className="text-[10px] shrink-0">↗</span>
          </a>
        </div>
      </div>
    </div>
  );
};
