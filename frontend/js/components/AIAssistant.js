// AIAssistant Component - Grounded "Ask YOGYA 🤖" Navigator
window.AIAssistant = function AIAssistant({ profile, onViewDetails }) {
  const [messages, setMessages] = React.useState([
    {
      role: 'assistant',
      content: `Namaste **${profile.full_name || 'Citizen'}**! 👋 I am your **YOGYA AI Navigator**.\n\nI am grounded in official government gazette rules and your current profile parameters (**Age: ${profile.age}**, **${profile.highest_qualification}**, **${profile.category}**, **${profile.state}**).\n\nHow can I help you today? You can click any of the quick suggestions below or type your custom query.`
    }
  ]);
  const [inputText, setInputText] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const chatEndRef = React.useRef(null);

  const quickPrompts = [
    "What scholarships am I eligible for?",
    "Which government exams can I apply for?",
    "Why am I eligible for my top matched scheme?",
    "What documents do I need?",
    "Which opportunities are closing soon?"
  ];

  const scrollToBottom = () => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  React.useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const handleSend = async (textToSend) => {
    const query = textToSend || inputText;
    if (!query.trim() || loading) return;

    const userMsg = { role: 'user', content: query };
    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setLoading(true);

    try {
      const res = await fetch('/api/assistant/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: query,
          profile: profile
        })
      });

      if (!res.ok) throw new Error('Failed to query assistant');
      const data = await res.json();

      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: data.reply,
          relatedOpportunities: data.related_opportunity_ids
        }
      ]);
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: "Information could not be verified at this moment. Please check the official government sources or try again."
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const renderFormattedContent = (content) => {
    // Simple markdown-style renderer for bold and bullet points
    const lines = content.split('\n');
    return lines.map((line, idx) => {
      let formatted = line;
      // Bold **text**
      const parts = formatted.split(/(\*\*.*?\*\*)/g);
      return (
        <p key={idx} className="min-h-[1.2em]">
          {parts.map((p, pIdx) => {
            if (p.startsWith('**') && p.endsWith('**')) {
              return <strong key={pIdx} className="font-extrabold text-slate-900">{p.slice(2, -2)}</strong>;
            }
            if (p.startsWith('*') && p.endsWith('*')) {
              return <em key={pIdx} className="text-slate-600">{p.slice(1, -1)}</em>;
            }
            return p;
          })}
        </p>
      );
    });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6 animate-fade-in">
      
      {/* Header */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-800 flex justify-between items-center">
        <div className="space-y-1">
          <span className="bg-indigo-500 text-white text-[10px] font-black uppercase px-2 py-0.5 rounded">
            Grounded AI • Zero Hallucination
          </span>
          <h1 className="text-2xl sm:text-3xl font-black">Ask YOGYA 🤖</h1>
          <p className="text-slate-300 text-xs sm:text-sm">
            Answers strictly derived from your profile and verified government rules.
          </p>
        </div>
        <div className="w-12 h-12 rounded-2xl bg-indigo-800 border border-indigo-700 flex items-center justify-center text-2xl shadow-inner shrink-0">
          🇮🇳
        </div>
      </div>

      {/* Chat Messages Box */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 flex flex-col h-[520px]">
        
        {/* Messages List */}
        <div className="flex-1 overflow-y-auto space-y-4 pr-2">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex items-start space-x-3 ${
                msg.role === 'user' ? 'flex-row-reverse space-x-reverse' : ''
              }`}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                msg.role === 'user' ? 'bg-blue-700 text-white' : 'bg-indigo-100 text-indigo-800'
              }`}>
                {msg.role === 'user' ? '👤' : '🤖'}
              </div>

              <div className={`p-4 rounded-2xl max-w-[82%] text-xs leading-relaxed ${
                msg.role === 'user'
                  ? 'bg-blue-700 text-white font-medium rounded-tr-none'
                  : 'bg-slate-50 text-slate-800 border border-slate-200 rounded-tl-none space-y-1'
              }`}>
                {renderFormattedContent(msg.content)}
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-800 flex items-center justify-center text-xs font-bold">
                🤖
              </div>
              <div className="bg-slate-50 border border-slate-200 p-3.5 rounded-2xl text-xs text-slate-500 flex items-center space-x-2">
                <span className="animate-spin text-sm">⚙️</span>
                <span>Evaluating official gazette rules against your profile...</span>
              </div>
            </div>
          )}

          <div ref={chatEndRef} />
        </div>

        {/* Quick Prompts Carousel */}
        <div className="pt-3 pb-2 border-t border-slate-100">
          <div className="flex flex-wrap gap-1.5 overflow-x-auto pb-1">
            {quickPrompts.map((qp, i) => (
              <button
                key={i}
                onClick={() => handleSend(qp)}
                className="px-2.5 py-1 text-[11px] font-semibold bg-slate-100 hover:bg-indigo-50 hover:text-indigo-800 hover:border-indigo-200 text-slate-700 rounded-full border border-slate-200 transition-colors whitespace-nowrap"
              >
                {qp}
              </button>
            ))}
          </div>
        </div>

        {/* Input Bar */}
        <div className="pt-2 flex items-center space-x-2">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleSend();
            }}
            placeholder="Ask about eligibility, documents, or deadlines..."
            className="flex-1 px-4 py-3 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          />
          <button
            onClick={() => handleSend()}
            disabled={loading || !inputText.trim()}
            className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-extrabold text-xs px-5 py-3 rounded-xl shadow-sm transition-all"
          >
            Send ➔
          </button>
        </div>

      </div>

      {/* Safety Disclaimer */}
      <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-[11px] text-slate-500 text-center">
        🔒 <strong>Official Data Guarantee</strong>: YOGYA AI answers solely using the indexed gazette rules. If data is unavailable, it will explicitly direct you to the official government portal.
      </div>

    </div>
  );
};
