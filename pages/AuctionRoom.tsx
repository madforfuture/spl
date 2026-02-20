import React, { useState } from 'react';
import { useAuction } from '../context/AuctionContext';
import PlayerCard from '../components/PlayerCard';
import { BID_INCREMENT } from '../constants';

const AuctionRoom = () => {
  const { 
    status, 
    currentPlayer, 
    currentBid, 
    timer, 
    teams, 
    activeTeamId, 
    placeBid, 
    soldPlayer, 
    unsoldPlayer,
    setActiveTeamId
  } = useAuction();

  const activeTeam = teams.find(t => t.id === activeTeamId);
  const biddingTeam = currentBid ? teams.find(t => t.id === currentBid.teamId) : null;
  const nextBidAmount = currentBid ? currentBid.amount + BID_INCREMENT : (currentPlayer?.basePrice || 0);

  const canAfford = activeTeam && activeTeam.budget >= nextBidAmount;

  if (status === 'WAITING' || !currentPlayer) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center p-6 text-center">
        <div className="animate-pulse mb-6">
          <div className="w-24 h-24 bg-slate-800 rounded-full mx-auto mb-4 border-4 border-slate-700"></div>
          <div className="h-6 w-48 bg-slate-800 rounded mx-auto"></div>
        </div>
        <h2 className="text-3xl font-bold text-gray-400">Waiting for Admin to Start Next Round...</h2>
        <p className="text-gray-500 mt-2">The auctioneer is selecting the next player.</p>
        
        {/* Demo Helper */}
        <div className="mt-12 p-4 border border-dashed border-gray-600 rounded-lg max-w-md">
            <p className="text-sm text-gray-400 mb-2">DEBUG: Select your team to simulate bidding:</p>
            <select 
                className="bg-slate-900 border border-slate-700 text-white p-2 rounded w-full"
                onChange={(e) => setActiveTeamId(e.target.value)}
                value={activeTeamId || ''}
            >
                <option value="">-- Select Team View --</option>
                <option value="ADMIN">I am the Admin (View Only)</option>
                {teams.filter(t => t.status === 'approved').map(t => (
                    <option key={t.id} value={t.id}>{t.name} (₹{t.budget}L)</option>
                ))}
            </select>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-8 min-h-screen">
      {/* Top Bar: Timer & Status */}
      <div className="flex justify-between items-center mb-8">
        <div className="flex items-center gap-4">
           <span className="animate-ping absolute inline-flex h-3 w-3 rounded-full bg-red-400 opacity-75"></span>
           <h2 className="text-red-500 font-bold tracking-widest uppercase flex items-center gap-2">
            <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span> Live Auction
           </h2>
        </div>
        <div className={`text-5xl font-black font-mono ${timer <= 5 ? 'text-red-500 animate-pulse' : 'text-white'}`}>
          00:{timer.toString().padStart(2, '0')}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Player Info */}
        <div className="lg:col-span-5 flex justify-center">
           <PlayerCard player={currentPlayer} isLarge />
        </div>

        {/* Right: Bidding Area */}
        <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
          
          {/* Current Bid Display */}
          <div className="glass-panel p-8 rounded-2xl text-center border-2 border-ipl-blue shadow-[0_0_50px_rgba(30,58,138,0.3)]">
            <p className="text-gray-400 uppercase tracking-widest text-sm mb-2">Current Bid</p>
            <div className="text-6xl md:text-7xl font-black text-ipl-gold neon-text mb-2">
              ₹{currentBid ? currentBid.amount : currentPlayer.basePrice} <span className="text-2xl text-white">Lakhs</span>
            </div>
            {biddingTeam && (
               <div className="inline-block bg-slate-800 px-6 py-2 rounded-full border border-slate-600 mt-4">
                 <span className="text-gray-400 text-sm">Held by: </span>
                 <span className="font-bold text-white text-lg">{biddingTeam.name}</span>
               </div>
            )}
            {!currentBid && (
                <div className="mt-4 text-gray-500 font-style-italic">No bids yet</div>
            )}
          </div>

          {/* Controls */}
          <div className="grid grid-cols-2 gap-4">
             {/* Admin Controls - Visible always for demo simplicity, or hide based on role */}
             <div className="col-span-2 md:col-span-1 p-4 bg-slate-800/50 rounded-xl border border-slate-700">
                <p className="text-xs text-gray-500 uppercase mb-2 font-bold">Admin Controls</p>
                <div className="flex gap-2">
                    <button 
                        onClick={soldPlayer}
                        disabled={!currentBid}
                        className="flex-1 bg-green-600 hover:bg-green-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-3 rounded-lg transition-colors"
                    >
                        SOLD
                    </button>
                    <button 
                        onClick={unsoldPlayer}
                        className="flex-1 bg-red-600 hover:bg-red-500 text-white font-bold py-3 rounded-lg transition-colors"
                    >
                        UNSOLD
                    </button>
                </div>
             </div>

             {/* Team Bid Button */}
             <div className="col-span-2 md:col-span-1 p-4 bg-slate-800/50 rounded-xl border border-slate-700">
                <p className="text-xs text-gray-500 uppercase mb-2 font-bold">
                    Team Action: {activeTeam ? activeTeam.name : 'Select Team Below'}
                </p>
                <button
                    onClick={() => activeTeam && placeBid(activeTeam.id)}
                    disabled={!activeTeam || !canAfford}
                    className={`w-full font-bold py-3 rounded-lg text-xl transition-all transform active:scale-95 ${
                        canAfford 
                        ? 'bg-ipl-gold hover:bg-yellow-400 text-slate-900 shadow-[0_0_20px_rgba(251,191,36,0.5)]' 
                        : 'bg-gray-700 text-gray-400 cursor-not-allowed'
                    }`}
                >
                    {canAfford ? `BID ₹${nextBidAmount}L` : 'Insufficient Funds'}
                </button>
             </div>
          </div>
          
          {/* Debug Team Selector Re-insertion for ease of use */}
          <div className="flex justify-center mt-4">
            <select 
                className="bg-slate-900 border border-slate-700 text-gray-400 text-sm p-1 rounded"
                onChange={(e) => setActiveTeamId(e.target.value)}
                value={activeTeamId || ''}
            >
                <option value="">-- Change Active Team --</option>
                {teams.filter(t => t.status === 'approved').map(t => (
                    <option key={t.id} value={t.id}>{t.name} (₹{t.budget}L)</option>
                ))}
            </select>
          </div>

        </div>
      </div>
    </div>
  );
};

export default AuctionRoom;