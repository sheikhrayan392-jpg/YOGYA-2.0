// Profile Wizard Component - 4-Step Interactive Profile Builder
window.ProfileWizard = function ProfileWizard({ profile, setProfile, onSaveAndMatch, onSelectDemoProfile }) {
  const [step, setStep] = React.useState(1);

  const indianStates = [
    "All India", "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa", "Gujarat",
    "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra",
    "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim",
    "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal", "Delhi (NCT)"
  ];

  const standardDocuments = [
    "Aadhaar Card",
    "10th Marksheet",
    "12th Marksheet",
    "Graduation Degree Certificate",
    "College ID / Bonafide",
    "Income Certificate",
    "OBC-NCL Certificate",
    "SC/ST Caste Certificate",
    "EWS Certificate",
    "Maharashtra Domicile Certificate",
    "Disability Certificate",
    "Bank Account Passbook",
    "Ration Card (BPL)",
    "GATE Scorecard"
  ];

  const toggleDocument = (docName) => {
    const list = [...(profile.possessed_documents || [])];
    const idx = list.indexOf(docName);
    if (idx >= 0) {
      list.splice(idx, 1);
    } else {
      list.push(docName);
    }
    setProfile({ ...profile, possessed_documents: list });
  };

  const handleIncomeChange = (val) => {
    const num = parseFloat(val) || 0;
    setProfile({ ...profile, annual_family_income: num });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-extrabold text-slate-900">Citizen Profile Builder</h1>
        <p className="text-slate-600 text-sm mt-1">
          Create your profile once. Our deterministic engine matches your parameters against published rules.
        </p>
      </div>

      {/* Quick Demo Personas Bar */}
      <div className="bg-blue-50/70 border border-blue-200 rounded-xl p-3.5 mb-8 flex flex-wrap items-center justify-between gap-3 shadow-2xs">
        <div className="flex items-center space-x-2">
          <span className="text-base">⚡</span>
          <span className="text-xs font-bold text-blue-950">Quick-Load Demo Persona (Hackathon Test):</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {window.DEMO_PROFILES.map((p) => (
            <button
              key={p.id}
              onClick={() => onSelectDemoProfile(p)}
              className="px-2.5 py-1 text-xs font-bold rounded-md bg-white border border-blue-200 text-blue-800 hover:bg-blue-700 hover:text-white transition-all shadow-2xs"
            >
              {p.label} ({p.category})
            </button>
          ))}
        </div>
      </div>

      {/* Step Progress Indicator */}
      <div className="mb-8">
        <div className="grid grid-cols-4 gap-2 text-center text-xs font-bold">
          <div className={`p-2 rounded-lg border ${step === 1 ? 'bg-blue-700 text-white border-blue-700 shadow-sm' : step > 1 ? 'bg-emerald-50 text-emerald-800 border-emerald-300' : 'bg-slate-100 text-slate-500 border-slate-200'}`}>
            <span>1. Personal {step > 1 ? '✓' : ''}</span>
          </div>
          <div className={`p-2 rounded-lg border ${step === 2 ? 'bg-blue-700 text-white border-blue-700 shadow-sm' : step > 2 ? 'bg-emerald-50 text-emerald-800 border-emerald-300' : 'bg-slate-100 text-slate-500 border-slate-200'}`}>
            <span>2. Education {step > 2 ? '✓' : ''}</span>
          </div>
          <div className={`p-2 rounded-lg border ${step === 3 ? 'bg-blue-700 text-white border-blue-700 shadow-sm' : step > 3 ? 'bg-emerald-50 text-emerald-800 border-emerald-300' : 'bg-slate-100 text-slate-500 border-slate-200'}`}>
            <span>3. Financial {step > 3 ? '✓' : ''}</span>
          </div>
          <div className={`p-2 rounded-lg border ${step === 4 ? 'bg-blue-700 text-white border-blue-700 shadow-sm' : 'bg-slate-100 text-slate-500 border-slate-200'}`}>
            <span>4. Documents</span>
          </div>
        </div>
      </div>

      {/* Step Form Box */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8">
        {/* STEP 1: PERSONAL INFORMATION */}
        {step === 1 && (
          <div className="space-y-6 animate-fade-in">
            <div className="border-b border-slate-100 pb-3">
              <h2 className="text-lg font-bold text-slate-900">Step 1 — Personal & Domicile Information</h2>
              <p className="text-xs text-slate-500">Essential details to determine age limits and state-specific quotas</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Full Name</label>
                <input
                  type="text"
                  value={profile.full_name || ''}
                  onChange={(e) => setProfile({ ...profile, full_name: e.target.value })}
                  placeholder="e.g. Priya Sharma"
                  className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Current Age (Years)</label>
                <input
                  type="number"
                  min="14"
                  max="70"
                  value={profile.age || 21}
                  onChange={(e) => setProfile({ ...profile, age: parseInt(e.target.value) || 18 })}
                  className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Gender</label>
                <select
                  value={profile.gender || 'Female'}
                  onChange={(e) => setProfile({ ...profile, gender: e.target.value })}
                  className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white"
                >
                  <option value="Female">Female</option>
                  <option value="Male">Male</option>
                  <option value="Other">Other / Transgender</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">State of Domicile</label>
                <select
                  value={profile.state || 'Maharashtra'}
                  onChange={(e) => setProfile({ ...profile, state: e.target.value })}
                  className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white"
                >
                  {indianStates.map((st) => (
                    <option key={st} value={st}>{st}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">District</label>
                <input
                  type="text"
                  value={profile.district || ''}
                  onChange={(e) => setProfile({ ...profile, district: e.target.value })}
                  placeholder="e.g. Pune, Lucknow, Patna"
                  className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Area Classification</label>
                <select
                  value={profile.area_type || 'Urban'}
                  onChange={(e) => setProfile({ ...profile, area_type: e.target.value })}
                  className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white"
                >
                  <option value="Urban">Urban (City / Town)</option>
                  <option value="Rural">Rural (Village / Gram Panchayat)</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: EDUCATION */}
        {step === 2 && (
          <div className="space-y-6 animate-fade-in">
            <div className="border-b border-slate-100 pb-3">
              <h2 className="text-lg font-bold text-slate-900">Step 2 — Educational Qualifications</h2>
              <p className="text-xs text-slate-500">Matched with examination eligibility & scholarship streams</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Highest Qualification Level</label>
                <select
                  value={profile.highest_qualification || 'Graduate'}
                  onChange={(e) => setProfile({ ...profile, highest_qualification: e.target.value })}
                  className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white"
                >
                  <option value="10th">10th Standard (Matriculation)</option>
                  <option value="12th">12th Standard (Higher Secondary)</option>
                  <option value="Diploma">Polytechnic Diploma</option>
                  <option value="Graduate">Graduation / Bachelor Degree</option>
                  <option value="Post Graduate">Post Graduation / Master Degree</option>
                  <option value="PhD">Doctorate / Ph.D.</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Academic Stream</label>
                <select
                  value={profile.education_stream || 'Engineering/Technology'}
                  onChange={(e) => setProfile({ ...profile, education_stream: e.target.value })}
                  className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white"
                >
                  <option value="Engineering/Technology">Engineering / Technology</option>
                  <option value="Science">Basic & Natural Sciences</option>
                  <option value="Commerce">Commerce / Finance / Accounts</option>
                  <option value="Arts/Humanities">Arts / Humanities / Social Sciences</option>
                  <option value="Medical/Healthcare">Medical / Dental / Healthcare</option>
                  <option value="Law">Law / Legal Studies</option>
                  <option value="Management">Management / BBA / MBA</option>
                  <option value="General">General / Other</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Degree / Course Name</label>
                <input
                  type="text"
                  value={profile.degree_course || ''}
                  onChange={(e) => setProfile({ ...profile, degree_course: e.target.value })}
                  placeholder="e.g. B.Tech Computer Engineering"
                  className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Grading System</label>
                <select
                  value={profile.score_type || 'CGPA'}
                  onChange={(e) => {
                    const st = e.target.value;
                    const defaultVal = st === 'CGPA' ? 8.4 : 75.0;
                    setProfile({ ...profile, score_type: st, percentage_cgpa: defaultVal });
                  }}
                  className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white"
                >
                  <option value="CGPA">CGPA (Scale out of 10)</option>
                  <option value="Percentage">Percentage (%)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {profile.score_type === 'CGPA' ? 'CGPA Score (e.g. 8.4 out of 10)' : 'Percentage Score (e.g. 75.5%)'}
                </label>
                <input
                  type="number"
                  step="0.1"
                  min={profile.score_type === 'CGPA' ? "1" : "30"}
                  max={profile.score_type === 'CGPA' ? "10" : "100"}
                  value={profile.percentage_cgpa || (profile.score_type === 'CGPA' ? 8.4 : 75.0)}
                  onChange={(e) => setProfile({ ...profile, percentage_cgpa: parseFloat(e.target.value) || 0 })}
                  className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Course Status</label>
                <select
                  value={profile.current_status || 'Pursuing'}
                  onChange={(e) => setProfile({ ...profile, current_status: e.target.value })}
                  className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white"
                >
                  <option value="Pursuing">Currently Pursuing / Enrolled</option>
                  <option value="Completed">Completed / Passed Out</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-700 mb-1">Institution Type</label>
                <select
                  value={profile.institution_type || 'Government/Aided'}
                  onChange={(e) => setProfile({ ...profile, institution_type: e.target.value })}
                  className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white"
                >
                  <option value="Government/Aided">Government / Govt-Aided College</option>
                  <option value="Central University">Central University</option>
                  <option value="IIT/NIT/IIIT/IIM">IIT / NIT / IISc / IIIT / IIM / NIRF Top</option>
                  <option value="Private/Deemed">Private / Deemed University</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* STEP 3: FINANCIAL & SOCIAL CATEGORY */}
        {step === 3 && (
          <div className="space-y-6 animate-fade-in">
            <div className="border-b border-slate-100 pb-3">
              <h2 className="text-lg font-bold text-slate-900">Step 3 — Financial & Social Category</h2>
              <p className="text-xs text-slate-500">Evaluates income caps, fee waivers, and reservation relaxations</p>
            </div>

            <div className="space-y-5">
              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="block text-xs font-bold text-slate-700">Annual Family Income</label>
                  <span className="text-sm font-extrabold text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded border border-blue-200">
                    ₹{(profile.annual_family_income || 0) >= 100000 ? `${((profile.annual_family_income || 0)/100000).toFixed(2)} Lakhs` : (profile.annual_family_income || 0).toLocaleString('en-IN')} / year
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="1500000"
                  step="25000"
                  value={profile.annual_family_income || 250000}
                  onChange={(e) => handleIncomeChange(e.target.value)}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-700"
                />
                <div className="flex justify-between text-[10px] text-slate-400 font-semibold mt-1">
                  <span>₹0 (EWS/BPL)</span>
                  <span>₹2.5L (Scholarship Cap)</span>
                  <span>₹8.0L (Creamy Layer Cap)</span>
                  <span>₹15L+</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Social Reservation Category</label>
                  <select
                    value={profile.category || 'OBC'}
                    onChange={(e) => setProfile({ ...profile, category: e.target.value })}
                    className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white"
                  >
                    <option value="General">General / Open (Unreserved)</option>
                    <option value="EWS">EWS (Economically Weaker Section)</option>
                    <option value="OBC">OBC (Other Backward Class)</option>
                    <option value="OBC-NCL">OBC-NCL (Non-Creamy Layer)</option>
                    <option value="SC">SC (Scheduled Caste)</option>
                    <option value="ST">ST (Scheduled Tribe)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Employment Status</label>
                  <select
                    value={profile.employment_status || 'Student'}
                    onChange={(e) => setProfile({ ...profile, employment_status: e.target.value })}
                    className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white"
                  >
                    <option value="Student">Student (Full-Time)</option>
                    <option value="Unemployed">Unemployed / Job Seeker</option>
                    <option value="Self-Employed/Business">Self-Employed / Street Vendor / Business</option>
                    <option value="Farmer/Artisan">Farmer / Rural Artisan / Craftsperson</option>
                    <option value="Employed">Employed (Salaried)</option>
                  </select>
                </div>
              </div>

              <div className="pt-2">
                <label className="flex items-center space-x-2 text-xs font-semibold text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={profile.bpl_card || false}
                    onChange={(e) => setProfile({ ...profile, bpl_card: e.target.checked })}
                    className="w-4 h-4 text-blue-600 rounded border-slate-300"
                  />
                  <span>Family holds Yellow/Orange BPL (Below Poverty Line) Ration Card</span>
                </label>
              </div>
            </div>
          </div>
        )}

        {/* STEP 4: SPECIAL QUOTAS & DOCUMENTS */}
        {step === 4 && (
          <div className="space-y-6 animate-fade-in">
            <div className="border-b border-slate-100 pb-3">
              <h2 className="text-lg font-bold text-slate-900">Step 4 — Special Quotas & Document Checklist</h2>
              <p className="text-xs text-slate-500">Calculate readiness score & unlock targeted welfare programs</p>
            </div>

            <div className="space-y-4">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-600">Special Demographics & Affirmative Quotas</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-slate-50 p-4 rounded-xl border border-slate-200">
                <label className="flex items-center space-x-2 text-xs text-slate-800 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={profile.is_disabled || false}
                    onChange={(e) => setProfile({ ...profile, is_disabled: e.target.checked })}
                    className="w-4 h-4 text-blue-600 rounded"
                  />
                  <span>Person with Benchmark Disability (PwD / Divyangjan)</span>
                </label>

                <label className="flex items-center space-x-2 text-xs text-slate-800 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={profile.is_single_girl_child || false}
                    onChange={(e) => setProfile({ ...profile, is_single_girl_child: e.target.checked })}
                    className="w-4 h-4 text-blue-600 rounded"
                  />
                  <span>Single Girl Child in Family</span>
                </label>

                <label className="flex items-center space-x-2 text-xs text-slate-800 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={profile.is_minority || false}
                    onChange={(e) => setProfile({ ...profile, is_minority: e.target.checked })}
                    className="w-4 h-4 text-blue-600 rounded"
                  />
                  <span>Religious / Linguistic Minority Community</span>
                </label>

                <label className="flex items-center space-x-2 text-xs text-slate-800 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={profile.domicile_status || false}
                    onChange={(e) => setProfile({ ...profile, domicile_status: e.target.checked })}
                    className="w-4 h-4 text-blue-600 rounded"
                  />
                  <span>Holds Valid Domicile Certificate of {profile.state}</span>
                </label>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
                  Documents Currently in Your Possession (Select all that apply)
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-56 overflow-y-auto p-3 border border-slate-200 rounded-xl bg-white">
                  {standardDocuments.map((doc) => {
                    const isChecked = (profile.possessed_documents || []).includes(doc);
                    return (
                      <label
                        key={doc}
                        className={`flex items-center space-x-2.5 p-2 rounded-lg text-xs cursor-pointer border transition-colors ${
                          isChecked ? 'bg-emerald-50/70 border-emerald-200 text-emerald-950 font-semibold' : 'bg-slate-50 border-slate-200 text-slate-700'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => toggleDocument(doc)}
                          className="w-4 h-4 text-emerald-600 rounded border-slate-300"
                        />
                        <span>{doc}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="mt-8 pt-4 border-t border-slate-100 flex justify-between items-center">
          {step > 1 ? (
            <button
              onClick={() => setStep(step - 1)}
              className="px-5 py-2 rounded-lg border border-slate-300 text-slate-700 font-bold text-xs hover:bg-slate-100 transition-colors"
            >
              ← Back
            </button>
          ) : (
            <div></div>
          )}

          {step < 4 ? (
            <button
              onClick={() => setStep(step + 1)}
              className="bg-blue-700 hover:bg-blue-800 text-white font-bold text-xs px-6 py-2.5 rounded-lg shadow-sm transition-all"
            >
              Next Step →
            </button>
          ) : (
            <button
              onClick={onSaveAndMatch}
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm px-8 py-3 rounded-xl shadow-md transition-all flex items-center space-x-2"
            >
              <span>🎯 Find My Opportunities</span>
              <span>➔</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
