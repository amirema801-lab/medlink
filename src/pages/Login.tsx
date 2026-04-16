import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Shield, LogIn, Activity, AlertCircle, HeartPulse } from 'lucide-react';
import { signInWithGoogle } from '../firebase';
import { useNavigate } from 'react-router-dom';

export const Login: React.FC = () => {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async () => {
    if (loading) return;
    setLoading(true);
    setError(null);

    try {
      await signInWithGoogle();
      navigate('/dashboard');
    } catch (err: any) {
      console.error("Login error:", err);
      if (err.code === 'auth/popup-blocked') {
        setError("Pop-up blocked. Please enable pop-ups for this site.");
      } else if (err.code === 'auth/cancelled-popup-request') {
        setError("Sign-in request was cancelled. Please try again.");
      } else if (err.code === 'auth/popup-closed-by-user') {
        setError("Sign-in window was closed. Please try again.");
      } else {
        setError("Failed to sign in. Please check your connection.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-slate-50 medical-gradient overflow-hidden">
      <div className="relative w-full max-w-md">
        {/* Background decorative elements */}
        <div className="absolute -top-24 -left-24 w-64 h-64 bg-blue-100 rounded-full blur-3xl opacity-50 animate-pulse" />
        <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-emerald-100 rounded-full blur-3xl opacity-50 animate-pulse delay-700" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative glass-card p-10 text-center shadow-2xl border-white/40"
        >
          <div className="flex justify-center mb-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', damping: 12 }}
              className="w-20 h-20 bg-blue-600 text-white rounded-[2rem] flex items-center justify-center shadow-xl shadow-blue-600/20"
            >
              <HeartPulse className="w-10 h-10" />
            </motion.div>
          </div>

          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight mb-2">MedLink</h1>
          <p className="text-slate-500 font-medium mb-10">Care without boundaries. Health at your fingertips.</p>

          <div className="space-y-6">
            <button
              onClick={handleLogin}
              disabled={loading}
              className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold shadow-xl shadow-slate-900/10 flex items-center justify-center gap-3 hover:bg-slate-800 transition-all active:scale-[0.98] disabled:opacity-50"
            >
              {loading ? (
                <Activity className="w-5 h-5 animate-spin" />
              ) : (
                <LogIn className="w-5 h-5" />
              )}
              {loading ? 'Authenticating...' : 'Continue with Google'}
            </button>

            {error && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-4 bg-red-50 border border-red-100 rounded-2xl flex items-start gap-3 text-left"
              >
                <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                <p className="text-red-900 text-sm font-semibold leading-snug">{error}</p>
              </motion.div>
            )}

            <div className="pt-8 grid grid-cols-3 gap-4 items-center">
              <div className="h-px bg-slate-200" />
              <span className="text-[10px] uppercase tracking-widest font-black text-slate-400">Security</span>
              <div className="h-px bg-slate-200" />
            </div>

            <div className="flex items-center justify-center gap-2 text-slate-400">
              <Shield className="w-4 h-4" />
              <span className="text-xs font-medium tracking-tight">HIPAA Compliant • AES-256 Encrypted</span>
            </div>
          </div>
        </motion.div>

        <p className="mt-8 text-center text-slate-400 text-xs font-medium">
          Secure sign-in powered by Google. No password required.
        </p>
      </div>
    </div>
  );
};
