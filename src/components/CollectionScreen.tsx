import React from 'react';
import { motion } from 'motion/react';
import { Snail, SnailRarity } from '../types';
import { SnailModel } from './SnailModel';
import { ArrowLeft, Check, Lock, Star, Zap, Gauge, Heart } from 'lucide-react';
import { SNAILS } from '../data';

interface CollectionScreenProps {
  onBack: () => void;
  p1SnailId: string;
  p2SnailId: string;
  setP1SnailId: (id: string) => void;
  setP2SnailId: (id: string) => void;
}

export const CollectionScreen: React.FC<CollectionScreenProps> = ({
  onBack,
  p1SnailId,
  p2SnailId,
  setP1SnailId,
  setP2SnailId,
}) => {
  const getRarityBadgeColor = (rarity: SnailRarity) => {
    switch (rarity) {
      case 'Legendary':
        return 'bg-amber-100 text-amber-800 border-amber-300';
      case 'Epic':
        return 'bg-purple-100 text-purple-800 border-purple-300';
      case 'Rare':
        return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'Common':
      default:
        return 'bg-slate-100 text-slate-800 border-slate-200';
    }
  };

  const getRarityStars = (rarity: SnailRarity) => {
    const counts = { Common: 1, Rare: 2, Epic: 3, Legendary: 4 };
    return counts[rarity] || 1;
  };

  return (
    <div className="min-h-[500px] h-full bg-[#E9F5DB] p-5 select-none text-[#4A5D23] font-sans flex flex-col justify-between overflow-hidden">
      
      {/* Header Bar */}
      <div className="flex items-center justify-between pb-3 border-b-4 border-[#8B5E3C]/20">
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 bg-white border-4 border-[#8B5E3C] text-[#8B5E3C] px-3.5 py-1.5 rounded-2xl text-xs font-display font-black shadow-[0_3px_0_0_#8B5E3C] cursor-pointer hover:bg-[#E9F5DB] hover:translate-y-[-1px] active:translate-y-[2px] active:shadow-none transition-all"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back Home
        </button>

        <h2 className="text-xl md:text-2xl font-display font-black text-[#8B5E3C] tracking-tight flex items-center gap-1.5">
          🐌 Snail Stable
        </h2>
        
        <div className="text-[10px] text-[#4A5D23] font-display font-black bg-[#C1DFAD] px-3 py-1.5 rounded-full border-2 border-[#718355] shadow-sm">
          SELECT RACING CHARACTERS
        </div>
      </div>

      {/* Intro prompt */}
      <div className="my-2.5 text-center">
        <p className="text-xs text-[#718355] max-w-lg mx-auto font-display font-bold">
          Tap <strong>"Set Player 1"</strong> or <strong>"Set Player 2"</strong> on any snail card to assign that garden speedster to your track lanes. Each snail possesses custom ratios!
        </p>
      </div>

      {/* Snail Cards Grid */}
      <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 overflow-y-auto max-h-[480px] px-1.5 py-2.5">
        {SNAILS.map((snail) => {
          const isP1 = p1SnailId === snail.id;
          const isP2 = p2SnailId === snail.id;
          const opac = snail.unlocked ? 'opacity-100' : 'opacity-70';

          // Selection styling border and shadow configurations
          let cardBorder = 'border-4 border-[#8B5E3C] shadow-[0_6px_0_0_#8B5E3C]';
          if (isP1) {
            cardBorder = 'border-4 border-[#718355] ring-4 ring-[#718355]/30 shadow-[0_6px_0_0_#718355]';
          } else if (isP2) {
            cardBorder = 'border-4 border-[#4E596F] ring-4 ring-[#4E596F]/30 shadow-[0_6px_0_0_#4E596F]';
          }

          return (
            <motion.div
              key={snail.id}
              whileHover={{ y: -4 }}
              className={`relative bg-white rounded-2xl p-4 flex flex-col justify-between transition-all duration-200 ${opac} ${cardBorder}`}
            >
              {/* Card Header rarity + stars */}
              <div className="flex items-center justify-between gap-1">
                <span className={`text-[9px] px-2.5 py-0.5 rounded-full font-sans font-black border-2 ${getRarityBadgeColor(snail.rarity)}`}>
                  {snail.rarity.toUpperCase()}
                </span>
                
                {/* Stars container */}
                <div className="flex gap-px text-[#8B5E3C]">
                  {[...Array(getRarityStars(snail.rarity))].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-current" />
                  ))}
                </div>
              </div>

              {/* Snail illustrated avatar */}
              <div className="flex justify-center py-2.5 relative bg-gradient-to-b from-[#E9F5DB]/40 to-transparent rounded-xl my-2.5 border border-dashed border-[#8B5E3C]/10">
                <SnailModel snail={snail} view="side" size={105} isAnimating={true} speedLevel={3} />
                
                {/* Unlocked lock badge */}
                {!snail.unlocked && (
                  <div className="absolute inset-0 bg-white/95 rounded-xl flex flex-col items-center justify-center p-3 text-center border-2 border-[#8B5E3C]/30">
                    <Lock className="w-5 h-5 text-[#8B5E3C]" />
                    <span className="text-[9px] font-display font-black text-[#8B5E3C] mt-1.5 leading-tight">
                      {snail.unlockRequirement}
                    </span>
                  </div>
                )}
              </div>

              {/* Description & Lore */}
              <div>
                <h3 className="text-sm font-display font-black text-[#8B5E3C] leading-none">
                  {snail.name}
                </h3>
                <p className="text-[10px] text-[#718355] leading-tight mt-1 min-h-[30px] font-display font-bold">
                  {snail.description}
                </p>
              </div>

              {/* Traits progress attributes bars */}
              <div className="border-t border-[#8B5E3C]/10 pt-2.5 my-2.5 flex flex-col gap-1.5 text-[9px] font-display text-[#718355]">
                {/* Trait 1: Top Speed */}
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-1 font-black">
                    <Gauge className="w-3 h-3 text-[#588157]" /> TOP SPEED
                  </span>
                  <div className="flex-1 bg-[#E9F5DB] h-2.5 rounded-full overflow-hidden flex max-w-[80px] border border-[#718355]/30">
                    <div className="bg-[#588157] h-full" style={{ width: `${snail.traits.speed * 10}%` }} />
                  </div>
                </div>

                {/* Trait 2: Acceleration */}
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-1 font-black">
                    <Zap className="w-3 h-3 text-[#8B5E3C]" /> SPRINT ACCEL
                  </span>
                  <div className="flex-1 bg-[#E9F5DB] h-2.5 rounded-full overflow-hidden flex max-w-[80px] border border-[#718355]/30">
                    <div className="bg-[#FFB703] h-full" style={{ width: `${snail.traits.acceleration * 10}%` }} />
                  </div>
                </div>

                {/* Trait 3: Luck */}
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-1 font-black">
                    <Heart className="w-3 h-3 text-rose-500" /> FLOWER LUCK
                  </span>
                  <div className="flex-1 bg-[#E9F5DB] h-2.5 rounded-full overflow-hidden flex max-w-[80px] border border-[#718355]/30">
                    <div className="bg-[#FFAFBD] h-full" style={{ width: `${snail.traits.luck * 10}%` }} />
                  </div>
                </div>
              </div>

              {/* Character selection buttons P1 & P2 */}
              <div className="grid grid-cols-2 gap-2 mt-1">
                {/* Select Player 1 button */}
                <button
                  onClick={() => snail.unlocked && setP1SnailId(snail.id)}
                  disabled={!snail.unlocked}
                  className={`py-1.5 px-2 rounded-xl text-[9px] font-display font-black cursor-pointer select-none transition-all ${
                    isP1
                      ? 'bg-[#718355] text-white border-2 border-[#4A5D23] shadow-inner'
                      : 'bg-[#C1DFAD]/40 text-[#4A5D23] border-2 border-[#718355] hover:bg-[#C1DFAD] shadow-[0_2px_0_0_#718355] active:translate-y-[1px] active:shadow-none'
                  }`}
                >
                  {isP1 ? (
                    <span className="flex items-center justify-center gap-1">
                      <Check className="w-3 h-3" /> P1 ACTIVE
                    </span>
                  ) : (
                    'SET PLAYER 1'
                  )}
                </button>

                {/* Select Player 2 button */}
                <button
                  onClick={() => snail.unlocked && setP2SnailId(snail.id)}
                  disabled={!snail.unlocked}
                  className={`py-1.5 px-2 rounded-xl text-[9px] font-display font-black cursor-pointer select-none transition-all ${
                    isP2
                      ? 'bg-[#4E596F] text-white border-2 border-[#2F3644] shadow-inner'
                      : 'bg-[#BBD3C5]/40 text-[#4E596F] border-2 border-[#4E596F] hover:bg-[#BBD3C5] shadow-[0_2px_0_0_#4E596F] active:translate-y-[1px] active:shadow-none'
                  }`}
                >
                  {isP2 ? (
                    <span className="flex items-center justify-center gap-1">
                      <Check className="w-3 h-3" /> P2 ACTIVE
                    </span>
                  ) : (
                    'SET PLAYER 2'
                  )}
                </button>
              </div>

            </motion.div>
          );
        })}
      </div>

    </div>
  );
};
