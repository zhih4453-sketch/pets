import { motion } from 'motion/react';
import { Share2, ArrowLeft, Calendar, Info, HeartPulse, ShieldCheck, ChevronRight, QrCode, FileText } from 'lucide-react';
import { ScreenID } from '../types';

export default function PetPassportScreen({ onNavigate }: { onNavigate: (s: ScreenID) => void }) {
  return (
    <div className="min-h-screen bg-background pb-12">
      <header className="fixed top-0 left-0 w-full z-50 px-6 py-4 flex justify-between items-center glass-panel rounded-b-[3rem] shadow-sm">
        <button onClick={() => onNavigate('home')} className="p-2 rounded-full text-primary hover:bg-orange-50 transition-all active:scale-90">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="font-bold text-lg tracking-tight">宠物通行证</h1>
        <button className="p-2 rounded-full text-primary hover:bg-orange-50 transition-all">
          <Share2 className="w-6 h-6" />
        </button>
      </header>

      <main className="mt-28 px-6 space-y-8">
        {/* Digital ID Card */}
        <motion.section 
          initial={{ rotateX: 20, opacity: 0 }}
          animate={{ rotateX: 0, opacity: 1 }}
          className="relative overflow-hidden bg-gradient-to-br from-tertiary to-tertiary-dim p-8 rounded-xl shadow-2xl text-white"
        >
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <HeartPulse className="w-32 h-32" />
          </div>
          
          <div className="relative z-10 flex flex-col gap-6">
            <div className="flex justify-between items-start">
              <div className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 text-[10px] font-bold uppercase tracking-widest text-white">
                数字通行证
              </div>
              <div className="text-right">
                <span className="block text-[10px] opacity-70 uppercase tracking-tighter">状态</span>
                <span className="text-sm font-bold text-secondary-container">活跃且爱玩</span>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <div className="w-24 h-24 rounded-full border-4 border-white/30 overflow-hidden shadow-xl bg-white/10">
                <img 
                  alt="Luna" 
                  className="w-full h-full object-cover" 
                  src="https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=2043&auto=format&fit=crop" 
                />
              </div>
              <div>
                <h2 className="text-4xl font-extrabold tracking-tight">Luna</h2>
                <p className="text-white/80 font-medium mt-1">橘色虎斑 / 长毛猫</p>
                <div className="inline-flex items-center gap-2 mt-3 bg-white/10 px-3 py-1 rounded-full text-[10px] font-bold">
                  <Calendar className="w-3 h-3" />
                  2.5 岁
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Bento Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-surface-container-low p-6 rounded-xl space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center">
                <Info className="text-on-primary-container w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold">基本信息</h3>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white p-4 rounded-lg">
                <p className="text-outline text-[10px] uppercase font-bold mb-1">性别</p>
                <p className="font-bold">母</p>
              </div>
              <div className="bg-white p-4 rounded-lg">
                <p className="text-outline text-[10px] uppercase font-bold mb-1">绝育</p>
                <p className="font-bold">是</p>
              </div>
            </div>
          </div>

          <div className="bg-surface-container-low p-6 rounded-xl space-y-6">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-tertiary-container flex items-center justify-center">
                  <HeartPulse className="text-on-tertiary-container w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold">健康分</h3>
              </div>
              <span className="text-3xl font-black text-tertiary">92</span>
            </div>
            <div className="bg-white p-4 rounded-lg flex items-center gap-3">
              <ShieldCheck className="text-green-500 w-5 h-5" />
              <span className="font-bold text-sm">未检测到异常体征</span>
            </div>
          </div>
        </section>

        {/* Actions */}
        <section className="bg-surface-container-highest p-8 rounded-xl flex flex-col items-center text-center gap-6 shadow-sm">
          <div className="bg-white p-4 rounded-2xl shadow-md">
            <QrCode className="w-16 h-16 text-on-surface-variant" />
          </div>
          <div className="space-y-2">
            <h4 className="text-xl font-bold">旅行与验证</h4>
            <p className="text-on-surface-variant text-sm max-w-xs">轻松与诊所、航空公司或寄养中心共享 Luna 的官方记录。</p>
          </div>
          <div className="flex flex-col w-full gap-3">
            <button className="bg-primary text-on-primary w-full py-4 rounded-full font-bold flex items-center justify-center gap-2 hover:opacity-90 active:scale-95 transition-all">
              <QrCode className="w-4 h-4" /> 生成二维码
            </button>
            <button className="bg-white text-on-primary-container w-full py-4 rounded-full font-bold flex items-center justify-center gap-2 border border-outline-variant hover:bg-orange-50 active:scale-95 transition-all">
              <FileText className="w-4 h-4" /> 导出 PDF 副本
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}
