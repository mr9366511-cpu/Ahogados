import React from 'react';
import { RotateCcw, Play, ArrowRight, Home, Trophy, AlertTriangle } from 'lucide-react';
import {
  DIFFICULTY_LABEL_MAP,
  SUBJECT_LABEL_MAP,
  WordEntry,
  getDifficultyForRound,
} from '../data/wordBank';

interface GameModalProps {
  mode: 'PAUSED' | 'VICTORY' | 'GAME_OVER';
  entry: WordEntry;
  round: number;
  score: number;
  roundPoints: number;
  errors: number;
  maxErrors: number;
  waterLevel: number;
  lossReason: 'errors' | 'water' | null;
  onResume: () => void;
  onNextRound: () => void;
  onReturnMenu: () => void;
}

export const GameModals: React.FC<GameModalProps> = ({
  mode,
  entry,
  round,
  score,
  roundPoints,
  errors,
  maxErrors,
  waterLevel,
  lossReason,
  onResume,
  onNextRound,
  onReturnMenu,
}) => {
  const subjectLabel = SUBJECT_LABEL_MAP[entry.subject];
  const nextDifficultyLabel = DIFFICULTY_LABEL_MAP[getDifficultyForRound(round + 1)];

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center p-4 bg-slate-950/75"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div className="w-full max-w-md rounded-2xl bg-[#0F2133] border border-slate-700/80 shadow-2xl p-6 sm:p-7 space-y-5">
        {mode === 'PAUSED' && (
          <>
            <div className="space-y-1.5">
              <p className="text-xs font-medium text-sky-400">
                Ronda {round} · {subjectLabel}
              </p>
              <h2
                id="modal-title"
                className="font-display text-2xl font-bold text-white"
              >
                Juego en pausa
              </h2>
              <p className="text-sm text-slate-300">
                El nivel del agua está detenido hasta que continúes.
              </p>
            </div>

            <div className="flex items-center justify-between py-3 px-4 rounded-xl bg-slate-900/70 border border-slate-800 text-sm">
              <span className="text-slate-300">
                Puntos: <strong className="font-mono-num text-amber-300">{score}</strong>
              </span>
              <span className="text-slate-300">
                Errores: <strong className="font-mono-num text-white">{errors}/{maxErrors}</strong>
              </span>
              <span className="text-slate-300">
                Agua: <strong className="font-mono-num text-sky-300">{waterLevel}%</strong>
              </span>
            </div>

            <div className="flex flex-col gap-2.5">
              <button
                type="button"
                onClick={onResume}
                className="w-full min-h-[48px] px-5 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-display font-bold text-base inline-flex items-center justify-center gap-2 transition-colors cursor-pointer touch-manipulation"
              >
                <Play className="w-4 h-4 fill-slate-950" aria-hidden="true" />
                <span>Continuar</span>
              </button>
              <button
                type="button"
                onClick={onReturnMenu}
                className="w-full min-h-[46px] px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer touch-manipulation"
              >
                <Home className="w-4 h-4" aria-hidden="true" />
                <span>Volver al menú principal</span>
              </button>
            </div>
          </>
        )}

        {mode === 'VICTORY' && (
          <>
            <div className="flex items-start gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-emerald-500/15 border border-emerald-400/40 flex items-center justify-center shrink-0">
                <Trophy className="w-6 h-6 text-emerald-400" aria-hidden="true" />
              </div>
              <div className="space-y-1">
                <p className="text-xs font-medium text-emerald-400">
                  Ronda {round} superada · {subjectLabel}
                </p>
                <h2
                  id="modal-title"
                  className="font-display text-2xl font-bold text-white"
                >
                  ¡Tanque drenado!
                </h2>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-900/75 border border-slate-800 space-y-1.5">
              <p className="font-display font-bold text-lg text-emerald-300 tracking-wide">
                {entry.word}
              </p>
              <p className="text-sm text-slate-300 leading-snug">
                {entry.hint}
              </p>
            </div>

            <div className="flex items-center justify-between text-sm text-slate-300 px-1">
              <span>
                +{roundPoints} pts · Total:{' '}
                <strong className="font-mono-num text-amber-300">{score}</strong>
              </span>
              <span className="text-xs text-slate-400">
                Siguiente: {nextDifficultyLabel}
              </span>
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5">
              <button
                type="button"
                onClick={onNextRound}
                className="flex-1 min-h-[48px] px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-display font-bold text-base inline-flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap touch-manipulation"
              >
                <span>Siguiente ronda</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onReturnMenu}
                className="min-h-[48px] px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap touch-manipulation"
              >
                <Home className="w-4 h-4" aria-hidden="true" />
                <span>Menú</span>
              </button>
            </div>
          </>
        )}

        {mode === 'GAME_OVER' && (
          <>
            <div className="flex items-start gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-rose-500/15 border border-rose-400/40 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-6 h-6 text-rose-400" aria-hidden="true" />
              </div>
              <div className="space-y-1">
                <p className="text-xs font-medium text-rose-400">
                  Ronda {round} ·{' '}
                  {lossReason === 'errors'
                    ? 'Límite de 10 errores alcanzado'
                    : 'El agua rebasó el límite'}
                </p>
                <h2
                  id="modal-title"
                  className="font-display text-2xl font-bold text-white"
                >
                  Game Over - ¡Te has ahogado!
                </h2>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-900/80 border border-rose-900/50 space-y-1.5">
              <p className="text-xs font-medium text-slate-400">
                La respuesta correcta era:
              </p>
              <p className="font-display font-bold text-xl text-white tracking-wide">
                {entry.word}
              </p>
              <p className="text-sm text-slate-300 leading-snug pt-0.5">
                {entry.hint}
              </p>
            </div>

            <div className="flex items-center justify-between text-sm text-slate-300 px-1">
              <span>
                Rondas superadas:{' '}
                <strong className="font-mono-num text-white">{Math.max(0, round - 1)}</strong>
              </span>
              <span>
                Puntaje final:{' '}
                <strong className="font-mono-num text-amber-300">{score}</strong>
              </span>
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5">
              <button
                type="button"
                onClick={onReturnMenu}
                className="flex-1 min-h-[48px] px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-display font-bold text-base inline-flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap touch-manipulation"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Volver al menú</span>
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
