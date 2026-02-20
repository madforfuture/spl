import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Trophy, Users, Gavel } from 'lucide-react';

const Home = () => {
  return (
    <div className="min-h-screen relative overflow-hidden">
        {/* Background Overlay */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-10"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-slate-900/90 to-slate-900"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 flex flex-col items-center text-center">
            <span className="bg-ipl-blue/50 text-ipl-gold border border-ipl-gold/30 px-4 py-1 rounded-full text-sm font-bold uppercase tracking-widest mb-6">
                The Ultimate Cricket Manager
            </span>
            <h1 className="text-6xl md:text-8xl font-black text-white tracking-tighter mb-6 neon-text">
                BUILD YOUR <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-ipl-gold to-yellow-600">DREAM TEAM</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mb-12">
                Experience the thrill of a live auction. Bid for top players, manage your budget, and compete to build the strongest squad on campus.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md">
                <Link to="/register" className="flex-1 bg-ipl-gold text-slate-900 font-bold py-4 rounded-lg flex items-center justify-center gap-2 hover:bg-yellow-400 transition-all text-lg">
                    Register Team <ArrowRight size={20} />
                </Link>
                <Link to="/auction" className="flex-1 bg-slate-800 border border-slate-600 text-white font-bold py-4 rounded-lg hover:bg-slate-700 transition-all">
                    Enter Auction
                </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24 w-full">
                <div className="bg-slate-800/50 p-8 rounded-2xl border border-slate-700 backdrop-blur-sm">
                    <Users className="w-12 h-12 text-blue-500 mb-4 mx-auto" />
                    <h3 className="text-xl font-bold text-white mb-2">Register Squad</h3>
                    <p className="text-gray-400">Form a team of 4 members and get approved by the admin.</p>
                </div>
                <div className="bg-slate-800/50 p-8 rounded-2xl border border-slate-700 backdrop-blur-sm">
                    <Gavel className="w-12 h-12 text-ipl-gold mb-4 mx-auto" />
                    <h3 className="text-xl font-bold text-white mb-2">Live Bidding</h3>
                    <p className="text-gray-400">Real-time auction simulation with timers and budget tracking.</p>
                </div>
                <div className="bg-slate-800/50 p-8 rounded-2xl border border-slate-700 backdrop-blur-sm">
                    <Trophy className="w-12 h-12 text-green-500 mb-4 mx-auto" />
                    <h3 className="text-xl font-bold text-white mb-2">Win the Cup</h3>
                    <p className="text-gray-400">Highest total player points wins the tournament.</p>
                </div>
            </div>
        </div>
    </div>
  );
};

export default Home;