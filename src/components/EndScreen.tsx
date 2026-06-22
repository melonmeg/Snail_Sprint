import React from 'react';
import { motion } from 'motion/react';
import { Snail, PlayerStats } from '../types';
import { SnailModel } from './SnailModel';
import { Trophy, RefreshCw, Compass, Award, Home, Brain, Sparkles, ChevronRight, ThumbsUp } from 'lucide-react';

interface EndScreenProps {
  p1Stats: PlayerStats;
  p2Stats: PlayerStats;
  p1Snail: Snail;
  p2Snail: Snail;
  onRaceAgain: () => void;
  onNewRun: () => void;
  onReturnHome: () => void;
}

export const EndScreen: React.FC<EndScreenProps> = ({
  p1Stats,
  p2Stats,
  p1Snail,
  p2Snail,
  onRaceAgain,
  onNewRun,
  onReturnHome,
}) => {
  // Determine winner. Whoever finished first, or if no one finished (edge case), whoever has greater progress.
  const p1Time = p1Stats.finishTime ?? Infinity;
  const p2Time = p2Stats.finishTime ?? Infinity;

  const p1Winner = p1Time < p2Time || (p1Time === Infinity && p2Time === Infinity && p1Stats.progress > p2Stats.progress);
  const ties = p1Time === p2Time && p1Stats.progress === p2Stats.progress;

  const winnerName = ties ? 'Equally Matched Scurriers!' : p1Winner ? p1Stats.name : p2Stats.name;
  const winnerSnail = p1Winner ? p1Snail : p2Snail;
  const winnerStats = p1Winner ? p1Stats : p2Stats;

  // Compute accuracy percentages
  const getAcc = (s: PlayerStats) => {
    if (s.totalQuestions === 0) return 0;
    return Math.floor((s.correctAnswers / s.totalQuestions) * 100);
  };

  return (
    <div className="min-h-[500px] h-full bg-[#E9F5DB] p-5 select-none text-[#4A5D23] font-sans flex flex-col justify-between overflow-y-auto relative">
      
      {/* Floating confetti-emoji drift layer */}
      <div className="absolute top-12 left-[15%] text-2xl opacity-20 pointer-events-none animate-bounce">✨</div>
      <div className="absolute top-20 right-[15%] text-2xl opacity-20 pointer-events-none" style={{ animationDelay: '1s' }}>🎉</div>
      <div className="absolute bottom-24 left-[10%] text-3xl opacity-20 pointer-events-none">🌸</div>
      <div className="absolute bottom-20 right-[12%] text-2xl opacity-20 pointer-events-none" style={{ animationDelay: '0.5s' }}>🥇</div>
 
      {/* Grand Title */}
      <div className="text-center">
        <h2 className="text-2xl font-display font-black text-[#8B5E3C] tracking-tight flex items-center justify-center gap-1.5">
          🏁 Garden Sprint Complete 🏁
        </h2>
        <p className="text-xs text-[#718355] font-display font-bold mt-1">
          Both snails crawled under sunbeams. Let's celebrate!
        </p>
      </div>

      {/* Main Champion Circle Showcase */}
      <div className="my-5 flex flex-col items-center">
        <div className="relative">
          {/* Glowing Aura Ring */}
          <div className="absolute inset-0 rounded-2xl bg-[#C1DFAD]/50 opacity-40 blur-md" />
          
          <div className="bg-white border-4 border-[#8B5E3C] rounded-2xl px-6 py-4 shadow-[0_6px_0_0_#8B5E3C] flex flex-col items-center text-center max-w-sm relative">
            
            {/* Hanging Golden Trophy */}
            <div className="w-12 h-12 rounded-full bg-[#FFE5B4] flex items-center justify-center border-4 border-[#8B5E3C] -mt-9 shadow-sm transform hover:scale-110 transition-transform">
              <Trophy className="w-6 h-6 text-amber-600 fill-amber-300" />
            </div>

            <span className="text-[10px] font-display font-black text-[#4A5D23] tracking-wider bg-[#C1DFAD] border-2 border-[#718355] px-2.5 py-0.5 rounded-full mt-2 inline-block">
              CHAMPION SPRINT WINNER
            </span>

            {/* Snail model dancing */}
            <div className="my-2.5 h-[90px] flex items-center justify-center">
              <SnailModel snail={winnerSnail} view="side" size={120} isAnimating={true} speedLevel={5} />
            </div>

            <h3 className="text-lg font-display font-black text-[#8B5E3C] leading-none">
              🏆 {winnerName}
            </h3>
            
            <p className="text-[10px] text-[#718355] leading-tight mt-1 font-display font-bold px-3">
              Riding <strong>{winnerSnail.name}</strong>, they crossed the flower finish line with incredible speed traits!
            </p>

            {/* Winner time */}
            {winnerStats.finishTime !== null ? (
              <div className="mt-3 bg-[#E9F5DB] border-2 border-[#718355] px-3.5 py-1 rounded-xl text-xs font-mono font-black text-[#4A5D23]">
                🚀 SPRINT TIME: {winnerStats.finishTime.toFixed(2)}s
              </div>
            ) : (
              <div className="mt-3 bg-[#E9F5DB] border-2 border-[#718355] px-3.5 py-1 rounded-xl text-xs font-mono font-black text-[#4A5D23]">
                📦 Distance Covered: {Math.floor(winnerStats.progress)}%
              </div>
            )}

          </div>
        </div>
      </div>

      {/* Comparisons Scoreboard Cards Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-2.5 max-w-2xl mx-auto w-full">
         
        {/* Player 1 Details Card */}
        <div className={`bg-white rounded-2xl p-4 flex flex-col gap-2 ${
          p1Winner && !ties 
            ? 'border-4 border-[#718355] shadow-[0_4px_0_0_#718355]' 
            : 'border-4 border-[#8B5E3C]/40 shadow-[0_4px_0_0_#8B5E3C]/10'
        }`}>
          {/* Header */}
          <div className="flex items-center gap-2">
            <span className="text-xl">{p1Snail.emoji}</span>
            <div>
              <h4 className="text-xs font-display font-black text-[#8B5E3C] flex items-center gap-1.5">
                P1: {p1Stats.name} {p1Winner && !ties && <Award className="w-3.5 h-3.5 text-amber-500" />}
              </h4>
              <p className="text-[9px] font-display font-black text-[#718355] uppercase">{p1Snail.name}</p>
            </div>
          </div>

          {/* Stats breakdown */}
          <div className="grid grid-cols-2 gap-1.5 text-[10px] pt-1.5 font-display border-t border-[#8B5E3C]/10">
            <div className="bg-[#E9F5DB] rounded-xl p-2 flex flex-col border border-[#718355]/20">
              <span className="text-[#718355] font-black text-[8px] uppercase">Finish Time</span>
              <span className="font-mono font-black text-[#4A5D23] mt-0.5">
                {p1Stats.finishTime !== null ? `${p1Stats.finishTime.toFixed(2)}s` : 'DNF'}
              </span>
            </div>
            <div className="bg-[#E9F5DB] rounded-xl p-2 flex flex-col border border-[#718355]/20">
              <span className="text-[#718355] font-black text-[8px] uppercase">Trivia Accuracy</span>
              <span className="font-mono font-black text-[#4A5D23] mt-0.5">
                {getAcc(p1Stats)}% ({p1Stats.correctAnswers}/{p1Stats.totalQuestions})
              </span>
            </div>
            <div className="bg-[#E9F5DB] rounded-xl p-2 flex flex-col border border-[#718355]/20">
              <span className="text-[#718355] font-black text-[8px] uppercase">Max Streak</span>
              <span className="font-mono font-black text-[#4A5D23] mt-0.5">
                🔥 {p1Stats.maxStreak} answers
              </span>
            </div>
            <div className="bg-[#E9F5DB] rounded-xl p-2 flex flex-col border border-[#718355]/20">
              <span className="text-[#718355] font-black text-[8px] uppercase">Speed Boosts</span>
              <span className="font-mono font-black text-[#588157] mt-0.5">
                ⚡️ {p1Stats.boostsEarned} triggers
              </span>
            </div>
          </div>
        </div>

        {/* Player 2 Details Card */}
        <div className={`bg-white rounded-2xl p-4 flex flex-col gap-2 ${
          !p1Winner && !ties 
            ? 'border-4 border-[#4E596F] shadow-[0_4px_0_0_#4E596F]' 
            : 'border-4 border-[#8B5E3C]/40 shadow-[0_4px_0_0_#8B5E3C]/10'
        }`}>
          {/* Header */}
          <div className="flex items-center gap-2">
            <span className="text-xl">{p2Snail.emoji}</span>
            <div>
              <h4 className="text-xs font-display font-black text-[#8B5E3C] flex items-center gap-1.5">
                P2: {p2Stats.name} {!p1Winner && !ties && <Award className="w-3.5 h-3.5 text-amber-500" />}
              </h4>
              <p className="text-[9px] font-display font-black text-[#718355] uppercase">{p2Snail.name}</p>
            </div>
          </div>

          {/* Stats breakdown */}
          <div className="grid grid-cols-2 gap-1.5 text-[10px] pt-1.5 font-display border-t border-[#8B5E3C]/10">
            <div className="bg-[#E9F5DB] rounded-xl p-2 flex flex-col border border-[#718355]/20">
              <span className="text-[#718355] font-black text-[8px] uppercase">Finish Time</span>
              <span className="font-mono font-black text-[#4A5D23] mt-0.5">
                {p2Stats.finishTime !== null ? `${p2Stats.finishTime.toFixed(2)}s` : 'DNF'}
              </span>
            </div>
            <div className="bg-[#E9F5DB] rounded-xl p-2 flex flex-col border border-[#718355]/20">
              <span className="text-[#718355] font-black text-[8px] uppercase">Trivia Accuracy</span>
              <span className="font-mono font-black text-[#4A5D23] mt-0.5">
                {getAcc(p2Stats)}% ({p2Stats.correctAnswers}/{p2Stats.totalQuestions})
              </span>
            </div>
            <div className="bg-[#E9F5DB] rounded-xl p-2 flex flex-col border border-[#718355]/20">
              <span className="text-[#718355] font-black text-[8px] uppercase">Max Streak</span>
              <span className="font-mono font-black text-[#4A5D23] mt-0.5">
                🔥 {p2Stats.maxStreak} answers
              </span>
            </div>
            <div className="bg-[#E9F5DB] rounded-xl p-2 flex flex-col border border-[#718355]/20">
              <span className="text-[#718355] font-black text-[8px] uppercase">Speed Boosts</span>
              <span className="font-mono font-black text-[#588157] mt-0.5">
                ⚡️ {p2Stats.boostsEarned} triggers
              </span>
            </div>
          </div>
        </div>

      </div>

      {/* Action Buttons Hub Row */}
      <div className="flex flex-col sm:flex-row justify-center gap-3 mt-4 max-w-xl mx-auto w-full border-t-4 border-[#8B5E3C]/20 pt-4 z-10">
        
        {/* Race again */}
        <button
          onClick={onRaceAgain}
          className="flex-1 bg-[#588157] hover:bg-[#4F714E] text-white font-display font-black text-xs py-3 px-4 rounded-xl flex items-center justify-center gap-1.5 border-2 border-[#3A5A40] shadow-[0_3px_0_0_#3A5A40] active:translate-y-[2px] active:shadow-none transition-all cursor-pointer"
        >
          <RefreshCw className="w-4 h-4 animate-spin-slow" />
          RACE AGAIN!
        </button>

        {/* Change Snails */}
        <button
          onClick={onNewRun}
          className="flex-1 bg-white hover:bg-[#E9F5DB] border-4 border-[#8B5E3C] text-[#8B5E3C] font-display font-black text-xs py-2 px-4 rounded-xl flex items-center justify-center gap-1.5 shadow-[0_3px_0_0_#8B5E3C] hover:translate-y-[-1px] active:translate-y-[1px] active:shadow-none transition-all cursor-pointer"
        >
          <Award className="w-4 h-4" />
          NEW GARDEN RUN
        </button>

        {/* Home */}
        <button
          onClick={onReturnHome}
          className="flex-1 bg-white hover:bg-[#E9F5DB] border-4 border-[#718355] text-[#718355] font-display font-black text-xs py-2 px-4 rounded-xl flex items-center justify-center gap-1.5 shadow-[0_3px_0_0_#718355] hover:translate-y-[-1px] active:translate-y-[1px] active:shadow-none transition-all cursor-pointer"
        >
          <Home className="w-4 h-4" />
          RETURN HOME
        </button>

      </div>

    </div>
  );
};
