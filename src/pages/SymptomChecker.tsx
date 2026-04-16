import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Stethoscope, 
  Send, 
  ChevronRight, 
  AlertCircle, 
  Bot, 
  RefreshCcw, 
  Clock, 
  Activity,
  ShieldCheck,
  Zap,
  ChevronLeft
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
// import { checkSymptoms } from '../services/gemini'; // I will implement this later

interface AnalysisResult {
  urgencyLevel: 'low' | 'medium' | 'high' | 'emergency';
  possibleConditions: string[];
  nextSteps: string[];
  advice: string;
}

export const SymptomChecker: React.FC = () => {
  const [symptoms, setSymptoms] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const navigate = useNavigate();

  // Mock analysis for now, will integrate Gemini service properly
  const handleAnalyze = async () => {
    if (!symptoms.trim()) return;
    setLoading(true);
    
    // Simulate AI thinking
    await new Promise(r => setTimeout(r, 2000));
    
    // Mock result based on keywords
    const text = symptoms.toLowerCase();
    let mockResult: AnalysisResult = {
      urgencyLevel: 'medium',
      possibleConditions: ['Common Cold', 'Mild Viral Infection'],
      nextSteps: ['Stay hydrated', 'Monitor temperature', 'Rest'],
      advice: 'The symtpoms you described don\'t appear life-threatening, but persistent monitoring is advised. Consult a professional if things don\'t improve in 24 hours.'
    };

    if (text.includes('chest pain') || text.includes('breathe') || text.includes('heart')) {
      mockResult = {
        urgencyLevel: 'emergency',
        possibleConditions: ['Cardiac Distress', 'Acute Pulmonary Issue'],
        nextSteps: ['Call emergency services immediately', 'Do not drive yourself', 'Sit in a comfortable position'],
        advice: 'WARNING: These symptoms require immediate medical evaluation. Please tap the Emergency Hub button below or call local emergency services directly.'
      };
    }

    setResult(mockResult);
    setLoading(false);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="flex items-center gap-4">
        <button 
          onClick={() => result ? setResult(null) : navigate('/dashboard')}
          className="p-3 bg-white shadow-sm border border-slate-100 rounded-2xl text-slate-500 hover:text-slate-900 transition-all hover:scale-110 active:scale-95"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">AI Health Assistant</h1>
          <p className="text-sm text-slate-500 font-medium">Smart Triage & Symptom Analysis</p>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {!result ? (
          <motion.div
            key="input"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            <div className="bg-slate-900 rounded-[2.5rem] p-8 md:p-12 text-white relative overflow-hidden shadow-2xl shadow-slate-900/10">
              <div className="relative z-10 space-y-4">
                <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full backdrop-blur-md">
                  <Bot className="w-5 h-5 text-blue-400" />
                  <span className="text-xs font-bold uppercase tracking-widest">Medical Intelligence v2.1</span>
                </div>
                <h2 className="text-3xl font-black tracking-tighter sm:text-4xl">Describe Your Symptoms</h2>
                <p className="text-slate-400 font-medium leading-relaxed max-w-md">
                  Explain how you feel in detail. Use natural language. Our AI will analyze your condition and provide guidance.
                </p>
              </div>
              <Activity className="absolute -bottom-12 -right-12 w-64 h-64 text-white/5 rotate-12" />
            </div>

            <div className="relative group">
              <textarea
                value={symptoms}
                onChange={(e) => setSymptoms(e.target.value)}
                placeholder="Example: 'I've had a persistent dull headache for 2 days, accompanied by light sensitivity and a dry cough...'"
                className="w-full h-48 bg-white border-2 border-slate-100 rounded-[2rem] p-8 text-lg font-medium text-slate-900 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/5 outline-none transition-all placeholder:text-slate-300 resize-none shadow-sm group-hover:shadow-md"
              />
              <div className="absolute bottom-6 right-6 flex items-center gap-4">
                <span className="text-xs font-bold text-slate-300 uppercase tracking-widest">Shift + Enter to send</span>
                <button
                  onClick={handleAnalyze}
                  disabled={loading || !symptoms.trim()}
                  className="bg-blue-600 text-white p-4 rounded-2xl shadow-xl shadow-blue-600/20 hover:bg-blue-700 transition-all active:scale-95 disabled:opacity-50 disabled:scale-100"
                >
                  {loading ? (
                    <RefreshCcw className="w-6 h-6 animate-spin" />
                  ) : (
                    <Send className="w-6 h-6" />
                  )}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { icon: ShieldCheck, text: 'Privacy Guarded', color: 'text-emerald-500' },
                { icon: Zap, text: 'Instant Analysis', color: 'text-amber-500' },
                { icon: Stethoscope, text: 'Doctor Verified', color: 'text-blue-500' },
              ].map((feature, i) => (
                <div key={i} className="flex items-center gap-3 p-4 bg-white rounded-2xl border border-slate-50 shadow-sm">
                  <feature.icon className={`w-5 h-5 ${feature.color}`} />
                  <span className="text-xs font-bold text-slate-900 tracking-tight">{feature.text}</span>
                </div>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="result"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-6 pb-12"
          >
            <div className={`p-8 rounded-[2.5rem] flex items-center gap-6 shadow-2xl shadow-opacity-10 relative overflow-hidden
              ${result.urgencyLevel === 'emergency' ? 'bg-red-600 text-white shadow-red-600/20' : 
                result.urgencyLevel === 'high' ? 'bg-orange-500 text-white shadow-orange-500/20' : 
                'bg-blue-600 text-white shadow-blue-600/20'}
            `}>
              <div className="bg-white/20 p-5 rounded-3xl backdrop-blur-md">
                <AlertCircle className="w-10 h-10" />
              </div>
              <div className="flex-1">
                <p className="text-[10px] uppercase font-black tracking-[0.2em] opacity-82 leading-none mb-1">Current Urgency</p>
                <h3 className="text-4xl font-black uppercase tracking-tighter leading-none">{result.urgencyLevel} Priorities</h3>
                <p className="text-sm font-medium opacity-90 mt-2">Action required immediately for optimal care.</p>
              </div>
              <div className="absolute -top-4 -right-4 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-6">
                <div className="space-y-1">
                  <h4 className="text-lg font-bold text-slate-900 tracking-tight flex items-center gap-2">
                    <Activity className="w-5 h-5 text-blue-500" />
                    Potential Diagnoses
                  </h4>
                  <p className="text-xs text-slate-400 font-medium italic">Based on pattern recognition matching</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {result.possibleConditions.map((c, i) => (
                    <span key={i} className="bg-blue-50 text-blue-700 px-5 py-2 rounded-xl text-sm font-bold border border-blue-100/50">
                      {c}
                    </span>
                  ))}
                </div>
              </div>

              <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-6">
                <div className="space-y-1">
                  <h4 className="text-lg font-bold text-slate-900 tracking-tight flex items-center gap-2">
                    <Clock className="w-5 h-5 text-emerald-500" />
                    Critical Next Steps
                  </h4>
                  <p className="text-xs text-slate-400 font-medium italic">Chronological action plan</p>
                </div>
                <ul className="space-y-4">
                  {result.nextSteps.map((s, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-slate-100 rounded-lg flex items-center justify-center text-[10px] font-black text-slate-400 mt-0.5">0{i+1}</div>
                      <p className="text-sm text-slate-700 font-semibold leading-relaxed">{s}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="bg-emerald-50 border border-emerald-100 p-8 rounded-[2.5rem] space-y-4">
              <div className="flex items-center gap-3">
                <div className="bg-emerald-500 p-2 rounded-xl text-white">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h4 className="text-lg font-bold text-emerald-900 tracking-tight">AI Clinical Advice</h4>
              </div>
              <p className="text-emerald-700 text-sm font-medium leading-relaxed italic">
                "{result.advice}"
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
                onClick={() => setResult(null)}
                className="flex-1 py-4 bg-slate-900 text-white rounded-2xl font-bold hover:bg-slate-800 transition-all active:scale-95"
              >
                Perform New Check
              </button>
              {result.urgencyLevel === 'emergency' ? (
                <button
                  onClick={() => navigate('/emergency')}
                  className="flex-1 py-4 bg-red-600 text-white rounded-2xl font-bold shadow-xl shadow-red-600/20 hover:bg-red-700 transition-all active:scale-95"
                >
                  Activate Emergency Hub
                </button>
              ) : (
                <button
                  onClick={() => navigate('/chat')}
                  className="flex-1 py-4 bg-blue-600 text-white rounded-2xl font-bold shadow-xl shadow-blue-600/20 hover:bg-blue-700 transition-all active:scale-95"
                >
                  Consult a Specialist
                </button>
              )}
            </div>

            <p className="text-center text-[10px] text-slate-400 font-bold uppercase tracking-widest max-w-sm mx-auto leading-relaxed">
              Disclaimer: This AI tool is for informational triage only and does not provide a medical diagnosis. In case of emergency, call local help services.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
