import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Search, 
  MapPin, 
  Star, 
  Heart, 
  ChevronRight, 
  Video, 
  Calendar, 
  Filter, 
  ChevronLeft,
  BriefcaseMedical,
  Globe,
  Clock
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const CATEGORIES = ['All Specialists', 'Cardiology', 'Neurology', 'Pediatrics', 'Dentist', 'Orthopedic', 'Psychiatry'];

const DOCTORS = [
  { 
    id: 1, 
    name: 'Dr. Sarah Jenkins', 
    specialty: 'Cardiologist', 
    rating: 4.9, 
    reviews: 124, 
    exp: '14 years',
    location: 'Central Medical Hub',
    image: 'https://picsum.photos/seed/doc1/400/400',
    available: 'Today',
    price: '$120'
  },
  { 
    id: 2, 
    name: 'Dr. Michael Chen', 
    specialty: 'Neurologist', 
    rating: 4.8, 
    reviews: 89, 
    exp: '9 years',
    location: 'Neurology Institute',
    image: 'https://picsum.photos/seed/doc2/400/400',
    available: 'Tomorrow',
    price: '$150'
  },
  { 
    id: 3, 
    name: 'Dr. Emily Blunt', 
    specialty: 'Pediatrician', 
    rating: 5.0, 
    reviews: 210, 
    exp: '22 years',
    location: 'Childrens Wellness Center',
    image: 'https://picsum.photos/seed/doc3/400/400',
    available: 'Mon, Oct 27',
    price: '$95'
  },
  { 
    id: 4, 
    name: 'Dr. Robert Fox', 
    specialty: 'Dentist', 
    rating: 4.7, 
    reviews: 56, 
    exp: '6 years',
    location: 'Dental & Oral Care',
    image: 'https://picsum.photos/seed/doc4/400/400',
    available: 'Today',
    price: '$80'
  },
];

export const DoctorsList: React.FC = () => {
  const [activeCat, setActiveCat] = useState('All Specialists');
  const navigate = useNavigate();

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <button 
          onClick={() => navigate('/dashboard')}
          className="p-3 bg-white shadow-sm border border-slate-100 rounded-2xl text-slate-500 hover:text-slate-900 transition-all hover:scale-110 active:scale-95"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Specialist Directory</h1>
          <p className="text-sm text-slate-500 font-medium">Verify credentials & book instant consults.</p>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-4 items-center bg-white p-2 rounded-[2.5rem] border border-slate-100 shadow-sm">
        <div className="relative flex-1 group w-full">
          <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" size={20} />
          <input
            type="text"
            placeholder="Search doctors, symptoms, or clinics..."
            className="w-full bg-transparent border-none rounded-[2rem] py-5 pl-14 pr-6 text-sm font-medium focus:ring-0 outline-none transition-all placeholder:text-slate-300"
          />
        </div>
        <div className="hidden md:block w-px h-10 bg-slate-100" />
        <div className="flex items-center gap-2 px-4 py-2 bg-slate-50 rounded-[2rem]">
          <MapPin className="w-4 h-4 text-blue-500" />
          <span className="text-xs font-bold text-slate-900">London, UK</span>
          <ChevronRight className="w-3 h-3 text-slate-400" />
        </div>
        <button className="p-4 bg-slate-900 text-white rounded-[2rem] shadow-xl shadow-slate-900/10 hover:bg-slate-800 transition-all">
          <Filter className="w-5 h-5" />
        </button>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-4 no-scrollbar -mx-6 px-6">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCat(cat)}
            className={`
              px-6 py-2 rounded-full text-xs font-black uppercase tracking-widest whitespace-nowrap transition-all border
              ${activeCat === cat ? 'bg-blue-600 text-white border-blue-600 shadow-xl shadow-blue-600/20' : 'bg-white text-slate-400 border-slate-100 hover:border-slate-300'}
            `}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-20">
        {DOCTORS.map((doc, i) => (
          <motion.div
            key={doc.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="group glass-card p-6 flex flex-col sm:flex-row gap-6 hover:shadow-2xl hover:shadow-blue-600/5 transition-all cursor-pointer relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-4">
              <button className="p-3 bg-white/80 backdrop-blur-md rounded-2xl text-rose-500 shadow-sm border border-rose-50 hover:scale-110 active:scale-95 transition-all">
                <Heart className="w-5 h-5" />
              </button>
            </div>

            <div className="relative shrink-0">
              <img src={doc.image} alt={doc.name} className="w-full sm:w-40 aspect-square rounded-[2rem] object-cover border border-slate-100 group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
              <div className="absolute -bottom-2 -left-2 bg-white px-3 py-1.5 rounded-xl shadow-lg border border-slate-50 flex items-center gap-1.5">
                <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                <span className="text-[10px] font-black text-slate-900">{doc.rating}</span>
                <span className="text-[10px] font-bold text-slate-400">({doc.reviews})</span>
              </div>
            </div>

            <div className="flex-1 space-y-4">
              <div>
                <h3 className="text-xl font-extrabold text-slate-900 tracking-tight leading-tight group-hover:text-blue-600 transition-colors uppercase">{doc.name}</h3>
                <p className="text-sm font-bold text-blue-600 mt-1">{doc.specialty}</p>
              </div>

              <div className="grid grid-cols-2 gap-y-3 gap-x-4">
                <div className="flex items-center gap-2 text-slate-400">
                  <BriefcaseMedical className="w-3 h-3" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">{doc.exp} EXP</span>
                </div>
                <div className="flex items-center gap-2 text-slate-400">
                  <Globe className="w-3 h-3" />
                  <span className="text-[10px] font-bold uppercase tracking-widest text-slate-900">{doc.price}/hr</span>
                </div>
                <div className="flex items-center gap-2 text-slate-400 col-span-2">
                  <MapPin className="w-3 h-3" />
                  <span className="text-[10px] font-bold uppercase tracking-widest truncate">{doc.location}</span>
                </div>
              </div>

              <div className="pt-2 flex items-center gap-2">
                 <button className="flex-1 flex items-center justify-center gap-2 bg-blue-600 text-white px-4 py-3 rounded-2xl text-xs font-black shadow-lg shadow-blue-600/20 hover:bg-blue-700 active:scale-95 transition-all">
                   <Calendar className="w-4 h-4" /> Book Appt
                 </button>
                 <button className="px-4 py-3 bg-blue-50 text-blue-600 rounded-2xl hover:bg-blue-100 transition-colors active:scale-95">
                   <Video className="w-5 h-5" />
                 </button>
              </div>
              
              <div className="flex items-center gap-2 mt-4 text-[10px] font-black uppercase tracking-widest text-emerald-500 bg-emerald-50 p-2 rounded-xl border border-emerald-100/50">
                <Clock className="w-3 h-3" /> Next Available: {doc.available}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
