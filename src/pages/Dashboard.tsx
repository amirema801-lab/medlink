import React from 'react';
import { motion } from 'motion/react';
import { 
  Stethoscope, 
  AlertCircle, 
  FileText, 
  MessageSquare, 
  ChevronRight, 
  Activity,
  Heart,
  Droplets,
  Clock
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { DailyCheckIn } from '../components/DailyCheckIn';

export const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const stats = [
    { label: 'Heart Rate', value: '72 bpm', icon: Heart, color: 'text-rose-500', bg: 'bg-rose-50' },
    { label: 'Blood Pressure', value: '120/80', icon: Activity, color: 'text-blue-500', bg: 'bg-blue-50' },
    { label: 'Blood Oxygen', value: '98%', icon: Droplets, color: 'text-emerald-500', bg: 'bg-emerald-50' },
    { label: 'Wait Time', value: '12 min', icon: Clock, color: 'text-amber-500', bg: 'bg-amber-50' },
  ];

  const actions = [
    {
      title: 'Symptom Checker',
      desc: 'AI-powered health assessment',
      icon: Stethoscope,
      path: '/symptom-checker',
      color: 'bg-blue-600',
    },
    {
      title: 'Emergency Help',
      desc: 'Instant response & navigation',
      icon: AlertCircle,
      path: '/emergency',
      color: 'bg-red-600',
    },
    {
      title: 'Medical Records',
      desc: 'Secure labs & prescriptions',
      icon: FileText,
      path: '/records',
      color: 'bg-emerald-600',
    },
    {
      title: 'Doctor Consult',
      desc: 'Real-time chat with experts',
      icon: MessageSquare,
      path: '/chat',
      color: 'bg-indigo-600',
    },
  ];

  return (
    <div className="space-y-12">
      <header className="space-y-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">
            Welcome back, {user?.displayName?.split(' ')[0] || 'User'}
          </h1>
          <p className="text-lg text-slate-500 mt-2 font-medium">Your health hub is optimized and ready.</p>
        </motion.div>
      </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white border border-slate-100 p-4 rounded-3xl shadow-sm"
                >
                  <div className={`${stat.bg} ${stat.color} w-10 h-10 rounded-2xl flex items-center justify-center mb-3`}>
                    <stat.icon className="w-5 h-5" />
                  </div>
                  <p className="text-[10px] uppercase tracking-widest font-bold text-slate-400">{stat.label}</p>
                  <p className="text-xl font-bold text-slate-900 mt-1">{stat.value}</p>
                </motion.div>
              ))}
            </div>

            <section className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Health Services</h2>
                <button className="text-sm font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1 transition-colors">
                  View all <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {actions.map((action, i) => (
                  <motion.button
                    key={action.title}
                    onClick={() => navigate(action.path)}
                    whileHover={{ y: -4 }}
                    whileTap={{ scale: 0.98 }}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + i * 0.1 }}
                    className="action-tile group flex items-start text-left"
                  >
                    <div className={`${action.color} text-white p-4 rounded-2xl shadow-lg shadow-current/20 group-hover:scale-110 transition-transform mr-5`}>
                      <action.icon className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-slate-900 leading-tight">{action.title}</h3>
                      <p className="text-sm text-slate-500 mt-1">{action.desc}</p>
                      <div className="mt-4 flex items-center gap-1 text-xs font-bold text-blue-600 uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                        Access Now <ChevronRight className="w-3 h-3" />
                      </div>
                    </div>
                  </motion.button>
                ))}
              </div>
            </section>
          </div>

          <div className="space-y-8">
            <DailyCheckIn />
            
            <section className="bg-slate-900 rounded-[2.5rem] p-8 text-white relative overflow-hidden shadow-2xl shadow-slate-900/10">
              <div className="relative z-10">
                <h2 className="text-2xl font-bold leading-tight">Emergency 24/7</h2>
                <p className="text-slate-400 mt-4 text-sm leading-relaxed font-medium">
                  Connect with nearest response unit. One-tap dispatch with real-time tracking.
                </p>
                <button 
                  onClick={() => navigate('/emergency')}
                  className="mt-8 bg-blue-600 text-white w-full py-4 rounded-2xl font-bold shadow-xl shadow-blue-600/20 hover:bg-blue-700 transition-all active:scale-95"
                >
                  Request Dispatch
                </button>
              </div>
              <AlertCircle className="absolute -bottom-8 -right-8 w-48 h-48 text-white/5 rotate-12" />
            </section>
          </div>
        </div>
    </div>
  );
};
