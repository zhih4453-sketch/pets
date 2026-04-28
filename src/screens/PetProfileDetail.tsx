import { motion } from 'motion/react';
import { Camera, Calendar, MapPin, Heart, Share2, ArrowLeft, MoreVertical, ShieldCheck, History, Activity, ChevronRight, FileText } from 'lucide-react';
import { ScreenID } from '../types';
import { TopBar, BottomNav } from '../components/Navigation';

export default function PetProfileDetail({ onNavigate }: { onNavigate: (s: ScreenID) => void }) {
  return (
    <div className="min-h-screen bg-surface pb-32">
      <div className="relative h-[45vh] w-full overflow-hidden">
        <motion.img 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          className="w-full h-full object-cover" 
          src="https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=2043&auto=format&fit=crop" 
        />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-surface to-transparent" />
        
        <header className="absolute top-0 left-0 w-full z-50 flex justify-between items-center px-8 py-10">
          <button onClick={() => onNavigate('home')} className="p-3 bg-white/20 backdrop-blur-xl rounded-full text-white hover:bg-white/40 transition-colors active:scale-90 shadow-lg">
            <ArrowLeft className="w-6 h-6 stroke-[3]" />
          </button>
          <div className="flex gap-4">
            <button className="p-3 bg-white/20 backdrop-blur-xl rounded-full text-white hover:bg-white/40 transition-colors shadow-lg">
              <Share2 className="w-6 h-6" />
            </button>
            <button className="p-3 bg-white/20 backdrop-blur-xl rounded-full text-white hover:bg-white/40 transition-colors shadow-lg">
              <MoreVertical className="w-6 h-6" />
            </button>
          </div>
        </header>

        <div className="absolute bottom-12 left-8">
           <motion.div 
             initial={{ y: 20, opacity: 0 }}
             animate={{ y: 0, opacity: 1 }}
             className="bg-white/20 backdrop-blur-3xl px-6 py-3 rounded-2xl border border-white/20 shadow-xl"
           >
             <span className="text-white font-black text-xs uppercase tracking-[0.2em] italic">MY PET</span>
             <h1 className="text-5xl font-black text-white tracking-widest italic mt-1 drop-shadow-lg">LUNA</h1>
           </motion.div>
        </div>
      </div>

      <main className="px-6 space-y-10 -mt-8 relative z-10">
        {/* Info Grid */}
        <section className="grid grid-cols-3 gap-3">
          <div className="bg-surface-container-low p-5 rounded-2xl flex flex-col items-center gap-2 shadow-sm border border-black/5">
             <div className="text-primary font-black text-lg italic">♀</div>
             <span className="text-[10px] font-black text-outline uppercase tracking-widest opacity-60">GENDER</span>
             <div className="font-bold text-sm">FEMALE</div>
          </div>
          <div className="bg-surface-container-low p-5 rounded-2xl flex flex-col items-center gap-2 shadow-sm border border-black/5">
             <div className="text-primary font-black text-lg italic">2.5</div>
             <span className="text-[10px] font-black text-outline uppercase tracking-widest opacity-60">AGE Y/O</span>
             <div className="font-bold text-sm">JUNIOR</div>
          </div>
          <div className="bg-surface-container-low p-5 rounded-2xl flex flex-col items-center gap-2 shadow-sm border border-black/5">
             <div className="relative">
                <Heart className="text-error w-5 h-5 fill-current" />
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-green-400 rounded-full border border-white animate-pulse" />
             </div>
             <span className="text-[10px] font-black text-outline uppercase tracking-widest opacity-60">HEALTH</span>
             <div className="font-bold text-sm text-green-600">STABLE</div>
          </div>
        </section>

        {/* Action List */}
        <section className="space-y-4">
           <button 
             onClick={() => onNavigate('passport')}
             className="w-full bg-white p-6 rounded-2xl flex items-center justify-between group hover:soft-shadow transition-all border border-black/5"
           >
              <div className="flex items-center gap-6">
                <div className="p-4 bg-tertiary-container/30 rounded-2xl text-tertiary transition-transform group-hover:scale-110">
                   <ShieldCheck className="w-6 h-6" />
                </div>
                <div className="text-left">
                   <h4 className="font-black text-lg tracking-tight uppercase">宠物通行证</h4>
                   <p className="text-xs font-bold text-on-surface-variant opacity-60 uppercase tracking-widest italic mt-0.5">Pet Digital Passport</p>
                </div>
              </div>
              <ChevronRight className="text-outline-variant group-hover:text-tertiary transition-colors" />
           </button>

           <button 
             onClick={() => onNavigate('medical-records')}
             className="w-full bg-white p-6 rounded-2xl flex items-center justify-between group hover:soft-shadow transition-all border border-black/5"
           >
              <div className="flex items-center gap-6">
                <div className="p-4 bg-primary-container/30 rounded-2xl text-primary transition-transform group-hover:scale-110">
                   <FileText className="w-6 h-6" />
                </div>
                <div className="text-left">
                   <h4 className="font-black text-lg tracking-tight uppercase">医疗记录</h4>
                   <p className="text-xs font-bold text-on-surface-variant opacity-60 uppercase tracking-widest italic mt-0.5">Medical History Copies</p>
                </div>
              </div>
              <ChevronRight className="text-outline-variant group-hover:text-primary transition-colors" />
           </button>

           <button className="w-full bg-white p-6 rounded-2xl flex items-center justify-between group hover:soft-shadow transition-all border border-black/5">
              <div className="flex items-center gap-6">
                <div className="p-4 bg-secondary-container/30 rounded-2xl text-secondary transition-transform group-hover:scale-110">
                   <History className="w-6 h-6" />
                </div>
                <div className="text-left">
                   <h4 className="font-black text-lg tracking-tight uppercase">行为足迹</h4>
                   <p className="text-xs font-bold text-on-surface-variant opacity-60 uppercase tracking-widest italic mt-0.5">Behavioral Footprints</p>
                </div>
              </div>
              <ChevronRight className="text-outline-variant group-hover:text-secondary transition-colors" />
           </button>
        </section>

        {/* Quick Stats Panel */}
        <section className="bg-surface-container-highest p-8 rounded-3xl relative overflow-hidden flex items-center gap-8 shadow-sm">
           <div className="relative z-10 w-24 h-24 flex-shrink-0 flex items-center justify-center p-4 bg-white/20 rounded-[2rem] border border-white/20">
              <Activity className="text-white w-12 h-12" />
           </div>
           <div className="relative z-10">
              <h5 className="text-white font-black text-xl italic drop-shadow-md">动态监测</h5>
              <div className="flex items-baseline gap-2 mt-2">
                 <span className="text-white/60 text-[10px] font-bold uppercase tracking-widest">NEXT CHECK</span>
                 <span className="text-white font-black">2024.12.15</span>
              </div>
           </div>
           <div className="absolute top-0 right-0 w-48 h-48 bg-white/5 rounded-full -mr-24 -mt-24 blur-2xl" />
        </section>
      </main>

      <BottomNav current="profile-detail" onNavigate={onNavigate} />
    </div>
  );
}
