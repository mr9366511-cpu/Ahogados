import React from 'react';
import { Check, X } from 'lucide-react';
import { KEYBOARD_ROWS } from '../data/wordBank';

interface KeyboardProps {
  guessedLetters: Set<string>;
  targetLetters: Set<string>;
  disabled: boolean;
  onGuess: (letter: string) => void;
}

export const Keyboard: React.FC<KeyboardProps> = ({
  guessedLetters,
  targetLetters,
  disabled,
  onGuess,
}) => {
  return (
    <div
      className="w-full max-w-2xl mx-auto flex flex-col gap-1.5 sm:gap-2 select-none px-0.5"
      role="group"
      aria-label="Teclado en pantalla"
    >
      {KEYBOARD_ROWS.map((row, rIdx) => (
        <div
          key={rIdx}
          className="flex items-center justify-center gap-1.5 sm:gap-2"
        >
          {row.map((letter) => {
            const wasGuessed = guessedLetters.has(letter);
            const isCorrect = wasGuessed && targetLetters.has(letter);
            const isWrong = wasGuessed && !targetLetters.has(letter);
            const isKeyDisabled = disabled || wasGuessed;

            let stateClass =
              'bg-slate-800/95 hover:bg-slate-700 active:translate-y-0.5 active:bg-slate-600 text-slate-50 border-slate-600/85 border-b-[3px] shadow-sm cursor-pointer';
            if (isCorrect) {
              stateClass =
                'bg-emerald-600 text-white border-emerald-400/90 border-b-[3px] cursor-default shadow-emerald-950/40';
            } else if (isWrong) {
              stateClass =
                'bg-rose-950/80 text-rose-300/75 border-rose-700/70 border cursor-default opacity-75';
            } else if (disabled) {
              stateClass =
                'bg-slate-800/60 text-slate-400 border-slate-700/60 border cursor-default';
            }

            return (
              <button
                key={letter}
                type="button"
                disabled={isKeyDisabled}
                onClick={() => onGuess(letter)}
                aria-label={
                  isCorrect
                    ? `Letra ${letter}, correcta`
                    : isWrong
                      ? `Letra ${letter}, incorrecta`
                      : `Elegir letra ${letter}`
                }
                className={`relative min-h-[48px] h-12 sm:h-14 flex-1 max-w-[50px] sm:max-w-[58px] rounded-xl font-display font-bold text-lg sm:text-xl flex items-center justify-center transition-all duration-150 touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 ${stateClass}`}
              >
                <span className={isWrong ? 'line-through decoration-rose-400/85' : ''}>
                  {letter}
                </span>
                {isCorrect && (
                  <Check
                    className="w-3 h-3 text-emerald-100 absolute top-1 right-1"
                    strokeWidth={3}
                    aria-hidden="true"
                  />
                )}
                {isWrong && (
                  <X
                    className="w-3 h-3 text-rose-400/90 absolute top-1 right-1"
                    strokeWidth={2.8}
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
};
