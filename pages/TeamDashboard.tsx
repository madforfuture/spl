import React, { useState } from 'react';
import { useAuction } from '../context/AuctionContext';
import { analyzeTeam } from '../services/geminiService';
import PlayerCard from '../components/PlayerCard';
import { Bot, Sparkles } from 'lucide-react';

const TeamDashboard = () => {
  const { teams, activeTeamId, setActiveTeamId } = useAuction();
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Filter approved teams
  const myTeams = teams.filter(t => t.status === 'approved');
  const activeTeam = myTeams.find(t => t.id === activeTeamId);

  const handleAnalyze = async () => {
    if (!activeTeam) return;
    setLoading(true);
    setAnalysis(null);
    const result = await analyzeTeam(activeTeam);
    setAnalysis(result);
    setLoading(false);
  };

  if (!activeTeamId || !activeTeam) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center p-6 text-center">
         <h2 className="text-2xl font-bold mb-4">Select Your Team</h2>
         <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl w-full">
            {myTeams.map(team => (
                <button
                    key={team.id}
                    onClick={() => setActiveTeamId(team.id)}
                    className="p-6 bg-slate-800 hover:bg-slate-700 border border-slate-600 rounded-xl transition-all"
                >
                    <h3 className="text-xl font-bold text-white">{team.name}</h3>
                    <p className="text-ipl-gold">Budget: ₹{team.budget}L</p>
                </button>
            ))}
         </div>
         {myTeams.length === 0 && <p className="text-gray-400">No approved teams found. Please register first.</p>}
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-8">
      {/* Header */}
      <div className="glass-panel p-8 rounded-2xl flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
           <h1 className="text-4xl font-black text-white mb-2">{activeTeam.name}</h1>
           <p className="text-gray-400">{activeTeam.department} • {activeTeam.members.join(', ')}</p>
        </div>
        <div className="text-right bg-slate-900/50 p-4 rounded-xl border border-slate-700 min-w-[200px]">
           <p className="text-sm text-gray-400 uppercase">Remaining Purse</p>
           <p className="text-3xl font-bold text-ipl-gold">₹{activeTeam.budget} <span className="text-sm text-white">Lakhs</span></p>
        </div>
      </div>

      {/* AI Analysis Section */}
      <div className="bg-gradient-to-r from-indigo-900 to-slate-900 p-6 rounded-2xl border border-indigo-500/30">
        <div className="flex justify-between items-start mb-4">
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                <Bot className="text-pink-500" /> AI Scout Report
            </h2>
            <button 
                onClick={handleAnalyze} 
                disabled={loading}
                className="flex items-center gap-2 bg-pink-600 hover:bg-pink-500 text-white px-4 py-2 rounded-lg font-bold transition-all disabled:opacity-50"
            >
                {loading ? <span className="animate-spin">⏳</span> : <Sparkles size={18} />}
                {loading ? 'Analyzing...' : 'Analyze Squad'}
            </button>
        </div>
        
        {analysis ? (
            <div className="prose prose-invert max-w-none bg-slate-950/50 p-6 rounded-xl border border-slate-800">
                <pre className="whitespace-pre-wrap font-sans text-gray-300">{analysis}</pre>
            </div>
        ) : (
            <p className="text-gray-400 text-sm">Ask our AI Scout to evaluate your team balance, strengths, and weaknesses.</p>
        )}
      </div>

      {/* Roster Grid */}
      <div>
        <h2 className="text-2xl font-bold text-white mb-6">Current Squad ({activeTeam.roster.length})</h2>
        {activeTeam.roster.length === 0 ? (
            <div className="text-center py-20 bg-slate-800/30 rounded-2xl border-2 border-dashed border-slate-700">
                <p className="text-gray-500 text-xl">Your squad is empty. Go to the Auction Room to bid!</p>
            </div>
        ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {activeTeam.roster.map(player => (
                    <div key={player.id} className="relative group">
                        <PlayerCard player={player} />
                        <div className="absolute bottom-0 left-0 right-0 bg-black/80 p-2 text-center text-sm text-green-400 font-bold backdrop-blur-sm rounded-b-xl">
                            Bought for ₹{player.soldPrice}L
                        </div>
                    </div>
                ))}
            </div>
        )}
      </div>
    </div>
  );
};

export default TeamDashboard;