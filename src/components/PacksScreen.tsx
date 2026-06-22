import React from 'react';
import { motion } from 'motion/react';
import { QuestionPack } from '../types';
import { QUESTION_PACKS } from '../data';
import { ArrowLeft, Check, BookOpen, Star, HelpCircle } from 'lucide-react';

interface PacksScreenProps {
  onBack: () => void;
  activePackId: string;
  setActivePackId: (id: string) => void;
}

export const PacksScreen: React.FC<PacksScreenProps> = ({
  onBack,
  activePackId,
  setActivePackId,
}) => {
  const getDifficultyBadge = (difficulty: 'Easy' | 'Medium' | 'Hard') => {
    switch (difficulty) {
      case 'Hard':
        return 'bg-rose-100 text-rose-800 border-rose-200';
      case 'Medium':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'Easy':
      default:
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
    }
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

        <h2 className="text-xl md:text-2xl font-display font-black text-[#8B5E3C] tracking-tight flex items-center gap-1.5 font-display">
          📚 Question Packs
        </h2>

        <div className="text-[10px] text-[#4A5D23] font-display font-black bg-[#C1DFAD] px-3 py-1.5 rounded-full border-2 border-[#718355] shadow-sm">
          SELECT THEME FOR NEXT RACE
        </div>
      </div>

      {/* Description Context */}
      <div className="my-3 text-center max-w-lg mx-auto">
        <p className="text-xs text-[#718355] font-display font-bold">
          Customize your trivia sprint adventure. Choose which card pack gets loaded into the garden portals. Ready your mind for specialized biology queries!
        </p>
      </div>

      {/* Packs Selection Grid */}
      <div className="flex-1 flex flex-col sm:flex-row gap-5 items-center justify-center p-2">
        {QUESTION_PACKS.map((pack) => {
          const isActive = activePackId === pack.id;

          let cardBorder = 'border-4 border-[#8B5E3C] shadow-[0_6px_0_0_#8B5E3C]';
          if (isActive) {
            cardBorder = 'border-4 border-[#718355] ring-4 ring-[#718355]/30 shadow-[0_6px_0_0_#718355]';
          }

          return (
            <motion.div
              key={pack.id}
              whileHover={{ scale: 1.02, y: -4 }}
              onClick={() => setActivePackId(pack.id)}
              className={`w-full max-w-[260px] bg-white rounded-2xl p-5 flex flex-col justify-between items-center text-center cursor-pointer select-none transition-all duration-200 hover:shadow-md ${cardBorder}`}
            >
              {/* Grand Icon Circle with Gradient */}
              <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${pack.color} flex items-center justify-center text-3xl shadow-xs relative border-4 border-[#8B5E3C]`}>
                <span>{pack.icon}</span>
                {isActive && (
                  <div className="absolute -top-1.5 -right-1.5 bg-[#718355] text-white rounded-full p-1 border-2 border-white shadow-xs">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                )}
              </div>

              {/* Pack details */}
              <div className="mt-4">
                <span className={`text-[9px] px-2.5 py-0.5 rounded-full font-sans font-black border-2 ${getDifficultyBadge(pack.difficulty)}`}>
                  {pack.difficulty.toUpperCase()} DIFFICULTY
                </span>
                
                <h3 className="text-base font-display font-black text-[#8B5E3C] leading-tight mt-2.5">
                  {pack.name}
                </h3>
                
                <p className="text-[11px] text-[#718355] leading-normal mt-2 h-[50px] font-display font-medium">
                  {pack.description}
                </p>
              </div>

              {/* Status active banner */}
              <button
                className={`mt-4 w-full py-1.5 px-3 rounded-xl text-xs font-display font-black cursor-pointer transition-all ${
                  isActive
                    ? 'bg-[#718355] text-white border-2 border-[#4A5D23] shadow-inner'
                    : 'bg-white hover:bg-[#E9F5DB] text-[#8B5E3C] border-2 border-[#8B5E3C] shadow-[0_2px_0_0_#8B5E3C] active:translate-y-[1px] active:shadow-none'
                }`}
              >
                {isActive ? 'ACTIVE SELECTION' : 'SELECT PACK'}
              </button>
            </motion.div>
          );
        })}
      </div>

      {/* Whimsical info card details */}
      <div className="bg-[#C1DFAD] rounded-2xl p-3.5 text-center border-2 border-[#718355] shadow-xs max-w-lg mx-auto mb-2 text-[10px] select-none text-[#4A5D23] inline-flex items-center gap-2">
        <HelpCircle className="w-4 h-4 text-[#4A5D23] shrink-0" />
        <span className="font-display font-bold">
          Selecting a hard question pack gives your snail a larger speed index increase on correct answers, but slows you down much more on typos!
        </span>
      </div>

    </div>
  );
};
