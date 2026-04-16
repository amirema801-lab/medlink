import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  HeartPulse, 
  Stethoscope, 
  AlertCircle, 
  FileText, 
  MessageSquare, 
  LayoutDashboard,
  User as UserIcon,
  LogOut,
  Bell
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { logout } from '../firebase';
import { ConnectionNotice } from './ConnectionNotice';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const navItems = [
    { to: '/dashboard', icon: LayoutDashboard, label: 'Hub' },
    { to: '/symptom-checker', icon: Stethoscope, label: 'Symptoms' },
    { to: '/emergency', icon: AlertCircle, label: 'Emergency' },
    { to: '/records', icon: FileText, label: 'Records' },
    { to: '/chat', icon: MessageSquare, label: 'Consult' },
  ];

  return (
    <div className="min-h-screen medical-gradient flex flex-col">
      <header className="sticky top-0 z-40 bg-white/70 backdrop-blur-xl border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-xl text-blue-600 tracking-tight">
            <div className="bg-blue-600 text-white p-1.5 rounded-xl shadow-lg shadow-blue-500/20">
              <HeartPulse className="w-6 h-6" />
            </div>
            <span>MedLink</span>
          </div>

          <div className="hidden md:flex items-center gap-1 bg-slate-100/50 p-1 rounded-2xl">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `
                  flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all
                  ${isActive ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-900'}
                `}
              >
                <item.icon className="w-4 h-4" />
                {item.label}
              </NavLink>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <button className="relative p-2 text-slate-400 hover:text-slate-600 transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="h-8 w-[1px] bg-slate-200 hidden sm:block"></div>
            {user ? (
              <div className="flex items-center gap-3">
                <div className="hidden sm:block text-right">
                  <p className="text-xs font-semibold text-slate-900 leading-none">{user.displayName || 'User'}</p>
                  <p className="text-[10px] text-slate-400 mt-0.5">Patient Account</p>
                </div>
                <div className="relative group">
                  <img 
                    src={user.photoURL || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.email}`} 
                    alt="Profile"
                    className="w-9 h-9 rounded-xl border border-slate-200 shadow-sm cursor-pointer group-hover:brightness-95 transition-all"
                  />
                  <div className="absolute top-full right-0 mt-2 w-48 bg-white border border-slate-100 shadow-xl rounded-2xl p-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all scale-95 group-hover:scale-100 origin-top-right z-50">
                    <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 rounded-lg transition-colors">
                      <UserIcon className="w-4 h-4" />
                      Profile Settings
                    </button>
                    <button 
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors mt-1"
                    >
                      <LogOut className="w-4 h-4" />
                      Sign Out
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <NavLink 
                to="/login" 
                className="bg-blue-600 text-white px-6 py-2 rounded-xl text-sm font-semibold shadow-lg shadow-blue-600/20 hover:bg-blue-700 transition-all hover:scale-105 active:scale-95"
              >
                Sign In
              </NavLink>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        {children}
      </main>

      <ConnectionNotice />
    </div>
  );
};
