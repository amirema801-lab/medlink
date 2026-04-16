import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  FileText, 
  Search, 
  Plus, 
  Filter, 
  Download, 
  ExternalLink, 
  Calendar,
  User,
  Stethoscope,
  Activity,
  ChevronLeft,
  ChevronRight,
  Shield
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const MOCK_RECORDS = [
  {
    id: '1',
    date: 'Oct 24, 2025',
    title: 'Post-Op Consultation',
    provider: 'Dr. Sarah Jenkins',
    type: 'Clinical Note',
    summary: 'Recovery is progressing well. Stitches removed. Patient advised to start physical therapy next week.',
    color: 'bg-blue-100 text-blue-600',
    icon: Stethoscope
  },
  {
    id: '2',
    date: 'Oct 12, 2025',
    title: 'Full Blood Count',
    provider: 'City Lab Diagnostics',
    type: 'Lab Result',
    summary: 'All parameters within normal ranges. Vitamin D levels slightly low (28 ng/mL).',
    color: 'bg-emerald-100 text-emerald-600',
    icon: Activity
  },
  {
    id: '3',
    date: 'Sep 15, 2025',
    title: 'Health Hub Check-In',
    provider: 'Self-Reported',
    type: 'Vitals',
    summary: 'Reported mild fatigue and seasonal allergies. BPM: 74, BP: 118/72.',
    color: 'bg-amber-100 text-amber-600',
    icon: User
  },
  {
    id: '4',
    date: 'Aug 28, 2025',
    title: 'Annual Physical Exam',
    provider: 'Central Medical',
    type: 'Summary',
    summary: 'General health is good. BMI 22.4. Recommended routine follow-up in 12 months.',
    color: 'bg-indigo-100 text-indigo-600',
    icon: FileText
  }
];

export const Records: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate('/dashboard')}
            className="p-3 bg-white shadow-sm border border-slate-100 rounded-2xl text-slate-500 hover:text-slate-900 transition-all hover:scale-110 active:scale-95"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Medical Records</h1>
            <p className="text-sm text-slate-500 font-medium">Your health journey, unified & secure.</p>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-3 bg-white border border-slate-200 rounded-2xl text-sm font-bold text-slate-700 hover:bg-slate-50 transition-all">
            <Download className="w-4 h-4" />
            Export Archive
          </button>
          <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-2xl text-sm font-bold shadow-lg shadow-blue-600/20 hover:bg-blue-700 transition-all active:scale-95">
            <Plus className="w-4 h-4" />
            Add Record
          </button>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-4 items-center">
        <div className="relative flex-1 group w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" size={20} />
          <input
            type="text"
            placeholder="Search records, providers, or labs..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white border border-slate-100 rounded-[2rem] py-4 pl-12 pr-6 text-sm font-medium focus:border-blue-500 focus:ring-4 focus:ring-blue-500/5 outline-none transition-all shadow-sm"
          />
        </div>
        <button className="p-4 bg-white border border-slate-100 rounded-2xl text-slate-500 hover:text-slate-900 shadow-sm transition-all hover:scale-110">
          <Filter className="w-5 h-5" />
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-slate-900 tracking-tight">Timeline View</h3>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Active Storage: 1.2GB of 10GB</span>
          </div>

          <div className="space-y-4 relative">
            {/* Timeline Vertical Line */}
            <div className="absolute left-8 top-0 bottom-0 w-px bg-slate-100 hidden sm:block" />

            {MOCK_RECORDS.map((record, i) => (
              <motion.div
                key={record.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.01 }}
                className="group relative flex flex-col sm:flex-row items-start gap-6 p-6 bg-white border border-slate-50 rounded-[2.5rem] shadow-sm hover:shadow-xl hover:shadow-blue-500/5 transition-all cursor-pointer overflow-hidden"
              >
                <div className="hidden sm:flex shrink-0 w-16 h-16 rounded-2xl bg-slate-50 items-center justify-center relative z-10 border border-slate-100 group-hover:bg-blue-600 group-hover:text-white transition-all">
                  <record.icon className="w-7 h-7" />
                </div>

                <div className="flex-1 space-y-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[10px] font-black uppercase tracking-widest text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md">
                          {record.type}
                        </span>
                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-1">
                          <Calendar className="w-3 h-3" /> {record.date}
                        </span>
                      </div>
                      <h4 className="text-lg font-bold text-slate-900 tracking-tight leading-tight">{record.title}</h4>
                      <p className="text-sm text-slate-500 font-medium">Provider: <span className="text-slate-900">{record.provider}</span></p>
                    </div>
                    <button className="p-2 text-slate-300 hover:text-blue-500 transition-colors">
                      <ExternalLink className="w-5 h-5" />
                    </button>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed font-medium bg-slate-50 p-4 rounded-2xl border border-slate-100/50">
                    {record.summary}
                  </p>

                  <div className="pt-2 flex items-center gap-3">
                    <button className="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-slate-900 flex items-center gap-1">
                      <FileText className="w-3 h-3" /> View Source
                    </button>
                    <div className="w-1 h-1 bg-slate-200 rounded-full" />
                    <button className="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-slate-900 flex items-center gap-1">
                      <Download className="w-3 h-3" /> Download PDF
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <button className="w-full py-6 bg-slate-50 border border-dashed border-slate-200 rounded-[2.5rem] text-slate-400 font-bold text-sm hover:bg-slate-100 hover:border-slate-300 transition-all flex items-center justify-center gap-2 group">
            <Plus className="w-5 h-5 group-hover:scale-125 transition-transform" />
            Load Archive Data
          </button>
        </div>

        <div className="space-y-8">
          <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white space-y-6 shadow-2xl shadow-slate-900/10">
            <div className="flex items-center gap-3">
              <div className="bg-blue-600 p-2 rounded-xl">
                <Shield className="w-5 h-5" />
              </div>
              <h4 className="text-lg font-bold tracking-tight">Security & Privacy</h4>
            </div>
            <p className="text-slate-400 text-sm font-medium leading-relaxed">
              All records are AES-256 encrypted using your private keys. Decryption happens locally in your browser.
            </p>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/10">
                <span className="text-xs font-semibold text-slate-300">Public Key Status</span>
                <span className="text-[10px] font-black uppercase bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-full">Verified</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/10">
                <span className="text-xs font-semibold text-slate-300">Auto-Deletion</span>
                <span className="text-[10px] font-black uppercase text-slate-500">Disabled</span>
              </div>
            </div>
            <button className="w-full py-3 bg-white text-slate-900 rounded-xl font-bold text-sm hover:bg-slate-50 transition-colors">
              Management Portal
            </button>
          </div>

          <div className="bg-white border border-slate-100 rounded-[2.5rem] p-8 space-y-6 shadow-sm">
            <h4 className="text-lg font-bold text-slate-900 tracking-tight">Health Summary</h4>
            <div className="space-y-4">
              {[
                { label: 'Weight', value: '72.4 kg', change: '-0.2 kg', trend: 'down' },
                { label: 'Body Fat', value: '18.2 %', change: '+0.1 %', trend: 'up' },
                { label: 'Water', value: '54.1 %', change: 'Optimal', trend: 'stable' },
              ].map((stat, i) => (
                <div key={i} className="flex items-center justify-between py-3 border-b border-slate-50 last:border-0">
                  <span className="text-sm font-semibold text-slate-500">{stat.label}</span>
                  <div className="text-right">
                    <p className="text-sm font-bold text-slate-900">{stat.value}</p>
                    <p className={`text-[10px] font-black uppercase ${stat.trend === 'down' ? 'text-emerald-500' : stat.trend === 'up' ? 'text-rose-500' : 'text-blue-500'}`}>
                      {stat.change}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full py-4 text-blue-600 font-bold text-sm bg-blue-50 rounded-2xl hover:bg-blue-100 transition-colors flex items-center justify-center gap-2">
              Full Analytics <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
