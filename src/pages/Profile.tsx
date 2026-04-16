import React from 'react';
import { motion } from 'motion/react';
import { 
  User, 
  Settings, 
  Shield, 
  Bell, 
  CreditCard, 
  HelpCircle, 
  LogOut, 
  ChevronRight,
  ChevronLeft,
  CheckCircle2,
  Lock,
  Smartphone,
  MapPin,
  Mail,
  Phone
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { logout } from '../firebase';

export const Profile: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const sections = [
    {
      title: 'Health Account',
      items: [
        { icon: User, label: 'Personal Information', value: 'Verified', color: 'text-blue-500' },
        { icon: MapPin, label: 'Address & Location', value: 'London, UK', color: 'text-amber-500' },
        { icon: Smartphone, label: 'Connected Devices', value: '3 Active', color: 'text-emerald-500' },
      ]
    },
    {
      title: 'Security & App',
      items: [
        { icon: Shield, label: 'Privacy & Data', value: 'Secured', color: 'text-indigo-500' },
        { icon: Bell, label: 'Notifications', value: 'On', color: 'text-rose-500' },
        { icon: CreditCard, label: 'Payments & Plan', value: 'Premium', color: 'text-emerald-600' },
      ]
    }
  ];

  if (!user) return null;

  return (
    <div className="max-w-2xl mx-auto space-y-8 pb-20">
      <div className="flex items-center gap-4">
        <button 
          onClick={() => navigate('/dashboard')}
          className="p-3 bg-white shadow-sm border border-slate-100 rounded-2xl text-slate-500 hover:text-slate-900 transition-all hover:scale-110 active:scale-95"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Your Profile</h1>
      </div>

      <div className="bg-slate-900 rounded-[3rem] p-10 text-white relative overflow-hidden shadow-2xl shadow-slate-900/10">
        <div className="relative z-10 flex flex-col items-center text-center">
          <div className="relative">
            <img 
              src={user.photoURL || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.email}`} 
              alt="Profile" 
              className="w-32 h-32 rounded-[2.5rem] border-4 border-white/10 shadow-2xl"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-2 -right-2 bg-emerald-500 p-2 rounded-2xl border-4 border-slate-900 text-white">
              <CheckCircle2 className="w-5 h-5" />
            </div>
          </div>
          <h2 className="mt-6 text-3xl font-extrabold tracking-tight uppercase">{user.displayName}</h2>
          <div className="flex flex-col sm:flex-row items-center gap-4 mt-2">
            <div className="flex items-center gap-2 text-slate-400 text-sm font-medium">
              <Mail className="w-4 h-4" /> {user.email}
            </div>
            <div className="hidden sm:block w-1 h-1 bg-slate-700 rounded-full" />
            <div className="flex items-center gap-2 text-slate-400 text-sm font-medium">
              <Phone className="w-4 h-4" /> +44 20 7946 0958
            </div>
          </div>
          
          <button className="mt-8 px-8 py-3 bg-white/10 border border-white/10 rounded-2xl text-sm font-bold backdrop-blur-md hover:bg-white/20 transition-all">
            Edit Profile Insights
          </button>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-600/10 rounded-full blur-3xl" />
      </div>

      <div className="space-y-8">
        {sections.map((section, idx) => (
          <div key={idx} className="space-y-4">
            <h3 className="px-6 text-sm font-black uppercase tracking-widest text-slate-400">{section.title}</h3>
            <div className="bg-white border border-slate-100 rounded-[2.5rem] overflow-hidden shadow-sm">
              {section.items.map((item, i) => (
                <button
                  key={i}
                  className="w-full flex items-center justify-between p-6 hover:bg-slate-50 transition-all border-b border-slate-50 last:border-0 group"
                >
                  <div className="flex items-center gap-4">
                    <div className={`${item.color} bg-current/10 p-3 rounded-2xl transition-transform group-hover:scale-110 group-hover:rotate-3`}>
                      <item.icon className="w-6 h-6" />
                    </div>
                    <div className="text-left">
                      <p className="font-bold text-slate-900 leading-tight">{item.label}</p>
                      <p className="text-xs font-semibold text-slate-400 mt-0.5">{item.value}</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-slate-900 transition-colors" />
                </button>
              ))}
            </div>
          </div>
        ))}

        <div className="space-y-4">
          <h3 className="px-6 text-sm font-black uppercase tracking-widest text-slate-400">Support & Privacy</h3>
          <div className="bg-white border border-slate-100 rounded-[2.5rem] overflow-hidden shadow-sm">
            <button className="w-full flex items-center justify-between p-6 hover:bg-slate-50 transition-all border-b border-slate-50 group">
              <div className="flex items-center gap-4">
                <div className="bg-slate-100 p-3 rounded-2xl text-slate-500">
                  <HelpCircle className="w-6 h-6" />
                </div>
                <div className="text-left">
                  <p className="font-bold text-slate-900 leading-tight">Support Documentation</p>
                  <p className="text-xs font-semibold text-slate-400 mt-0.5">Contact center & FAQs</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-slate-900 transition-colors" />
            </button>
            <button className="w-full flex items-center justify-between p-6 hover:bg-slate-50 transition-all border-b border-slate-50 group text-red-600">
              <div className="flex items-center gap-4">
                <div className="bg-red-50 p-3 rounded-2xl">
                  <Lock className="w-6 h-6" />
                </div>
                <div className="text-left">
                  <p className="font-bold leading-tight">Deactivate Account</p>
                  <p className="text-xs font-semibold text-red-400 mt-0.5">Permanent health data removal</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-slate-300" />
            </button>
          </div>
        </div>

        <button 
          onClick={handleLogout}
          className="w-full py-5 bg-white border border-slate-200 text-red-600 rounded-[2.5rem] font-black uppercase tracking-widest text-sm hover:bg-red-50 hover:border-red-100 transition-all shadow-sm active:scale-[0.98]"
        >
          <span className="flex items-center justify-center gap-2">
            <LogOut className="w-5 h-5" /> Sign Out Global Session
          </span>
        </button>

        <p className="text-center text-[10px] text-slate-400 font-bold uppercase tracking-[0.2em] pt-4">
          MedLink Desktop v1.0.42 • Privacy Shield Active
        </p>
      </div>
    </div>
  );
};
