import { motion } from 'motion/react';
import { Bell, Utensils, Activity, Pill, History, PlusCircle, CheckCircle, Trash2, Edit2, X, ArrowLeft } from 'lucide-react';
import { useState } from 'react';
import { ScreenID } from '../types';

export default function ReminderSettings({ onNavigate }: { onNavigate: (s: ScreenID) => void }) {
  const [globalOn, setGlobalOn] = useState(true);

  return (
    <div className="min-h-screen bg-background pb-32">
      <header className="fixed top-0 left-0 w-full z-50 bg-white/70 backdrop-blur-xl shadow-sm flex items-center px-6 py-4">
        <button onClick={() => onNavigate('home')} className="p-2 rounded-full hover:bg-orange-50 transition-colors">
          <ArrowLeft className="text-orange-900 w-6 h-6" />
        </button>
        <h1 className="ml-4 font-headline text-2xl font-bold tracking-tight text-orange-900">提醒设置</h1>
      </header>

      <main className="pt-24 px-6 space-y-6 max-w-2xl mx-auto">
        {/* Toggle Card */}
        <section className="bg-white rounded-xl p-6 flex items-center justify-between shadow-sm border border-outline-variant/10">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-primary-container flex items-center justify-center">
              <Bell className="text-on-primary-container w-6 h-6" />
            </div>
            <div>
              <h2 className="font-bold text-lg">提醒总开关</h2>
              <p className="text-xs text-on-surface-variant opacity-60">一键开启或关闭所有推送通知</p>
            </div>
          </div>
          <button 
            onClick={() => setGlobalOn(!globalOn)}
            className={`w-14 h-8 rounded-full transition-colors relative flex items-center px-1 ${globalOn ? 'bg-primary' : 'bg-surface-container-highest'}`}
          >
            <motion.div 
              animate={{ x: globalOn ? 24 : 0 }}
              className="w-6 h-6 bg-white rounded-full shadow-sm"
            />
          </button>
        </section>

        {/* Mascot Tip */}
        <div className="bg-tertiary-container/20 rounded-xl p-6 flex gap-4 items-center border border-tertiary/10">
          <div className="w-12 h-12 bg-tertiary-container rounded-full flex items-center justify-center shrink-0">
            <Activity className="text-tertiary w-6 h-6" />
          </div>
          <p className="text-xs font-bold text-tertiary-dim leading-relaxed">
            定时提醒能帮您养成规律的喂养习惯，对宠物健康非常有益哦！
          </p>
        </div>

        {/* Categories (Mini Bento) */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-surface-container-low p-6 rounded-xl space-y-4">
            <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
              <Utensils className="text-primary w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-sm">喂食提醒</h3>
              <p className="text-[10px] text-on-surface-variant opacity-60">每日 2 次</p>
            </div>
          </div>
          <div className="bg-surface-container-low p-6 rounded-xl space-y-4">
            <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center">
              <Pill className="text-indigo-600 w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-sm">用药提醒</h3>
              <p className="text-[10px] text-on-surface-variant opacity-60">暂无计划</p>
            </div>
          </div>
        </div>

        {/* Active Reminders */}
        <section className="space-y-4">
          <h3 className="text-[10px] font-black text-outline uppercase tracking-[0.2em] px-2 italic">当前活跃提醒</h3>
          <div className="space-y-3">
            {[
              { label: '朝食提醒', time: '08:00', type: 'primary' },
              { label: '夕食提醒', time: '18:00', type: 'primary' },
              { label: '疫苗接种', time: '10-12', type: 'tertiary' }
            ].map((r, i) => (
              <div key={i} className="bg-white p-5 rounded-xl flex items-center justify-between shadow-sm border border-outline-variant/10">
                <div className="flex items-center gap-4">
                  <div className={`w-1 h-8 rounded-full ${r.type === 'primary' ? 'bg-primary' : 'bg-tertiary'}`} />
                  <div>
                    <p className="font-bold text-sm">{r.label}</p>
                    <p className="text-[10px] font-bold text-on-surface-variant opacity-50">{r.time}</p>
                  </div>
                </div>
                <div className="flex gap-1 text-outline">
                  <button className="p-2 hover:text-primary transition-colors"><Edit2 className="w-4 h-4" /></button>
                  <button className="p-2 hover:text-error transition-colors"><Trash2 className="w-4 h-4" /></button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <div className="fixed bottom-0 left-0 w-full p-8 pt-4 glass-panel rounded-t-[3rem] z-50">
        <button 
          onClick={() => onNavigate('home')}
          className="w-full bg-primary text-on-primary py-5 rounded-full font-black text-sm uppercase shadow-2xl flex items-center justify-center gap-2"
        >
          <CheckCircle className="w-4 h-4" /> 保存设置
        </button>
      </div>
    </div>
  );
}
