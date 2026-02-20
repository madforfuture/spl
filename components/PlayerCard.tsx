import React from 'react';
import { Player, PlayerCategory, PlayerType } from '../types';

interface PlayerCardProps {
  player: Player;
  isLarge?: boolean;
}

const PlayerCard: React.FC<PlayerCardProps> = ({ player, isLarge = false }) => {
  const getBadgeColor = (cat: PlayerCategory) => {
    switch (cat) {
      case PlayerCategory.BATTER: return 'bg-blue-600';
      case PlayerCategory.BOWLER: return 'bg-green-600';
      case PlayerCategory.ALL_ROUNDER: return 'bg-purple-600';
      case PlayerCategory.WICKET_KEEPER: return 'bg-orange-600';
      default: return 'bg-gray-600';
    }
  };

  return (
    <div className={`relative overflow-hidden rounded-xl bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 shadow-xl ${isLarge ? 'w-full max-w-md' : 'w-full'}`}>
      {/* Header Badge */}
      <div className="absolute top-3 right-3 flex gap-2 flex-wrap justify-end">
         <span className={`px-2 py-1 rounded text-xs font-bold text-white uppercase ${getBadgeColor(player.category)}`}>
          {player.category}
        </span>
        <span className={`px-2 py-1 rounded text-xs font-bold text-slate-900 uppercase ${player.type === PlayerType.INDIAN ? 'bg-orange-400' : 'bg-blue-300'}`}>
          {player.country || player.type}
        </span>
      </div>

      <div className="p-6 flex flex-col items-center text-center">
        <div className={`rounded-full border-4 border-ipl-gold/50 overflow-hidden mb-4 ${isLarge ? 'w-40 h-40' : 'w-24 h-24'}`}>
          <img src={player.image} alt={player.name} className="w-full h-full object-cover" />
        </div>
        
        <h3 className={`${isLarge ? 'text-3xl' : 'text-xl'} font-extrabold text-white mb-1`}>{player.name}</h3>
        <p className="text-gray-400 text-sm mb-4">{player.stats}</p>

        <div className="grid grid-cols-2 gap-4 w-full bg-slate-800/50 p-3 rounded-lg">
          <div>
            <p className="text-xs text-gray-500 uppercase">Base Price</p>
            <p className="text-lg font-bold text-ipl-gold">₹{player.basePrice} L</p>
          </div>
          <div>
            <p className="text-xs text-gray-500 uppercase">Points</p>
            <p className="text-lg font-bold text-green-400">{player.points}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlayerCard;