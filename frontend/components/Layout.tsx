import React from 'react';
import { useApp, DashboardView } from '../store';
import { 
  LogOut, LayoutDashboard, Users, Calendar, 
  Award, FileText, Settings, UserCircle, Bell, History,
  Megaphone, ShoppingBag
} from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { currentUser, logout, currentView, setCurrentView } = useApp();

  if (!currentUser) return <>{children}</>;

  return (
    <div className="flex h-screen bg-violet-50 font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-xl flex flex-col z-10 hidden md:flex">
        <div className="p-6 border-b border-violet-100 flex items-center space-x-3">
          <div className="w-10 h-10 bg-violet-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
            B
          </div>
          <div>
            <h1 className="text-lg font-bold text-violet-900">BIT Clubs</h1>
            <p className="text-xs text-gray-500">Student Portal</p>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {currentUser.role === 'student' && (
             <>
               <SidebarItem icon={<LayoutDashboard size={20} />} label="Dashboard" view="dashboard" active={currentView === 'dashboard'} onClick={setCurrentView} />
               <SidebarItem icon={<Users size={20} />} label="All Clubs" view="clubs" active={currentView === 'clubs'} onClick={setCurrentView} />
               <SidebarItem icon={<Calendar size={20} />} label="My Schedule" view="schedule" active={currentView === 'schedule'} onClick={setCurrentView} />
               <SidebarItem icon={<Award size={20} />} label="Achievements" view="achievements" active={currentView === 'achievements'} onClick={setCurrentView} />
               <SidebarItem icon={<ShoppingBag size={20} />} label="Rewards Store" view="rewards" active={currentView === 'rewards'} onClick={setCurrentView} />
             </>
          )}
          
          {currentUser.role === 'club_admin' && (
             <>
                <SidebarItem icon={<LayoutDashboard size={20} />} label="Dashboard" view="dashboard" active={currentView === 'dashboard'} onClick={setCurrentView} />
                <SidebarItem icon={<Calendar size={20} />} label="My Events" view="events" active={currentView === 'events'} onClick={setCurrentView} />
                <SidebarItem icon={<Users size={20} />} label="Student Directory" view="members" active={currentView === 'members'} onClick={setCurrentView} />
                <SidebarItem icon={<FileText size={20} />} label="Reports" view="reports" active={currentView === 'reports'} onClick={setCurrentView} />
                <SidebarItem icon={<Award size={20} />} label="Feedback" view="achievements" active={currentView === 'achievements'} onClick={setCurrentView} />
                <SidebarItem icon={<Settings size={20} />} label="Settings" view="settings" active={currentView === 'settings'} onClick={setCurrentView} />
             </>
          )}
          
           {currentUser.role === 'super_admin' && (
             <>
                <SidebarItem icon={<LayoutDashboard size={20} />} label="Dashboard" view="dashboard" active={currentView === 'dashboard'} onClick={setCurrentView} />
                <SidebarItem icon={<Users size={20} />} label="Club Directory" view="directory" active={currentView === 'directory'} onClick={setCurrentView} />
                <SidebarItem icon={<Users size={20} />} label="Student Directory" view="members" active={currentView === 'members'} onClick={setCurrentView} />
                <SidebarItem icon={<UserCircle size={20} />} label="User Management" view="users" active={currentView === 'users'} onClick={setCurrentView} />
                <SidebarItem icon={<FileText size={20} />} label="Global Reports" view="reports" active={currentView === 'reports'} onClick={setCurrentView} />
                <SidebarItem icon={<Megaphone size={20} />} label="Announcements" view="announcements" active={currentView === 'announcements'} onClick={setCurrentView} />
             </>
          )}
        </nav>

        <div className="p-4 border-t border-violet-100">
          <div className="flex items-center space-x-3 mb-4">
             <div className="w-10 h-10 rounded-full bg-violet-200 flex items-center justify-center text-violet-700 font-bold">
               {currentUser.name.charAt(0)}
             </div>
             <div>
               <p className="text-sm font-semibold text-gray-800 truncate w-32">{currentUser.name}</p>
               <p className="text-xs text-gray-500 capitalize">{currentUser.role.replace('_', ' ')}</p>
             </div>
          </div>
          <button 
            onClick={logout}
            className="w-full flex items-center justify-center space-x-2 bg-red-50 text-red-600 py-2 rounded-lg hover:bg-red-100 transition-colors"
          >
            <LogOut size={18} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        {/* Mobile Header */}
        <header className="bg-white shadow-sm p-4 sticky top-0 z-20 flex justify-between items-center md:hidden">
            <h1 className="text-xl font-bold text-violet-800">BIT Clubs</h1>
            <button onClick={logout} className="text-gray-600"><LogOut size={24} /></button>
        </header>

        {/* Content Body */}
        <div className="p-4 md:p-8">
            {children}
        </div>
      </main>
    </div>
  );
};

const SidebarItem = ({ 
  icon, 
  label, 
  view, 
  active = false, 
  onClick 
}: { 
  icon: React.ReactNode, 
  label: string, 
  view: DashboardView, 
  active?: boolean, 
  onClick: (view: DashboardView) => void 
}) => (
  <button 
    onClick={() => onClick(view)}
    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${
    active 
      ? 'bg-violet-600 text-white shadow-lg shadow-violet-200' 
      : 'text-gray-600 hover:bg-violet-50 hover:text-violet-700'
  }`}>
    {icon}
    <span className="font-medium">{label}</span>
  </button>
);
