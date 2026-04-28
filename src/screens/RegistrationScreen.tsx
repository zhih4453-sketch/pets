import { motion } from 'motion/react';
import { User, Phone, Lock, Eye, ArrowRight } from 'lucide-react';
import { ScreenID } from '../types';

export default function RegistrationScreen({ onNavigate }: { onNavigate: (s: ScreenID) => void }) {
  return (
    <motion.main 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="bg-surface min-h-screen flex items-center justify-center p-6"
    >
      <div className="w-full max-w-md">
        <div className="flex flex-col items-center mb-12 relative">
          <div className="w-20 h-20 bg-primary-container rounded-xl flex items-center justify-center mb-6 shadow-sm">
            <User className="w-10 h-10 text-on-primary-container" />
          </div>
          <h1 className="text-3xl font-extrabold text-on-surface tracking-tight mb-2">加入 Sanctuary</h1>
          <p className="text-on-surface-variant text-center px-8">开启您与宠物之间的温馨互动之旅</p>
        </div>

        <div className="bg-surface-container-lowest rounded-xl p-8 shadow-xl relative overflow-hidden border border-outline-variant/10">
          <form className="space-y-6 relative z-10" onSubmit={(e) => { e.preventDefault(); onNavigate('profile-entry'); }}>
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-on-surface-variant ml-4">用户名</label>
              <div className="group relative">
                <User className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-on-surface-variant group-focus-within:text-primary transition-colors" />
                <input className="w-full bg-surface-container-high border-none rounded-full py-4 pl-14 pr-6 text-on-surface focus:ring-2 focus:ring-primary/20 transition-all outline-none" placeholder="您的称呼" type="text" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-semibold text-on-surface-variant ml-4">手机号码</label>
              <div className="group relative">
                <Phone className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-on-surface-variant group-focus-within:text-primary transition-colors" />
                <input className="w-full bg-surface-container-high border-none rounded-full py-4 pl-14 pr-6 text-on-surface focus:ring-2 focus:ring-primary/20 transition-all outline-none" placeholder="138 **** ****" type="tel" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-semibold text-on-surface-variant ml-4">密码</label>
              <div className="group relative">
                <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-on-surface-variant group-focus-within:text-primary transition-colors" />
                <input className="w-full bg-surface-container-high border-none rounded-full py-4 pl-14 pr-14 text-on-surface focus:ring-2 focus:ring-primary/20 transition-all outline-none" placeholder="设置登录密码" type="password" />
                <button type="button" className="absolute right-5 top-1/2 -translate-y-1/2 text-outline-variant hover:text-on-surface transition-colors">
                  <Eye className="w-5 h-5" />
                </button>
              </div>
            </div>

            <button type="submit" className="w-full bg-primary text-on-primary font-bold py-5 rounded-full shadow-lg hover:opacity-90 active:scale-95 transition-all duration-300 flex items-center justify-center gap-2">
              <span>注册并创建宠物</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </form>

          <div className="mt-10 text-center">
            <p className="text-sm text-on-surface-variant">
              已有账号? 
              <button 
                onClick={() => onNavigate('login')}
                className="text-primary font-bold hover:underline ml-1"
              >
                立即登录
              </button>
            </p>
          </div>
        </div>

        <div className="mt-8 text-center px-4">
          <p className="text-[12px] text-on-surface-variant leading-relaxed">
            注册即表示您同意我们的 <span className="underline">服务条款</span> 和 <span className="underline">隐私政策</span>
          </p>
        </div>
      </div>
    </motion.main>
  );
}
