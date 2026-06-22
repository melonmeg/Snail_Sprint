import React, { useEffect, useState, useRef } from 'react';
import { Snail, PlayerStats } from '../types';
import { SnailModel } from './SnailModel';
import { Compass, Flame, ShieldAlert, Sparkles, Trophy } from 'lucide-react';

interface RaceTrackProps {
  stats: PlayerStats;
  snail: Snail;
  isActive: boolean;
  playerIndex: number; // 0 for top player, 1 for bottom
}

interface SceneryItem {
  id: string;
  type: 'mushroom' | 'sunflower' | 'flower' | 'fence_left' | 'fence_right' | 'pebble' | 'butterfly' | 'dew_drop' | 'tree' | 'little_mushroom';
  xSide: number; // -1 to -0.2 (left), 0.2 to 1 (right), or 0 (on path)
  z: number;     // 0 (horizon) to 1.1 (past foreground)
  emoji: string;
  variant: number;
}

// Helper to render highly polished retro pixel-vibe SVGs for scenery
const renderPixelArtScenery = (type: string, variant: number) => {
  switch (type) {
    case 'tree':
      return (
        <svg viewBox="0 0 40 50" className="w-16 h-20 overflow-visible">
          {/* Detailed pixelated pine tree */}
          <rect x="17" y="32" width="6" height="15" fill="#5c3818" stroke="#3d2109" strokeWidth="1" />
          <path d="M 5 35 L 35 35 L 20 18 Z" fill="#2d5a27" stroke="#1c3b17" strokeWidth="1" />
          <path d="M 7 24 L 33 24 L 20 10 Z" fill="#356c2d" stroke="#1d4017" strokeWidth="1" />
          <path d="M 10 14 L 30 14 L 20 2 Z" fill="#42823b" stroke="#255520" strokeWidth="1" />
          {/* Highlights */}
          <polygon points="20,2 30,14 20,14" fill="#519a4a" opacity="0.35" />
          <polygon points="20,10 33,24 20,24" fill="#4a8f43" opacity="0.35" />
          <polygon points="20,18 35,35 20,35" fill="#3b7b34" opacity="0.35" />
        </svg>
      );
    case 'sunflower':
      return (
        <svg viewBox="0 0 30 45" className="w-12 h-18 overflow-visible">
          {/* sunflower stem & foliage */}
          <rect x="14" y="16" width="2" height="28" fill="#4d7c0f" />
          <path d="M 14 30 Q 8 28 10 24 Q 14 26 14 30 Z" fill="#3f6212" />
          <path d="M 16 25 Q 22 23 20 19 Q 16 21 16 25 Z" fill="#3f6212" />
          {/* Petals */}
          {[...Array(10)].map((_, i) => {
            const angle = (i * 360) / 10;
            return (
              <path
                key={i}
                d="M 15 15 L 12 2 Q 15 -1 18 2 Z"
                fill="#fbbf24"
                stroke="#d97706"
                strokeWidth="0.5"
                transform={`rotate(${angle} 15 15)`}
              />
            );
          })}
          {/* Dark fuzzy seed core */}
          <circle cx="15" cy="15" r="6" fill="#451a03" stroke="#78350f" strokeWidth="1" />
          <circle cx="13" cy="13" r="1.5" fill="#facc15" opacity="0.4" />
        </svg>
      );
    case 'mushroom':
      return (
        <svg viewBox="0 0 30 35" className="w-12 h-14 overflow-visible">
          {/* Classic big red amanita mushroom */}
          <rect x="12" y="18" width="6" height="15" rx="2" fill="#fafaf9" stroke="#d6d3d1" strokeWidth="1" />
          <ellipse cx="15" cy="30" rx="5" ry="1.5" fill="#e7e5e4" />
          {/* Cap */}
          <path d="M 4 18 Q 15 2 26 18 Q 15 21 4 18 Z" fill="#e11d48" stroke="#9f1239" strokeWidth="1.5" />
          {/* Polka dots */}
          <circle cx="9" cy="11" r="2" fill="white" />
          <circle cx="21" cy="10" r="2.2" fill="white" />
          <circle cx="15" cy="15" r="1.6" fill="white" />
          <circle cx="7" cy="16" r="1" fill="white" />
          <circle cx="23" cy="15" r="1" fill="white" />
        </svg>
      );
    case 'little_mushroom':
      return (
        <svg viewBox="0 0 30 30" className="w-10 h-10 overflow-visible">
          {/* Cluster of small mushrooms */}
          <g transform="translate(5, 7) rotate(-12)">
            <rect x="7" y="10" width="3" height="10" fill="#f5f5f4" stroke="#d6d3d1" strokeWidth="0.5" />
            <path d="M 2 11 Q 8.5 3 15 11 Z" fill="#ea580c" stroke="#9a3412" strokeWidth="0.8" />
            <circle cx="6" cy="8" r="0.8" fill="white" />
            <circle cx="11" cy="8" r="0.8" fill="white" />
          </g>
          <g transform="translate(13, 11) rotate(14) scale(0.75)">
            <rect x="7" y="10" width="3" height="10" fill="#f5f5f4" stroke="#d6d3d1" strokeWidth="0.5" />
            <path d="M 2 11 Q 8.5 3 15 11 Z" fill="#f43f5e" stroke="#9f1239" strokeWidth="0.8" />
            <circle cx="7" cy="7" r="0.8" fill="white" />
          </g>
        </svg>
      );
    case 'flower':
      return (
        <svg viewBox="0 0 25 30" className="w-8 h-10 overflow-visible">
          {/* Vibrant woodland blossom */}
          <rect x="11" y="11" width="2" height="16" fill="#166534" />
          <circle cx="12" cy="10" r="6.5" fill={variant === 1 ? '#a855f7' : '#db2777'} />
          <circle cx="8.5" cy="6.5" r="3.5" fill={variant === 1 ? '#c084fc' : '#f472b6'} />
          <circle cx="15.5" cy="6.5" r="3.5" fill={variant === 1 ? '#c084fc' : '#f472b6'} />
          <circle cx="15.5" cy="13.5" r="3.5" fill={variant === 1 ? '#c084fc' : '#f472b6'} />
          <circle cx="8.5" cy="13.5" r="3.5" fill={variant === 1 ? '#c084fc' : '#f472b6'} />
          <circle cx="12" cy="10" r="2.5" fill="#facc15" />
        </svg>
      );
    case 'fence_left':
    case 'fence_right':
      return (
        <svg viewBox="0 0 36 28" className="w-12 h-9 overflow-visible">
          {/* Detailed boundary fence block */}
          <g stroke="#451a03" strokeWidth="1">
            {/* Left post */}
            <rect x="6" y="3" width="5" height="23" fill="#78350f" />
            <polygon points="6,3 8.5,0 11,3" fill="#92400e" />
            {/* Right post */}
            <rect x="25" y="3" width="5" height="23" fill="#78350f" />
            <polygon points="25,3 27.5,0 30,3" fill="#92400e" />
            {/* Double rails */}
            <rect x="1" y="7" width="34" height="4.5" fill="#78350f" />
            <rect x="1" y="17" width="34" height="4.5" fill="#78350f" />
          </g>
        </svg>
      );
    case 'pebble':
      return (
        <svg viewBox="0 0 20 14" className="w-5 h-4 overflow-visible">
          {/* Faceted grey dirt-track pebbles */}
          <path d="M 2 10 Q 5 2 13 3 Q 18 7 16 12 Q 9 14 2 10 Z" fill="#64748b" stroke="#334155" strokeWidth="1" />
          <path d="M 3 8 Q 6 4 10 4" fill="none" stroke="#94a3b8" strokeWidth="1" />
          <path d="M 9 11 Q 14 8 14 11" fill="none" stroke="#475569" strokeWidth="1" />
        </svg>
      );
    case 'butterfly':
      return (
        <svg viewBox="0 0 20 20" className="w-8 h-8 overflow-visible">
          {/* Coquetting flapping forest butterfly */}
          <rect x="9" y="4" width="2" height="12" rx="1" fill="#0f172a" />
          <path d="M 9 10 C 2 3 -1 13 9 11 Z" fill="#38bdf8" stroke="#0369a1" strokeWidth="1" />
          <path d="M 11 10 C 18 3 21 13 11 11 Z" fill="#38bdf8" stroke="#0369a1" strokeWidth="1" />
          <circle cx="5" cy="8" r="0.8" fill="white" />
          <circle cx="15" cy="8" r="0.8" fill="white" />
        </svg>
      );
    case 'dew_drop':
      return (
        <svg viewBox="0 0 16 22" className="w-5 h-7 overflow-visible">
          {/* Luminous, translucent blue teardrop dew item */}
          <path d="M 8 1 Q 15 11 14 16 A 6 6 0 0 1 2 16 Q 1 11 8 1 Z" fill="#38bdf8" fillOpacity="0.85" stroke="#0284c7" strokeWidth="1" />
          <circle cx="6" cy="13" r="1.5" fill="white" opacity="0.8" />
        </svg>
      );
    default:
      return null;
  }
};

export interface FloatingEmojiItem {
  id: string;
  emoji: string;
  xSide: number; // -0.5 to 0.5 (aligned to the sandy lane)
  z: number;     // 0 (horizon) to 1.25 (foreground)
  speed: number;
  size: number;
}

export const RaceTrack: React.FC<RaceTrackProps> = ({
  stats,
  snail,
  isActive,
  playerIndex,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 600, height: 260 });
  const [scenery, setScenery] = useState<SceneryItem[]>([]);
  const [floatingEmojis, setFloatingEmojis] = useState<FloatingEmojiItem[]>([]);
  const prevCorrectCount = useRef<number>(stats.correctAnswers);
  const requestRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(0);

  // Measure container using ResizeObserver for precise sizing in split screens
  useEffect(() => {
    if (!containerRef.current) return;
    
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setDimensions({
          width: entry.contentRect.width || 600,
          height: entry.contentRect.height || 260,
        });
      }
    });

    resizeObserver.observe(containerRef.current);
    return () => resizeObserver.disconnect();
  }, []);

  // Initialize scenery items distributed at different Z depths
  useEffect(() => {
    const items: SceneryItem[] = [
      { id: 'sc1', type: 'tree', xSide: -0.75, z: 0.05, emoji: '🌲', variant: 0 },
      { id: 'sc2', type: 'tree', xSide: 0.85, z: 0.15, emoji: '🌲', variant: 1 },
      { id: 'sc3', type: 'tree', xSide: -0.85, z: 0.65, emoji: '🌲', variant: 2 },
      { id: 'sc7', type: 'mushroom', xSide: -0.6, z: 0.25, emoji: '🍄', variant: 0 },
      { id: 'sc8', type: 'mushroom', xSide: 0.45, z: 0.55, emoji: '🍄', variant: 1 },
      { id: 'sc9', type: 'little_mushroom', xSide: -0.45, z: 0.9, emoji: '🍄', variant: 0 },
      { id: 'sc10', type: 'little_mushroom', xSide: 0.5, z: 0.35, emoji: '🍄', variant: 1 },
      { id: 'sc11', type: 'flower', xSide: -0.7, z: 0.3, emoji: '🌸', variant: 0 },
      { id: 'sc12', type: 'flower', xSide: 0.75, z: 0.75, emoji: '🌷', variant: 1 },
      { id: 'sc13', type: 'fence_left', xSide: -0.28, z: 0.2, emoji: '🪵', variant: 0 },
      { id: 'sc14', type: 'fence_right', xSide: 0.28, z: 0.45, emoji: '🪵', variant: 0 },
      { id: 'sc15', type: 'fence_left', xSide: -0.28, z: 0.85, emoji: '🪵', variant: 0 },
    ];
    setScenery(items);
  }, []);

  // Monitor correct answers and spawn floating emojis as rewards
  useEffect(() => {
    if (stats.correctAnswers > prevCorrectCount.current) {
      // Spawn a wave of 8 pretty miniature reward emojis at the horizon
      const rewards = ['✨', '⭐', '🌸', '🍃', '🔥', '🍀', '⚡', '🏆', '🎯', '❤️'];
      const newEmojis: FloatingEmojiItem[] = [];
      for (let i = 0; i < 8; i++) {
        const randEmoji = rewards[Math.floor(Math.random() * rewards.length)];
        newEmojis.push({
          id: `em-${Date.now()}-${i}-${Math.random()}`,
          emoji: randEmoji,
          xSide: (Math.random() - 0.5) * 0.4, // exactly aligned on the road/track lane
          z: 0.05 + Math.random() * 0.1,      // initial horizon entry points
          speed: 1.0 + Math.random() * 0.6,   // forward velocity rate
          size: 14 + Math.random() * 8,       // charming smaller size
        });
      }
      setFloatingEmojis((prev) => [...prev, ...newEmojis]);
    }
    prevCorrectCount.current = stats.correctAnswers;
  }, [stats.correctAnswers]);

  // Frame calculation for real-time scrolling parallax of lines and floating rewards
  useEffect(() => {
    const updateParallax = (time: number) => {
      if (lastTimeRef.current === 0) lastTimeRef.current = time;
      const dt = (time - lastTimeRef.current) / 1000;
      lastTimeRef.current = time;

      // Rate of Z-advancement depends on current speed
      const speedTerm = stats.currentSpeed * 0.18; 

      if (stats.progress < 100) {
        setScenery((prev) =>
          prev.map((item) => {
            let nextZ = item.z + speedTerm * dt;
            let nextXSide = item.xSide;

            // Loop back to horizon when it moves past user
            if (nextZ > 1.25) {
              nextZ = 0;
              // Reset spatial lanes to guarantee clean, realistic alignment
              if (item.type === 'fence_left') {
                nextXSide = -0.28;
              } else if (item.type === 'fence_right') {
                nextXSide = 0.28;
              } else {
                // background / forest items on the fields
                const isLeft = Math.random() < 0.5;
                nextXSide = isLeft ? (-0.48 - Math.random() * 0.4) : (0.48 + Math.random() * 0.4);
              }
            }

            return { ...item, z: nextZ, xSide: nextXSide };
          })
        );

        setFloatingEmojis((prev) =>
          prev
            .map((item) => {
              // Floating items rush forward scaled on snail speed + individual momentum
              const step = (speedTerm + item.speed) * 1.6;
              return { ...item, z: item.z + step * dt };
            })
            .filter((item) => item.z <= 1.25)
        );
      }

      requestRef.current = requestAnimationFrame(updateParallax);
    };

    requestRef.current = requestAnimationFrame(updateParallax);
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [stats.currentSpeed, stats.progress]);

  // Horizon point calculations
  const horizonY = dimensions.height * 0.28;
  const horizonX = dimensions.width / 2;

  // Render floating emojis as they rush down the perspective road
  const renderFloatingEmojisMesh = () => {
    return floatingEmojis.map((item) => {
      const scale = Math.pow(item.z, 2.3) * 1.5 + 0.35;
      const y = horizonY + item.z * (dimensions.height - horizonY);
      const roadSplay = dimensions.width * 0.35;
      const x = horizonX + item.xSide * roadSplay * item.z;
      const opacity = Math.min(1, item.z * 5.0);

      if (y < 0 || y > dimensions.height + 40) return null;

      return (
        <div
          key={item.id}
          className="absolute select-none pointer-events-none transform -translate-x-1/2 -translate-y-1/2 transition-opacity duration-150 animate-pulse text-center"
          style={{
            left: `${x}px`,
            top: `${y}px`,
            transform: `translate(-50%, -50%) scale(${scale})`,
            zIndex: Math.floor(item.z * 110),
            opacity: opacity,
            fontSize: `${item.size}px`,
          }}
        >
          {item.emoji}
        </div>
      );
    });
  };

  // Render scenery elements projected onto the 2D plane but scaled down to not be distracting
  const renderSceneryMesh = () => {
    return scenery.map((item) => {
      // Scale is reduced by over 50% from original size to keep focus on gameplay
      const scale = (Math.pow(item.z, 2.5) * 1.5 + 0.12) * 0.45;
      const y = horizonY + item.z * (dimensions.height - horizonY);
      const roadSplay = dimensions.width * 0.35;
      const x = horizonX + item.xSide * roadSplay * item.z;
      const opacity = Math.min(0.7, item.z * 2.5);

      if (y < 0 || y > dimensions.height + 40) return null;

      return (
        <div
          key={item.id}
          className="absolute select-none pointer-events-none transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center justify-center transition-opacity duration-250"
          style={{
            left: `${x}px`,
            top: `${y}px`,
            transform: `translate(-50%, -50%) scale(${scale})`,
            zIndex: Math.floor(item.z * 95),
            opacity: opacity,
          }}
        >
          {/* Subtle drop shadow */}
          <div className="absolute w-4 h-1 bg-black/5 rounded-full blur-[1px] translate-y-3" />
          {renderPixelArtScenery(item.type, item.variant)}
        </div>
      );
    });
  };

  // Render dynamic track dividers dotted pattern scrolling down
  const renderTrackLines = () => {
    const linesCount = 5;
    const scrollFactor = (stats.progress * 4) % 1; 

    return [...Array(linesCount)].map((_, i) => {
      const z = ((i - scrollFactor) / (linesCount - 1)) * 1.1;
      if (z <= 0 || z > 1) return null;

      const scale = Math.pow(z, 2);
      const y = horizonY + z * (dimensions.height - horizonY);
      const lineWidth = 3.5 + scale * 18;
      const x = horizonX;

      return (
        <div
          key={i}
          className="absolute bg-[#eed9bf]/40 rounded-full -translate-x-1/2 h-1 overflow-hidden"
          style={{
            left: `${x}px`,
            top: `${y}px`,
            width: `${lineWidth}px`,
            opacity: Math.min(0.8, z * 2),
            zIndex: 10,
          }}
        />
      );
    });
  };

  // Calculate finish line emergence
  const renderFinishLine = () => {
    if (stats.progress < 80) return null;

    const z = (stats.progress - 80) / 20; 
    const scale = Math.pow(z, 2.7) * 3.2 + 0.15;
    const y = horizonY + z * (dimensions.height - horizonY);

    return (
      <div
        className="absolute flex flex-col items-center justify-end pointer-events-none"
        style={{
          left: `${horizonX}px`,
          top: `${y}px`,
          transform: `translate(-50%, -85%) scale(${scale})`,
          zIndex: Math.floor(z * 99),
          opacity: Math.min(1, z * 6),
        }}
      >
        {/* Banner shadow */}
        <div className="w-36 h-2 bg-black/10 rounded-full blur-[1px] translate-y-32" />

        <div className="relative w-48 h-32 flex flex-col items-center justify-end">
          {/* Giant pink finish flower centered behind banner */}
          <div className="absolute top-0">
            <svg viewBox="0 0 80 80" className="w-24 h-24 animate-spin-slow">
              {/* Petals */}
              {[...Array(8)].map((_, i) => (
                <path
                  key={i}
                  d="M 40 40 Q 15 15 40 5 Q 65 15 40 40"
                  fill="#ff8fa3"
                  stroke="#ff4d6d"
                  strokeWidth="1.5"
                  transform={`rotate(${i * 45} 40 40)`}
                />
              ))}
              {/* Inner petal layer */}
              {[...Array(8)].map((_, i) => (
                <path
                  key={i}
                  d="M 40 40 Q 25 25 40 18 Q 55 25 40 40"
                  fill="#ffb3c1"
                  transform={`rotate(${i * 45} 40 40)`}
                />
              ))}
              {/* Yellow Core */}
              <circle cx="40" cy="40" r="12" fill="#ffb703" stroke="#fb8500" strokeWidth="2" />
              <circle cx="37" cy="37" r="3" fill="white" opacity="0.4" />
            </svg>
          </div>

          {/* Arch wooden pillars */}
          <div className="absolute inset-x-4 bottom-0 h-28 flex justify-between">
            <div className="w-2 h-full bg-[#7a4c24] border-x border-[#3d1e03]" />
            <div className="w-2 h-full bg-[#7a4c24] border-x border-[#3d1e03]" />
          </div>

          {/* Connected pixel Checkered Banner */}
          <div className="absolute top-10 w-44 bg-stone-50 border-2 border-[#5c3e21] shadow-md flex flex-col items-center py-1">
            {/* Top checks */}
            <div className="w-full h-1.5 flex overflow-hidden">
              {[...Array(14)].map((_, i) => (
                <div
                  key={i}
                  className={`flex-1 h-full ${i % 2 === 0 ? 'bg-slate-800' : 'bg-white'}`}
                />
              ))}
            </div>
            {/* Middle title label */}
            <div className="px-3 py-0.5 mt-0.5 text-[#5c3e21] font-display font-black text-[7px] leading-none uppercase tracking-wider text-center">
              🌻 FINISH FLOWER 🌸
            </div>
            {/* Bottom checks */}
            <div className="w-full h-1.5 flex mt-1 overflow-hidden">
              {[...Array(14)].map((_, i) => (
                <div
                  key={i}
                  className={`flex-1 h-full ${i % 2 === 1 ? 'bg-slate-800' : 'bg-white'}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div
      ref={containerRef}
      className="relative flex-1 min-h-[190px] h-full overflow-hidden bg-gradient-to-b from-[#eaf4ec] via-[#f4faf2] to-[#edf6ee] border-y-4 border-[#8B5E3C] flex flex-col justify-between select-none"
    >
      {/* HUD Bar - Rounded safe layout banner */}
      <div className="absolute top-2 inset-x-3 z-30 flex items-center justify-between gap-2 pointer-events-none">
        {/* Left Side: Avatar & Name */}
        <div className="bg-white border-2 border-[#8B5E3C] px-3 py-1 rounded-2xl shadow-sm flex items-center gap-1.5 pointer-events-auto">
          <span className="text-xl leading-none filter drop-shadow-sm">{snail.emoji}</span>
          <div>
            <div className="text-[11px] font-display font-black text-[#8B5E3C] leading-none">
              P{playerIndex + 1}: {stats.name}
            </div>
            <div className="text-[8px] font-display text-[#718355] font-black leading-none mt-0.5 uppercase tracking-wide">
              {snail.rarity} Snail
            </div>
          </div>
        </div>

        {/* Center Indicators */}
        <div className="flex gap-2 pointer-events-auto">
          {/* Speed badge */}
          <div className="bg-white border-2 border-[#8B5E3C] px-3 py-1 rounded-2xl flex items-center gap-1.5 shadow-sm">
            <Compass className="w-3.5 h-3.5 text-[#8B5E3C] animate-spin-slow" />
            <div>
              <span className="text-xs font-mono font-black text-[#8B5E3C]">
                {stats.currentSpeed.toFixed(1)}
              </span>
              <span className="text-[8px] font-display font-black text-[#718355] ml-0.5">cm/s</span>
            </div>
          </div>

          {/* Snail Boost Streak Gauge */}
          {stats.streak > 0 && (
            <div className="bg-[#FFE5B4] border-2 border-[#8B5E3C] px-3 py-1 rounded-2xl flex items-center gap-1 shadow-sm animate-pulse">
              <Flame className="w-3.5 h-3.5 text-amber-600 fill-amber-300" />
              <span className="text-xs font-mono font-black text-[#8B5E3C]">x{stats.streak}</span>
            </div>
          )}
        </div>

        {/* Right progress tracker */}
        <div className="bg-white border-2 border-[#8B5E3C] px-3.5 py-1 rounded-2xl shadow-sm flex items-center gap-2 pointer-events-auto text-[#8B5E3C] font-display">
          <span className="text-[10px] font-black">Distance:</span>
          <span className="text-xs font-mono font-black">{Math.floor(stats.progress)}%</span>
        </div>
      </div>

      {/* Speed Feedback Message Overlay */}
      {stats.speedMessage && (
        <div className="absolute top-14 left-1/2 transform -translate-x-1/2 z-40">
          <div className={`px-3 py-1 rounded-full shadow-md text-xs font-display font-bold border border-white text-white flex items-center gap-1 ${
            stats.lastAccuracyResult === 'correct' 
              ? 'bg-emerald-500 animate-bounce' 
              : 'bg-rose-500 animate-wiggle'
          }`}>
            {stats.lastAccuracyResult === 'correct' ? <Sparkles className="w-3.5 h-3.5" /> : <ShieldAlert className="w-3.5 h-3.5" />}
            {stats.speedMessage}
          </div>
        </div>
      )}

      {/* Pixelated Forest Canopy horizon & Sky */}
      <div className="absolute top-0 inset-x-0 h-16 bg-gradient-to-b from-[#c0e0e5] via-[#d7edf1] to-[#eaf4ec] flex items-end justify-center overflow-hidden">
        {/* Soft floating fluffy backdrop clouds */}
        <div className="absolute left-[15%] top-2 bg-white/50 rounded-full w-12 h-3 blur-[2px]" />
        <div className="absolute right-[22%] top-3 bg-white/60 rounded-full w-16 h-4 blur-[2px]" />

        {/* Parallax layered forest skyline */}
        <svg viewBox="0 0 100 20" preserveAspectRatio="none" className="absolute bottom-0 inset-x-0 h-8 w-full opacity-45 select-none pointer-events-none">
          {/* Back forest layer */}
          <path
            d="M 0 20 L 0 11 L 3 7 L 4 10 L 8 3 L 11 9 L 15 5 L 18 11 L 23 2 L 26 8 L 30 4 L 34 10 L 38 6 L 42 13 L 46 7 L 50 14 L 53 9 L 57 15 L 62 7 L 65 11 L 69 3 L 73 10 L 77 5 L 80 9 L 84 4 L 88 11 L 92 5 L 95 10 L 100 3 L 100 20 Z"
            fill="#34d399"
          />
          {/* Front forest layer */}
          <path
            d="M 0 20 L 0 14 L 5 10 L 10 15 L 14 9 L 19 14 L 24 7 L 29 13 L 35 10 L 40 15 L 45 11 L 50 16 L 55 12 L 60 15 L 65 10 L 70 14 L 75 8 L 80 13 L 85 9 L 90 14 L 94 10 L 100 15 L 100 20 Z"
            fill="#059669"
            opacity="0.85"
          />
        </svg>
      </div>

      {/* 3D Track Board */}
      <div className="absolute inset-0 top-14">
        {/* Wide Curved textured track and grass fields */}
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
          {/* Background Field Base */}
          <rect x="0" y="0" width="100" height="100" fill="#a3db9a" />
          
          {/* Soil/Sand Trail Base */}
          <path d="M 46 0 L 54 0 L 82 100 L 18 100 Z" fill="#ebd2b3" />
          
          {/* Darker dirt shoreline outline */}
          <path d="M 46 0 L 47 0 L 19 100 L 18 100 Z" fill="#cfb291" />
          <path d="M 53 0 L 54 0 L 82 100 L 81 100 Z" fill="#cfb291" />

          {/* Jagged / Pixelated Steps left grass border shoulder */}
          <path d="M 0 0 L 46 0 L 45 15 L 43 15 L 41 35 L 38 35 L 36 55 L 32 55 L 29 80 L 25 80 L 21 100 L 0 100 Z" fill="#7ecd72" />
          <path d="M 0 0 L 45 0 L 44 15 L 42 15 L 40 35 L 37 35 L 35 55 L 31 55 L 28 80 L 24 80 L 20 100 L 0 100 Z" fill="#589e47" />

          {/* Jagged / Pixelated Steps right grass border shoulder */}
          <path d="M 100 0 L 54 0 L 55 15 L 57 15 L 59 35 L 62 35 L 64 55 L 68 55 L 71 80 L 75 80 L 79 100 L 100 100 Z" fill="#7ecd72" />
          <path d="M 100 0 L 55 0 L 56 15 L 58 15 L 60 35 L 63 35 L 65 55 L 69 55 L 72 80 L 76 80 L 80 100 L 100 100 Z" fill="#589e47" />

          {/* Textured soil horizontal perspective slots */}
          <path d="M 45 10 L 55 10" stroke="#c0a689" strokeWidth="0.5" strokeLinecap="round" />
          <path d="M 41 32 L 59 32" stroke="#c0a689" strokeWidth="0.8" strokeLinecap="round" />
          <path d="M 36 56 L 64 56" stroke="#c0a689" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M 29 78 L 71 78" stroke="#c0a689" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M 21 95 L 79 95" stroke="#c0a689" strokeWidth="2.0" strokeLinecap="round" />

          {/* Sandy gravel tracks broadening with lane */}
          <path d="M 49.5 0 L 50.5 0 L 51.5 100 L 48.5 100 Z" fill="#eedcbd" opacity="0.45" />

          {/* Pebbles grit scattered on the path */}
          <circle cx="48" cy="8" r="0.32" fill="#8c6d50" opacity="0.7" />
          <circle cx="51" cy="15" r="0.45" fill="#8c6d50" opacity="0.7" />
          <circle cx="45" cy="27" r="0.6" fill="#8c6d50" opacity="0.6" />
          <circle cx="53" cy="42" r="0.7" fill="#8c6d50" opacity="0.6" />
          <circle cx="38" cy="62" r="0.95" fill="#8c6d50" opacity="0.5" />
          <circle cx="64" cy="74" r="1.1" fill="#8c6d50" opacity="0.5" />
          <circle cx="42" cy="88" r="1.4" fill="#8c6d50" opacity="0.5" />
          <circle cx="57" cy="94" r="1.3" fill="#8c6d50" opacity="0.5" />

          {/* Small decorative blossom dot patches on fields */}
          <circle cx="8" cy="12" r="0.8" fill="#ec4899" />
          <circle cx="14" cy="44" r="1.0" fill="#facc15" />
          <circle cx="6" cy="75" r="1.4" fill="#bcf08d" />
          <circle cx="94" cy="18" r="0.8" fill="#ef4444" />
          <circle cx="88" cy="55" r="1.1" fill="#a855f7" />
          <circle cx="95" cy="82" r="1.4" fill="#fae8ff" />
        </svg>

        {/* Parallax road guidelines */}
        {renderTrackLines()}

        {/* Finish line flowers checkered gate banner */}
        {renderFinishLine()}

        {/* Beautiful high quality correct answer floating reward emojis */}
        {renderFloatingEmojisMesh()}

        {/* Downscaled decorative background elements */}
        {renderSceneryMesh()}
      </div>

      {/* Snail Rear Character sitting at bottom center */}
      <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 z-35">
        {stats.finishTime !== null ? (
          <div className="flex flex-col items-center animate-bounce">
            <Trophy className="w-5 h-5 text-amber-500 fill-amber-100 animate-pulse" />
            <SnailModel
              snail={snail}
              view="side"
              isAnimating={true}
              speedLevel={0}
              size={dimensions.height * 0.32}
            />
            <div className="bg-amber-100 border border-amber-300 text-[10px] text-amber-800 px-1.5 py-0.5 rounded-full font-bold -mt-2 flex items-center gap-0.5 shadow-xs">
              👑 {stats.finishTime.toFixed(2)}s
            </div>
          </div>
        ) : (
          <SnailModel
            snail={snail}
            view="rear"
            isAnimating={stats.currentSpeed > 0}
            speedLevel={stats.currentSpeed}
            size={dimensions.height * 0.4}
          />
        )}
      </div>

      {/* Horizontal glowing finish ribbon line */}
      <div className="absolute bottom-0 inset-x-0 h-1.5 bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-400 opacity-20 border-b border-white z-40 pointer-events-none" />
    </div>
  );
};
