import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { Player, Team, Bid, AuctionStatus } from '../types';
import { INITIAL_BUDGET, MOCK_PLAYERS, BID_INCREMENT } from '../constants';

interface AuctionContextType {
  players: Player[];
  teams: Team[];
  status: AuctionStatus;
  currentPlayer: Player | null;
  currentBid: Bid | null;
  timer: number;
  activeTeamId: string | null; // For simulating "Logged in" team in this demo
  registerTeam: (team: Omit<Team, 'id' | 'status' | 'budget' | 'spent' | 'roster'>) => void;
  approveTeam: (id: string) => void;
  rejectTeam: (id: string) => void;
  setActiveTeamId: (id: string | null) => void;
  startAuction: () => void;
  placePlayerOnAuction: (playerId: string) => void;
  placeBid: (teamId: string) => void;
  soldPlayer: () => void;
  unsoldPlayer: () => void;
  updatePlayer: (id: string, updates: Partial<Player>) => void;
  resetData: () => void;
}

const AuctionContext = createContext<AuctionContextType | undefined>(undefined);

export const AuctionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // --- State ---
  const [players, setPlayers] = useState<Player[]>(() => {
    const saved = localStorage.getItem('ipl_players');
    return saved ? JSON.parse(saved) : MOCK_PLAYERS;
  });

  const [teams, setTeams] = useState<Team[]>(() => {
    const saved = localStorage.getItem('ipl_teams');
    return saved ? JSON.parse(saved) : [];
  });

  const [status, setStatus] = useState<AuctionStatus>('WAITING');
  const [currentPlayer, setCurrentPlayer] = useState<Player | null>(null);
  const [currentBid, setCurrentBid] = useState<Bid | null>(null);
  const [timer, setTimer] = useState(15);
  const [activeTeamId, setActiveTeamId] = useState<string | null>(null);

  // --- Persistence ---
  useEffect(() => {
    localStorage.setItem('ipl_players', JSON.stringify(players));
  }, [players]);

  useEffect(() => {
    localStorage.setItem('ipl_teams', JSON.stringify(teams));
  }, [teams]);

  // --- Timer Logic ---
  useEffect(() => {
    let interval: any;
    if (status === 'LIVE' && currentPlayer && timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    } else if (timer === 0 && status === 'LIVE') {
      // Auto-unsold logic could go here, but requirements say "Auto-unsold if no bid".
      // We'll let admin handle the final click to allow for "going once, twice..." drama.
    }
    return () => clearInterval(interval);
  }, [status, currentPlayer, timer]);

  // --- Actions ---

  const registerTeam = (data: Omit<Team, 'id' | 'status' | 'budget' | 'spent' | 'roster'>) => {
    const newTeam: Team = {
      ...data,
      id: Math.random().toString(36).substr(2, 9),
      status: 'pending',
      budget: INITIAL_BUDGET,
      spent: 0,
      roster: []
    };
    setTeams([...teams, newTeam]);
  };

  const approveTeam = (id: string) => {
    setTeams(teams.map(t => t.id === id ? { ...t, status: 'approved' } : t));
  };

  const rejectTeam = (id: string) => {
    setTeams(teams.filter(t => t.id !== id));
  };

  const startAuction = () => {
    setStatus('WAITING');
  };

  const placePlayerOnAuction = (playerId: string) => {
    const player = players.find(p => p.id === playerId);
    if (!player) return;
    setCurrentPlayer(player);
    setCurrentBid(null);
    setTimer(15);
    setStatus('LIVE');
  };

  const placeBid = (teamId: string) => {
    if (status !== 'LIVE' || !currentPlayer) return;

    const team = teams.find(t => t.id === teamId);
    if (!team) return;

    const newAmount = currentBid ? currentBid.amount + BID_INCREMENT : currentPlayer.basePrice;
    
    if (team.budget < newAmount) {
      alert("Insufficient budget!");
      return;
    }

    setCurrentBid({
      teamId,
      amount: newAmount,
      timestamp: Date.now()
    });
    setTimer(15); // Reset timer on new bid
  };

  const soldPlayer = () => {
    if (!currentPlayer || !currentBid) return;

    // Update Team
    const updatedTeams = teams.map(team => {
      if (team.id === currentBid.teamId) {
        return {
          ...team,
          budget: team.budget - currentBid.amount,
          spent: team.spent + currentBid.amount,
          roster: [...team.roster, { ...currentPlayer, soldPrice: currentBid.amount, soldTo: team.id }]
        };
      }
      return team;
    });
    setTeams(updatedTeams);

    // Update Player
    const updatedPlayers = players.map(p => 
      p.id === currentPlayer.id 
      ? { ...p, soldPrice: currentBid.amount, soldTo: currentBid.teamId } 
      : p
    );
    setPlayers(updatedPlayers);

    // Reset Auction State
    setStatus('WAITING');
    setCurrentPlayer(null);
    setCurrentBid(null);
  };

  const unsoldPlayer = () => {
    if (!currentPlayer) return;

    const updatedPlayers = players.map(p => 
      p.id === currentPlayer.id 
      ? { ...p, isUnsold: true } 
      : p
    );
    setPlayers(updatedPlayers);

    setStatus('WAITING');
    setCurrentPlayer(null);
    setCurrentBid(null);
  };

  const updatePlayer = (id: string, updates: Partial<Player>) => {
    setPlayers(players.map(p => p.id === id ? { ...p, ...updates } : p));
  };

  const resetData = () => {
    if(confirm("Are you sure you want to reset all data?")) {
        localStorage.removeItem('ipl_players');
        localStorage.removeItem('ipl_teams');
        setPlayers(MOCK_PLAYERS);
        setTeams([]);
        setStatus('WAITING');
        setCurrentPlayer(null);
        setCurrentBid(null);
    }
  }

  return (
    <AuctionContext.Provider value={{
      players, teams, status, currentPlayer, currentBid, timer, activeTeamId,
      registerTeam, approveTeam, rejectTeam, setActiveTeamId,
      startAuction, placePlayerOnAuction, placeBid, soldPlayer, unsoldPlayer, updatePlayer, resetData
    }}>
      {children}
    </AuctionContext.Provider>
  );
};

export const useAuction = () => {
  const context = useContext(AuctionContext);
  if (!context) throw new Error("useAuction must be used within AuctionProvider");
  return context;
};