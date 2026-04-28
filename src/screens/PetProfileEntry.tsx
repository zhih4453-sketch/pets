import { motion } from 'motion/react';
import { Camera, Search, Mars as Male, Venus as Female, Weight, History, Plus, X, Activity } from 'lucide-react';
import { useState } from 'react';
import { ScreenID } from '../types';
import { TopBar } from '../components/Navigation';

export default function PetProfileEntry({ onNavigate }: { onNavigate: (s: ScreenID) => void }) {
  const [size, setSize] = useState<'small' | 'medium' | 'large'>('medium');
  const [gender, setGender] = useState<'boy' | 'girl'>('boy');

  return (
    <motion.main 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-surface text-on-surface min-h-screen pb-12"
    >
      <TopBar title="宠物档案" onBack={() => onNavigate('registration')} />
      
      <div className="max-w-2xl mx-auto px-6 pt-24 space-y-8">
        <div className="space-y-4">
          <div className="space-y-1">
            <span className="text-secondary font-bold text-xs tracking-widest uppercase">第 2 步 (共 4 步)</span>
            <h2 className="text-3xl font-extrabold text-on-surface tracking-tight leading-tight">请告诉我们更多关于它的信息</h2>
          </div>
          <div className="h-2 w-full bg-surface-container-highest rounded-full overflow-hidden">
            <div className="h-full w-1/2 bg-primary rounded-full transition-all duration-1000 shadow-sm" />
          </div>
        </div>

        {/* Basic Info */}
        <section className="bg-surface-container-lowest rounded-xl p-8 shadow-sm space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center">
              <Activity className="text-on-primary-container w-5 h-5" />
            </div>
            <h3 className="text-xl font-bold">基本信息</h3>
          </div>

          <div className="flex flex-col items-center py-4">
            <div 
              onClick={() => onNavigate('upload-avatar')}
              className="w-24 h-24 relative cursor-pointer group"
            >
              <div className="w-full h-full rounded-full bg-surface-container flex items-center justify-center border-2 border-dashed border-outline-variant group-hover:scale-105 transition-transform duration-200">
                <Camera className="w-10 h-10 text-outline" />
              </div>
              <div className="absolute bottom-0 right-0 w-8 h-8 bg-primary rounded-full border-2 border-white flex items-center justify-center shadow-lg">
                <Plus className="text-white w-4 h-4" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input className="w-full bg-surface-container-low border-none rounded-full px-6 py-4 focus:ring-2 focus:ring-primary/20 text-on-surface font-medium" placeholder="请输入宠物姓名" type="text" />
            <input className="w-full bg-surface-container-low border-none rounded-full px-6 py-4 focus:ring-2 focus:ring-primary/20 text-on-surface font-medium" placeholder="年龄 (岁)" type="number" />
            
            <div className="md:col-span-2 relative">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-outline w-5 h-5" />
              <input className="w-full bg-surface-container-low border-none rounded-full pl-14 pr-6 py-4 focus:ring-2 focus:ring-primary/20 text-on-surface font-medium" placeholder="搜索品种..." type="text" />
            </div>

            <div className="md:col-span-2 flex gap-4">
              <button 
                onClick={() => setGender('boy')}
                className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-full font-bold transition-all ${gender === 'boy' ? 'bg-primary text-on-primary shadow-lg' : 'bg-surface-container-low text-on-surface-variant'}`}
              >
                <Male className="w-5 h-5" /> BOY
              </button>
              <button 
                onClick={() => setGender('girl')}
                className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-full font-bold transition-all ${gender === 'girl' ? 'bg-primary text-on-primary shadow-lg' : 'bg-surface-container-low text-on-surface-variant'}`}
              >
                <Female className="w-5 h-5" /> GIRL
              </button>
            </div>
          </div>
        </section>

        {/* Metrics */}
        <section className="bg-surface-container-lowest rounded-xl p-8 shadow-sm space-y-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center">
              <Weight className="text-on-secondary-container w-5 h-5" />
            </div>
            <h3 className="text-xl font-bold">体型指标</h3>
          </div>

          <div className="flex flex-col items-center">
            <input 
              readOnly
              className="w-48 text-center text-6xl font-black text-primary bg-transparent border-none focus:ring-0" 
              value="12.4" 
            />
            <span className="text-sm font-bold text-outline-variant uppercase">KG</span>
          </div>

          <div className="flex gap-3">
            {(['small', 'medium', 'large'] as const).map((s) => (
              <button
                key={s}
                onClick={() => setSize(s)}
                className={`flex-1 py-3 rounded-full font-bold border-2 transition-all ${size === s ? 'bg-secondary-container border-secondary text-secondary' : 'bg-surface-container-low border-transparent text-outline'}`}
              >
                {s === 'small' ? '小型' : s === 'medium' ? '中型' : '大型'}
              </button>
            ))}
          </div>
        </section>

        <button 
          onClick={() => onNavigate('home')}
          className="w-full bg-primary text-on-primary rounded-full py-5 text-lg font-extrabold shadow-xl hover:opacity-90 active:scale-95 transition-all"
        >
          保存并继续
        </button>
      </div>
    </motion.main>
  );
}
