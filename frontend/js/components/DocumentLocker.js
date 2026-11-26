// DocumentLocker Component - Citizen Readiness & Unlock Simulator
window.DocumentLocker = function DocumentLocker({ profile, setProfile, matches, onViewDetails }) {
  const standardDocuments = [
    { name: "Aadhaar Card", desc: "Mandatory Photo ID & e-KYC proof for DBT disbursements", icon: "🪪" },
    { name: "10th Marksheet", desc: "Proof of Date of Birth and secondary schooling", icon: "📜" },
    { name: "12th Marksheet", desc: "Proof of higher secondary eligibility for scholarships/exams", icon: "📜" },
    { name: "Graduation Degree Certificate", desc: "Required for UPSC, SSC CGL, PMRF, Bank PO", icon: "🎓" },
    { name: "College ID / Bonafide", desc: "Institutional enrollment confirmation from Dean/Principal", icon: "🏛️" },
    { name: "Income Certificate", desc: "Issued by Tehsildar / Sub-Divisional Magistrate (<= 1 year validity)", icon: "💰" },
    { name: "OBC-NCL Certificate", desc: "Central format Non-Creamy Layer certificate for reservation", icon: "📑" },
    { name: "SC/ST Caste Certificate", desc: "Permanent Community certificate issued by competent authority", icon: "📑" },
    { name: "EWS Certificate", desc: "Economically Weaker Section eligibility affidavit (< ₹8L cap)", icon: "📑" },
    { name: "Maharashtra Domicile Certificate", desc: "Proof of residence in Maharashtra for state service exams", icon: "📍" },
    { name: "Disability Certificate", desc: "Issued by Medical Board for benchmark disability (>= 40%)", icon: "♿" },
    { name: "Bank Account Passbook", desc: "Savings account linked with Aadhaar for direct benefit transfers", icon: "🏦" },
    { name: "Ration Card (BPL)", desc: "Yellow/Orange ration card for welfare and subsidized loans", icon: "🌾" },
    { name: "GATE Scorecard", desc: "For DRDO JRF, PMRF fellowship, and PSU technical recruitments", icon: "⚡" }
  ];

  const possessedList = profile.possessed_documents || [];
  const readiness = Math.round((possessedList.length / standardDocuments.length) * 100);

  const toggleDoc = (name) => {
    const list = [...possessedList];
    const idx = list.indexOf(name);
    if (idx >= 0) {
      list.splice(idx, 1);
    } else {
      list.push(name);
    }
    setProfile({ ...profile, possessed_documents: list });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fade-in">
      
      {/* Header */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-800 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="space-y-2 text-center md:text-left">
          <span className="bg-blue-600 text-white text-[10px] font-black uppercase px-2 py-0.5 rounded">
            DigiLocker & Document Hub
          </span>
          <h1 className="text-2xl sm:text-3xl font-black">Citizen Document Readiness</h1>
          <p className="text-slate-300 text-xs sm:text-sm max-w-xl">
            Keep track of certificates required across Indian government portals (NSP, UPSC, SSC, MyGov).
          </p>
        </div>

        <div className="bg-slate-800/80 border border-slate-700 p-4 rounded-2xl flex items-center space-x-4 min-w-[200px] justify-center">
          <div className="text-center">
            <span className="text-3xl font-black text-emerald-400">{readiness}%</span>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Overall Readiness</p>
          </div>
          <div className="h-10 w-px bg-slate-700"></div>
          <div className="text-center">
            <span className="text-3xl font-black text-blue-300">{possessedList.length}/{standardDocuments.length}</span>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Possessed</p>
          </div>
        </div>
      </div>

      {/* Document Grid */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-extrabold text-slate-900">Your Document Inventory</h2>
          <span className="text-xs text-slate-500 font-medium">Click to toggle document status in real-time</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {standardDocuments.map((doc) => {
            const hasDoc = possessedList.includes(doc.name);
            return (
              <div
                key={doc.name}
                onClick={() => toggleDoc(doc.name)}
                className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-start justify-between gap-3 ${
                  hasDoc ? 'bg-emerald-50/70 border-emerald-300 text-emerald-950 shadow-2xs' : 'bg-white border-slate-200 hover:border-slate-300 text-slate-700'
                }`}
              >
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="text-lg">{doc.icon}</span>
                    <span className="text-xs font-bold leading-snug">{doc.name}</span>
                  </div>
                  <p className="text-[11px] text-slate-500 leading-tight">{doc.desc}</p>
                </div>

                <div className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs shrink-0 ${
                  hasDoc ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-400 border border-slate-300'
                }`}>
                  {hasDoc ? '✓' : '+'}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Unlock Opportunity Recommendations */}
      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200 rounded-3xl p-6 sm:p-8 space-y-4">
        <div className="flex items-center space-x-2">
          <span className="text-2xl">💡</span>
          <h3 className="text-base font-extrabold text-blue-950">
            Document Impact & Unlock Insights
          </h3>
        </div>
        <p className="text-xs text-blue-900 leading-relaxed max-w-3xl">
          Certain government scholarships (e.g. NSP Post-Matric, PM Vidya Lakshmi) strictly require an updated <strong>Income Certificate</strong> issued within the financial year. Ensuring your certificates are ready before applications open allows 1-click submission without last-minute verification rejections.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
          <div className="bg-white p-3.5 rounded-xl border border-blue-200 text-xs flex items-center space-x-3">
            <span className="text-xl">✅</span>
            <div>
              <p className="font-bold text-slate-900">Aadhaar-DBT Seeding</p>
              <p className="text-[11px] text-slate-500">Ensure your bank account is seeded with NPCI mapper for instant scholarship credits.</p>
            </div>
          </div>
          <div className="bg-white p-3.5 rounded-xl border border-blue-200 text-xs flex items-center space-x-3">
            <span className="text-xl">📜</span>
            <div>
              <p className="font-bold text-slate-900">Digital Certificate Validity</p>
              <p className="text-[11px] text-slate-500">Income & Non-Creamy Layer (NCL) certificates are valid for 1 financial year.</p>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};
