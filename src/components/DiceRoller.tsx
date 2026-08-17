import { useEffect, useState } from 'react';
import { IconDiceFace } from './icons';

const FACES: (1 | 2 | 3 | 4 | 5 | 6)[] = [1, 2, 3, 4, 5, 6];

export function DiceRoller({ label = 'Naglalaro ang swerte…' }: { label?: string }) {
  const [face, setFace] = useState<1 | 2 | 3 | 4 | 5 | 6>(1);

  useEffect(() => {
    const interval = setInterval(() => {
      setFace((prev) => {
        const next = FACES[Math.floor(Math.random() * FACES.length)];
        return next === prev ? FACES[(FACES.indexOf(prev) + 1) % FACES.length] : next;
      });
    }, 130);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="animate-pop-in flex flex-col items-center gap-4 py-14">
      <div className="animate-dice-bounce">
        <div className="animate-dice-tumble rounded-3xl bg-gradient-to-br from-tomato to-tomato-dark p-5 text-white shadow-lg shadow-tomato/30">
          <IconDiceFace value={face} size={64} strokeWidth={1.6} />
        </div>
      </div>
      <p className="font-display text-lg font-700 text-ink-soft">{label}</p>
    </div>
  );
}
