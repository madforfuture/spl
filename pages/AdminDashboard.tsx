import React, { useState } from 'react';
import { useAuction } from '../context/AuctionContext';
import { Check, X, Play, Trash2, Users, UserCheck, UserX, Clock, Edit2, Save } from 'lucide-react';
import { Player } from '../types';

const AdminDashboard = () => {
  const { 
    teams, 
    players, 
    approveTeam, 
    rejectTeam, 
    startAuction, 
    placePlayerOnAuction, 
    updatePlayer,
    resetData 
  } = useAuction();

  const [editingPlayerId, setEditingPlayerId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState({ basePrice: 0, points: 0, name: '' });

  const pendingTeams = teams.filter(t => t.status === 'pending');
  const approvedTeams = teams.filter(t => t.status === 'approved');
  
  // Player Stats
  const totalPlayers = players.length;
  const soldPlayers = players.filter(p => p.soldTo).length;
  const unsoldPlayers = players.filter(p => p.isUnsold).length;
  const remainingPlayers = players.filter(p => !p.soldTo && !p.isUnsold);

  const startEditing = (player: Player) => {
    setEditingPlayerId(player.id);
    setEditForm({
        basePrice: player.basePrice,
        points: player.points,
        name: player.name
    });
  };

  const saveEdit = () => {
    if (editingPlayerId) {
        updatePlayer(editingPlayerId, {
            basePrice: Number(editForm.basePrice),
            points: Number(editForm.points),
            name: editForm.name
        });
        setEditingPlayerId(null);
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-8 relative">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-white">Admin Dashboard</h1>
        <button 
          onClick={resetData}
          className="flex items-center gap-2 bg-red-600/20 text-red-400 px-4 py-2 rounded border border-red-600/50 hover:bg-red-600/40"
        >
          <Trash2 size={16}/> Reset All Data
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-slate-800 p-4 rounded-xl border border-slate-700 flex items-center gap-4 shadow-lg">
            <div className="p-3 bg-blue-500/20 text-blue-400 rounded-lg"><Users size={24} /></div>
            <div>
                <p className="text-sm text-gray-400 font-medium">Total Players</p>
                <p className="text-2xl font-bold text-white">{totalPlayers}</p>
            </div>
        </div>
        <div className="bg-slate-800 p-4 rounded-xl border border-slate-700 flex items-center gap-4 shadow-lg">
            <div className="p-3 bg-green-500/20 text-green-400 rounded-lg"><UserCheck size={24} /></div>
            <div>
                <p className="text-sm text-gray-400 font-medium">Sold</p>
                <p className="text-2xl font-bold text-white">{soldPlayers}</p>
            </div>
        </div>
        <div className="bg-slate-800 p-4 rounded-xl border border-slate-700 flex items-center gap-4 shadow-lg">
            <div className="p-3 bg-red-500/20 text-red-400 rounded-lg"><UserX size={24} /></div>
            <div>
                <p className="text-sm text-gray-400 font-medium">Unsold</p>
                <p className="text-2xl font-bold text-white">{unsoldPlayers}</p>
            </div>
        </div>
        <div className="bg-slate-800 p-4 rounded-xl border border-slate-700 flex items-center gap-4 shadow-lg">
            <div className="p-3 bg-yellow-500/20 text-yellow-400 rounded-lg"><Clock size={24} /></div>
            <div>
                <p className="text-sm text-gray-400 font-medium">Waiting</p>
                <p className="text-2xl font-bold text-white">{remainingPlayers.length}</p>
            </div>
        </div>
      </div>

      {/* Team Approvals */}
      <div className="glass-panel rounded-xl p-6">
        <h2 className="text-xl font-bold text-ipl-gold mb-4">Pending Approvals ({pendingTeams.length})</h2>
        {pendingTeams.length === 0 ? (
          <p className="text-gray-400">No pending registrations.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {pendingTeams.map(team => (
              <div key={team.id} className="bg-slate-800 p-4 rounded-lg flex justify-between items-center border border-slate-700">
                <div>
                  <h3 className="font-bold">{team.name}</h3>
                  <p className="text-xs text-gray-400">{team.members.length} Members • {team.department}</p>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => approveTeam(team.id)} className="p-2 bg-green-600 rounded hover:bg-green-500"><Check size={16}/></button>
                  <button onClick={() => rejectTeam(team.id)} className="p-2 bg-red-600 rounded hover:bg-red-500"><X size={16}/></button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Auction Control */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Approved Teams List */}
        <div className="glass-panel rounded-xl p-6">
           <h2 className="text-xl font-bold text-ipl-gold mb-4">Registered Teams ({approvedTeams.length})</h2>
           <div className="space-y-2 max-h-96 overflow-y-auto">
             {approvedTeams.map(team => (
               <div key={team.id} className="flex justify-between items-center bg-slate-800 p-3 rounded border border-slate-700">
                 <span>{team.name}</span>
                 <span className="text-green-400 font-mono">₹{team.budget}L</span>
               </div>
             ))}
           </div>
        </div>

        {/* Player Queue */}
        <div className="glass-panel rounded-xl p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-ipl-gold">Player Queue ({remainingPlayers.length})</h2>
            <button 
              onClick={startAuction}
              className="text-xs bg-blue-600 px-3 py-1 rounded hover:bg-blue-500 uppercase font-bold"
            >
              Reset Status
            </button>
          </div>
          
          <div className="space-y-2 max-h-96 overflow-y-auto">
             {remainingPlayers.map(player => (
               <div key={player.id} className="flex justify-between items-center bg-slate-800 p-3 rounded border border-slate-700 hover:bg-slate-750 transition-colors">
                 <div className="flex items-center gap-3 overflow-hidden">
                   <img src={player.image} className="w-8 h-8 rounded-full object-cover flex-shrink-0" />
                   <div className="min-w-0">
                     <p className="font-bold text-sm truncate">{player.name}</p>
                     <p className="text-xs text-gray-400 truncate">{player.category} • {player.country || player.type} • ₹{player.basePrice}L</p>
                   </div>
                 </div>
                 <div className="flex items-center gap-2">
                    <button 
                        onClick={() => startEditing(player)}
                        className="p-2 text-gray-400 hover:text-white hover:bg-slate-700 rounded transition-colors"
                        title="Edit Player Details"
                    >
                        <Edit2 size={16}/>
                    </button>
                    <button 
                        onClick={() => placePlayerOnAuction(player.id)}
                        className="p-2 bg-ipl-gold text-slate-900 rounded-full hover:bg-yellow-400 shadow-lg shadow-yellow-500/20"
                        title="Put on Auction"
                    >
                        <Play size={16}/>
                    </button>
                 </div>
               </div>
             ))}
             {remainingPlayers.length === 0 && <p className="text-gray-400">No players left to auction.</p>}
          </div>
        </div>
      </div>

      {/* Edit Player Modal */}
      {editingPlayerId && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-slate-800 rounded-2xl p-6 w-full max-w-md border border-slate-600 shadow-2xl">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-bold text-white">Edit Player</h3>
                    <button onClick={() => setEditingPlayerId(null)} className="text-gray-400 hover:text-white">
                        <X size={24} />
                    </button>
                </div>
                
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-1">Player Name</label>
                        <input 
                            type="text"
                            value={editForm.name}
                            onChange={(e) => setEditForm({...editForm, name: e.target.value})}
                            className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-white focus:ring-2 focus:ring-ipl-gold outline-none"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-1">Base Price (Lakhs)</label>
                        <input 
                            type="number"
                            value={editForm.basePrice}
                            onChange={(e) => setEditForm({...editForm, basePrice: Number(e.target.value)})}
                            className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-white focus:ring-2 focus:ring-ipl-gold outline-none"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-1">Points</label>
                        <input 
                            type="number"
                            value={editForm.points}
                            onChange={(e) => setEditForm({...editForm, points: Number(e.target.value)})}
                            className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-white focus:ring-2 focus:ring-ipl-gold outline-none"
                        />
                    </div>
                    
                    <button 
                        onClick={saveEdit}
                        className="w-full bg-green-600 hover:bg-green-500 text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2 mt-4"
                    >
                        <Save size={18} /> Save Changes
                    </button>
                </div>
            </div>
        </div>
      )}

    </div>
  );
};

export default AdminDashboard;