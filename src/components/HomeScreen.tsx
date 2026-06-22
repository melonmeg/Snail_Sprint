import React from 'react';
import { motion } from 'motion/react';
import { Play, Sparkles, BookOpen, User, Settings, HelpCircle, Flame, Star, Volume2, Info } from 'lucide-react';
import { GameMode } from '../types';

interface HomeScreenProps {
  onNavigate: (mode: GameMode) => void;
  p1Name: string;
  p2Name: string;
  setP1Name: (val: string) => void;
  setP2Name: (val: string) => void;
  bgMusicEnabled: boolean;
  setBgMusicEnabled: (val: boolean) => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  onNavigate,
  p1Name,
  p2Name,
  setP1Name,
  setP2Name,
  bgMusicEnabled,
  setBgMusicEnabled,
}) => {
  const firstWords = [
    'Berry', 'Penny', 'Slippy', 'Mossy', 'Spore', 'Petal', 'Meadow', 'Forest', 'Glow', 'Luna',
    'Pine', 'Amanita', 'Twig', 'Acorn', 'Dewey', 'Fern', 'Sage', 'Clover', 'Pebble', 'Sunny'
  ];

  const secondWords = [
    'Blast', 'Racer', 'Scurrier', 'Glider', 'Dasher', 'Sprinter', 'Crawler', 'Slider', 'Swift',
    'Flash', 'Turbo', 'Zoomer', 'Whizz', 'Pacer', 'Cruiser', 'Scout', 'Runner', 'Drifter', 'Tracker', 'Sprout'
  ];

  const rollP1Name = () => {
    const w1 = firstWords[Math.floor(Math.random() * firstWords.length)];
    const w2 = secondWords[Math.floor(Math.random() * secondWords.length)];
    setP1Name(`${w1} ${w2}`);
  };

  const rollP2Name = () => {
    // Generate keeping them unique and randomized
    let w1 = firstWords[Math.floor(Math.random() * firstWords.length)];
    let w2 = secondWords[Math.floor(Math.random() * secondWords.length)];
    setP2Name(`${w1} ${w2}`);
  };

  return (
    <div className="relative min-h-[500px] h-full flex flex-col items-center justify-between p-6 bg-[#E9F5DB] select-none text-[#4A5D23] font-sans overflow-hidden">
      
      {/* Whimsical Background Elements from Immersive UI */}
      <div className="absolute top-12 left-[10%] opacity-25 text-4xl animate-bounce" style={{ animationDuration: '4s' }}>🌸</div>
      <div className="absolute top-24 right-[12%] opacity-25 text-4xl animate-bounce" style={{ animationDuration: '5s' }}>🍄</div>
      <div className="absolute bottom-20 left-[15%] opacity-25 text-4xl animate-spin-slow">🌻</div>
      <div className="absolute bottom-12 right-[8%] opacity-25 text-4xl animate-pulse">🦋</div>

      {/* Falling Leaf Parallax Overlay */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-emerald-500/20 text-xl pointer-events-none"
          initial={{ y: -50, x: Math.random() * 800 - 100, rotate: 0 }}
          animate={{
            y: 650,
            x: `calc(100vw * ${Math.random() * 0.8})`,
            rotate: 360,
          }}
          transition={{
            repeat: Infinity,
            duration: 12 + Math.random() * 8,
            delay: i * 3,
            ease: 'linear',
          }}
        >
          🍃
        </motion.div>
      ))}

      {/* Decorative Brand Header */}
      <div className="flex gap-1.5 items-center bg-white/90 px-4 py-1.5 rounded-full border-4 border-[#718355] text-[#4A5D23] text-[10px] font-display font-black uppercase tracking-wider shadow-sm">
        <Sparkles className="w-3.5 h-3.5" />
        THE COZIEST LOCAL MULTIPLAYER EXPERIENCE
      </div>

      {/* Bouncy Main Logo block */}
      <div className="flex flex-col items-center mt-4">
        {/* Cute Snail Emoji bouncing */}
        <motion.div
          animate={{
            y: [0, -14, 0],
            rotate: [2, -2, 2],
          }}
          transition={{
            repeat: Infinity,
            duration: 2.2,
            ease: 'easeInOut',
          }}
          className="text-7xl filter drop-shadow-md cursor-pointer select-none"
        >
          🐌⚡️
        </motion.div>

        {/* Typographic Title - Rustic wood style display */}
        <h1 className="text-4xl md:text-5xl font-display font-black text-[#8B5E3C] drop-shadow-[0_4px_0_#C1DFAD] mt-1.5 uppercase tracking-tight text-center">
          Snail Sprint
        </h1>
        <p className="text-[10px] text-[#718355] font-display font-black mt-1 uppercase tracking-widest bg-white/60 px-3 py-0.5 rounded-full border border-[#718355]/30">
          A Quirky Garden Trivia Racer
        </p>
      </div>

      {/* Quick Setup Card & Action Buttons Panel - Heavy frame structure with bottom shadow */}
      <div className="w-full max-w-xl bg-white rounded-[32px] border-[6px] border-[#8B5E3C] shadow-[0_12px_0_0_#6D4C41] p-5 flex flex-col gap-5 mt-5 z-10">
        
        {/* Local Player setup form */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          
          {/* Player 1 Row */}
          <div className="flex flex-col gap-1 bg-[#C1DFAD] p-3 rounded-2xl border-4 border-[#718355] shadow-xs">
            <label className="text-[10px] font-mono text-[#4A5D23] font-black uppercase tracking-wider flex justify-between">
              <span>Player 1 (Top Lane)</span>
              <span className="text-[#8B5E3C] text-[9px] font-sans font-bold">Controls: [A, S, D]</span>
            </label>
            <div className="flex gap-2 mt-1 py-0.5 items-center">
              <input
                type="text"
                value={p1Name}
                onChange={(e) => setP1Name(e.target.value.slice(0, 14))}
                placeholder="P1 Name"
                className="flex-1 text-xs px-2.5 py-1.5 rounded-xl border-2 border-[#8B5E3C] bg-white focus:outline-[#8B5E3C] font-display font-bold text-slate-700 h-9"
              />
              <button
                onClick={rollP1Name}
                title="Roll random name"
                className="bg-[#FFAFBD] hover:bg-[#FFC8DD] text-[#8B5E3C] border-2 border-[#8B5E3C] text-xs px-3 rounded-xl font-bold transition-all cursor-pointer shadow-[0_2px_0_0_#8B5E3C] active:translate-y-[2px] active:shadow-none h-9 flex items-center justify-center"
              >
                🎲
              </button>
            </div>
          </div>

          {/* Player 2 Row */}
          <div className="flex flex-col gap-1 bg-[#A4C3B2] p-3 rounded-2xl border-4 border-[#4E596F] shadow-xs">
            <label className="text-[10px] font-mono text-[#4E596F] font-black uppercase tracking-wider flex justify-between">
              <span>Player 2 (Bottom Lane)</span>
              <span className="text-[#8B5E3C] text-[9px] font-sans font-bold">Controls: [J, K, L]</span>
            </label>
            <div className="flex gap-2 mt-1 py-0.5 items-center">
              <input
                type="text"
                value={p2Name}
                onChange={(e) => setP2Name(e.target.value.slice(0, 14))}
                placeholder="P2 Name"
                className="flex-1 text-xs px-2.5 py-1.5 rounded-xl border-2 border-[#4E596F] bg-white focus:outline-[#4E596F] font-display font-bold text-slate-700 h-9"
              />
              <button
                onClick={rollP2Name}
                title="Roll random name"
                className="bg-[#BDE0FE] hover:bg-[#A2D2FF] text-[#4E596F] border-2 border-[#4E596F] text-xs px-3 rounded-xl font-bold transition-all cursor-pointer shadow-[0_2px_0_0_#4E596F] active:translate-y-[2px] active:shadow-none h-9 flex items-center justify-center"
              >
                🎲
              </button>
            </div>
          </div>

        </div>

        {/* Buttons Grid */}
        <div className="grid grid-cols-2 gap-3">
          
          {/* Main SPRINT button (Large spans full grid if single or left) */}
          <button
            onClick={() => onNavigate('race')}
            className="col-span-2 bg-[#FFC8DD] hover:bg-[#FFAFBD] border-4 border-[#8B5E3C] text-[#8B5E3C] font-display font-black text-sm py-3 px-6 rounded-2xl flex items-center justify-center gap-2.5 shadow-[0_5px_0_0_#8B5E3C] hover:translate-y-[-2px] active:translate-y-[4px] active:shadow-none cursor-pointer transition-all duration-150"
          >
            <Play className="w-5 h-5 fill-current" />
            START RACING SPRINT!
          </button>

          {/* Collectible snail link */}
          <button
            onClick={() => onNavigate('collection')}
            className="bg-white hover:bg-[#E9F5DB] border-4 border-[#8B5E3C] text-[#8B5E3C] font-display font-black text-xs py-2 rounded-xl flex items-center justify-center gap-2 cursor-pointer shadow-[0_4px_0_0_#8B5E3C] hover:translate-y-[-1px] active:translate-y-[3px] active:shadow-none transition-all"
          >
            <User className="w-4 h-4" />
            Snail Stable
          </button>

          {/* Trivia packs link */}
          <button
            onClick={() => onNavigate('packs')}
            className="bg-white hover:bg-[#E9F5DB] border-4 border-[#8B5E3C] text-[#8B5E3C] font-display font-black text-xs py-2 rounded-xl flex items-center justify-center gap-2 cursor-pointer shadow-[0_4px_0_0_#8B5E3C] hover:translate-y-[-1px] active:translate-y-[3px] active:shadow-none transition-all"
          >
            <BookOpen className="w-4 h-4" />
            Trivia Packs
          </button>

        </div>

        {/* Settings options toggles */}
        <div className="border-t border-[#8B5E3C]/20 pt-3 flex items-center justify-between text-xs text-[#718355]">
          <div className="flex items-center gap-2">
            <Settings className="w-3.5 h-3.5 text-[#718355]" />
            <span>Sound Effects:</span>
            <button
              onClick={() => setBgMusicEnabled(!bgMusicEnabled)}
              className="bg-[#C1DFAD] hover:bg-[#A8DADC] border-2 border-[#718355] font-sans font-black text-[10px] text-[#4A5D23] px-2.5 py-0.5 rounded-lg cursor-pointer transition-all shadow-[0_2px_0_0_#718355] active:translate-y-[1px] active:shadow-none"
            >
              {bgMusicEnabled ? '🔊 ON' : '🔇 OFF'}
            </button>
          </div>
          <div className="flex items-center gap-1 font-mono text-[9px] font-black opacity-80">
            <Info className="w-3.5 h-3.5" />
            <span>KEYS: [A,S,D] OR [J,K,L]</span>
          </div>
        </div>

      </div>

      {/* Rules Information Card */}
      <div className="w-full max-w-xl text-center bg-transparent mt-3 mb-1">
        <p className="text-[10px] text-[#4A5D23] bg-[#C1DFAD] rounded-2xl px-5 py-2 leading-relaxed border-2 border-[#718355] shadow-xs">
          🌱 <strong>Rule of the Garden:</strong> Answer trivia correctly to boost your snail’s speed index. High correct-answer streaks generate compounding boosters! Beware: a wrong choice triggers a momentary snail slowdown. Reach the giant finish sunflower first to win!
        </p>
      </div>

    </div>
  );
};
