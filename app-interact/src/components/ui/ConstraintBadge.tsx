import { AlertOctagon, AlertTriangle } from 'lucide-react';
import { ConstraintLevel, InteractionResult, Severity } from '../../types';

interface ConstraintBadgeProps {
  interaction: InteractionResult;
}

const CONSTRAINT_COLORS: Record<ConstraintLevel, string> = {
  [ConstraintLevel.CI]: 'bg-red-600 text-white shadow-lg shadow-red-500/40 animate-pulse',
  [ConstraintLevel.ASDEC]: 'bg-orange-600 text-white shadow-lg shadow-orange-500/20',
  [ConstraintLevel.PE]: 'bg-amber-400 text-slate-900',
  [ConstraintLevel.APEC]: 'bg-blue-100 text-blue-800 font-bold',
};

export function ConstraintBadge({ interaction }: ConstraintBadgeProps) {
  if (interaction.constraintLevel) {
    const level = interaction.constraintLevel;
    return (
      <span
        className={`text-[10px] font-black uppercase px-2.5 py-1 rounded shadow-sm flex items-center gap-1.5 ${CONSTRAINT_COLORS[level]}`}
      >
        {(level === ConstraintLevel.CI || level === ConstraintLevel.ASDEC) && (
          <AlertOctagon className="w-3 h-3" />
        )}
        {level}
      </span>
    );
  }

  return (
    <span
      className={`text-[10px] font-black uppercase px-2.5 py-1 rounded border shadow-sm flex items-center gap-1.5 ${
        interaction.severity === Severity.HIGH
          ? 'border-red-200 bg-red-50 text-red-600'
          : 'border-orange-200 bg-orange-50 text-orange-600'
      }`}
    >
      {interaction.severity === Severity.HIGH && <AlertTriangle className="w-3 h-3" />}
      NIVEAU: {interaction.severity}
    </span>
  );
}
