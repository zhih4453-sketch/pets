import { motion } from 'motion/react';
import { Home, PlusCircle, HeartPulse, Folder, MapPin, User, ArrowLeft } from 'lucide-react';
import { ScreenID } from '../types';

export function BottomNav({ current, onNavigate }: { current: ScreenID, onNavigate: (s: ScreenID) => void }) {
  const items = [
    { id: 'home', label: '首页', icon: Home },
    { id: 'daily-record', label: '记录', icon: PlusCircle },
    { id: 'medical-risk', label: '医疗', icon: HeartPulse },
    { id: 'profile-detail', label: '档案', icon: Folder },
  ];

  return (
    <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[92%] z-50 flex justify-around items-center p-2 bg-white/80 backdrop-blur-2xl rounded-full shadow-xl border border-white/40">
      {items.map((item) => {
        const isActive = current === item.id;
        const Icon = item.icon;
        return (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id as ScreenID)}
            className={`flex items-center gap-2 px-6 py-3 rounded-full transition-all ${
              isActive 
                ? 'bg-primary-container text-on-primary-container scale-105' 
                : 'text-outline hover:bg-orange-50'
            }`}
          >
            <Icon className={`w-6 h-6 ${isActive ? 'fill-current' : ''}`} />
            {isActive && <span className="font-bold text-xs">{item.label}</span>}
          </button>
        );
      })}
    </nav>
  );
}

export function TopBar({ title, onBack }: { title: string, onBack?: () => void }) {
  return (
    <header className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-8 py-4 bg-white/70 backdrop-blur-xl shadow-sm rounded-b-[3rem]">
      <div className="flex items-center gap-4">
        {onBack && (
          <button onClick={onBack} className="p-2 hover:bg-orange-50 rounded-full text-primary transition-transform active:scale-90">
            <ArrowLeft className="w-6 h-6" />
          </button>
        )}
        <h1 className="text-xl font-extrabold text-orange-900 tracking-tight">{title}</h1>
      </div>
      <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary-container">
        <User className="w-full h-full p-2 bg-primary/10 text-primary" />
      </div>
    </header>
  );
}
