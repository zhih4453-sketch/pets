import { motion } from 'motion/react';
import { ArrowLeft, Info, AlertTriangle, CheckCircle2, ShieldOff, Flame, Trash2, Apple, Soup, Beef } from 'lucide-react';
import { ScreenID } from '../types';

export default function ToxicFoodGuide({ onNavigate }: { onNavigate: (s: ScreenID) => void }) {
  const risks = [
    { name: '巧克力', desc: '含有可可碱，会导致心脏节律问题和癫痫发作。', level: '高风险', color: 'text-error bg-error-container/10' },
    { name: '洋葱和蒜', desc: '破坏红细胞并导致贫血。症状可能会延迟数天出现。', level: '高风险', color: 'text-error bg-error-container/10' },
    { name: '葡萄', desc: '毒性极强。即使少量也可能导致快速肾衰竭。', level: '极高风险', color: 'text-error bg-error-container/20 border border-error/20' },
  ];

  return (
    <div className="min-h-screen bg-surface pb-12">
      <header className="sticky top-0 z-50 glass-panel shadow-sm flex justify-between items-center w-full px-6 py-4 rounded-b-3xl">
        <div className="flex items-center gap-4">
          <button onClick={() => onNavigate('medical-risk')} className="text-primary hover:bg-orange-50 p-2 rounded-full transition-colors active:scale-95">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-xl font-black text-primary font-headline tracking-tight">宠物禁食指南</h1>
        </div>
        <button className="text-primary p-2 rounded-full hover:bg-orange-50 transition-colors">
          <Info className="w-6 h-6" />
        </button>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-8 flex flex-col gap-10">
        <section className="relative bg-primary-container text-on-primary-container rounded-xl p-8 overflow-hidden shadow-sm">
          <div className="relative z-10 max-w-sm">
            <h2 className="text-3xl font-black tracking-tight mb-4 leading-tight uppercase italic">这些食物对宠物有风险</h2>
            <p className="text-sm opacity-90 leading-relaxed font-bold">一些人类食物会导致中毒或严重的过敏反应。了解风险是安全的第一步。</p>
          </div>
          <Flame className="absolute -right-6 -bottom-6 w-48 h-48 opacity-10 rotate-12" />
        </section>

        <section>
          <div className="flex items-end justify-between mb-8">
            <div>
              <h3 className="text-2xl font-black tracking-tight uppercase">极高风险</h3>
              <p className="text-on-surface-variant text-xs font-bold opacity-60">如果误食，请立即联系兽医。</p>
            </div>
            <span className="bg-error-container text-error text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest italic">WARNING</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {risks.map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-xl p-6 shadow-sm border border-outline-variant/10 group hover:soft-shadow transition-all"
              >
                <div className="flex justify-between items-start mb-6">
                  <div className={`p-4 rounded-xl flex items-center justify-center ${item.color}`}>
                    <AlertTriangle className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-black px-2 py-1 rounded-full border border-current uppercase opacity-40">{item.level}</span>
                </div>
                <h4 className="text-xl font-bold mb-2">🚫 {item.name}</h4>
                <p className="text-on-surface-variant text-sm leading-relaxed mb-4 italic opacity-80">{item.desc}</p>
                <div className="h-1 w-full bg-surface-container rounded-full overflow-hidden">
                  <div className="h-full w-full bg-error" />
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="bg-tertiary-container/10 rounded-xl p-8 border border-tertiary-container/20">
          <h3 className="text-xl font-black mb-6 flex items-center gap-2 uppercase tracking-wide">
            <CheckCircle2 className="text-tertiary w-6 h-6" />
            安全替代品
          </h3>
          <div className="flex flex-wrap gap-3">
            {[
              { label: '鸡胸肉', icon: Beef },
              { label: '南瓜', icon: Soup },
              { label: '苹果', icon: Apple }
            ].map((a, i) => (
              <div key={i} className="bg-tertiary-container text-on-tertiary-container px-5 py-3 rounded-full flex items-center gap-2 font-black text-xs uppercase tracking-widest italic">
                <a.icon className="w-4 h-4" /> {a.label}
              </div>
            ))}
          </div>
        </section>

        <section className="bg-error-container/5 border-2 border-dashed border-error-container/20 rounded-xl p-8 relative overflow-hidden">
          <h3 className="text-2xl font-black text-error mb-8 uppercase tracking-widest italic">误食后紧急处理</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { n: '1', t: '观察症状', d: '观察是否有呕吐、精神不振。' },
              { n: '2', t: '停止喂食', d: '移走剩余食物并清理该区域。' },
              { n: '3', t: '联系兽医', d: '立即拨打您的急诊诊所电话。' }
            ].map((step, i) => (
              <div key={i} className="flex flex-col gap-3">
                <div className="w-8 h-8 rounded-full bg-error text-white font-black flex items-center justify-center transition-transform hover:scale-110">{step.n}</div>
                <p className="font-bold text-stone-800">{step.t}</p>
                <p className="text-xs text-on-surface-variant font-medium leading-relaxed opacity-70 italic">{step.d}</p>
              </div>
            ))}
          </div>
        </section>

        <button 
          onClick={() => onNavigate('home')}
          className="w-full py-5 bg-primary text-on-primary rounded-full font-black text-lg shadow-xl hover:brightness-110 active:scale-95 transition-all uppercase tracking-widest italic"
        >
          我明白了
        </button>
      </main>
    </div>
  );
}
