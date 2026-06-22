import React from 'react';
import { motion } from 'motion/react';
import { TriviaQuestion, PlayerStats } from '../types';
import { HelpCircle, Check, X, Shield, Sparkles, Footprints, Flame } from 'lucide-react';

interface TriviaPanelProps {
  stats: PlayerStats;
  activeQuestion: TriviaQuestion | null;
  cooldownRemaining: number; // in seconds
  playerIndex: number; // 0 or 1
  onAnswer: (optionIndex: number) => void;
}

export const TriviaPanel: React.FC<TriviaPanelProps> = ({
  stats,
  activeQuestion,
  cooldownRemaining,
  playerIndex,
  onAnswer,
}) => {
  const isP1 = playerIndex === 0;
  const keyHints = isP1 ? ['A', 'S', 'D'] : ['J', 'K', 'L'];

  // Custom SVG illustrators based on the event's illustration property
  const renderIllustration = (type: string) => {
    switch (type) {
      case 'mushroom':
        return (
          <svg viewBox="0 0 80 80" className="w-10 h-10 animate-pulse">
            <ellipse cx="40" cy="65" rx="18" ry="4" fill="rgba(0,0,0,0.06)" />
            {/* Stem */}
            <path d="M 34 65 Q 36 38 38 35 Q 42 38 43 65 Z" fill="#f4f5f0" stroke="#d5d5cd" strokeWidth="1.5" />
            {/* Cap */}
            <path d="M 20 42 C 20 20, 60 20, 60 42 C 54 44, 46 41, 40 43 C 34 41, 26 44, 20 42 Z" fill="#ff4d6d" stroke="#c00" strokeWidth="2" />
            <circle cx="30" cy="30" r="3.5" fill="white" />
            <circle cx="50" cy="34" r="3.5" fill="white" />
            <circle cx="40" cy="27" r="2" fill="white" />
          </svg>
        );
      case 'butterfly':
        return (
          <svg viewBox="0 0 80 80" className="w-10 h-10 motion-safe:animate-bounce" style={{ animationDuration: '2s' }}>
            {/* Animated left wing */}
            <motion.path
              d="M 40 40 Q 15 15, 20 35 Q 15 55, 40 45"
              fill="#c084fc"
              stroke="#9333ea"
              strokeWidth="1.5"
              animate={{ rotateY: [0, 50, 0] }}
              transition={{ repeat: Infinity, duration: 0.6, ease: 'easeInOut' }}
              style={{ originX: '40px', originY: '40px' }}
            />
            {/* Animated right wing */}
            <motion.path
              d="M 40 40 Q 65 15, 60 35 Q 65 55, 40 45"
              fill="#a855f7"
              stroke="#7e22ce"
              strokeWidth="1.5"
              animate={{ rotateY: [0, -50, 0] }}
              transition={{ repeat: Infinity, duration: 0.6, ease: 'easeInOut' }}
              style={{ originX: '40px', originY: '40px' }}
            />
            {/* Body */}
            <rect x="38" y="28" width="4" height="24" rx="2" fill="#475569" />
            <line x1="39" y1="28" x2="33" y2="18" stroke="#475569" strokeWidth="1.5" />
            <line x1="41" y1="28" x2="47" y2="18" stroke="#475569" strokeWidth="1.5" />
          </svg>
        );
      case 'clover':
        return (
          <svg viewBox="0 0 80 80" className="w-10 h-10 rotate-12">
            <ellipse cx="40" cy="68" rx="12" ry="3" fill="rgba(0,0,0,0.06)" />
            {/* Stem */}
            <path d="M 40 65 Q 43 50 40 40" fill="none" stroke="#059669" strokeWidth="3" strokeLinecap="round" />
            {/* Leaves */}
            <g transform="translate(40, 36)" fill="#10b981" stroke="#047857" strokeWidth="1.5">
              <path d="M 0 0 C -15 -18, -30 0, 0 0" />
              <path d="M 0 0 C 15 -18, 30 0, 0 0" />
              <path d="M 0 0 C -18 -15, 0 -30, 0 0" transform="rotate(90)" />
              <path d="M 0 0 C 18 -15, 0 -30, 0 0" transform="rotate(-90)" />
            </g>
          </svg>
        );
      case 'flower':
        return (
          <svg viewBox="0 0 80 80" className="w-10 h-10 animate-spin-slow">
            <circle cx="40" cy="40" r="11" fill="#facc15" stroke="#ca8a04" strokeWidth="2" />
            {[...Array(6)].map((_, i) => (
              <path
                key={i}
                d="M 40 40 Q 30 15 40 15 Q 50 15 40 40"
                fill="#ffb703"
                stroke="#fb8500"
                strokeWidth="1.5"
                transform={`rotate(${i * 60} 40 40)`}
              />
            ))}
          </svg>
        );
      case 'pebble':
      default:
        return (
          <svg viewBox="0 0 80 80" className="w-10 h-10">
            <path d="M 22 55 Q 35 35 58 55 Z" fill="#94a3b8" stroke="#475569" strokeWidth="2" />
            <path d="M 45 61 Q 53 48 68 61 Z" fill="#cbd5e1" stroke="#64748b" strokeWidth="1.5" />
          </svg>
        );
    }
  };

  return (
    <div className={`w-[300px] md:w-[350px] min-h-[190px] h-full flex flex-col justify-between p-2.5 border-l-8 select-none transition-colors duration-400 ${
      stats.lastAccuracyResult === 'correct'
        ? 'bg-[#E9F5DB] border-[#718355]'
        : stats.lastAccuracyResult === 'wrong'
        ? 'bg-[#FDF0ED] border-rose-400'
        : 'bg-white border-[#8B5E3C]/30'
    }`}>
      {activeQuestion ? (
        /* Event is Live! */
        <div className="flex-1 flex flex-col justify-between gap-1.5">
          {/* Header Description Row */}
          <div className="flex items-center gap-3">
            <div className="bg-[#E9F5DB]/50 p-1 rounded-xl border-2 border-[#8B5E3C]/20 shrink-0">
              {renderIllustration(activeQuestion.eventIllustration)}
            </div>
            <div>
              <div className="text-[9px] font-display font-black text-[#4A5D23] bg-[#C1DFAD] px-2 py-0.5 rounded-full inline-block border border-[#718355] shadow-xs leading-none">
                {activeQuestion.category.toUpperCase()} EVENT!
              </div>
              <h4 className="text-xs font-display font-black text-[#8B5E3C] leading-tight mt-0.5">
                {activeQuestion.eventTitle}
              </h4>
              <p className="text-[9px] text-[#718355] font-display font-bold leading-tight mt-0.5">
                {activeQuestion.eventDescription}
              </p>
            </div>
          </div>

          {/* Question Text Box */}
          <div className="bg-[#E9F5DB]/45 border border-[#718355]/30 p-2 rounded-xl shadow-xs">
            <p className="text-[11px] font-display font-black text-[#4A5D23] leading-snug">
              {activeQuestion.question}
            </p>
          </div>

          {/* Choices Options Grid */}
          <div className="flex flex-col gap-1">
            {activeQuestion.options.map((option, index) => {
              const isSelected = stats.selectedOptionIndex === index;
              const isOptionCorrect = option === activeQuestion.correctAnswer;
              
              let btnClass = 'bg-white text-[#4A5D23] border-[#8B5E3C] hover:bg-[#E9F5DB] shadow-[0_2px_0_0_#8B5E3C] hover:translate-y-[-1px] active:translate-y-[1px] active:shadow-none';
              let badgeClass = 'bg-[#E9F5DB] text-[#4A5D23] border-[#718355]/30';

              if (stats.selectedOptionIndex !== null) {
                // Snail has already chosen
                if (isSelected && isOptionCorrect) {
                  btnClass = 'bg-[#718355] text-white border-2 border-[#4A5D23] animate-bounce shadow-inner';
                  badgeClass = 'bg-[#4A5D23] text-white border border-[#4A5D23]';
                } else if (isSelected && !isOptionCorrect) {
                  btnClass = 'bg-rose-500 text-white border-2 border-rose-700 animate-shake shadow-inner';
                  badgeClass = 'bg-rose-700 text-white border border-rose-700';
                } else if (isOptionCorrect) {
                  btnClass = 'bg-[#C1DFAD] text-[#4A5D23] border-2 border-[#718355] shadow-sm';
                  badgeClass = 'bg-[#718355] text-white border border-[#718355]';
                } else {
                  btnClass = 'bg-[#E9F5DB]/40 text-[#718355]/40 border-2 border-[#8B5E3C]/15 opacity-60 pointer-events-none';
                  badgeClass = 'bg-[#E9F5DB] text-[#4A5D23]/30 border-dashed border-[#8B5E3C]/20';
                }
              }

              return (
                <button
                  key={index}
                  disabled={stats.selectedOptionIndex !== null}
                  onClick={() => onAnswer(index)}
                  className={`w-full py-1 px-2.5 rounded-xl border-2 text-left text-[11px] font-display font-black flex items-center justify-between cursor-pointer transition-all duration-150 ${btnClass}`}
                >
                  <span className="flex items-center gap-2">
                    <span className={`w-4 h-4 flex items-center justify-center rounded-lg text-[9px] font-mono border font-black ${badgeClass}`}>
                      {keyHints[index]}
                    </span>
                    <span className="leading-tight">{option}</span>
                  </span>
                  {stats.selectedOptionIndex !== null && isOptionCorrect && (
                    <Check className="w-3.5 h-3.5 shrink-0 stroke-[3px]" />
                  )}
                  {stats.selectedOptionIndex !== null && isSelected && !isOptionCorrect && (
                    <X className="w-3.5 h-3.5 shrink-0 stroke-[3px]" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Quick Help Hints on keys */}
          <div className="text-[8px] text-[#718355] flex justify-between items-center px-1 font-display font-bold leading-none">
            <span>💡 Tap choices or press hotkeys!</span>
            <span>Player {playerIndex + 1}: [{keyHints.join(', ')}]</span>
          </div>
        </div>
      ) : (
        /* Cooldown display: searching, stats review, summary */
        <div className="flex-1 flex flex-col justify-between">
          <div className="flex-1 flex flex-col items-center justify-center p-3 text-center">
            {stats.lastAccuracyResult === 'correct' ? (
              <motion.div
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                className="flex flex-col items-center"
              >
                <div className="w-10 h-10 rounded-full bg-[#E9F5DB] flex items-center justify-center border-4 border-[#718355] shadow-xs">
                  <Sparkles className="w-5 h-5 text-[#718355] animate-spin-slow" />
                </div>
                <h4 className="text-xs font-display font-black text-[#718355] mt-2.5 uppercase tracking-wide">
                  Speed Boost Triggered!
                </h4>
                <p className="text-[10px] text-[#588157] font-display font-bold mt-1 max-w-[200px] leading-tight-none text-center">
                  Correct answer! Fast trail active.
                </p>
              </motion.div>
            ) : stats.lastAccuracyResult === 'wrong' ? (
              <motion.div
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                className="flex flex-col items-center"
              >
                <div className="w-10 h-10 rounded-full bg-[#FDF0ED] flex items-center justify-center border-4 border-rose-500 shadow-xs">
                  <Shield className="w-5 h-5 text-rose-500" />
                </div>
                <h4 className="text-xs font-display font-black text-rose-800 mt-2.5 uppercase tracking-wide">
                  Snail Slowdown!
                </h4>
                <p className="text-[10px] text-[#8B5E3C] font-display font-bold mt-1 max-w-[200px] leading-tight text-center">
                  Incorrect option! Fast recovery needed.
                </p>
              </motion.div>
            ) : (
              <div className="flex flex-col items-center gap-1.5">
                <div className="w-9 h-9 rounded-full bg-[#E9F5DB] flex items-center justify-center border-2 border-[#718355] animate-spin-slow">
                  <HelpCircle className="w-4 h-4 text-[#718355]" />
                </div>
                <h4 className="text-xs font-display font-black text-[#8B5E3C] leading-none">
                  Gliding in the garden...
                </h4>
                <p className="text-[9px] text-[#718355] font-display font-bold leading-tight max-w-[190px] text-center mt-1">
                  Rustling through clovers looking for the next trivia challenge.
                </p>
              </div>
            )}
          </div>

          {/* Snail stats block inside the cooldown window */}
          <div className="bg-[#E9F5DB]/40 border-2 border-[#8B5E3C]/10 rounded-xl p-2.5 flex items-center justify-between text-[#718355] mb-1.5 font-display shadow-inner">
            <div className="flex flex-col items-center">
              <span className="text-[8px] font-black text-[#718355]/80 uppercase">Correct</span>
              <span className="text-xs font-mono font-black text-[#4A5D23] mt-0.5">
                {stats.correctAnswers}/{stats.totalQuestions}
              </span>
            </div>
            <div className="w-0.5 h-6 bg-[#8B5E3C]/10" />
            <div className="flex flex-col items-center">
              <span className="text-[8px] font-black text-[#718355]/80 uppercase">Multiplier</span>
              <span className="text-xs font-mono font-black text-[#588157] mt-0.5">
                x{stats.speedMultiplier.toFixed(1)}
              </span>
            </div>
            <div className="w-0.5 h-6 bg-[#8B5E3C]/10" />
            <div className="flex flex-col items-center">
              <span className="text-[8px] font-black text-[#718355]/80 uppercase">Streaks</span>
              <span className="text-xs font-mono font-black text-amber-600 mt-0.5 flex items-center gap-0.5">
                <Flame className="w-3 h-3 text-amber-500 fill-amber-100" />
                {stats.maxStreak}
              </span>
            </div>
          </div>

          {/* Discovery cooldown meter slider */}
          <div className="flex items-center gap-2">
            <div className="flex-1 bg-[#E9F5DB] h-2.5 rounded-full overflow-hidden border border-[#8B5E3C]/20 max-w-full">
              <div
                className="bg-amber-500 h-full transition-all duration-300"
                style={{ width: `${(cooldownRemaining / 5) * 100}%` }}
              />
            </div>
            <span className="text-[8px] font-display font-black text-[#8B5E3C] shrink-0 uppercase tracking-wider">
              {cooldownRemaining > 0 ? `Next event: ${cooldownRemaining}s` : 'READY!'}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
