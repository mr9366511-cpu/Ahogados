import React from 'react';
import { normalizeSpanishChar } from '../data/wordBank';

interface WordDisplayProps {
  word: string;
  guessedLetters: Set<string>;
  revealAll: boolean;
}

export const WordDisplay: React.FC<WordDisplayProps> = ({
  word,
  guessedLetters,
  revealAll,
}) => {
  const words = word.split(' ');
  const longestWordLength = Math.max(...words.map((w) => w.length), 1);
  const totalChars = word.replace(/\s+/g, '').length;

  const isUltraLong = longestWordLength >= 14;
  const isCompact = !isUltraLong && (longestWordLength >= 10 || totalChars >= 16);

  const tileSizeClasses = isUltraLong
    ? 'w-[19px] h-8 sm:w-9 sm:h-11 text-xs sm:text-xl'
    : isCompact
      ? 'w-7 h-9 sm:w-9 sm:h-11 text-base sm:text-xl'
      : 'w-8 h-10 sm:w-11 sm:h-12 text-lg sm:text-2xl';

  const charGapClasses = isUltraLong ? 'gap-[2px] sm:gap-1.5' : 'gap-1 sm:gap-1.5';

  return (
    <div
      className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 sm:gap-x-7 sm:gap-y-2.5 px-1.5 py-1 max-w-full"
      aria-label="Palabra a adivinar"
    >
      {words.map((segment, wIdx) => (
        <div
          key={`${wIdx}-${segment}`}
          className={`flex flex-nowrap items-center ${charGapClasses}`}
        >
          {Array.from(segment).map((char, cIdx) => {
            const norm = normalizeSpanishChar(char);
            const isGuessed = guessedLetters.has(norm);
            const isMissed = revealAll && !isGuessed;
            const visible = isGuessed || revealAll;

            return (
              <div
                key={`${wIdx}-${cIdx}`}
                className={`${tileSizeClasses} flex items-center justify-center rounded-lg border-b-2 font-display font-bold tracking-wide transition-colors duration-150 select-none ${
                  isGuessed
                    ? 'bg-slate-800/90 border-sky-400 text-white shadow-inner'
                    : isMissed
                      ? 'bg-rose-950/60 border-rose-400/80 text-rose-300'
                      : 'bg-slate-900/70 border-slate-500/70 text-transparent'
                }`}
              >
                {visible ? (
                  <span
                    className={
                      isGuessed ? 'animate-letter-pop inline-block' : 'inline-block'
                    }
                  >
                    {char}
                  </span>
                ) : (
                  <span
                    aria-hidden="true"
                    className="w-2 h-0.5 bg-slate-600/60 rounded-full"
                  />
                )}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
};
