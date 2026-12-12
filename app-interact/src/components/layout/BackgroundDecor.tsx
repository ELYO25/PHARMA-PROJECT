import { motion } from 'motion/react';
import { Database, ShieldCheck } from 'lucide-react';

interface BackgroundDecorProps {
  isOnline: boolean;
}

export function BackgroundDecor({ isOnline }: BackgroundDecorProps) {
  return (
    <>
      {/* Dynamic Background Elements */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, -50, 0],
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
          className="absolute -top-24 -left-24 w-96 h-96 bg-blue-400/5 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, -80, 0],
            y: [0, 120, 0],
            scale: [1, 1.3, 1],
            rotate: [0, -45, 0],
          }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          className="absolute top-1/2 -right-24 w-[30rem] h-[30rem] bg-indigo-400/5 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, 40, 0],
            y: [0, -80, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
          className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-emerald-400/5 rounded-full blur-3xl"
        />
      </div>

      {/* Background Watermark */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.02] flex items-center justify-center z-0">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 2 }}
          transition={{ duration: 2, ease: 'easeOut' }}
          className="rotate-12"
        >
          <ShieldCheck className="w-96 h-96 text-blue-900" />
        </motion.div>
      </div>

      {/* Offline Notice - Native App Feel */}
      {!isOnline && (
        <div className="bg-blue-600 px-4 py-1.5 flex items-center justify-center gap-2 text-white text-[9px] font-bold uppercase tracking-widest sticky top-0 z-50">
          <Database className="w-3 h-3 animate-pulse" />
          <span>HORS LIGNE — CONSULTATION DU CACHE LOCAL</span>
        </div>
      )}
    </>
  );
}
