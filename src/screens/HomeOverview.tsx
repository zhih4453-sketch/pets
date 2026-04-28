import { motion } from 'motion/react';
import { Sparkles, TrendingUp, Utensils, ShieldCheck, ChevronRight, Activity, Bell } from 'lucide-react';
import { ScreenID } from '../types';
import { TopBar, BottomNav } from '../components/Navigation';

export default function HomeOverview({ onNavigate }: { onNavigate: (s: ScreenID) => void }) {
  return (
    <div className="min-h-screen bg-surface pb-32">
      <TopBar title="Pet Sanctuary" />
      
      <main className="pt-28 px-6 space-y-8 max-w-5xl mx-auto">
        {/* Mood Hero Card */}
        <section>
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="bg-surface-container-lowest rounded-xl p-6 shadow-xl flex flex-col md:flex-row gap-8 items-center overflow-hidden border border-outline-variant/10"
          >
            <div className="w-full md:w-1/2 aspect-square rounded-lg overflow-hidden relative group">
              <img 
                alt="Cat Luna" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                src="https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=2043&auto=format&fit=crop" 
              />
              <div className="absolute bottom-4 left-4 bg-white/20 backdrop-blur-md px-4 py-2 rounded-full text-on-surface text-sm font-bold shadow-sm">
                今日心情: 泰然自若
              </div>
            </div>

            <div className="w-full md:w-1/2 space-y-6 relative">
              <div className="space-y-2">
                <span className="text-tertiary font-bold tracking-widest uppercase text-xs">每日状态</span>
                <h2 className="text-4xl font-extrabold tracking-tight text-on-surface">状态概览</h2>
              </div>
              
              <div className="bg-surface-container-low p-6 rounded-lg relative border border-outline-variant/5">
                <p className="text-on-surface-variant font-medium text-lg leading-relaxed">
                  "Luna今天表现棒极了！她的生命体征处于最佳范围内。"
                </p>
                <div className="mt-4 flex items-baseline gap-2">
                  <span className="text-5xl font-black text-primary">92</span>
                  <span className="text-on-surface-variant font-bold">健康分</span>
                </div>
              </div>

              <button 
                onClick={() => onNavigate('health-report')}
                className="bg-primary text-on-primary px-8 py-4 rounded-full font-bold text-sm shadow-lg hover:opacity-90 transition-all active:scale-95"
              >
                查看完整报告
              </button>
            </div>
          </motion.div>
        </section>

        {/* Bento Grid Info */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div 
            onClick={() => onNavigate('medical-risk')}
            className="bg-surface-container-low rounded-xl p-8 flex flex-col justify-between group hover:bg-surface-container-lowest transition-all hover:shadow-md cursor-pointer"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 bg-tertiary-container/30 rounded-lg flex items-center justify-center">
                <ShieldCheck className="text-tertiary w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold">风险提醒</h3>
                <p className="text-on-surface-variant text-sm mt-1">过去24小时未发现异常</p>
              </div>
            </div>
            <div className="mt-8 flex items-center gap-2 text-green-600 font-bold text-sm">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              系统正常
            </div>
          </div>

          <div 
            onClick={() => onNavigate('health-report')}
            className="bg-surface-container-low rounded-xl p-8 flex flex-col group hover:bg-surface-container-lowest transition-all hover:shadow-md cursor-pointer relative overflow-hidden"
          >
            <div className="space-y-4 relative z-10">
              <div className="w-12 h-12 bg-secondary-container/50 rounded-lg flex items-center justify-center">
                <TrendingUp className="text-secondary w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold">体重趋势</h3>
                <p className="text-on-surface-variant text-sm mt-1">4.2kg (稳定)</p>
              </div>
            </div>
            <div className="absolute bottom-0 left-0 w-full h-20 opacity-10 pointer-events-none">
              <svg viewBox="0 0 100 40" className="w-full h-full preserve-aspect-ratio-none">
                <path d="M0 40 Q 25 10 50 25 T 100 15 V 40 H 0 Z" fill="currentColor" className="text-primary" />
              </svg>
            </div>
          </div>

          <div 
            onClick={() => onNavigate('daily-record')}
            className="bg-surface-container-low rounded-xl p-8 flex flex-col justify-between group hover:bg-surface-container-lowest transition-all hover:shadow-md cursor-pointer"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 bg-primary-container/30 rounded-lg flex items-center justify-center">
                <Utensils className="text-primary w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold">下一餐</h3>
                <p className="text-on-surface-variant text-sm mt-1">18:30 • 65g 混合饮食</p>
              </div>
            </div>
            <div className="mt-8 flex items-center justify-between">
              <span className="text-xs font-bold text-primary px-3 py-1 bg-white rounded-full">2小时后</span>
              <ChevronRight className="text-primary" />
            </div>
          </div>
        </section>

        {/* Reminder Insight */}
        <section className="bg-tertiary-container/10 p-1 rounded-xl border border-tertiary-container/20 group cursor-pointer" onClick={() => onNavigate('reminders')}>
          <div className="bg-surface-container-lowest/80 backdrop-blur-sm rounded-lg p-6 flex items-center justify-between transition-colors hover:bg-white">
            <div className="flex items-center gap-6">
              <div className="p-4 bg-tertiary-container/30 rounded-lg">
                <Bell className="text-tertiary w-6 h-6" />
              </div>
              <div>
                <h4 className="text-lg font-bold">下周提醒</h4>
                <p className="text-on-surface-variant">年度健康体检预约</p>
              </div>
            </div>
            <ChevronRight className="text-tertiary" />
          </div>
        </section>
      </main>

      <BottomNav current="home" onNavigate={onNavigate} />
    </div>
  );
}
