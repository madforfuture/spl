export enum PlayerCategory {
  BATTER = "Batter",
  BOWLER = "Bowler",
  ALL_ROUNDER = "All-Rounder",
  WICKET_KEEPER = "Wicket Keeper"
}

export enum PlayerType {
  INDIAN = "Indian",
  FOREIGN = "Foreign"
}

export interface Player {
  id: string;
  name: string;
  category: PlayerCategory;
  type: PlayerType;
  country?: string; // Added field
  basePrice: number; // In Lakhs
  points: number; // Base points for winning calculation
  soldPrice?: number;
  soldTo?: string; // Team ID
  isUnsold?: boolean;
  image?: string;
  stats?: string; // Short description like "SR: 150, Avg: 45"
}

export interface Team {
  id: string;
  name: string;
  email: string;
  members: string[]; // 4 members
  department: string;
  status: 'pending' | 'approved' | 'rejected';
  budget: number; // Remaining budget
  spent: number;
  roster: Player[];
}

export interface Bid {
  teamId: string;
  amount: number;
  timestamp: number;
}

export type AuctionStatus = 'WAITING' | 'LIVE' | 'PAUSED' | 'FINISHED';