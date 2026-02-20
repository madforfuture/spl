import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { AuctionProvider } from './context/AuctionContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Register from './pages/Register';
import AdminDashboard from './pages/AdminDashboard';
import AuctionRoom from './pages/AuctionRoom';
import TeamDashboard from './pages/TeamDashboard';
import Leaderboard from './pages/Leaderboard';

function App() {
  return (
    <AuctionProvider>
      <HashRouter>
        <div className="min-h-screen bg-slate-900 text-white font-sans selection:bg-ipl-gold selection:text-black">
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/register" element={<Register />} />
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/auction" element={<AuctionRoom />} />
              <Route path="/team" element={<TeamDashboard />} />
              <Route path="/leaderboard" element={<Leaderboard />} />
            </Routes>
          </main>
        </div>
      </HashRouter>
    </AuctionProvider>
  );
}

export default App;