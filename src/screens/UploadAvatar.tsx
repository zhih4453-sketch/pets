import { motion } from 'motion/react';
import { Camera, Image as ImageIcon, Check, ArrowLeft, Upload, Sparkles, Wand2 } from 'lucide-react';
import { useState } from 'react';
import { ScreenID } from '../types';
import { TopBar } from '../components/Navigation';

export default function UploadAvatar({ onNavigate }: { onNavigate: (s: ScreenID) => void }) {
  const [selected, setSelected] = useState<string | null>(null);

  const images = [
    'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=2000&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1573865662567-57ef5b6daa53?q=80&w=2000&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1592194996308-7b43878e84a6?q=80&w=2000&auto=format&fit=crop'
  ];

  return (
    <div className="min-h-screen bg-surface">
      <TopBar title="上传头像" onBack={() => onNavigate('profile-entry')} />
      
      <main className="pt-24 px-6 max-w-lg mx-auto flex flex-col items-center">
        <div className="text-center mb-10 space-y-2">
          <h2 className="text-3xl font-black text-on-surface tracking-tight leading-tight">选择您最可爱的照片</h2>
          <p className="text-on-surface-variant font-medium opacity-60">好的头像能让档案更加生动</p>
        </div>

        <div className="relative w-full aspect-square max-w-[280px] mb-12">
          <div className="w-full h-full rounded-[4rem] bg-surface-container overflow-hidden shadow-2xl border-4 border-white relative group">
            {selected ? (
              <img src={selected} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center gap-4 text-outline-variant">
                <Camera className="w-16 h-16" />
                <span className="text-xs font-black uppercase tracking-widest italic">PREVIEW</span>
              </div>
            )}
            
            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors pointer-events-none" />
          </div>
          
          <div className="absolute -bottom-4 -right-4 bg-primary text-on-primary w-16 h-16 rounded-full flex items-center justify-center shadow-xl shadow-primary/30 active:scale-90 transition-all cursor-pointer">
             <Camera className="w-8 h-8" />
          </div>
        </div>

        <div className="w-full space-y-8">
           <div className="grid grid-cols-3 gap-4">
             {images.map((img, i) => (
               <button 
                 key={i} 
                 onClick={() => setSelected(img)}
                 className={`aspect-square rounded-[2rem] overflow-hidden border-2 transition-all relative ${selected === img ? 'border-primary ring-4 ring-primary/20 scale-95' : 'border-transparent opacity-60 grayscale-[50%] hover:opacity-100 hover:grayscale-0'}`}
               >
                 <img src={img} className="w-full h-full object-cover" />
                 {selected === img && (
                   <div className="absolute inset-0 bg-primary/20 flex items-center justify-center">
                     <Check className="text-white w-8 h-8 stroke-[4]" />
                   </div>
                 )}
               </button>
             ))}
           </div>

           <div className="flex flex-col gap-4">
             <button className="w-full bg-surface-container-high text-on-surface-variant py-5 rounded-full font-black text-sm uppercase flex items-center justify-center gap-3 transition-all active:scale-95 border border-outline-variant/10">
               <ImageIcon className="w-5 h-5" /> 从相册选择
             </button>
             <button className="w-full bg-secondary-container text-secondary py-5 rounded-full font-black text-sm uppercase flex items-center justify-center gap-3 transition-all active:scale-95 border border-secondary/10">
               <Wand2 className="w-5 h-5" /> 使用 AI 风格化
             </button>
           </div>

           <button 
             onClick={() => onNavigate('profile-entry')}
             disabled={!selected}
             className={`w-full py-6 rounded-full font-black text-lg transition-all shadow-xl shadow-primary/20 uppercase tracking-widest italic ${selected ? 'bg-primary text-on-primary hover:brightness-110 active:scale-95' : 'bg-surface-container-lowest text-outline-variant cursor-not-allowed border border-outline-variant/10 shadow-none'}`}
           >
             完成上传
           </button>
        </div>

        <div className="mt-12 flex items-center gap-2 text-tertiary font-black text-[10px] uppercase tracking-widest italic">
          <Sparkles className="w-4 h-4" />
          <span>上传的高质量图片将自动优化</span>
        </div>
      </main>
    </div>
  );
}
