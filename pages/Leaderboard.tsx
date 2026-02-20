import React from 'react';
import { useAuction } from '../context/AuctionContext';
import { Trophy } from 'lucide-react';

const Leaderboard = () => {
  const { teams } = useAuction();

  // Calculate scores
  const rankedTeams = teams
    .filter(t => t.status === 'approved')
    .map(team => {
      const totalPoints = team.roster.reduce((sum, player) => sum + player.points, 0);
      return { ...team, totalPoints };
    })
    .sort((a, b) => b.totalPoints - a.totalPoints);

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-black text-ipl-gold mb-2 flex items-center justify-center gap-3">
          <Trophy className="w-10 h-10" /> LEADERBOARD
        </h1>
        <p className="text-gray-400">Rankings based on total player points accrued.</p>
      </div>

      <div className="space-y-4">
        {rankedTeams.map((team, index) => (
          <div 
            key={team.id}
            className={`flex items-center p-4 rounded-xl border ${index === 0 ? 'bg-gradient-to-r from-yellow-900/40 to-slate-900 border-yellow-500/50 scale-105 shadow-xl' : 'bg-slate-800 border-slate-700'}`}
          >
            {/* Rank */}
            <div className={`w-12 h-12 flex items-center justify-center rounded-full font-black text-xl mr-6 ${
                index === 0 ? 'bg-yellow-500 text-black' : 
                index === 1 ? 'bg-slate-400 text-black' : 
                index === 2 ? 'bg-orange-700 text-white' : 'bg-slate-700 text-gray-400'
            }`}>
              {index + 1}
            </div>

            {/* Info */}
            <div className="flex-1">
              <h3 className={`font-bold text-lg ${index === 0 ? 'text-yellow-400' : 'text-white'}`}>{team.name}</h3>
              <p className="text-sm text-gray-400">{team.department} • {team.roster.length} Players</p>
            </div>

            {/* Stats */}
            <div className="text-right flex gap-8">
              <div>
                 <p className="text-xs text-gray-500 uppercase">Budget Left</p>
                 <p className="font-mono text-white">₹{team.budget}L</p>
              </div>
              <div>
                 <p className="text-xs text-gray-500 uppercase">Total Points</p>
                 <p className="font-bold text-2xl text-green-400">{team.totalPoints}</p>
              </div>
            </div>
          </div>
        ))}

        {rankedTeams.length === 0 && (
          <div className="text-center p-10 bg-slate-800 rounded-xl text-gray-500">
            No active teams yet.
          </div>
        )}
      </div>
    </div>
  );
};

export default Leaderboard;