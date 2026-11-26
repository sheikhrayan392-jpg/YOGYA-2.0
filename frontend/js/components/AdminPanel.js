// AdminPanel Component - Government Opportunity & Eligibility Rules Manager
window.AdminPanel = function AdminPanel({ opportunities, onRefreshOpps }) {
  const [showAddForm, setShowAddForm] = React.useState(false);
  const [editingOpp, setEditingOpp] = React.useState(null);

  const [formData, setFormData] = React.useState({
    id: "scheme-custom-" + Date.now(),
    title: "",
    organization: "",
    category: "scheme",
    category_label: "Government Scheme",
    description: "",
    benefit_summary: "",
    deadline: "2026-11-30",
    is_closing_soon: false,
    days_left: 90,
    eligibility_rule: {
      min_age: 18,
      max_age: 35,
      age_relaxations: { "OBC": 3, "SC": 5, "ST": 5 },
      allowed_qualifications: ["12th", "Graduate"],
      allowed_streams: ["Any"],
      min_percentage: null,
      max_income: 500000.0,
      allowed_categories: ["General", "OBC", "OBC-NCL", "SC", "ST", "EWS"],
      allowed_states: ["All India"],
      allowed_genders: ["All"],
      allowed_employment_statuses: ["All"]
    },
    required_documents: ["Aadhaar Card", "Income Certificate", "Marksheet"],
    application_process: ["Register on official portal", "Submit credentials and verify"],
    official_url: "https://mygov.in",
    portal_name: "MyGov Official Portal",
    last_verified_date: "2026-08-30",
    featured: false
  });

  const handleSave = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.organization) {
      alert("Please fill title and organization");
      return;
    }

    try {
      const res = await fetch('/api/admin/opportunities', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (res.ok) {
        alert("Opportunity saved successfully!");
        setShowAddForm(false);
        setEditingOpp(null);
        if (onRefreshOpps) onRefreshOpps();
      }
    } catch (err) {
      console.error(err);
      alert("Error saving opportunity");
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this opportunity?")) return;
    try {
      const res = await fetch(`/api/admin/opportunities/${id}`, {
        method: 'DELETE'
      });
      if (res.ok) {
        alert("Opportunity removed");
        if (onRefreshOpps) onRefreshOpps();
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fade-in">
      
      {/* Header */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-800 flex justify-between items-center">
        <div className="space-y-1">
          <span className="bg-amber-500 text-slate-950 text-[10px] font-black uppercase px-2 py-0.5 rounded">
            GovTech Administrator
          </span>
          <h1 className="text-2xl sm:text-3xl font-black">Opportunity & Rule Management</h1>
          <p className="text-slate-300 text-xs sm:text-sm">
            Publish new opportunities, edit gazette eligibility criteria, and update official links.
          </p>
        </div>

        <button
          onClick={() => {
            setShowAddForm(!showAddForm);
            setEditingOpp(null);
          }}
          className="bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-sm transition-all"
        >
          {showAddForm ? '✕ Close Form' : '+ Add New Opportunity'}
        </button>
      </div>

      {/* Add / Edit Form */}
      {showAddForm && (
        <form onSubmit={handleSave} className="bg-white rounded-2xl border border-slate-300 shadow-md p-6 sm:p-8 space-y-6 animate-fade-in">
          <div className="border-b border-slate-200 pb-3">
            <h2 className="text-lg font-bold text-slate-900">Publish or Update Government Opportunity</h2>
            <p className="text-xs text-slate-500">All fields are mapped directly into the deterministic matching engine.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Opportunity Title</label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="e.g. PM Internship Scheme 2026"
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Organization / Ministry</label>
              <input
                type="text"
                required
                value={formData.organization}
                onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                placeholder="e.g. Ministry of Corporate Affairs"
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Category</label>
              <select
                value={formData.category}
                onChange={(e) => {
                  const cat = e.target.value;
                  let lbl = "Government Scheme";
                  if (cat === "exam") lbl = "Government Exam";
                  if (cat === "scholarship") lbl = "Scholarship";
                  if (cat === "job_fellowship") lbl = "Job / Fellowship";
                  setFormData({ ...formData, category: cat, category_label: lbl });
                }}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white"
              >
                <option value="scheme">Government Scheme</option>
                <option value="scholarship">Scholarship</option>
                <option value="exam">Government Exam</option>
                <option value="job_fellowship">Job / Fellowship</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Application Deadline</label>
              <input
                type="date"
                value={formData.deadline}
                onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Age Limits (Min - Max)</label>
              <div className="flex space-x-2">
                <input
                  type="number"
                  placeholder="Min"
                  value={formData.eligibility_rule.min_age || 18}
                  onChange={(e) => setFormData({
                    ...formData,
                    eligibility_rule: { ...formData.eligibility_rule, min_age: parseInt(e.target.value) || 18 }
                  })}
                  className="w-1/2 px-3 py-2 text-xs border border-slate-300 rounded-lg"
                />
                <input
                  type="number"
                  placeholder="Max"
                  value={formData.eligibility_rule.max_age || 35}
                  onChange={(e) => setFormData({
                    ...formData,
                    eligibility_rule: { ...formData.eligibility_rule, max_age: parseInt(e.target.value) || 35 }
                  })}
                  className="w-1/2 px-3 py-2 text-xs border border-slate-300 rounded-lg"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Family Income Limit (INR / Year)</label>
              <input
                type="number"
                placeholder="Leave blank for no limit"
                value={formData.eligibility_rule.max_income || ''}
                onChange={(e) => setFormData({
                  ...formData,
                  eligibility_rule: { ...formData.eligibility_rule, max_income: parseFloat(e.target.value) || null }
                })}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1">Benefit Summary</label>
              <input
                type="text"
                value={formData.benefit_summary}
                onChange={(e) => setFormData({ ...formData, benefit_summary: e.target.value })}
                placeholder="e.g. ₹5,000/month stipend + ₹6,000 one-time grant"
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1">Description</label>
              <textarea
                rows="2"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Detailed description of the opportunity..."
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1">Official Government URL</label>
              <input
                type="url"
                value={formData.official_url}
                onChange={(e) => setFormData({ ...formData, official_url: e.target.value })}
                placeholder="https://..."
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
              />
            </div>
          </div>

          <div className="flex justify-end space-x-3 pt-4 border-t border-slate-200">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-lg"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2 text-xs font-extrabold bg-blue-700 hover:bg-blue-800 text-white rounded-lg shadow-sm"
            >
              Save & Publish Opportunity
            </button>
          </div>
        </form>
      )}

      {/* Existing Opportunities List */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-extrabold text-slate-900">
            Indexed Opportunities Database ({opportunities.length})
          </h2>
          <span className="text-xs text-slate-500 font-semibold">Live in Rule Engine</span>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200">
                <th className="p-3">Title & Organization</th>
                <th className="p-3">Category</th>
                <th className="p-3">Age Rule</th>
                <th className="p-3">Income Cap</th>
                <th className="p-3">Deadline</th>
                <th className="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {opportunities.map((opp) => (
                <tr key={opp.id} className="hover:bg-slate-50">
                  <td className="p-3">
                    <p className="font-bold text-slate-900">{opp.title}</p>
                    <p className="text-[11px] text-slate-500">{opp.organization}</p>
                  </td>
                  <td className="p-3">
                    <span className="font-semibold text-slate-700">{opp.category_label}</span>
                  </td>
                  <td className="p-3 text-slate-600">
                    {opp.eligibility_rule.min_age}–{opp.eligibility_rule.max_age} yrs
                  </td>
                  <td className="p-3 text-slate-600 font-semibold">
                    {opp.eligibility_rule.max_income ? `₹${opp.eligibility_rule.max_income/100000}L` : 'None'}
                  </td>
                  <td className="p-3 text-slate-600">
                    {opp.deadline}
                  </td>
                  <td className="p-3 text-right space-x-2">
                    <a
                      href={opp.official_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:text-blue-800 font-bold text-xs"
                    >
                      Portal ↗
                    </a>
                    <button
                      onClick={() => handleDelete(opp.id)}
                      className="text-rose-600 hover:text-rose-800 font-bold text-xs"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
