import React, { useState } from 'react';
import { useAuction } from '../context/AuctionContext';
import { useNavigate } from 'react-router-dom';

const Register = () => {
  const { registerTeam } = useAuction();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    department: '',
    members: ['', '', '', '']
  });

  const handleMemberChange = (index: number, value: string) => {
    const newMembers = [...formData.members];
    newMembers[index] = value;
    setFormData({ ...formData, members: newMembers });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    registerTeam({
      name: formData.name,
      email: formData.email,
      department: formData.department,
      members: formData.members.filter(m => m !== '') // Remove empty
    });
    alert('Registration submitted! Waiting for admin approval.');
    navigate('/');
  };

  return (
    <div className="min-h-screen pt-10 pb-20 px-4">
      <div className="max-w-2xl mx-auto glass-panel p-8 rounded-2xl shadow-2xl">
        <h2 className="text-3xl font-bold text-center text-ipl-gold mb-8">Team Registration</h2>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Team Name</label>
            <input 
              required
              type="text" 
              className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-ipl-gold focus:border-transparent outline-none"
              value={formData.name}
              onChange={e => setFormData({...formData, name: e.target.value})}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Contact Email</label>
              <input 
                required
                type="email" 
                className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-ipl-gold outline-none"
                value={formData.email}
                onChange={e => setFormData({...formData, email: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Department / Year</label>
              <input 
                required
                type="text" 
                className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-ipl-gold outline-none"
                value={formData.department}
                onChange={e => setFormData({...formData, department: e.target.value})}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Team Members (Max 4)</label>
            <div className="space-y-3">
              {formData.members.map((member, idx) => (
                <input
                  key={idx}
                  required={idx === 0} // Only first member required
                  type="text"
                  placeholder={`Member ${idx + 1} Name`}
                  className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-ipl-gold outline-none"
                  value={member}
                  onChange={e => handleMemberChange(idx, e.target.value)}
                />
              ))}
            </div>
          </div>

          <button 
            type="submit" 
            className="w-full bg-gradient-to-r from-ipl-gold to-yellow-600 text-slate-900 font-bold py-3 rounded-lg hover:shadow-lg transform hover:-translate-y-1 transition-all"
          >
            Submit Registration
          </button>
        </form>
      </div>
    </div>
  );
};

export default Register;