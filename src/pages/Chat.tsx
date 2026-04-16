import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  MessageSquare, 
  Search, 
  Plus, 
  ChevronLeft, 
  Video, 
  Phone, 
  MoreVertical, 
  Send, 
  Paperclip,
  Smile,
  ShieldCheck,
  CheckCheck,
  SearchIcon,
  Bot
} from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';

const MOCK_CHATS = [
  {
    id: '1',
    name: 'Dr. Sarah Jenkins',
    specialty: 'Cardiologist',
    lastMessage: 'Your blood work results look excellent, Amir.',
    time: '2m ago',
    unread: 2,
    online: true,
    image: 'https://picsum.photos/seed/doc1/100/100'
  },
  {
    id: '2',
    name: 'MedLink AI Assistant',
    specialty: 'Health AI',
    lastMessage: 'I have analyzed your sleep data for last night.',
    time: '45m ago',
    unread: 0,
    online: true,
    image: 'https://cdn-icons-png.flaticon.com/512/4712/4712035.png'
  },
  {
    id: '3',
    name: 'Dr. Michael Chen',
    specialty: 'Neurologist',
    lastMessage: 'Let\'s schedule the follow-up for Tuesday.',
    time: '3h ago',
    unread: 0,
    online: false,
    image: 'https://picsum.photos/seed/doc2/100/100'
  }
];

export const Chat: React.FC = () => {
  const { chatId } = useParams();
  const [activeChat, setActiveChat] = useState(MOCK_CHATS[0]);
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  return (
    <div className="h-[calc(100vh-160px)] flex bg-white border border-slate-100 rounded-[2.5rem] shadow-2xl shadow-blue-600/5 overflow-hidden">
      {/* Sidebar */}
      <div className={`
        w-full md:w-[380px] border-r border-slate-50 flex flex-col bg-slate-50/50
        ${chatId ? 'hidden md:flex' : 'flex'}
      `}>
        <div className="p-8 space-y-6">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Consultations</h1>
            <button className="p-3 bg-blue-600 text-white rounded-2xl shadow-lg shadow-blue-600/20 hover:scale-110 active:scale-95 transition-all">
              <Plus className="w-5 h-5" />
            </button>
          </div>
          
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" size={18} />
            <input
              type="text"
              placeholder="Search conversations..."
              className="w-full bg-white border border-slate-200 rounded-2xl py-3 pl-11 pr-4 text-sm font-medium focus:ring-4 focus:ring-blue-500/5 focus:border-blue-500/50 outline-none transition-all"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-4 space-y-2 pb-8">
          {MOCK_CHATS.map((chat) => (
            <button
              key={chat.id}
              onClick={() => setActiveChat(chat)}
              className={`
                w-full flex items-center gap-4 p-4 rounded-3xl transition-all
                ${activeChat.id === chat.id ? 'bg-white shadow-xl shadow-blue-600/5 border border-blue-100/50' : 'hover:bg-white/50'}
              `}
            >
              <div className="relative">
                <img src={chat.image} alt={chat.name} className="w-14 h-14 rounded-2xl object-cover border border-slate-200" referrerPolicy="no-referrer" />
                {chat.online && (
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 border-2 border-slate-50 rounded-full" />
                )}
              </div>
              <div className="flex-1 text-left min-w-0">
                <div className="flex justify-between items-center mb-0.5">
                  <h4 className="font-bold text-slate-900 truncate tracking-tight">{chat.name}</h4>
                  <span className="text-[10px] font-bold text-slate-400">{chat.time}</span>
                </div>
                <div className="flex justify-between items-center">
                  <p className="text-xs text-slate-500 truncate font-medium">{chat.lastMessage}</p>
                  {chat.unread > 0 && (
                    <span className="bg-blue-600 text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center shadow-lg shadow-blue-600/20">
                      {chat.unread}
                    </span>
                  )}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className={`
        flex-1 flex flex-col bg-white
        ${chatId || true ? 'flex' : 'hidden md:flex'}
      `}>
        {/* Header */}
        <div className="px-8 py-6 border-b border-slate-50 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => navigate('/dashboard')}
              className="md:hidden p-2 text-slate-500"
            >
              <ChevronLeft size={24} />
            </button>
            <div className="flex items-center gap-4">
              <img src={activeChat.image} alt={activeChat.name} className="w-12 h-12 rounded-2xl object-cover border border-slate-200" referrerPolicy="no-referrer" />
              <div>
                <h4 className="font-bold text-slate-900 leading-tight">{activeChat.name}</h4>
                <div className="flex items-center gap-1.5">
                  {activeChat.specialty === 'Health AI' ? (
                    <div className="flex items-center gap-1 text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">
                      <Bot className="w-3 h-3" />
                      <span className="text-[10px] font-black uppercase tracking-widest">Medical LLM Active</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-1.5">
                      <div className="w-2 h-2 bg-emerald-500 rounded-full" />
                      <span className="text-[11px] font-bold text-slate-400">{activeChat.specialty} • Active</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button className="p-3 bg-slate-50 text-slate-500 rounded-2xl hover:text-blue-600 hover:bg-blue-50 transition-all">
              <Video className="w-5 h-5" />
            </button>
            <button className="p-3 bg-slate-50 text-slate-500 rounded-2xl hover:text-blue-600 hover:bg-blue-50 transition-all">
              <Phone className="w-5 h-5" />
            </button>
            <button className="p-3 bg-slate-50 text-slate-500 rounded-2xl hover:text-slate-900 transition-all">
              <MoreVertical className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Messages Container */}
        <div className="flex-1 overflow-y-auto p-8 space-y-8 medical-gradient">
          <div className="text-center space-y-4 py-8">
            <div className="inline-flex items-center gap-2 px-6 py-2 bg-slate-100/50 backdrop-blur-md rounded-full text-[10px] font-black text-slate-500 uppercase tracking-widest border border-slate-100">
              <ShieldCheck className="w-3 h-3" /> E2E Encrypted Session
            </div>
          </div>

          {[
            { sender: 'them', text: 'Good morning Amir. How has your monitoring been since the last medication adjustment?', time: '09:02 AM' },
            { sender: 'me', text: 'Morning Dr. Sarah. Honestly, much better. The dizziness has completely subsided.', time: '09:05 AM' },
            { sender: 'them', text: 'That\'s fantastic news. Your blood work results also look excellent. The inflammatory markers are down significantly.', time: '09:12 AM' },
            { sender: 'me', text: 'Should I continue the same dosage for next month?', time: '09:14 AM' },
          ].map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: msg.sender === 'me' ? 20 : -20 }}
              animate={{ opacity: 1, x: 0 }}
              className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`
                max-w-[80%] space-y-1
                ${msg.sender === 'me' ? 'items-end' : 'items-start'}
              `}>
                <div className={`
                  px-6 py-4 rounded-[2rem] text-sm font-semibold leading-relaxed shadow-sm
                  ${msg.sender === 'me' ? 'bg-blue-600 text-white rounded-tr-none' : 'bg-white text-slate-900 border border-slate-100 rounded-tl-none'}
                `}>
                  {msg.text}
                </div>
                <div className="flex items-center gap-1.5 px-2">
                  <span className="text-[10px] font-bold text-slate-400">{msg.time}</span>
                  {msg.sender === 'me' && <CheckCheck className="w-3 h-3 text-blue-500" />}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Input Area */}
        <div className="p-8 bg-white border-t border-slate-50">
          <div className="bg-slate-50 border border-slate-100 rounded-[2.5rem] p-3 flex items-center gap-2 focus-within:ring-4 focus-within:ring-blue-500/5 transition-all">
            <button className="p-4 text-slate-400 hover:text-blue-600 hover:bg-white rounded-2xl transition-all">
              <Paperclip className="w-5 h-5" />
            </button>
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type your message securely..."
              className="flex-1 bg-transparent border-none outline-none text-sm font-bold text-slate-900 placeholder:text-slate-400 px-4"
            />
            <button className="p-4 text-slate-400 hover:text-amber-500 hover:bg-white rounded-2xl transition-all">
              <Smile className="w-5 h-5" />
            </button>
            <button className="bg-blue-600 text-white p-4 rounded-3xl shadow-xl shadow-blue-600/20 hover:scale-105 active:scale-95 transition-all">
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
