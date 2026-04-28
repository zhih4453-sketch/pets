import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { MapPin, User, Plus, X, Weight, Droplets, Utensils, Smile, ChevronRight, Activity, Trash2, CheckCircle } from 'lucide-react';
import { ScreenID } from '../types';
import { BottomNav } from '../components/Navigation';

interface Record {
  id: string;
  type: 'weight' | 'water' | 'diet' | 'mood';
  value: string;
  unit: string;
  saved: boolean;
}

export default function DailyRecordScreen({ onNavigate }: { onNavigate: (s: ScreenID) => void }) {
  const [showSheet, setShowSheet] = useState(false);
  const [records, setRecords] = useState<Record[]>([
    { id: '1', type: 'weight', value: '4.2', unit: 'kg', saved: false },
    { id: '2', type: 'water', value: '250', unit: 'ml', saved: true }
  ]);

  const addRecord = (type: Record['type']) => {
    const newRecord: Record = {
      id: Math.random().toString(),
      type,
      value: type === 'weight' ? '0.0' : type === 'water' ? '0' : '',
      unit: type === 'weight' ? 'kg' : type === 'water' ? 'ml' : '',
      saved: false
    };
    setRecords([newRecord, ...records]);
    setShowSheet(false);
  };

  const removeRecord = (id: string) => {
    setRecords(records.filter(r => r.id !== id));
  };

  const saveRecord = (id: string) => {
    setRecords(records.map(r => r.id === id ? { ...r, saved: true } : r));
  };

  return (
    <div className="min-h-screen bg-background pb-40 overflow-x-hidden">
      <header className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-8 py-4 glass-panel rounded-b-[2rem] shadow-sm">
        <div className="flex items-center gap-3 font-headline">
          <MapPin className="text-primary w-5 h-5" />
          <h1 className="text-xl font-extrabold text-orange-700 tracking-tight">Pet Sanctuary</h1>
        </div>
        <div className="w-10 h-10 rounded-full border-2 border-primary-container bg-primary/10 overflow-hidden">
          <User className="w-full h-full p-2 text-primary" />
        </div>
      </header>

      <main className="pt-28 px-6 max-w-lg mx-auto">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-4xl font-extrabold tracking-tight text-on-surface mb-1">每日记录</h2>
            <p className="text-on-surface-variant font-medium">记录宠物的各项生命体征</p>
          </div>
          <button 
            onClick={() => setShowSheet(true)}
            className="bg-primary text-on-primary w-14 h-14 rounded-2xl flex items-center justify-center shadow-xl shadow-primary/30 active:scale-90 transition-all"
          >
            <Plus className="w-8 h-8 stroke-[3]" />
          </button>
        </div>

        <div className="space-y-6">
          <AnimatePresence mode="popLayout">
            {records.map((record) => (
              <motion.div
                key={record.id}
                layout
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                className={`relative bg-surface-container-lowest rounded-xl p-8 shadow-sm border border-outline-variant/10 flex flex-col items-center transition-all ${record.saved ? 'bg-primary/5 border-primary/20' : ''}`}
              >
                {!record.saved && (
                  <button onClick={() => removeRecord(record.id)} className="absolute top-4 right-4 p-2 text-outline hover:text-error transition-colors">
                    <X className="w-5 h-5" />
                  </button>
                )}

                <div className={`p-5 rounded-full mb-4 ${record.type === 'weight' ? 'bg-orange-50 text-primary' : record.type === 'water' ? 'bg-blue-50 text-blue-500' : 'bg-indigo-50 text-indigo-500'}`}>
                  {record.type === 'weight' && <Weight className="w-8 h-8" />}
                  {record.type === 'water' && <Droplets className="w-8 h-8" />}
                  {record.type === 'mood' && <Smile className="w-8 h-8" />}
                </div>

                <h3 className="text-xl font-bold mb-1">
                  {record.type === 'weight' ? '体重' : record.type === 'water' ? '饮水量' : '情绪'}
                </h3>
                <p className="text-on-surface-variant text-sm mb-6 opacity-60">
                  {record.type === 'weight' ? '当前的体重 (公斤)' : record.type === 'water' ? '今日饮水总量 (ml)' : '宠物现在的感觉如何？'}
                </p>

                <div className="w-full max-w-[200px] mb-8">
                  {record.type === 'mood' ? (
                    <div className="flex justify-around py-4">
                      {['😢', '😐', '😊', '🤩'].map(emoji => (
                        <button key={emoji} className={`text-4xl transition-transform hover:scale-125 ${record.saved ? 'pointer-events-none grayscale opacity-50' : ''}`}>{emoji}</button>
                      ))}
                    </div>
                  ) : (
                    <div className="flex items-center gap-4">
                      <input 
                        readOnly={record.saved}
                        type="text" 
                        value={record.value} 
                        className={`w-full bg-surface-container-high border-none rounded-full px-6 py-4 text-center text-3xl font-black focus:ring-2 focus:ring-primary/20 transition-all ${record.saved ? 'bg-transparent text-primary' : 'text-on-surface'}`}
                      />
                      <span className="text-xs font-bold text-outline uppercase">{record.unit}</span>
                    </div>
                  )}
                </div>

                {!record.saved ? (
                  <button 
                    onClick={() => saveRecord(record.id)}
                    className="w-full bg-primary text-on-primary font-bold py-4 rounded-full shadow-lg shadow-primary/20 active:scale-95 transition-all"
                  >
                    保存记录
                  </button>
                ) : (
                  <div className="flex items-center gap-2 text-primary font-black uppercase tracking-widest text-xs">
                    <CheckCircle className="w-4 h-4" />
                    已确认保存
                  </div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </main>

      {/* Bottom Sheet */}
      <AnimatePresence>
        {showSheet && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowSheet(false)}
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100]"
            />
            <motion.div 
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="fixed bottom-0 left-0 right-0 z-[101] bg-white rounded-t-[3rem] p-10 shadow-2xl"
            >
              <div className="w-12 h-1.5 bg-outline-variant/30 rounded-full mx-auto mb-10" />
              <h3 className="text-2xl font-black text-on-surface mb-8 text-center tracking-tight uppercase">选择记录内容</h3>
              <div className="grid grid-cols-3 gap-y-12 gap-x-8 max-w-md mx-auto">
                {[
                  { id: 'weight', label: '体重', icon: Weight, color: 'bg-orange-50 text-primary' },
                  { id: 'water', label: '饮水', icon: Droplets, color: 'bg-blue-50 text-blue-500' },
                  { id: 'diet', label: '饮食', icon: Utensils, color: 'bg-green-50 text-green-500' },
                  { id: 'mood', label: '情绪', icon: Smile, color: 'bg-indigo-50 text-indigo-500' },
                  { id: 'check', label: '异常', icon: Activity, color: 'bg-red-50 text-red-500' },
                  { id: 'more', label: '更多', icon: Plus, color: 'bg-surface-container-high' },
                ].map((item) => (
                  <button 
                    key={item.id} 
                    onClick={() => addRecord(item.id as any)}
                    className="flex flex-col items-center group gap-3"
                  >
                    <div className={`w-20 h-20 rounded-[2rem] ${item.color} flex items-center justify-center group-active:scale-90 transition-all shadow-sm border border-black/5`}>
                      <item.icon className="w-8 h-8" />
                    </div>
                    <span className="text-xs font-black text-on-surface-variant uppercase tracking-widest">{item.label}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <BottomNav current="daily-record" onNavigate={onNavigate} />
    </div>
  );
}
