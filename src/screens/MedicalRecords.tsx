import { motion } from 'motion/react';
import { ArrowLeft, Plus, Pill, ShieldCheck, HeartPulse, FileText, ChevronRight, Share2, ClipboardList, BadgeInfo } from 'lucide-react';
import { ScreenID } from '../types';

export default function MedicalRecords({ onNavigate }: { onNavigate: (s: ScreenID) => void }) {
  const records = [
    { title: '年度综合体检报告', type: '检查', date: '2024.08.12', clinic: '宠康动物医院', icon: HeartPulse, color: 'text-primary bg-primary/10' },
    { title: '狂犬疫苗 & 联苗注射', type: '疫苗', date: '2024.05.20', clinic: '瑞派动物诊所', icon: ShieldCheck, color: 'text-tertiary bg-tertiary/10' },
    { title: '肠胃敏感处方开立', type: '用药', date: '2024.03.15', clinic: '圣宠宠物医疗', icon: Pill, color: 'text-secondary bg-secondary/10' },
  ];

  return (
    <div className="min-h-screen bg-surface pb-32">
      <header className="fixed top-0 left-0 w-full z-50 flex items-center px-6 py-4 glass-panel rounded-b-[2rem] shadow-sm">
        <button onClick={() => onNavigate('profile-detail')} className="p-3 rounded-full hover:bg-orange-50 transition-colors">
          <ArrowLeft className="text-primary w-6 h-6 stroke-[3]" />
        </button>
        <h1 className="ml-4 flex-1 text-2xl font-black text-primary tracking-tight font-headline italic uppercase">医疗记录</h1>
        <button className="p-3 rounded-full hover:bg-orange-50 transition-colors">
          <Share2 className="text-primary w-6 h-6" />
        </button>
      </header>

      <main className="pt-24 px-6 space-y-8 max-w-2xl mx-auto">
        <section className="bg-surface-container-low rounded-[2rem] p-8 flex flex-col items-center justify-center text-center gap-6 border-2 border-dashed border-outline-variant/30 group cursor-pointer hover:bg-white transition-all shadow-sm">
           <div className="p-6 bg-primary-container/30 rounded-full group-hover:scale-110 transition-transform">
              <Plus className="text-primary w-10 h-10" />
           </div>
           <div>
              <h2 className="text-2xl font-black tracking-tight mb-2 italic">上传新记录</h2>
              <p className="text-sm text-on-surface-variant font-medium opacity-60">无论是诊断单还是体检副本，统一云端管理</p>
           </div>
        </section>

        <section className="space-y-4">
           <div className="flex justify-between items-center px-4 mb-6">
              <h3 className="text-xs font-black text-outline uppercase tracking-[0.3em] font-headline">历史副本 ({records.length})</h3>
              <div className="flex items-center gap-2 text-primary font-black text-[10px] uppercase tracking-widest italic cursor-pointer">
                 <ClipboardList className="w-3 h-3" />
                 <span>全部归档</span>
              </div>
           </div>

           <div className="space-y-4">
              {records.map((r, i) => (
                <motion.div 
                  key={i}
                  initial={{ x: 20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white p-6 rounded-3xl flex items-center justify-between shadow-sm border border-black/5 hover:soft-shadow transition-all group"
                >
                   <div className="flex items-center gap-6">
                      <div className={`p-5 rounded-2xl transition-transform group-hover:rotate-6 ${r.color}`}>
                         <r.icon className="w-6 h-6" />
                      </div>
                      <div className="text-left">
                         <div className="flex items-center gap-2 mb-1">
                            <span className={`text-[9px] font-black px-2 py-0.5 rounded-full border border-current uppercase leading-none opacity-60 ${r.color}`}>{r.type}</span>
                            <span className="text-[10px] font-black text-outline-variant tracking-widest">{r.date}</span>
                         </div>
                         <h4 className="font-black text-lg tracking-tight group-hover:text-primary transition-colors">{r.title}</h4>
                         <div className="flex items-center gap-1 mt-1 opacity-50">
                            <BadgeInfo className="w-3 h-3" />
                            <p className="text-[11px] font-bold text-on-surface-variant">{r.clinic}</p>
                         </div>
                      </div>
                   </div>
                   <ChevronRight className="text-outline-variant group-hover:text-primary transition-colors" />
                </motion.div>
              ))}
           </div>
        </section>

        {/* Insight Box */}
        <section className="bg-tertiary p-8 rounded-[2.5rem] relative overflow-hidden shadow-xl">
           <div className="relative z-10 space-y-4">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center">
                 <FileText className="text-white w-6 h-6" />
              </div>
              <h5 className="text-2xl font-black text-white italic tracking-tight">AI 诊断建议</h5>
              <p className="text-white/80 text-sm font-medium leading-relaxed italic">
                “根据本季医疗记录，Luna的免疫系统非常健康。建议在下一次季度接种前进行简单的血液常规检查。”
              </p>
           </div>
           <div className="absolute top-0 right-0 w-48 h-48 bg-white/5 rounded-full -mr-16 -mt-16 blur-2xl" />
        </section>
      </main>
    </div>
  );
}
