import { motion } from 'motion/react';
import { Database } from 'lucide-react';
import { Drug } from '../../types';

const EXPLORER_CLASSES = [
  'DIURÉTIQUES',
  'IEC',
  'SARTANS',
  'STATINES',
  'ANTICOAGULANTS',
  'BÊTA-BLOQUANTS',
  'ANTIDÉPRESSEURS',
  'IMAO',
  'AINS',
];

interface CategoryExplorerProps {
  onSelectCategory: (drug: Drug) => void;
}

export function CategoryExplorer({ onSelectCategory }: CategoryExplorerProps) {
  return (
    <div className="page-reveal page-reveal-delayed space-y-6">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex items-center gap-2 px-2"
      >
        <Database className="w-4 h-4 text-slate-400" />
        <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
          Explorer par classe thérapeutique
        </h4>
      </motion.div>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {EXPLORER_CLASSES.map((cls, idx) => (
          <motion.button
            key={cls}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
            onClick={() =>
              onSelectCategory({
                id: `exp-${cls}`,
                name: cls,
                classes: [cls],
                interactions: [],
                entityType: 'category',
              } as any)
            }
            className="glass-card interactive-card bg-white p-4 rounded-3xl border border-slate-100 shadow-sm hover:border-blue-400 hover:shadow-md transition-all text-left group relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-12 h-12 bg-blue-50 -mr-6 -mt-6 rounded-full group-hover:scale-150 transition-transform opacity-50" />
            <h5 className="text-[10px] font-black uppercase tracking-widest text-slate-400 group-hover:text-blue-500 mb-1 relative z-10">
              Classe
            </h5>
            <p className="text-xs font-bold text-slate-700 relative z-10">{cls}</p>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
