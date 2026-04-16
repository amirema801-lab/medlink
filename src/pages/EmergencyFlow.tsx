import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  AlertCircle, 
  Heart, 
  Activity, 
  Plus, 
  Ambulance, 
  MapPin, 
  ArrowLeft,
  PhoneCall,
  Navigation,
  Loader2,
  ChevronRight,
  Clock
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const EmergencyFlow: React.FC = () => {
  const [step, setStep] = useState(1);
  const [type, setType] = useState('');
  const [transport, setTransport] = useState('ambulance');
  const navigate = useNavigate();

  const emergencyTypes = [
    { id: 'accident', label: 'Accident / Injury', icon: AlertCircle, color: 'bg-orange-500', desc: 'Trauma, bleeding, or bone injury', icon_emoji: '🚑' },
    { id: 'pregnancy', label: 'Maternity', icon: Heart, color: 'bg-pink-500', desc: 'Active labor or pregnancy crisis', icon_emoji: '🤰' },
    { id: 'mental', label: 'Mental Health', icon: Activity, color: 'bg-indigo-500', desc: 'Crisis support & direct hotline', icon_emoji: '🧠' },
    { id: 'other', label: 'Other Urgent', icon: Plus, color: 'bg-slate-500', desc: 'General acute distress', icon_emoji: '🆘' },
  ];

  return (
    <div className="space-y-8 max-w-2xl mx-auto">
      <div className="flex items-center gap-4 mb-4">
        <button 
          onClick={() => step > 1 ? setStep(step - 1) : navigate('/dashboard')}
          className="p-3 bg-white shadow-sm border border-slate-100 rounded-2xl text-slate-500 hover:text-slate-900 transition-all hover:scale-110 active:scale-95"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Smart Emergency Hub</h1>
          <p className="text-sm text-slate-500 font-medium">Step {step} of 3 • Response Active</p>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            key="step1"
            className="space-y-6"
          >
            <div className="text-center py-6 bg-red-600 rounded-[2rem] text-white shadow-xl shadow-red-600/20 mb-8 overflow-hidden relative">
              <div className="relative z-10">
                <h2 className="text-3xl font-black uppercase tracking-tighter">Emergency Triage</h2>
                <p className="text-red-100 text-sm font-medium mt-1">Select the nature of your emergency</p>
              </div>
              <AlertCircle className="absolute -bottom-6 -right-6 w-32 h-32 text-white/10 rotate-12" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {emergencyTypes.map((item) => (
                <button
                  key={item.id}
                  onClick={() => { setType(item.id); setStep(2); }}
                  className={`
                    group relative flex flex-col items-center justify-center p-8 rounded-[2.5rem] border-2 transition-all p-6 text-center
                    ${type === item.id ? 'bg-blue-600 border-blue-600 text-white shadow-2xl shadow-blue-600/20' : 'bg-white border-slate-100 text-slate-900 hover:border-slate-300 hover:shadow-xl'}
                  `}
                >
                  <div className={`text-4xl mb-4 p-4 rounded-3xl ${type === item.id ? 'bg-white/10' : 'bg-slate-50 group-hover:scale-110 group-hover:rotate-6 transition-transform'}`}>
                    {item.icon_emoji}
                  </div>
                  <strong className="text-lg font-bold mb-1 tracking-tight">{item.label}</strong>
                  <p className={`text-xs font-medium leading-relaxed ${type === item.id ? 'text-blue-50' : 'text-slate-400'}`}>
                    {item.desc}
                  </p>
                </button>
              ))}
            </div>
            
            <div className="pt-8 flex flex-col items-center gap-4">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Emergency Quick-Call</p>
              <button className="group flex items-center gap-3 px-8 py-4 bg-slate-900 text-white rounded-[2rem] font-bold shadow-xl shadow-slate-900/10 hover:bg-slate-800 transition-all active:scale-95">
                <PhoneCall className="w-5 h-5 text-emerald-400 group-hover:animate-pulse" />
                Call 911 / Emergency Services
              </button>
            </div>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, y: -20 }}
            key="step2"
            className="space-y-6"
          >
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Deployment Strategy</h2>
              <p className="text-slate-500 font-medium">Choose your preferred arrival method to the medical facility.</p>
            </div>
            
            <div className="space-y-4">
              <button 
                onClick={() => { setTransport('ambulance'); setStep(3); }}
                className="w-full flex items-center gap-6 p-8 bg-blue-50 border-2 border-blue-600 rounded-[2.5rem] text-left group hover:scale-[1.02] transition-transform"
              >
                <div className="w-16 h-16 bg-blue-600 rounded-3xl flex items-center justify-center text-white shadow-xl shadow-blue-600/20 group-hover:scale-110 transition-transform">
                  <Ambulance className="w-8 h-8" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-lg text-blue-900">Emergency Ambulance</h4>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-blue-600 bg-white px-3 py-1 rounded-full shadow-sm">Fastest Care</span>
                  </div>
                  <p className="text-blue-700 text-sm font-medium mt-1 leading-relaxed">
                    Advanced life support with integrated EMT dispatch. One-tap tracking & audio bridge to medics.
                  </p>
                  <div className="mt-2 flex items-center gap-2 text-xs font-bold text-blue-600">
                    <Navigation className="w-3 h-3" />
                    ETA: 6 Minutes • Dispatching from Central Medical
                  </div>
                </div>
              </button>

              <button 
                onClick={() => { setTransport('taxi'); setStep(3); }}
                className="w-full flex items-center gap-6 p-8 bg-white border border-slate-100 rounded-[2.5rem] text-left group hover:border-slate-300 hover:shadow-xl transition-all"
              >
                <div className="w-16 h-16 bg-slate-100 rounded-3xl flex items-center justify-center text-slate-500 group-hover:scale-110 transition-transform">
                  <MapPin className="w-8 h-8" />
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-lg text-slate-900">Alternative Transport</h4>
                  <p className="text-slate-500 text-sm font-medium mt-1 leading-relaxed">
                    Secure private transport to the nearest ER. Quickest for low-risk urgent situations.
                  </p>
                  <div className="mt-2 flex items-center gap-2 text-xs font-bold text-slate-400">
                    <Clock className="w-3 h-3" />
                    ETA: 3 Minutes • Quickest route selection
                  </div>
                </div>
              </button>
            </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div
            initial={{ opacity: 0, scale: 1.1, filter: 'blur(10px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            key="step3"
            className="text-center py-12 space-y-8"
          >
            <div className="relative inline-block">
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-48 h-48 bg-red-100/50 rounded-full flex items-center justify-center"
              >
                <div className="w-36 h-36 bg-red-600 rounded-full flex items-center justify-center text-white shadow-2xl shadow-red-600/40">
                  {transport === 'ambulance' ? <Ambulance className="w-16 h-16" /> : <MapPin className="w-16 h-16" />}
                </div>
              </motion.div>
              <div className="absolute top-4 right-4 bg-white p-3 rounded-2xl shadow-xl">
                <Loader2 className="w-6 h-6 text-blue-600 animate-spin" />
              </div>
            </div>
            
            <div className="space-y-2">
              <h2 className="text-4xl font-extrabold text-slate-900 uppercase tracking-tighter">Response Dispatched</h2>
              <p className="text-lg text-slate-500 font-medium max-w-sm mx-auto">
                Secure location link established. Help is arriving in approximately <span className="text-red-600 font-black">4 Minutes</span>.
              </p>
            </div>

            <div className="bg-white border border-slate-100 rounded-[2.5rem] p-8 text-left shadow-2xl shadow-blue-600/5 flex flex-col sm:flex-row items-center gap-8 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50/50 rounded-bl-[4rem] group-hover:bg-blue-100/50 transition-colors" />
              
              <div className="w-24 h-24 bg-slate-50 rounded-3xl border border-slate-100 relative overflow-hidden flex-shrink-0">
                <div className="absolute top-1/2 left-1/2 w-4 h-4 bg-blue-600 rounded-full -translate-x-1/2 -translate-y-1/2 shadow-[0_0_0_12px_rgba(37,99,235,0.15)] animate-pulse" />
                <div className="absolute inset-0 border-2 border-dashed border-slate-200/50 rounded-3xl" />
              </div>

              <div className="flex-1 space-y-2">
                <div className="inline-flex items-center gap-2 text-[10px] font-black text-blue-600 uppercase tracking-widest bg-blue-50/50 px-3 py-1 rounded-full">
                  <Activity className="w-3 h-3" /> Live Telemetry Hub
                </div>
                <div className="text-2xl font-black text-slate-900 tracking-tighter uppercase leading-none">ETA: 4 Minutes</div>
                <p className="text-xs text-slate-500 font-semibold leading-relaxed">
                  Unit: <span className="text-slate-900">MD-042 (Alpha Team)</span><br />
                  Hospital: <span className="text-slate-900">Central Medical • Trauma Center Level 1</span>
                </p>
                <div className="pt-2 flex flex-wrap gap-2">
                  <button className="flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-xl text-xs font-bold shadow-lg shadow-blue-600/20 hover:scale-105 active:scale-95 transition-all">
                    <PhoneCall className="w-3 h-3 text-blue-200" /> Call Medic
                  </button>
                  <button className="flex items-center gap-2 px-6 py-2 bg-white border border-slate-200 text-slate-900 rounded-xl text-xs font-bold hover:bg-slate-50 active:scale-95 transition-all">
                    Send My History
                  </button>
                </div>
              </div>
            </div>

            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest pt-8">Safety Warning</p>
            <p className="text-xs text-slate-500 font-medium max-w-sm mx-auto">
              Please stay where you are and keep your device active. Our triage operator may call you for more details.
            </p>

            <div className="pt-4 flex justify-center">
              <button 
                onClick={() => setStep(1)}
                className="text-red-600 font-bold text-sm flex items-center gap-2 hover:opacity-70 transition-opacity"
              >
                Cancel Emergency Request
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
