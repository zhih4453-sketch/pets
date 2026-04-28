import { motion } from 'motion/react';
import { Camera, Heart, PawPrint } from 'lucide-react';

export default function SplashScreen({ onComplete }: { onComplete: () => void }) {
  return (
    <motion.main 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="relative h-screen w-screen flex flex-col items-center justify-center p-8 overflow-hidden bg-background"
      onClick={onComplete}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,174,129,0.15),transparent_70%)] pointer-events-none" />
      
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="relative z-10 flex flex-col items-center space-y-12"
      >
        <div className="relative w-72 h-72 flex items-center justify-center">
          <div className="absolute inset-0 bg-surface-container-low/40 rounded-xl blur-3xl" />
          <div className="relative bg-surface-container-lowest rounded-xl p-8 soft-shadow hover:scale-105 transition-transform duration-700 ease-out">
            <div className="bg-primary-container p-6 rounded-lg">
              <PawPrint className="w-24 h-24 text-on-primary-container" />
            </div>
          </div>
          
          <motion.div 
            animate={{ scale: [1, 1.2, 1] }} 
            transition={{ repeat: Infinity, duration: 2 }}
            className="absolute -bottom-6 -right-6 bg-primary-container text-on-primary-container p-5 rounded-full shadow-lg"
          >
            <Heart className="w-8 h-8 fill-current" />
          </motion.div>
        </div>

        <div className="flex flex-col items-center text-center space-y-4">
          <h1 className="text-5xl font-extrabold tracking-tight text-on-surface">
            <span className="text-primary italic font-black">宠伴</span>
            <span className="font-headline font-extrabold ml-2">Pet Sanctuary</span>
          </h1>
          <p className="text-on-surface-variant font-medium tracking-wide max-w-xs">
            Building a radiant sanctuary for your most cherished companions
          </p>
        </div>
      </motion.div>

      <div className="absolute bottom-16 flex flex-col items-center space-y-4">
        <div className="w-12 h-1 bg-surface-container-high rounded-full overflow-hidden">
          <motion.div 
            initial={{ x: '-100%' }}
            animate={{ x: '200%' }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}
            className="w-1/3 h-full bg-primary rounded-full transition-transform"
          />
        </div>
        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-outline/40">HEALING VIBES LOADING...</span>
      </div>
    </motion.main>
  );
}
