import React, { useState } from 'react';
import { useApp } from '../store';
import { ShieldCheck, User, Users } from 'lucide-react';

export const Login = () => {
  const { login } = useApp();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState<'student' | 'club' | 'super'>('student');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const success = await login(username, password);
    if (!success) {
      setError('Invalid credentials. Please check the documentation for demo logins.');
    }
  };

  return (
    <div className="min-h-screen bg-violet-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl flex overflow-hidden">
        
        {/* Left Side - Visual */}
        <div className="hidden md:flex flex-col justify-center p-12 w-1/2 bg-gradient-to-br from-violet-600 to-indigo-800 text-white relative">
          <div className="absolute top-0 left-0 w-full h-full opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
          <h1 className="text-4xl font-bold mb-4 relative z-10">Welcome to BIT Club Portal</h1>
          <p className="text-violet-100 text-lg mb-8 relative z-10">
            Discover, Participate, and Grow. Manage all your club activities, events, and certifications in one place.
          </p>
          <div className="space-y-4 relative z-10">
            <div className="flex items-center space-x-3 bg-white/10 p-3 rounded-lg backdrop-blur-sm">
                <Users className="text-yellow-300" />
                <span>24 Clubs & Societies</span>
            </div>
            <div className="flex items-center space-x-3 bg-white/10 p-3 rounded-lg backdrop-blur-sm">
                <ShieldCheck className="text-green-300" />
                <span>Secure OTP Attendance</span>
            </div>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="w-full md:w-1/2 p-8 md:p-12">
          <div className="flex justify-center mb-8">
             <img src="https://upload.wikimedia.org/wikipedia/en/9/9b/Bannari_Amman_Institute_of_Technology_logo.png" alt="BIT Logo" className="h-20" onError={(e) => e.currentTarget.style.display='none'} />
             <div className="text-center md:hidden">
               <h2 className="text-2xl font-bold text-violet-900">BIT Clubs</h2>
             </div>
          </div>

          <div className="flex mb-6 bg-violet-50 p-1 rounded-xl">
            <button onClick={() => setActiveTab('student')} className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${activeTab === 'student' ? 'bg-white text-violet-700 shadow-md' : 'text-gray-500 hover:text-gray-700'}`}>Student</button>
            <button onClick={() => setActiveTab('club')} className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${activeTab === 'club' ? 'bg-white text-violet-700 shadow-md' : 'text-gray-500 hover:text-gray-700'}`}>Club Admin</button>
            <button onClick={() => setActiveTab('super')} className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${activeTab === 'super' ? 'bg-white text-violet-700 shadow-md' : 'text-gray-500 hover:text-gray-700'}`}>Super Admin</button>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            {activeTab === 'student' && 'Student Login'}
            {activeTab === 'club' && 'Club Admin Portal'}
            {activeTab === 'super' && 'Super Admin Access'}
          </h2>
          <p className="text-gray-500 mb-8 text-sm">
            {activeTab === 'student' && 'Enter your roll number (7376...) and password.'}
            {activeTab === 'club' && 'Use Club Name (e.g., Code Circle) and club password.'}
            {activeTab === 'super' && 'Restricted access for Dr. Parimala only.'}
          </p>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Username / Roll No</label>
              <div className="relative">
                <User className="absolute left-3 top-3 text-gray-400" size={18} />
                <input 
                  type="text" 
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none transition-all"
                  placeholder={activeTab === 'student' ? 'e.g. 7376221CS001' : 'Username'}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <div className="relative">
                <ShieldCheck className="absolute left-3 top-3 text-gray-400" size={18} />
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none transition-all"
                  placeholder="••••••••"
                />
              </div>
            </div>

            {error && <div className="text-red-500 text-sm bg-red-50 p-2 rounded-lg">{error}</div>}

            <button 
              type="submit" 
              className="w-full bg-violet-600 hover:bg-violet-700 text-white font-bold py-3 rounded-xl shadow-lg shadow-violet-200 transition-all transform hover:scale-[1.02]"
            >
              Access Portal
            </button>
          </form>

          <div className="mt-6 text-center text-xs text-gray-400">
             © 2026 Bannari Amman Institute of Technology
          </div>
        </div>
      </div>
    </div>
  );
};
