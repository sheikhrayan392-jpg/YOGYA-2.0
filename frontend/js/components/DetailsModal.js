// DetailsModal Component - Full Deep-Dive "WHY YOU MATCH" Matrix
window.DetailsModal = function DetailsModal({ matchResult, onClose, onToggleBookmark, isBookmarked }) {
  if (!matchResult) return null;

  const { opportunity: opp, match_score, is_eligible, comparison_table, score_breakdown, satisfied_reasons, unmet_reasons, required_documents, missing_documents, possessed_documents, document_readiness_percentage } = matchResult;

  const officialLinkLabel = opp.is_government !== false 
    ? 'Official Government Website' 
    : 'Official Organization Source';

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-fade-in">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[92vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden">
        
        {/* Modal Header */}
        <div className="bg-slate-900 text-white p-5 sm:p-6 flex justify-between items-start">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="bg-blue-600 text-white text-[10px] font-black uppercase px-2 py-0.5 rounded">
                {opp.category_label}
              </span>
              <span className="bg-amber-400 text-slate-950 text-[10px] font-black uppercase px-2 py-0.5 rounded">
                Demo Data — Verify on Official Source
              </span>
            </div>
            <p className="text-xs text-blue-300 font-bold uppercase tracking-wider">{opp.organization}</p>
            <h2 className="text-xl sm:text-2xl font-extrabold text-white leading-snug">{opp.title}</h2>
          </div>

          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1.5 rounded-lg hover:bg-slate-800 text-lg font-bold transition-colors"
          >
            ✕
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-5 sm:p-8 overflow-y-auto space-y-8 text-sm">
          
          {/* Eligibility vs Fit Score Hero Box */}
          <div className={`p-5 rounded-2xl border flex flex-col sm:flex-row items-center justify-between gap-4 ${
            is_eligible ? 'bg-emerald-50/80 border-emerald-300 text-emerald-950' : 'bg-amber-50/80 border-amber-300 text-amber-950'
          }`}>
            <div className="space-y-1 text-center sm:text-left">
              <div className="flex items-center space-x-2 justify-center sm:justify-start">
                <span className="text-2xl font-black">{is_eligible ? '✅ ELIGIBLE' : '❌ NOT ELIGIBLE'}</span>
                <span className="text-xs px-2.5 py-0.5 rounded-full font-extrabold bg-white border border-current">
                  Deterministic Rule Decision
                </span>
              </div>
              <p className="text-xs opacity-90 max-w-xl">
                {is_eligible 
                  ? "Your profile parameters satisfy all mandatory rules (Age, Education, Income, Domicile, Category)."
                  : "Some criteria exceed threshold limits or require specific stream qualifications. See comparison below."}
              </p>
            </div>

            <div className="flex flex-col items-center justify-center bg-white px-5 py-3 rounded-xl border border-current shadow-xs min-w-[140px]">
              <span className="text-2xl sm:text-3xl font-black text-slate-900">{match_score}%</span>
              <span className="text-[10px] font-extrabold text-slate-500 uppercase tracking-wider">Profile Fit Score</span>
            </div>
          </div>

          {/* Description & Benefits */}
          <div className="space-y-3">
            <h3 className="text-base font-extrabold text-slate-900 border-b border-slate-100 pb-2">
              Opportunity Overview & Benefits
            </h3>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">{opp.description}</p>
            
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs">
              <p className="font-bold text-slate-900 mb-0.5">💰 Financial / Career Benefit:</p>
              <p className="text-slate-700">{opp.benefit_summary}</p>
            </div>
          </div>

          {/* THE CORE USP: "WHY YOU MATCH" COMPARISON MATRIX */}
          <div className="space-y-3">
            <div className="flex justify-between items-center border-b border-slate-100 pb-2">
              <h3 className="text-base font-extrabold text-slate-900">
                WHY YOU MATCH — Requirement Comparison Matrix
              </h3>
              <span className="text-xs font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                Rule-Based Output
              </span>
            </div>

            <div className="overflow-x-auto border border-slate-200 rounded-xl">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200">
                    <th className="p-3">Eligibility Requirement</th>
                    <th className="p-3">Official Rule Threshold</th>
                    <th className="p-3">Your Profile Value</th>
                    <th className="p-3 text-center">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  {comparison_table && comparison_table.map((row, i) => (
                    <tr key={i} className={row.is_satisfied ? 'hover:bg-emerald-50/30' : 'hover:bg-rose-50/30'}>
                      <td className="p-3 font-bold text-slate-900">{row.criterion}</td>
                      <td className="p-3 text-slate-600 font-medium">{row.required_value}</td>
                      <td className="p-3 font-semibold text-slate-800">{row.user_value}</td>
                      <td className="p-3 text-center">
                        {row.is_satisfied ? (
                          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-extrabold bg-emerald-100 text-emerald-800 border border-emerald-300">
                            ✓ Satisfied
                          </span>
                        ) : (
                          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-extrabold bg-rose-100 text-rose-800 border border-rose-300">
                            ✗ Mismatch
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Score Breakdown Transparency */}
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs">
              <p className="font-bold text-slate-700 mb-2">Relevance Weighting Breakdown (Fit Score):</p>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2 text-center text-[11px]">
                <div className="bg-white p-2 rounded border border-slate-200">
                  <span className="text-slate-500 block">Education</span>
                  <span className="font-bold text-slate-900">{score_breakdown?.education?.score || 0}/30 pts</span>
                </div>
                <div className="bg-white p-2 rounded border border-slate-200">
                  <span className="text-slate-500 block">Age Limit</span>
                  <span className="font-bold text-slate-900">{score_breakdown?.age?.score || 0}/20 pts</span>
                </div>
                <div className="bg-white p-2 rounded border border-slate-200">
                  <span className="text-slate-500 block">Income Cap</span>
                  <span className="font-bold text-slate-900">{score_breakdown?.income?.score || 0}/20 pts</span>
                </div>
                <div className="bg-white p-2 rounded border border-slate-200">
                  <span className="text-slate-500 block">State Domicile</span>
                  <span className="font-bold text-slate-900">{score_breakdown?.state?.score || 0}/15 pts</span>
                </div>
                <div className="bg-white p-2 rounded border border-slate-200">
                  <span className="text-slate-500 block">Category</span>
                  <span className="font-bold text-slate-900">{score_breakdown?.category?.score || 0}/10 pts</span>
                </div>
                <div className="bg-white p-2 rounded border border-slate-200">
                  <span className="text-slate-500 block">Special</span>
                  <span className="font-bold text-slate-900">{score_breakdown?.special?.score || 0}/5 pts</span>
                </div>
              </div>
            </div>
          </div>

          {/* Required Documents Checklist */}
          <div className="space-y-3">
            <div className="flex justify-between items-center border-b border-slate-100 pb-2">
              <h3 className="text-base font-extrabold text-slate-900">Required Documents Checklist</h3>
              <span className={`text-xs font-bold px-2.5 py-0.5 rounded ${
                document_readiness_percentage === 100 ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
              }`}>
                Document Readiness: {document_readiness_percentage}%
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {opp.required_documents && opp.required_documents.map((doc, idx) => {
                const isPossessed = (possessed_documents || []).includes(doc);
                return (
                  <div
                    key={idx}
                    className={`p-3 rounded-xl border flex items-center space-x-2.5 text-xs ${
                      isPossessed ? 'bg-emerald-50/50 border-emerald-200 text-emerald-950 font-medium' : 'bg-rose-50/50 border-rose-200 text-rose-950'
                    }`}
                  >
                    <span className="text-base">{isPossessed ? '✅' : '❌'}</span>
                    <div className="flex flex-col">
                      <span className="font-bold">{doc}</span>
                      <span className="text-[10px] text-slate-500">
                        {isPossessed ? 'In your possessed documents' : 'Action needed: Obtain certificate before applying'}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Step-by-Step Application Process */}
          <div className="space-y-3">
            <h3 className="text-base font-extrabold text-slate-900 border-b border-slate-100 pb-2">
              Application Process on Official Portal
            </h3>
            <ol className="space-y-2 text-xs">
              {opp.application_process && opp.application_process.map((step, idx) => (
                <li key={idx} className="flex items-start space-x-3 bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                  <span className="w-5 h-5 rounded-full bg-blue-700 text-white flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span className="text-slate-700 leading-relaxed font-medium">{step}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Mandatory YOGYA Disclaimer */}
          <div className="bg-amber-50 p-4 rounded-xl border border-amber-300 text-xs text-amber-950 space-y-1">
            <p className="font-bold">🛡️ Official Source Disclaimer:</p>
            <p>
              YOGYA provides discovery and matching assistance. Always verify current eligibility, deadlines and application instructions on the official government source before submitting sensitive personal identification data.
            </p>
          </div>

        </div>

        {/* Modal Footer Actions */}
        <div className="bg-slate-50 border-t border-slate-200 p-4 sm:p-6 flex flex-col sm:flex-row justify-between items-center gap-3">
          <div className="text-xs text-slate-500 font-semibold">
            Last Source Verification: <span className="text-slate-800 font-bold">{opp.last_verified_date}</span>
          </div>

          <div className="flex items-center space-x-3 w-full sm:w-auto">
            <button
              onClick={() => onToggleBookmark(opp.id)}
              className={`px-4 py-2.5 rounded-xl border font-bold text-xs transition-colors flex items-center space-x-1.5 ${
                isBookmarked ? 'bg-amber-100 border-amber-300 text-amber-900' : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100'
              }`}
            >
              <span>{isBookmarked ? '★' : '☆'}</span>
              <span>{isBookmarked ? 'Bookmarked' : 'Save'}</span>
            </button>

            <a
              href={opp.official_url}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-blue-700 hover:bg-blue-800 text-white font-extrabold text-xs px-6 py-2.5 rounded-xl shadow-md transition-all flex items-center justify-center space-x-2"
            >
              <span>{officialLinkLabel}</span>
              <span>↗</span>
            </a>
          </div>
        </div>

      </div>
    </div>
  );
};
