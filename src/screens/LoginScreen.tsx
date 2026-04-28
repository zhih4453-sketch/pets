import { motion } from 'motion/react';
import { Mail, Lock, Eye, ArrowRight, PersonStanding } from 'lucide-react';
import { ScreenID } from '../types';

export default function LoginScreen({ onNavigate }: { onNavigate: (s: ScreenID) => void }) {
  return (
    <motion.main 
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-surface text-on-surface min-h-screen flex flex-col items-center justify-between py-12 px-6"
    >
      <header className="w-full max-w-md text-center space-y-4">
        <div className="inline-flex items-center justify-center p-6 rounded-xl bg-primary-container/20 mb-6 animate-soft-float">
          <ArrowRight className="w-12 h-12 text-primary -rotate-90" />
        </div>
        <h1 className="text-4xl font-extrabold tracking-tight text-on-surface leading-tight">
          欢迎来到宠伴
        </h1>
        <p className="text-on-surface-variant font-medium">
          您的宠物专属温暖避风港
        </p>
      </header>

      <div className="w-full max-w-md bg-surface-container-lowest rounded-xl p-10 shadow-xl border border-outline-variant/10 relative overflow-hidden">
        <form className="space-y-6 relative z-10" onSubmit={(e) => { e.preventDefault(); onNavigate('home'); }}>
          <div className="space-y-2">
            <label className="text-sm font-semibold text-on-surface-variant ml-4">账号</label>
            <div className="relative flex items-center">
              <Mail className="absolute left-5 w-5 h-5 text-on-surface-variant" />
              <input 
                className="w-full pl-14 pr-6 py-5 bg-surface-container-high border-none rounded-full text-on-surface placeholder:text-outline focus:ring-2 focus:ring-primary/20 transition-all outline-none" 
                placeholder="手机号或邮箱" 
                type="text" 
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-on-surface-variant ml-4">密码</label>
            <div className="relative flex items-center">
              <Lock className="absolute left-5 w-5 h-5 text-on-surface-variant" />
              <input 
                className="w-full pl-14 pr-14 py-5 bg-surface-container-high border-none rounded-full text-on-surface placeholder:text-outline focus:ring-2 focus:ring-primary/20 transition-all outline-none" 
                placeholder="请输入您的密码" 
                type="password" 
              />
              <button className="absolute right-5 text-on-surface-variant hover:text-primary transition-colors">
                <Eye className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="flex justify-end">
            <button type="button" className="text-sm font-semibold text-secondary hover:text-primary transition-colors">忘记密码？</button>
          </div>

          <button 
            type="submit"
            className="w-full py-5 bg-primary text-on-primary font-bold text-lg rounded-full shadow-lg hover:opacity-90 active:scale-[0.98] transition-all flex items-center justify-center gap-2 group"
          >
            登录
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </form>
      </div>

      <footer className="w-full max-w-md text-center space-y-8 mt-8">
        <button 
          onClick={() => onNavigate('registration')}
          className="text-on-surface-variant font-medium text-base hover:text-primary transition-colors"
        >
          还没有账号？ <span className="text-primary font-bold">注册账号</span>
        </button>
        
        <div className="text-[11px] text-outline px-12 leading-relaxed">
          登录即代表您同意 <span className="underline">服务协议</span> 与 <span className="underline">隐私政策</span>
        </div>
      </footer>
    </motion.main>
  );
}
