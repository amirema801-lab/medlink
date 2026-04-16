import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Shield, Activity, ChevronRight } from 'lucide-react';

export const DailyCheckIn: React.FC = () => {
  const [feeling, setFeeling] = useState<string | null>(null);
  const [painLevel, setPainLevel] = useState(0);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const feelings = [
    { id: 'good', label: 'Good', emoji: '😊' },
    { id: 'okay', label: 'Okay', emoji: '😐' },
    { id: 'unwell', label: 'Unwell', emoji: '🤒' },
    { id: 'bad', label: 'Bad', emoji: '😫' },
  ];

  const handleSubmit = async () => {
    if (!feeling) return;
    setLoading(true);
    // Mimic API delay
    await new Promise(r => setTimeout(r, 1000));
    setSubmitted(true);
    setLoading(false);
  };

  if (submitted) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-emerald-50 border border-emerald-100 p-8 rounded-[2.5rem] text-center"
      >
        <div className="w-16 h-16 bg-emerald-500 text-white rounded-3xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-emerald-500/20">
          <Shield className="w-8 h-8" />
        </div>
        <h3 className="text-xl font-bold text-emerald-900 tracking-tight">Status Logged</h3>
        <p className="text-emerald-700 text-sm font-medium mt-1">Your response has been securely updated in your health timeline.</p>
        <button 
          onClick={() => setSubmitted(false)}
          className="mt-6 text-emerald-600 font-bold text-xs uppercase tracking-widest hover:opacity-70 transition-opacity"
        >
          Update Again
        </button>
      </motion.div>
    );
  }

  return (
    <div className="bg-white border border-slate-100 p-8 rounded-[2.5rem] shadow-sm space-y-8">
      <div>
        <h3 className="text-xl font-bold text-slate-900 tracking-tight">Daily Wellness Check</h3>
        <p className="text-sm font-medium text-slate-400 mt-1">Quick biometric self-assessment</p>
      </div>

      <div className="space-y-4">
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">How do you feel?</p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {feelings.map((f) => (
            <button
              key={f.id}
              onClick={() => setFeeling(f.id)}
              className={`
                flex flex-col items-center gap-2 p-4 rounded-3xl border-2 transition-all
                ${feeling === f.id ? 'bg-blue-600 border-blue-600 text-white shadow-xl shadow-blue-600/20' : 'bg-slate-50 border-transparent text-slate-600 hover:border-slate-200'}
              `}
            >
              <span className="text-2xl">{f.emoji}</span>
              <span className="font-bold text-xs">{f.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Pain Index</p>
          <span className={`text-lg font-black tracking-tighter ${painLevel > 7 ? 'text-red-600' : painLevel > 3 ? 'text-amber-500' : 'text-blue-600'}`}>
            {painLevel} / 10
          </span>
        </div>
        <input 
          type="range" 
          min="0" 
          max="10" 
          value={painLevel} 
          onChange={(e) => setPainLevel(parseInt(e.target.value))}
          className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
        />
      </div>

      <button 
        onClick={handleSubmit}
        disabled={!feeling || loading}
        className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold shadow-xl shadow-slate-900/10 active:scale-[0.98] transition-all disabled:opacity-50 flex items-center justify-center gap-2"
      >
        {loading ? (
          <Activity className="w-5 h-5 animate-spin" />
        ) : (
          <>
            Log Status <ChevronRight className="w-4 h-4" />
          </>
        )}
      </button>
    </div>
  );
};
