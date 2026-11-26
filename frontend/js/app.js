// Main React App Component - YOGYA 🇮🇳
const { useState, useEffect } = React;

function App() {
  const [activeTab, setActiveTab] = useState('home'); // 'home', 'wizard', 'dashboard', 'deadlines', 'documents', 'assistant', 'admin'
  const [profile, setProfile] = useState(window.DEMO_PROFILES ? window.DEMO_PROFILES[0] : {});
  const [opportunities, setOpportunities] = useState([]);
  const [matches, setMatches] = useState([]);
  const [activeModalMatch, setActiveModalMatch] = useState(null);
  const [bookmarks, setBookmarks] = useState(['exam-ssc-cgl-2026', 'sch-pm-vidya-lakshmi-2026']);
  const [loading, setLoading] = useState(true);

  const fetchMatches = async (currentProfile) => {
    try {
      setLoading(true);
      const prof = currentProfile || profile;
      const res = await fetch('/api/match', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(prof)
      });
      if (res.ok) {
        const data = await res.json();
        setMatches(data);
      }
    } catch (err) {
      console.error('Error fetching matches:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchOpportunities = async () => {
    try {
      const res = await fetch('/api/opportunities');
      if (res.ok) {
        const data = await res.json();
        setOpportunities(data);
      }
    } catch (err) {
      console.error('Error fetching opportunities:', err);
    }
  };

  const fetchBookmarks = async () => {
    try {
      const res = await fetch('/api/bookmarks');
      if (res.ok) {
        const data = await res.json();
        setBookmarks(data);
      }
    } catch (err) {
      console.error('Error fetching bookmarks:', err);
    }
  };

  useEffect(() => {
    fetchOpportunities();
    fetchBookmarks();
    fetchMatches(profile);
  }, []);

  const handleSelectDemoProfile = (demoProfile) => {
    setProfile(demoProfile);
    fetchMatches(demoProfile);
    setActiveTab('dashboard');
  };

  const handleSaveAndMatch = async () => {
    try {
      await fetch('/api/profile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(profile)
      });
      await fetchMatches(profile);
      setActiveTab('dashboard');
    } catch (err) {
      console.error(err);
    }
  };

  const handleViewDetails = (oppId) => {
    const found = matches.find(m => m.opportunity_id === oppId);
    if (found) {
      setActiveModalMatch(found);
    }
  };

  const handleToggleBookmark = async (oppId) => {
    try {
      const res = await fetch(`/api/bookmarks/${oppId}`, { method: 'POST' });
      if (res.ok) {
        const data = await res.json();
        if (data.is_bookmarked) {
          setBookmarks(prev => [...prev, oppId]);
        } else {
          setBookmarks(prev => prev.filter(id => id !== oppId));
        }
      }
    } catch (err) {
      console.error(err);
    }
  };

  const eligibleCount = matches.filter(m => m.is_eligible).length;
  const totalCount = matches.length;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 selection:bg-blue-200">
      
      {/* Top Navigation */}
      <window.Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        profile={profile}
        onSelectDemoProfile={handleSelectDemoProfile}
        matchCount={eligibleCount}
        totalCount={totalCount}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {activeTab === 'home' && (
          <window.Hero
            onStartProfile={() => setActiveTab('wizard')}
            onExplore={() => setActiveTab('dashboard')}
            onSelectPersona={handleSelectDemoProfile}
            matchCount={eligibleCount}
            totalCount={totalCount}
            profile={profile}
          />
        )}

        {activeTab === 'wizard' && (
          <window.ProfileWizard
            profile={profile}
            setProfile={setProfile}
            onSaveAndMatch={handleSaveAndMatch}
            onSelectDemoProfile={handleSelectDemoProfile}
          />
        )}

        {activeTab === 'dashboard' && (
          <window.Dashboard
            profile={profile}
            matches={matches}
            onViewDetails={handleViewDetails}
            onToggleBookmark={handleToggleBookmark}
            bookmarks={bookmarks}
            onEditProfile={() => setActiveTab('wizard')}
            setActiveTab={setActiveTab}
          />
        )}

        {activeTab === 'deadlines' && (
          <window.DeadlineTracker
            matches={matches}
            bookmarks={bookmarks}
            onToggleBookmark={handleToggleBookmark}
            onViewDetails={handleViewDetails}
          />
        )}

        {activeTab === 'documents' && (
          <window.DocumentLocker
            profile={profile}
            setProfile={setProfile}
            matches={matches}
            onViewDetails={handleViewDetails}
          />
        )}

        {activeTab === 'assistant' && (
          <window.AIAssistant
            profile={profile}
            onViewDetails={handleViewDetails}
          />
        )}

        {activeTab === 'admin' && (
          <window.AdminPanel
            opportunities={opportunities}
            onRefreshOpps={() => {
              fetchOpportunities();
              fetchMatches(profile);
            }}
          />
        )}
      </main>

      {/* Opportunity Details & "WHY YOU MATCH" Modal */}
      {activeModalMatch && (
        <window.DetailsModal
          matchResult={activeModalMatch}
          onClose={() => setActiveModalMatch(null)}
          onToggleBookmark={handleToggleBookmark}
          isBookmarked={bookmarks.includes(activeModalMatch.opportunity_id)}
        />
      )}

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 text-xs border-t border-slate-800 py-10 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-3">
            <div className="flex items-center space-x-2 text-white font-extrabold text-base">
              <span>🏛️</span>
              <span>YOGYA 🇮🇳</span>
            </div>
            <p className="text-slate-400 text-[11px] leading-relaxed">
              "One Profile. Every Opportunity." — Intelligent, deterministic government opportunity discovery engine for Indian citizens.
            </p>
          </div>

          <div className="space-y-2">
            <p className="text-white font-bold text-xs uppercase tracking-wider">Opportunity Streams</p>
            <ul className="space-y-1 text-[11px]">
              <li><button onClick={() => { setActiveTab('dashboard'); }} className="hover:text-white">UPSC & SSC Examinations</button></li>
              <li><button onClick={() => { setActiveTab('dashboard'); }} className="hover:text-white">National Scholarship Portal (NSP)</button></li>
              <li><button onClick={() => { setActiveTab('dashboard'); }} className="hover:text-white">PMRF & DRDO Fellowships</button></li>
              <li><button onClick={() => { setActiveTab('dashboard'); }} className="hover:text-white">PM SVANidhi & Stand-Up India</button></li>
            </ul>
          </div>

          <div className="space-y-2">
            <p className="text-white font-bold text-xs uppercase tracking-wider">Official Portals Linked</p>
            <ul className="space-y-1 text-[11px]">
              <li><a href="https://upsc.gov.in" target="_blank" rel="noopener noreferrer" className="hover:text-white">UPSC Official (upsc.gov.in) ↗</a></li>
              <li><a href="https://scholarships.gov.in" target="_blank" rel="noopener noreferrer" className="hover:text-white">National Scholarships (NSP) ↗</a></li>
              <li><a href="https://www.pmvidyalaxmi.gov.in" target="_blank" rel="noopener noreferrer" className="hover:text-white">PM Vidya Lakshmi Portal ↗</a></li>
              <li><a href="https://mygov.in" target="_blank" rel="noopener noreferrer" className="hover:text-white">MyGov.in Platform ↗</a></li>
            </ul>
          </div>

          <div className="space-y-2">
            <p className="text-white font-bold text-xs uppercase tracking-wider">Verification Standards</p>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Deterministic rule evaluation ensures zero AI hallucinations in eligibility decisions. Always verify current criteria and deadlines directly on the official government source.
            </p>
            <div className="pt-2 text-[10px] text-slate-500">
              © 2026 YOGYA India • Open Domain Hackathon Prototype
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
