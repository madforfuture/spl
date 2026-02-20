import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Trophy, Users, Gavel, Home, BarChart2 } from 'lucide-react';

const Navbar = () => {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path ? 'text-ipl-gold border-b-2 border-ipl-gold' : 'text-gray-300 hover:text-white';

  return (
    <nav className="bg-ipl-blue border-b border-white/10 sticky top-0 z-50 shadow-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <Trophy className="h-8 w-8 text-ipl-gold" />
              <span className="text-xl font-bold tracking-wider text-white">IPL AUCTION</span>
            </Link>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-6">
              <Link to="/" className={`px-3 py-2 text-sm font-medium transition-colors ${isActive('/')}`}>
                 <span className="flex items-center gap-1"><Home size={16}/> Home</span>
              </Link>
              <Link to="/register" className={`px-3 py-2 text-sm font-medium transition-colors ${isActive('/register')}`}>
                <span className="flex items-center gap-1"><Users size={16}/> Register</span>
              </Link>
              <Link to="/auction" className={`px-3 py-2 text-sm font-medium transition-colors ${isActive('/auction')}`}>
                <span className="flex items-center gap-1"><Gavel size={16}/> Auction Room</span>
              </Link>
              <Link to="/team" className={`px-3 py-2 text-sm font-medium transition-colors ${isActive('/team')}`}>
                <span className="flex items-center gap-1"><Users size={16}/> My Team</span>
              </Link>
              <Link to="/leaderboard" className={`px-3 py-2 text-sm font-medium transition-colors ${isActive('/leaderboard')}`}>
                <span className="flex items-center gap-1"><BarChart2 size={16}/> Leaderboard</span>
              </Link>
              <Link to="/admin" className={`px-3 py-2 text-sm font-medium transition-colors ${isActive('/admin')}`}>
                Admin
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;