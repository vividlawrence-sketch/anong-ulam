import type { ReactNode } from 'react';

type BadgeTone = 'mango' | 'leaf' | 'tomato' | 'ink' | 'cream';

const toneClasses: Record<BadgeTone, string> = {
  mango: 'bg-mango/15 text-mango-dark',
  leaf: 'bg-leaf/15 text-leaf-dark',
  tomato: 'bg-tomato/10 text-tomato-dark',
  ink: 'bg-ink/8 text-ink',
  cream: 'bg-cream-dark text-adobo',
};

export function Badge({ children, tone = 'ink', className = '' }: { children: ReactNode; tone?: BadgeTone; className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold whitespace-nowrap ${toneClasses[tone]} ${className}`}
    >
      {children}
    </span>
  );
}

export function difficultyTone(difficulty: string): BadgeTone {
  if (difficulty === 'Easy') return 'leaf';
  if (difficulty === 'Medium') return 'mango';
  return 'tomato';
}
