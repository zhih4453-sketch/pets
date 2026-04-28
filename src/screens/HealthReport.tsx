import { motion } from 'motion/react';
import { ShieldCheck, HeartPulse, History, Scale, Utensils, Activity, Smile, ChevronRight, Share2, ArrowLeft } from 'lucide-react';
import { ScreenID } from '../types';

export default function HealthReport({ onNavigate }: { onNavigate: (s: ScreenID) => void }) {
  const metrics = [
    { label: '体重状况', value: '4.2kg', state: '正常', icon: Scale },
    { label: '饮食情况', value: '良好', state: '正常', icon: Utensils },
    { label: '活跃度', value: '活跃', state: '正常', icon: Activity },
    { label: '精神状态', value: '愉快', state: '正常', icon: Smile },
  ];

  return (
    <div className="min-h-screen bg-surface pb-32">
      <header className="fixed top-0 left-0 w-full z-50 flex items-center px-6 py-4 glass-panel shadow-sm">
        <div className="flex items-center justify-between w-full">
          <div className="flex items-center gap-4">
            <button onClick={() => onNavigate('home')} className="p-2 rounded-full hover:bg-orange-50 transition-colors">
              <ArrowLeft className="text-primary w-6 h-6" />
            </button>
            <h1 className="text-xl font-extrabold text-primary tracking-tight">健康报告</h1>
          </div>
          <button className="p-2 rounded-full hover:bg-orange-50 transition-colors">
            <Share2 className="text-primary w-6 h-6" />
          </button>
        </div>
      </header>

      <main className="mt-24 px-6 space-y-8 max-w-2xl mx-auto">
        {/* Profile Card */}
        <section className="relative bg-surface-container-low rounded-xl p-8 overflow-hidden border border-outline-variant/10 shadow-sm">
          <div className="flex items-center gap-6 relative z-10">
            <div className="relative">
              <img 
                className="w-24 h-24 rounded-2xl object-cover shadow-lg border-4 border-white" 
                src="https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=2043&auto=format&fit=crop" 
              />
              <div className="absolute -bottom-2 -right-2 bg-primary text-on-primary w-10 h-10 rounded-full flex items-center justify-center font-black text-lg border-4 border-surface-container-low">
                92
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h2 className="text-3xl font-extrabold tracking-tight">Luna</h2>
                <span className="bg-secondary-container text-secondary px-3 py-1 rounded-full text-[10px] font-black uppercase">健康</span>
              </div>
              <div className="flex gap-2 text-on-surface-variant text-sm font-medium">
                <span>3岁</span>
                <span className="opacity-30">•</span>
                <span>长毛橘猫</span>
              </div>
            </div>
          </div>
        </section>

        {/* AI Summary */}
        <section className="bg-white rounded-xl p-6 shadow-sm border border-outline-variant/10 relative overflow-hidden">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-tertiary/10 rounded-2xl text-tertiary">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h3 className="line-clamp-1 font-bold text-lg mb-2">综合评估</h3>
              <p className="text-on-surface-variant leading-relaxed text-sm">
                Luna当前整体状态稳定，各项指标均在正常范围内。体重保持得很好，建议继续维持当前的饮食。
              </p>
            </div>
          </div>
        </section>

        {/* Metrics Grid */}
        <section className="grid grid-cols-2 gap-4">
          {metrics.map((m, i) => (
            <div key={i} className="bg-surface-container-low p-6 rounded-xl space-y-3 transition-transform hover:scale-[1.02]">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm text-primary">
                <m.icon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest">{m.label}</p>
                <div className="flex items-baseline gap-1">
                   <p className="text-xl font-black">{m.value}</p>
                   <span className="text-[10px] text-secondary font-bold">{m.state}</span>
                </div>
              </div>
            </div>
          ))}
        </section>

        {/* Trend Info */}
        <section className="bg-white rounded-xl p-8 shadow-sm">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-xl font-black tracking-tight uppercase">健康趋势</h3>
            <div className="flex gap-2">
              <span className="px-3 py-1 bg-primary text-on-primary rounded-full text-[10px] font-black uppercase">体重</span>
              <span className="px-3 py-1 bg-surface-container-high text-outline rounded-full text-[10px] font-black uppercase">摄入</span>
            </div>
          </div>
          <div className="h-32 w-full flex items-end justify-between border-b border-outline-variant/30 pb-2 relative">
             <motion.div 
               initial={{ height: 0 }}
               animate={{ height: '60%' }}
               className="w-12 bg-primary/20 rounded-t-lg"
             />
             <motion.div 
               initial={{ height: 0 }}
               animate={{ height: '80%' }}
               className="w-12 bg-primary/40 rounded-t-lg"
             />
             <motion.div 
               initial={{ height: 0 }}
               animate={{ height: '70%' }}
               className="w-12 bg-primary/60 rounded-t-lg"
             />
             <motion.div 
               initial={{ height: 0 }}
               animate={{ height: '90%' }}
               className="w-12 bg-primary rounded-t-lg shadow-lg"
             />
          </div>
          <div className="flex justify-between mt-4 text-[9px] font-black text-outline uppercase tracking-widest">
            <span>WEEK 1</span>
            <span>WEEK 2</span>
            <span>WEEK 3</span>
            <span>CURRENT</span>
          </div>
        </section>
      </main>

      <div className="fixed bottom-0 left-0 w-full p-6 pb-12 bg-white/80 backdrop-blur-2xl flex gap-4 max-w-2xl mx-auto left-1/2 -translate-x-1/2 rounded-t-3xl shadow-xl">
        <button 
          onClick={() => onNavigate('home')}
          className="flex-1 py-4 px-6 rounded-full bg-primary text-on-primary font-black text-sm uppercase shadow-lg shadow-primary/20 transition-all active:scale-95"
        >
          返回首页
        </button>
        <button className="flex-1 py-4 px-6 rounded-full bg-surface-container-high text-on-surface-variant font-black text-sm uppercase transition-all active:scale-95">
          导出报告
        </button>
      </div>
    </div>
  );
}
