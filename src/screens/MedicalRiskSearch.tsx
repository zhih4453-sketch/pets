import { motion } from 'motion/react';
import { Search, AlertTriangle, Stethoscope, ChevronRight, ShieldAlert, Sparkles, MapPin } from 'lucide-react';
import { ScreenID } from '../types';
import { BottomNav } from '../components/Navigation';

export default function MedicalRiskSearch({ onNavigate }: { onNavigate: (s: ScreenID) => void }) {
  return (
    <div className="min-h-screen bg-surface pb-32">
      <header className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-8 py-4 glass-panel rounded-b-[3rem] shadow-sm">
        <div className="flex items-center gap-3">
          <MapPin className="text-primary w-5 h-5" />
          <h1 className="text-lg font-extrabold text-orange-900 tracking-tight">宠物避风港</h1>
        </div>
        <div className="w-10 h-10 rounded-full bg-surface-container-high" />
      </header>

      <main className="pt-28 px-6 max-w-2xl mx-auto space-y-10">
        <header className="space-y-4">
          <h2 className="text-4xl font-extrabold text-on-surface tracking-tight leading-tight">
            您的宠物<br/><span className="text-primary">哪里不舒服？</span>
          </h2>
          <div className="relative">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-primary w-5 h-5" />
            <input 
              readOnly
              className="w-full pl-16 pr-6 py-6 bg-white border-none rounded-full text-lg shadow-sm focus:ring-4 focus:ring-primary/10 transition-all" 
              placeholder="我的猫一整天保持嗜睡状态" 
            />
          </div>
        </header>

        {/* AI Analysis Result */}
        <motion.section 
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white p-8 rounded-xl shadow-xl border border-outline-variant/10 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-tertiary/5 rounded-full -mr-16 -mt-16 blur-3xl opacity-50" />
          <div className="flex items-start justify-between mb-8">
            <div className="flex items-center gap-4">
              <div className="bg-tertiary-container/30 p-3 rounded-full">
                <Sparkles className="text-tertiary w-6 h-6 fill-current" />
              </div>
              <div>
                <h3 className="text-xl font-bold">AI 症状评估</h3>
                <p className="text-sm text-on-surface-variant">评估报告：中等风险</p>
              </div>
            </div>
            <span className="bg-error-container/20 text-error px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
              MEDIUM RISK
            </span>
          </div>

          <div className="space-y-6">
            <div className="bg-surface-container-low p-6 rounded-lg border-l-4 border-primary">
              <p className="text-on-surface leading-relaxed italic">
                “4岁大的狗持续呕吐（3次以上）且异常嗜睡。”
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-outline-variant/10">
              <div className="flex-1">
                <p className="text-lg font-bold text-primary">我们需要去看兽医吗？</p>
                <p className="text-sm text-on-surface-variant mt-1 italic">若症状持续 4 小时，建议就医避免脱水。</p>
              </div>
              <button 
                onClick={() => onNavigate('home')}
                className="bg-primary text-on-primary px-8 py-4 rounded-full font-bold shadow-lg hover:scale-105 transition-all text-sm"
              >
                寻找附近诊所
              </button>
            </div>
          </div>
        </motion.section>

        {/* Categories */}
        <section className="space-y-6">
          <h3 className="text-2xl font-bold tracking-tight px-2">了解症状</h3>
          <div className="grid grid-cols-1 gap-4">
            <button 
              onClick={() => onNavigate('toxic-food')}
              className="flex items-center gap-6 p-5 bg-surface-container-low rounded-xl hover:bg-white transition-all text-left shadow-sm group"
            >
              <div className="w-20 h-20 bg-primary-container rounded-lg overflow-hidden flex-shrink-0">
                <ShieldAlert className="w-full h-full p-6 text-on-primary-container" />
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-lg">有毒食物指南</h4>
                <p className="text-sm text-on-surface-variant mt-1 italic opacity-80">本季厨房风险预警图鉴</p>
              </div>
              <ChevronRight className="text-outline group-hover:text-primary transition-colors" />
            </button>

            <button className="flex items-center gap-6 p-5 bg-surface-container-low rounded-xl hover:bg-white transition-all text-left shadow-sm group">
              <div className="w-20 h-20 bg-secondary-container rounded-lg overflow-hidden flex-shrink-0">
                <Stethoscope className="w-full h-full p-6 text-on-secondary-container" />
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-lg">标准生命体征表</h4>
                <p className="text-sm text-on-surface-variant mt-1 italic opacity-80">心率、体温及呼吸基准值</p>
              </div>
              <ChevronRight className="text-outline group-hover:text-primary transition-colors" />
            </button>
          </div>
        </section>
      </main>

      <BottomNav current="medical-risk" onNavigate={onNavigate} />
    </div>
  );
}
