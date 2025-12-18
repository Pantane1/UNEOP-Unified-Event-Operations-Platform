
import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import DashboardOverview from './components/DashboardOverview';
import EventCreator from './components/EventCreator';
import EventList from './components/EventList';
import CheckInScanner from './components/CheckInScanner';
import { User, UserRole } from './types';
import { MOCK_USER_ORGANIZER } from './constants';
import { LogIn, Calendar, CheckCircle, ShieldCheck, Zap } from 'lucide-react';

const LandingPage: React.FC<{ onLogin: () => void }> = ({ onLogin }) => (
  <div className="min-h-screen bg-slate-50">
    <nav className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className="bg-indigo-600 p-2 rounded-xl text-white">
          <Calendar className="w-6 h-6" />
        </div>
        <span className="text-2xl font-black text-slate-900 tracking-tight">UNEOP</span>
      </div>
      <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-600">
        <a href="#" className="hover:text-indigo-600">Features</a>
        <a href="#" className="hover:text-indigo-600">Solutions</a>
        <a href="#" className="hover:text-indigo-600">Pricing</a>
        <a href="#" className="hover:text-indigo-600">Resources</a>
      </div>
      <button 
        onClick={onLogin}
        className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all flex items-center gap-2 shadow-lg shadow-indigo-100"
      >
        <LogIn className="w-4 h-4" />
        Organizer Login
      </button>
    </nav>

    <header className="max-w-7xl mx-auto px-6 py-20 text-center">
      <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-indigo-50 text-indigo-700 rounded-full text-sm font-bold mb-6">
        <Zap className="w-4 h-4 fill-indigo-700" />
        v2.5 Now with AI Smart Planning
      </div>
      <h1 className="text-5xl md:text-7xl font-black text-slate-900 mb-8 tracking-tight leading-tight">
        The Unified <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">Event Operations</span> Platform.
      </h1>
      <p className="text-xl text-slate-600 max-w-2xl mx-auto mb-12 leading-relaxed">
        Everything you need to create, manage, sell, and analyze world-class events in one seamless workspace. Built for enterprise, loved by organizers.
      </p>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <button className="w-full sm:w-auto px-10 py-4 bg-slate-900 text-white rounded-2xl font-bold text-lg hover:bg-slate-800 transition-all shadow-xl">Get Started Free</button>
        <button className="w-full sm:w-auto px-10 py-4 bg-white text-slate-900 border-2 border-slate-200 rounded-2xl font-bold text-lg hover:border-indigo-600 transition-all">Watch Demo</button>
      </div>
    </header>

    <section className="max-w-7xl mx-auto px-6 py-20">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {[
          { icon: ShieldCheck, title: "Enterprise Grade", desc: "Built with high security standards, audit logs, and role-based permissions." },
          { icon: Zap, title: "Real-time Operations", desc: "Instant ticketing sync, live check-in tracking, and dynamic announcements." },
          { icon: CheckCircle, title: "Unified Insights", desc: "Comprehensive analytics across sales, attendance, and feedback loop." },
        ].map((feat, i) => (
          <div key={i} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all group">
            <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <feat.icon className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-4">{feat.title}</h3>
            <p className="text-slate-500 leading-relaxed">{feat.desc}</p>
          </div>
        ))}
      </div>
    </section>

    <footer className="border-t border-slate-200 mt-20 py-12 text-center text-slate-400 text-sm">
      <p>&copy; 2024 UNEOP Platform. All rights reserved.</p>
    </footer>
  </div>
);

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState('overview');

  const handleLogin = () => {
    setUser(MOCK_USER_ORGANIZER);
  };

  const handleLogout = () => {
    setUser(null);
  };

  if (!user) {
    return <LandingPage onLogin={handleLogin} />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'overview': return <DashboardOverview />;
      case 'create': return <EventCreator />;
      case 'events': return <EventList />;
      case 'checkin': return <CheckInScanner />;
      default: return (
        <div className="flex flex-col items-center justify-center h-[60vh] text-slate-400">
          <Zap className="w-12 h-12 mb-4 opacity-20" />
          <h2 className="text-xl font-bold">Coming Soon</h2>
          <p>The {activeTab} module is currently under active development.</p>
        </div>
      );
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar 
        user={user} 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onLogout={handleLogout} 
      />
      
      <main className="flex-1 ml-64 p-8">
        {renderContent()}
      </main>
    </div>
  );
};

export default App;
