
import React from 'react';
import { 
  LayoutDashboard, 
  Calendar, 
  Ticket, 
  Users, 
  BarChart3, 
  Settings, 
  PlusCircle, 
  ScanLine, 
  LogOut,
  Bell
} from 'lucide-react';
import { User, UserRole } from '../types';

interface SidebarProps {
  user: User;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onLogout: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ user, activeTab, setActiveTab, onLogout }) => {
  const menuItems = [
    { id: 'overview', label: 'Dashboard', icon: LayoutDashboard, roles: [UserRole.ORGANIZER, UserRole.ADMIN] },
    { id: 'events', label: 'My Events', icon: Calendar, roles: [UserRole.ORGANIZER, UserRole.ADMIN] },
    { id: 'create', label: 'New Event', icon: PlusCircle, roles: [UserRole.ORGANIZER] },
    { id: 'tickets', label: 'My Tickets', icon: Ticket, roles: [UserRole.ATTENDEE] },
    { id: 'browse', label: 'Browse', icon: Calendar, roles: [UserRole.ATTENDEE] },
    { id: 'checkin', label: 'Check-In', icon: ScanLine, roles: [UserRole.ORGANIZER, UserRole.STAFF] },
    { id: 'staff', label: 'Team', icon: Users, roles: [UserRole.ORGANIZER, UserRole.ADMIN] },
    { id: 'analytics', label: 'Analytics', icon: BarChart3, roles: [UserRole.ORGANIZER, UserRole.ADMIN] },
    { id: 'admin', label: 'System Admin', icon: Settings, roles: [UserRole.ADMIN] },
  ];

  const filteredItems = menuItems.filter(item => item.roles.includes(user.role));

  return (
    <div className="w-64 h-full bg-slate-900 text-white flex flex-col fixed left-0 top-0">
      <div className="p-6 border-b border-slate-800 flex items-center gap-3">
        <div className="bg-indigo-600 p-2 rounded-lg">
          <Calendar className="w-6 h-6" />
        </div>
        <span className="text-xl font-bold tracking-tight">UNEOP</span>
      </div>

      <nav className="flex-1 mt-6 px-3">
        {filteredItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-1 transition-colors ${
              activeTab === item.id 
                ? 'bg-indigo-600 text-white' 
                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <item.icon className="w-5 h-5" />
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <div className="flex items-center gap-3 mb-4 px-2">
          <img src={user.avatar} className="w-10 h-10 rounded-full border-2 border-indigo-500" alt="Avatar" />
          <div className="overflow-hidden">
            <p className="text-sm font-semibold truncate">{user.name}</p>
            <p className="text-xs text-slate-400 truncate capitalize">{user.role.toLowerCase()}</p>
          </div>
          <button className="ml-auto text-slate-400 hover:text-white">
            <Bell className="w-4 h-4" />
          </button>
        </div>
        <button 
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-slate-400 hover:bg-red-900/20 hover:text-red-400 transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium">Sign Out</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
