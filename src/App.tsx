import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Pause,
  Volume2,
  VolumeX,
  Lightbulb,
  Droplets,
} from 'lucide-react';
import {
  DIFFICULTY_LABEL_MAP,
  SUBJECT_LABEL_MAP,
  SubjectFilter,
  WordEntry,
  getDifficultyForRound,
  getFillDurationForDifficulty,
  getUniqueTargetLetters,
  normalizeSpanishChar,
  pickWordEntryForRound,
} from './data/wordBank';
import { soundEngine } from './audio/soundEngine';
import { WaterTank, TankGameState } from './components/WaterTank';
import { WordDisplay } from './components/WordDisplay';
import { Keyboard } from './components/Keyboard';
import { TitleScreen } from './components/TitleScreen';
import { GameModals } from './components/GameModals';

const MAX_ERRORS = 10;
const MAX_HINTS_PER_ROUND = 2;
const ERROR_WATER_PENALTY = 8;
const HINT_WATER_PENALTY = 10;

export default function App() {
  const [gameState, setGameState] = useState<TankGameState>('TITLE_MENU');
  const [subjectFilter, setSubjectFilter] = useState<SubjectFilter>('todas');
  const [round, setRound] = useState<number>(1);
  const [score, setScore] = useState<number>(0);
  const [roundPoints, setRoundPoints] = useState<number>(0);
  const [bestScore, setBestScore] = useState<number>(() => {
    try {
      const saved = localStorage.getItem('ahogado_best_score');
      return saved ? parseInt(saved, 10) || 0 : 0;
    } catch {
      return 0;
    }
  });

  const [currentEntry, setCurrentEntry] = useState<WordEntry>(() =>
    pickWordEntryForRound('todas', 1)
  );
  const [guessedLetters, setGuessedLetters] = useState<Set<string>>(
    () => new Set()
  );
  const [errors, setErrors] = useState<number>(0);
  const [hintsUsed, setHintsUsed] = useState<number>(0);
  const [waterPenaltyTotal, setWaterPenaltyTotal] = useState<number>(0);
  const [waterLevel, setWaterLevel] = useState<number>(0);
  const [roundId, setRoundId] = useState<number>(1);
  const [lossReason, setLossReason] = useState<'errors' | 'water' | null>(null);
  const [muted, setMuted] = useState<boolean>(false);
  const [isShaking, setIsShaking] = useState<boolean>(false);
  const [showEndModal, setShowEndModal] = useState<boolean>(false);

  const recentIdsRef = useRef<string[]>([]);
  const modalTimeoutRef = useRef<number | null>(null);
  const shakeTimeoutRef = useRef<number | null>(null);

  const clearModalTimer = useCallback(() => {
    if (modalTimeoutRef.current !== null) {
      window.clearTimeout(modalTimeoutRef.current);
      modalTimeoutRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      clearModalTimer();
      if (shakeTimeoutRef.current !== null) {
        window.clearTimeout(shakeTimeoutRef.current);
      }
      soundEngine.stopMenuMusic();
    };
  }, [clearModalTimer]);

  // Ensure cheerful menu music plays on TITLE_MENU whenever audio is unlocked & unmuted,
  // and stops completely during gameplay.
  useEffect(() => {
    if (gameState === 'TITLE_MENU' && !muted) {
      soundEngine.startMenuMusic();
    } else {
      soundEngine.stopMenuMusic();
    }
  }, [gameState, muted]);

  const handleMenuUserInteract = useCallback(() => {
    if (gameState === 'TITLE_MENU' && !muted) {
      soundEngine.unlock();
      soundEngine.startMenuMusic();
    }
  }, [gameState, muted]);

  const triggerShake = useCallback(() => {
    setIsShaking(false);
    if (shakeTimeoutRef.current !== null) {
      window.clearTimeout(shakeTimeoutRef.current);
    }
    requestAnimationFrame(() => {
      setIsShaking(true);
      shakeTimeoutRef.current = window.setTimeout(() => {
        setIsShaking(false);
      }, 280);
    });
  }, []);

  const targetLetters = useMemo(
    () => new Set(getUniqueTargetLetters(currentEntry.word)),
    [currentEntry.word]
  );

  const startRound = useCallback(
    (targetRound: number, filter: SubjectFilter = subjectFilter) => {
      clearModalTimer();
      soundEngine.stopMenuMusic();
      soundEngine.unlock();

      const next = pickWordEntryForRound(
        filter,
        targetRound,
        recentIdsRef.current
      );
      recentIdsRef.current = [...recentIdsRef.current.slice(-16), next.id];

      setRound(targetRound);
      setCurrentEntry(next);
      setGuessedLetters(new Set());
      setErrors(0);
      setHintsUsed(0);
      setWaterPenaltyTotal(0);
      setWaterLevel(0);
      setLossReason(null);
      setShowEndModal(false);
      setRoundId((prev) => prev + 1);
      setGameState('PLAYING');
    },
    [clearModalTimer, subjectFilter]
  );

  const handleStartNewGame = useCallback(() => {
    setScore(0);
    setRoundPoints(0);
    recentIdsRef.current = [];
    startRound(1, subjectFilter);
  }, [startRound, subjectFilter]);

  const handleReturnMenu = useCallback(() => {
    clearModalTimer();
    setGameState('TITLE_MENU');
    if (!muted) {
      soundEngine.unlock();
      soundEngine.startMenuMusic();
    }
  }, [clearModalTimer, muted]);

  const handleToggleMute = useCallback(() => {
    setMuted((prev) => {
      const next = !prev;
      soundEngine.setMuted(next);
      if (!next) {
        soundEngine.unlock();
        if (gameState === 'TITLE_MENU') {
          soundEngine.startMenuMusic();
        }
      }
      return next;
    });
  }, [gameState]);

  const triggerGameOver = useCallback(
    (reason: 'errors' | 'water') => {
      clearModalTimer();
      setGameState('GAME_OVER');
      setLossReason(reason);
      soundEngine.playDefeat();

      const delay = reason === 'errors' ? 650 : 350;
      modalTimeoutRef.current = window.setTimeout(() => {
        setShowEndModal(true);
      }, delay);
    },
    [clearModalTimer]
  );

  const triggerVictory = useCallback(
    (currentErrors: number, currentWater: number) => {
      clearModalTimer();
      setGameState('VICTORY');

      const diff = getDifficultyForRound(round);
      const basePts = diff === 'facil' ? 100 : diff === 'medio' ? 175 : 250;
      const waterBonus = Math.max(0, 100 - currentWater);
      const earned = Math.max(50, basePts + waterBonus - currentErrors * 5);

      setRoundPoints(earned);
      setScore((prev) => {
        const nextTotal = prev + earned;
        setBestScore((prevBest) => {
          const updatedBest = Math.max(prevBest, nextTotal);
          try {
            localStorage.setItem('ahogado_best_score', String(updatedBest));
          } catch {
            // Ignore storage errors
          }
          return updatedBest;
        });
        return nextTotal;
      });

      soundEngine.playVictory();

      modalTimeoutRef.current = window.setTimeout(() => {
        setShowEndModal(true);
      }, 950);
    },
    [clearModalTimer, round]
  );

  const handleGuess = useCallback(
    (rawLetter: string) => {
      if (gameState !== 'PLAYING') return;

      const letter = normalizeSpanishChar(rawLetter);
      if (!/^[A-ZÑ]$/.test(letter)) return;
      if (guessedLetters.has(letter)) return;

      soundEngine.unlock();

      const nextGuessed = new Set(guessedLetters);
      nextGuessed.add(letter);
      setGuessedLetters(nextGuessed);

      if (targetLetters.has(letter)) {
        soundEngine.playCorrect();

        let allFound = true;
        for (const t of targetLetters) {
          if (!nextGuessed.has(t)) {
            allFound = false;
            break;
          }
        }
        if (allFound) {
          triggerVictory(errors, waterLevel);
        }
      } else {
        const nextErrors = errors + 1;
        setErrors(nextErrors);
        setWaterPenaltyTotal((prev) => prev + ERROR_WATER_PENALTY);
        triggerShake();
        soundEngine.playWrongSplash();

        if (nextErrors >= MAX_ERRORS) {
          triggerGameOver('errors');
        }
      }
    },
    [
      errors,
      gameState,
      guessedLetters,
      targetLetters,
      triggerGameOver,
      triggerShake,
      triggerVictory,
      waterLevel,
    ]
  );

  const handleExtraHint = useCallback(() => {
    if (gameState !== 'PLAYING') return;
    if (hintsUsed >= MAX_HINTS_PER_ROUND) return;

    const remaining: string[] = [];
    for (const letter of targetLetters) {
      if (!guessedLetters.has(letter)) {
        remaining.push(letter);
      }
    }
    if (remaining.length === 0) return;

    soundEngine.unlock();

    const randomLetter =
      remaining[Math.floor(Math.random() * remaining.length)];

    const nextGuessed = new Set(guessedLetters);
    nextGuessed.add(randomLetter);
    setGuessedLetters(nextGuessed);
    setHintsUsed((prev) => prev + 1);
    setWaterPenaltyTotal((prev) => prev + HINT_WATER_PENALTY);
    triggerShake();
    soundEngine.playHintPenalty();

    if (remaining.length === 1) {
      triggerVictory(errors, Math.min(100, waterLevel + HINT_WATER_PENALTY));
    }
  }, [
    errors,
    gameState,
    guessedLetters,
    hintsUsed,
    targetLetters,
    triggerShake,
    triggerVictory,
    waterLevel,
  ]);

  const handleTankOverflow = useCallback(() => {
    if (gameState === 'PLAYING') {
      triggerGameOver('water');
    }
  }, [gameState, triggerGameOver]);

  const handleDangerBubble = useCallback(() => {
    soundEngine.playDangerBubble();
  }, []);

  // Physical keyboard support
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;

      if (gameState === 'TITLE_MENU') {
        handleMenuUserInteract();
        if (e.key === 'Enter') {
          e.preventDefault();
          handleStartNewGame();
        }
        return;
      }

      if (e.key === 'Escape') {
        if (gameState === 'PLAYING') {
          e.preventDefault();
          setGameState('PAUSED');
        } else if (gameState === 'PAUSED') {
          e.preventDefault();
          setGameState('PLAYING');
        }
        return;
      }

      if (gameState === 'VICTORY' && showEndModal) {
        if (e.key === 'Enter') {
          e.preventDefault();
          startRound(round + 1, subjectFilter);
        }
        return;
      }

      if (gameState === 'GAME_OVER' && showEndModal) {
        if (e.key === 'Enter') {
          e.preventDefault();
          handleReturnMenu();
        }
        return;
      }

      if (gameState !== 'PLAYING') return;

      if (e.key.length === 1) {
        const norm = normalizeSpanishChar(e.key);
        if (/^[A-ZÑ]$/.test(norm)) {
          e.preventDefault();
          handleGuess(norm);
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    gameState,
    handleGuess,
    handleMenuUserInteract,
    handleReturnMenu,
    handleStartNewGame,
    round,
    showEndModal,
    startRound,
    subjectFilter,
  ]);

  if (gameState === 'TITLE_MENU') {
    return (
      <TitleScreen
        selectedSubject={subjectFilter}
        onSelectSubject={(subj) => {
          handleMenuUserInteract();
          setSubjectFilter(subj);
        }}
        onStart={handleStartNewGame}
        muted={muted}
        onToggleMute={handleToggleMute}
        bestScore={bestScore}
        onUserInteract={handleMenuUserInteract}
      />
    );
  }

  const subjectLabel = SUBJECT_LABEL_MAP[currentEntry.subject];
  const difficulty = getDifficultyForRound(round);
  const difficultyLabel = DIFFICULTY_LABEL_MAP[difficulty];
  const fillDurationSeconds = getFillDurationForDifficulty(difficulty);
  const hintsLeft = MAX_HINTS_PER_ROUND - hintsUsed;
  const isDanger = waterLevel >= 75;

  let characterStatusLabel = 'Tranquilo';
  if (gameState === 'VICTORY') {
    characterStatusLabel = '¡A salvo! Drenando...';
  } else if (gameState === 'GAME_OVER') {
    characterStatusLabel = '¡El agua superó el límite!';
  } else if (waterLevel >= 76) {
    characterStatusLabel = '¡Aguantando la respiración!';
  } else if (waterLevel >= 41) {
    characterStatusLabel = 'Nervioso · el agua sube';
  }

  return (
    <div className="min-h-dvh lg:h-dvh w-full bg-[#0B1926] text-slate-100 flex flex-col overflow-x-hidden">
      {/* Subtle ambient depth */}
      <div
        className="pointer-events-none fixed inset-0 z-0 opacity-20"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 25%, rgba(14, 165, 233, 0.25), transparent 55%), radial-gradient(circle at 80% 75%, rgba(245, 158, 11, 0.12), transparent 50%)',
        }}
      />

      {/* Compact Mobile-First Top HUD */}
      <header className="relative z-10 w-full max-w-6xl mx-auto px-3 sm:px-6 py-2 sm:py-3 flex items-center justify-between gap-2 border-b border-slate-800/80 shrink-0">
        {/* Left: Round, Subject, Difficulty, Score */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <span className="font-display font-extrabold text-sm sm:text-base text-white whitespace-nowrap">
            Ronda <span className="font-mono-num">{round}</span>
          </span>
          <span className="text-slate-600" aria-hidden="true">
            ·
          </span>
          <span className="text-xs sm:text-sm font-semibold text-sky-300 truncate">
            {subjectLabel}
          </span>
          <span className="hidden md:inline text-slate-600" aria-hidden="true">
            ·
          </span>
          <span className="hidden md:inline text-xs font-medium text-slate-400 whitespace-nowrap">
            {difficultyLabel}
          </span>
          <span className="text-slate-600 hidden sm:inline" aria-hidden="true">
            ·
          </span>
          <span className="text-xs sm:text-sm font-semibold text-amber-300 whitespace-nowrap hidden sm:inline">
            Pts: <span className="font-mono-num">{score}</span>
          </span>
        </div>

        {/* Right: Errors, Tank %, Controls */}
        <div className="flex items-center gap-2.5 sm:gap-4 shrink-0">
          <span
            className={`text-xs sm:text-sm font-semibold whitespace-nowrap ${
              errors >= 8
                ? 'text-rose-400'
                : errors >= 5
                  ? 'text-amber-300'
                  : 'text-slate-200'
            }`}
          >
            Err:{' '}
            <strong className="font-mono-num">
              {errors}/{MAX_ERRORS}
            </strong>
          </span>

          <span
            className={`inline-flex items-center gap-1 text-xs sm:text-sm font-semibold whitespace-nowrap ${
              isDanger ? 'text-rose-400' : 'text-sky-300'
            }`}
          >
            <Droplets className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" aria-hidden="true" />
            <strong className="font-mono-num">{waterLevel}%</strong>
          </span>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleToggleMute}
              aria-label={muted ? 'Activar sonido' : 'Silenciar sonido'}
              className="min-w-[40px] min-h-[40px] rounded-lg bg-slate-800/85 hover:bg-slate-700 border border-slate-700/70 flex items-center justify-center text-slate-200 transition-colors cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
            >
              {muted ? (
                <VolumeX className="w-4 h-4 text-slate-400" aria-hidden="true" />
              ) : (
                <Volume2 className="w-4 h-4 text-sky-400" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                if (gameState === 'PLAYING') setGameState('PAUSED');
              }}
              disabled={gameState !== 'PLAYING'}
              aria-label="Pausar juego"
              className="min-w-[40px] min-h-[40px] sm:px-3 rounded-lg bg-slate-800/85 hover:bg-slate-700 border border-slate-700/70 inline-flex items-center justify-center gap-1.5 text-sm font-medium text-slate-200 transition-colors cursor-pointer disabled:opacity-50 touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
            >
              <Pause className="w-4 h-4" aria-hidden="true" />
              <span className="hidden sm:inline">Pausa</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Mobile-First Playfield: Tank dominates 45-50% of screen height on mobile, large left column on desktop */}
      <main className="relative z-10 flex-1 w-full max-w-6xl mx-auto px-2.5 sm:px-6 py-2 sm:py-4 grid grid-cols-1 lg:grid-cols-[minmax(320px,410px)_1fr] gap-2 sm:gap-4 lg:gap-8 items-center">
        {/* Protagonist Crystal Water Tank (46-50% mobile screen height) */}
        <section
          className={`flex flex-col items-center justify-center w-full ${
            isShaking ? 'animate-tank-shake' : ''
          }`}
        >
          <div className="w-full max-w-[330px] sm:max-w-[380px] lg:max-w-[400px] h-[46dvh] min-h-[260px] max-h-[420px] lg:h-[540px] lg:max-h-[580px]">
            <WaterTank
              gameState={gameState}
              roundId={roundId}
              fillDurationSeconds={fillDurationSeconds}
              waterPenaltyTotal={waterPenaltyTotal}
              forceFullOnLoss={lossReason === 'errors'}
              onLevelTick={setWaterLevel}
              onOverflow={handleTankOverflow}
              onDangerBubble={handleDangerBubble}
            />
          </div>
          <div className="mt-1 flex items-center gap-3 text-xs sm:text-sm font-medium">
            <span
              className={
                waterLevel >= 76 && gameState === 'PLAYING'
                  ? 'text-rose-300'
                  : waterLevel >= 41 && gameState === 'PLAYING'
                    ? 'text-amber-300'
                    : 'text-slate-400'
              }
            >
              {characterStatusLabel}
            </span>
            <span className="sm:hidden text-slate-600" aria-hidden="true">
              ·
            </span>
            <span className="sm:hidden text-amber-300 font-semibold">
              Pts: <span className="font-mono-num">{score}</span>
            </span>
          </div>
        </section>

        {/* Clue + Pista Extra Wildcard + Word Display + Extra-Large Keyboard */}
        <section className="flex flex-col items-center justify-end lg:justify-center gap-2 sm:gap-4 w-full pb-2 sm:pb-0">
          {/* Clue Box + Pista Extra Wildcard Button */}
          <div className="w-full max-w-2xl rounded-xl bg-slate-900/80 border border-slate-800 px-3 py-2 sm:px-4 sm:py-3 flex items-center justify-between gap-2.5">
            <div className="flex items-start gap-2 min-w-0">
              <Lightbulb
                className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400 shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div className="min-w-0">
                <p className="text-xs sm:text-sm text-slate-100 leading-snug">
                  {currentEntry.hint}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleExtraHint}
              disabled={gameState !== 'PLAYING' || hintsLeft <= 0}
              title="Revela una letra al azar (+10% agua)"
              className="min-h-[44px] px-3 py-1.5 rounded-xl bg-amber-400/15 hover:bg-amber-400/25 active:translate-y-0.5 border border-amber-400/50 text-amber-200 font-semibold text-xs sm:text-sm inline-flex items-center gap-1.5 shrink-0 transition-all cursor-pointer disabled:opacity-45 disabled:cursor-default whitespace-nowrap touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
            >
              <span>💡 Pista Extra</span>
              <span className="font-mono-num text-amber-300">
                ({hintsLeft}/{MAX_HINTS_PER_ROUND})
              </span>
            </button>
          </div>

          {/* Target Word / Phrase */}
          <div className="w-full flex items-center justify-center min-h-[54px] sm:min-h-[78px]">
            <WordDisplay
              word={currentEntry.word}
              guessedLetters={guessedLetters}
              revealAll={gameState === 'GAME_OVER'}
            />
          </div>

          {/* Extra-Large Touch-Friendly Keyboard */}
          <Keyboard
            guessedLetters={guessedLetters}
            targetLetters={targetLetters}
            disabled={gameState !== 'PLAYING'}
            onGuess={handleGuess}
          />
        </section>
      </main>

      {/* Modals */}
      {gameState === 'PAUSED' && (
        <GameModals
          mode="PAUSED"
          entry={currentEntry}
          round={round}
          score={score}
          roundPoints={roundPoints}
          errors={errors}
          maxErrors={MAX_ERRORS}
          waterLevel={waterLevel}
          lossReason={lossReason}
          onResume={() => setGameState('PLAYING')}
          onNextRound={() => startRound(round + 1, subjectFilter)}
          onReturnMenu={handleReturnMenu}
        />
      )}

      {(gameState === 'VICTORY' || gameState === 'GAME_OVER') && showEndModal && (
        <GameModals
          mode={gameState}
          entry={currentEntry}
          round={round}
          score={score}
          roundPoints={roundPoints}
          errors={errors}
          maxErrors={MAX_ERRORS}
          waterLevel={waterLevel}
          lossReason={lossReason}
          onResume={() => setGameState('PLAYING')}
          onNextRound={() => startRound(round + 1, subjectFilter)}
          onReturnMenu={handleReturnMenu}
        />
      )}
    </div>
  );
}
