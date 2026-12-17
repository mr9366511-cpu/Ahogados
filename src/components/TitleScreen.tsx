import React from 'react';
import { Volume2, VolumeX, Play } from 'lucide-react';
import { SUBJECTS, SubjectFilter } from '../data/wordBank';

interface TitleScreenProps {
  selectedSubject: SubjectFilter;
  onSelectSubject: (subject: SubjectFilter) => void;
  onStart: () => void;
  muted: boolean;
  onToggleMute: () => void;
  bestScore: number;
  onUserInteract: () => void;
}

export const TitleScreen: React.FC<TitleScreenProps> = ({
  selectedSubject,
  onSelectSubject,
  onStart,
  muted,
  onToggleMute,
  bestScore,
  onUserInteract,
}) => {
  return (
    <div
      onPointerDown={onUserInteract}
      className="relative min-h-dvh w-full overflow-x-hidden overflow-y-auto bg-[#0B1926] flex flex-col justify-between"
    >
      {/* Atmospheric generated backdrop with zero-broken-image CSS fallback */}
      <div className="pointer-events-none fixed inset-0 z-0 bg-gradient-to-br from-[#0B1926] via-[#102A3D] to-[#08131E]">
        <img
          src="/src/assets/images/ahogado_lab_backdrop_1795669690239.jpg"
          alt=""
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-45"
          onError={(e) => {
            e.currentTarget.style.display = 'none';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#07111B]/95 via-[#0B1926]/82 to-[#0B1926]/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#07111B]/90 via-transparent to-[#07111B]/50" />
      </div>

      {/* Top Sound / Music toggle */}
      <div className="relative z-10 flex items-center justify-between px-4 sm:px-8 pt-4 sm:pt-5">
        {bestScore > 0 ? (
          <span className="text-xs sm:text-sm font-medium text-amber-300">
            Mejor puntaje: <strong className="font-mono-num">{bestScore}</strong>
          </span>
        ) : (
          <span />
        )}

        <button
          type="button"
          onClick={onToggleMute}
          className="inline-flex items-center gap-2 min-h-[44px] px-3.5 py-2 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-slate-700/75 text-sm font-medium text-slate-200 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
        >
          {muted ? (
            <>
              <VolumeX className="w-4 h-4 text-slate-400" aria-hidden="true" />
              <span>Sonido silenciado</span>
            </>
          ) : (
            <>
              <Volume2 className="w-4 h-4 text-sky-400" aria-hidden="true" />
              <span>Música y sonido</span>
            </>
          )}
        </button>
      </div>

      {/* Main Title Content */}
      <main className="relative z-10 w-full max-w-5xl mx-auto px-5 sm:px-8 py-5 sm:py-10 flex-1 flex flex-col justify-center">
        <div className="max-w-2xl space-y-6 sm:space-y-7">
          {/* Bespoke inline SVG Title Lockup */}
          <div className="space-y-3.5">
            <svg
              viewBox="0 0 430 96"
              className="w-full max-w-[330px] sm:max-w-[420px] h-auto overflow-visible"
              role="img"
              aria-label="AHOGADO"
            >
              <defs>
                <linearGradient id="ahogadoWaterGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#7DD3FC" />
                  <stop offset="55%" stopColor="#0EA5E9" />
                  <stop offset="100%" stopColor="#0369A1" />
                </linearGradient>
                <clipPath id="titleWaveClip">
                  <path d="M0,48 Q60,34 120,48 T240,48 T360,48 T440,48 L440,100 L0,100 Z" />
                </clipPath>
              </defs>

              <g transform="translate(2, 16)">
                <rect
                  x="0"
                  y="0"
                  width="36"
                  height="64"
                  rx="6"
                  fill="rgba(15, 23, 42, 0.7)"
                  stroke="#7DD3FC"
                  strokeWidth="2.5"
                />
                <path
                  d="M3,34 Q12,28 21,34 T33,34 L33,61 L3,61 Z"
                  fill="url(#ahogadoWaterGrad)"
                  opacity="0.88"
                />
                <line
                  x1="3"
                  y1="14"
                  x2="33"
                  y2="14"
                  stroke="#EF4444"
                  strokeWidth="2"
                  strokeDasharray="4 2"
                />
                <circle cx="14" cy="48" r="2.2" fill="#E0F2FE" opacity="0.85" />
                <circle cx="24" cy="42" r="1.6" fill="#E0F2FE" opacity="0.75" />
              </g>

              <text
                x="52"
                y="68"
                fontFamily="'Bricolage Grotesque', sans-serif"
                fontSize="64"
                fontWeight="800"
                letterSpacing="-1"
                fill="#F8FAFC"
              >
                AHOGADO
              </text>
              <text
                x="52"
                y="68"
                fontFamily="'Bricolage Grotesque', sans-serif"
                fontSize="64"
                fontWeight="800"
                letterSpacing="-1"
                fill="url(#ahogadoWaterGrad)"
                clipPath="url(#titleWaveClip)"
              >
                AHOGADO
              </text>
            </svg>

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl text-balance">
              Supera rondas progresivas adivinando conceptos escolares, arte,
              cine, música, filosofía, moda y tendencias antes de que el tanque
              llegue al límite.
            </p>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-slate-400 font-medium">
              <span>Dificultad progresiva</span>
              <span aria-hidden="true">·</span>
              <span>+8% agua por error</span>
              <span aria-hidden="true">·</span>
              <span>Comodín Pista Extra (+10%)</span>
            </div>
          </div>

          {/* Subject Selection */}
          <div className="space-y-2.5">
            <p className="text-sm font-semibold text-slate-200">
              Selecciona una materia o tema
            </p>
            <div
              className="flex flex-wrap gap-2"
              role="radiogroup"
              aria-label="Selector de materia o tema"
            >
              <button
                type="button"
                role="radio"
                aria-checked={selectedSubject === 'todas'}
                onClick={() => onSelectSubject('todas')}
                className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 ${
                  selectedSubject === 'todas'
                    ? 'bg-sky-500 text-slate-950 shadow-sm'
                    : 'bg-slate-800/85 hover:bg-slate-700/90 text-slate-200 border border-slate-700/80'
                }`}
              >
                Todas
              </button>

              {SUBJECTS.map((subj) => {
                const active = selectedSubject === subj.id;
                return (
                  <button
                    key={subj.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => onSelectSubject(subj.id)}
                    className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 ${
                      active
                        ? 'bg-sky-500 text-slate-950 shadow-sm'
                        : 'bg-slate-800/85 hover:bg-slate-700/90 text-slate-200 border border-slate-700/80'
                    }`}
                  >
                    {subj.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Big JUGAR CTA */}
          <div className="space-y-3 pt-1">
            <button
              type="button"
              onClick={onStart}
              className="w-full sm:w-auto min-w-[220px] min-h-[54px] px-9 py-3.5 rounded-2xl bg-amber-400 hover:bg-amber-300 active:translate-y-0.5 text-slate-950 font-display font-extrabold text-xl tracking-wide shadow-lg shadow-amber-500/20 inline-flex items-center justify-center gap-3 transition-all duration-150 cursor-pointer whitespace-nowrap touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
            >
              <Play className="w-6 h-6 fill-slate-950" aria-hidden="true" />
              <span>JUGAR</span>
            </button>

            <p className="text-xs sm:text-sm text-slate-400">
              Toca las letras en pantalla o usa tu teclado A–Z / Ñ · Esc para pausar
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};
