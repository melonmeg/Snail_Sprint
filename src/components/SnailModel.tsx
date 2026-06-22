import React from 'react';
import { motion } from 'motion/react';
import { Snail } from '../types';

interface SnailModelProps {
  snail: Snail;
  view?: 'side' | 'rear';
  isAnimating?: boolean;
  speedLevel?: number; // 0 to 10 scale
  size?: number;
}

export const SnailModel: React.FC<SnailModelProps> = ({
  snail,
  view = 'side',
  isAnimating = true,
  speedLevel = 2,
  size = 120,
}) => {
  const { color, shellColor, shellPattern, id } = snail;

  // Faster speed = quicker wiggle & jitter
  const speedFactor = Math.max(0.3, 1.8 - (speedLevel / 10) * 1.5);
  const tiltDuration = speedFactor;
  const stretchDuration = speedFactor * 1.2;

  // Custom shells & accessories for snail personalities
  const renderAccessory = () => {
    if (id === 'sunflower_snail') {
      // Sunflower petals crown around the neck/base of the shell
      return (
        <g id="sunflower-accessory">
          {[...Array(8)].map((_, i) => {
            const angle = (i * 360) / 8;
            return (
              <path
                key={i}
                d="M 0 0 C -10 -20 10 -20 0 0"
                fill="#ffb703"
                stroke="#fb8500"
                strokeWidth="1.5"
                transform={`translate(35, 70) rotate(${angle}) scale(0.6)`}
              />
            );
          })}
          <circle cx="35" cy="70" r="4" fill="#603813" />
        </g>
      );
    }
    if (id === 'amanita_snail') {
      // Mushroom cap hat on the snail head stalk!
      return (
        <g id="amanita-hat" transform="translate(18, 5) scale(0.7)">
          <path d="M 0 10 Q 15 -10 30 10 Z" fill="#d90429" stroke="#900" strokeWidth="2" />
          <path d="M 3 10 Q 15 15 27 10 Z" fill="#f8f9fa" />
          <circle cx="9" cy="2" r="2.5" fill="white" />
          <circle cx="21" cy="4" r="2.5" fill="white" />
          <circle cx="15" cy="8" r="1.5" fill="white" />
        </g>
      );
    }
    if (id === 'moon_dew_snail') {
      // Sparking starlight halo above shell
      return (
        <g id="moon-accessory">
          <motion.path
            d="M 50 15 L 53 23 L 61 23 L 55 28 L 57 36 L 50 31 L 43 36 L 45 28 L 39 23 L 47 23 Z"
            fill="#ffeb3b"
            opacity="0.9"
            animate={{ scale: [1, 1.2, 1], rotate: [0, 15, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
            transform="translate(10, 5) scale(0.6)"
          />
        </g>
      );
    }
    if (id === 'prism_snail') {
      // Rainbow shimmer particles
      return (
        <g id="prism-rainbow">
          <path d="M 10 50 A 40 40 0 0 1 90 50" fill="none" stroke="rgba(251,113,133,0.4)" strokeWidth="6" />
          <path d="M 15 50 A 35 35 0 0 1 85 50" fill="none" stroke="rgba(253,224,71,0.4)" strokeWidth="4" />
          <path d="M 20 50 A 30 30 0 0 1 80 50" fill="none" stroke="rgba(34,211,238,0.4)" strokeWidth="2" />
        </g>
      );
    }
    return null;
  };

  const renderShellPattern = () => {
    switch (shellPattern) {
      case 'spiral':
        return (
          <path
            d="M 75 65 C 65 35 95 25 105 45 C 115 65 85 85 65 65 C 45 45 85 5 115 25 C 135 55 55 105 35 65"
            fill="none"
            stroke="rgba(0, 0, 0, 0.15)"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        );
      case 'stripes':
        return (
          <g opacity="0.25">
            <path d="M 45 55 A 35 35 0 0 1 115 55" fill="none" stroke="black" strokeWidth="4" />
            <path d="M 52 42 A 35 35 0 0 1 108 42" fill="none" stroke="black" strokeWidth="4" />
            <path d="M 60 30 A 35 35 0 0 1 100 30" fill="none" stroke="black" strokeWidth="4" />
          </g>
        );
      case 'spots':
        return (
          <g fill="rgba(255, 255, 255, 0.55)" opacity="0.9">
            <circle cx="55" cy="45" r="5" />
            <circle cx="75" cy="35" r="7" />
            <circle cx="95" cy="42" r="5.5" />
            <circle cx="110" cy="55" r="4" />
            <circle cx="78" cy="65" r="6" />
            <circle cx="62" cy="70" r="4.5" />
            <circle cx="92" cy="60" r="5" />
          </g>
        );
      case 'solid':
      default:
        return (
          <circle
            cx="80"
            cy="55"
            r="22"
            fill="none"
            stroke="rgba(0, 0, 0, 0.08)"
            strokeWidth="5"
          />
        );
    }
  };

  if (view === 'side') {
    // Elegant profile view: snail moving from left to right
    return (
      <div style={{ width: size, height: size }} className="relative flex items-center justify-center select-none">
        {/* Animated slime bubbles behind shell when speeding */}
        {isAnimating && speedLevel > 3 && (
          <div className="absolute left-0 bottom-4 flex gap-1 items-end overflow-visible pointer-events-none">
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={i}
                className="rounded-full bg-amber-100/65 border border-amber-200/40"
                style={{ width: 8 + i * 3, height: 8 + i * 3 }}
                animate={{
                  y: [0, -15, -30],
                  x: [0, -10, -25],
                  opacity: [1, 0.8, 0],
                  scale: [0.8, 1.2, 0.5],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 0.8 + i * 0.3,
                  delay: i * 0.2,
                  ease: 'easeOut',
                }}
              />
            ))}
          </div>
        )}

        <svg viewBox="0 0 150 110" width="100%" height="100%" className="overflow-visible">
          {/* Subtle floor shadow */}
          <ellipse cx="75" cy="98" rx="55" ry="6" fill="rgba(96,115,77,0.15)" />

          {/* Snail Body (Foot + Neck) */}
          <motion.g
            animate={
              isAnimating
                ? {
                    scaleY: [1, 0.95, 1.05, 1],
                    skewX: [0, -2, 2, 0],
                  }
                : {}
            }
            transition={{
              repeat: Infinity,
              duration: stretchDuration,
              ease: 'easeInOut',
            }}
          >
            {/* Long flat foot path glide */}
            <path
              d="M 10 95 C 20 95 40 92 65 92 C 90 92 110 93 130 95 C 140 96 145 93 138 88 C 130 82 120 85 105 85 C 80 85 55 86 30 86 C 18 86 10 88 10 95"
              fill={color}
              stroke="rgba(0,0,0,0.1)"
              strokeWidth="1.5"
            />

            {/* Rising Neck & Head */}
            <path
              d="M 12 90 C 15 75 18 55 26 32 C 28 26 36 26 38 32 C 44 48 45 70 45 88 Z"
              fill={color}
            />

            {/* Rosy blush cheeks */}
            <circle cx="28" cy="42" r="3.5" fill="#f43f5e" opacity="0.5" />

            {/* Eyestalk 1 */}
            <motion.g
              animate={isAnimating ? { rotate: [-5, 8, -5] } : {}}
              transition={{ repeat: Infinity, duration: tiltDuration * 1.5, ease: 'easeInOut' }}
              style={{ originX: '28px', originY: '32px' }}
            >
              <line x1="28" y1="32" x2="24" y2="15" stroke={color} strokeWidth="3.5" strokeLinecap="round" />
              <circle cx="24" cy="15" r="5" fill={color} />
              <circle cx="24" cy="15" r="2.2" fill="white" />
              <circle cx="23.5" cy="14.5" r="1.1" fill="black" />
            </motion.g>

            {/* Eyestalk 2 */}
            <motion.g
              animate={isAnimating ? { rotate: [6, -8, 6] } : {}}
              transition={{ repeat: Infinity, duration: tiltDuration * 1.3, ease: 'easeInOut', delay: 0.1 }}
              style={{ originX: '34px', originY: '32px' }}
            >
              <line x1="34" y1="32" x2="38" y2="13" stroke={color} strokeWidth="3.5" strokeLinecap="round" />
              <circle cx="38" cy="13" r="5" fill={color} />
              <circle cx="38" cy="13" r="2.2" fill="white" />
              <circle cx="37.5" cy="12.5" r="1.1" fill="black" />
            </motion.g>

            {/* Cute tiny mouth */}
            <path d="M 23 48 Q 26 51 28 48" fill="none" stroke="rgba(0,0,0,0.4)" strokeWidth="1.5" strokeLinecap="round" />
          </motion.g>

          {/* Snail Accessory Layer 1 (behind shell, on neck) */}
          {renderAccessory()}

          {/* The Gorgeous Round Shell */}
          <motion.g
            animate={
              isAnimating
                ? {
                    rotate: [-1.5, 1.5, -1.5],
                    y: [0, -3, 1, 0],
                  }
                : {}
            }
            transition={{
              repeat: Infinity,
              duration: tiltDuration,
              ease: 'easeInOut',
            }}
            style={{ originX: '80px', originY: '70px' }}
          >
            {/* Outer shell shadow */}
            <circle cx="83" cy="58" r="35" fill="rgba(0,0,0,0.06)" />
            {/* Base Shell */}
            <circle cx="80" cy="55" r="35" fill={shellColor} stroke="rgba(0,0,0,0.12)" strokeWidth="2.5" />

            {/* Shell Pattern Overlay */}
            {renderShellPattern()}

            {/* Cute white rim highlights for a glossy, glossy finish */}
            <path
              d="M 52 38 A 33 33 0 0 1 95 24"
              fill="none"
              stroke="white"
              strokeWidth="3.5"
              strokeLinecap="round"
              opacity="0.25"
            />
          </motion.g>
        </svg>
      </div>
    );
  }

  // Rear view (for the race track - watching the snail from behind-above crawling away)
  // Shows a beautifully detailed round shell with cute eye stalks peeking out on the left and right, wiggled slime trailing beneath
  return (
    <div style={{ width: size, height: size * 0.9 }} className="relative flex flex-col items-center justify-center select-none">
      {/* Dynamic sparkling trail overlay */}
      {isAnimating && (
        <div className="absolute inset-x-0 bottom-0 flex justify-center h-4 pointer-events-none overflow-visible">
          <motion.div
            className="w-10 h-2 bg-emerald-300/40 rounded-full filter blur-xs"
            animate={{
              scaleX: [0.8, 1.2, 0.8],
              opacity: [0.6, 0.9, 0.6],
            }}
            transition={{ repeat: Infinity, duration: 1 }}
          />
        </div>
      )}

      <svg viewBox="0 0 110 90" width="100%" height="100%" className="overflow-visible">
        {/* Slime Trail projection underneath */}
        <ellipse cx="55" cy="80" rx="36" ry="6" fill="rgba(52,211,153,0.22)" />
        <ellipse cx="55" cy="81" rx="28" ry="4" fill="rgba(255,255,255,0.4)" />

        {/* Wiggling foot path from behind */}
        <motion.path
          d="M 30 82 C 40 82 45 78 55 78 C 65 78 70 82 80 82 C 86 82 89 85 82 86 C 72 87 62 85 55 85 C 48 85 38 87 28 86 C 21 85 24 82 30 82"
          fill={color}
          animate={isAnimating ? { scaleX: [1, 1.05, 0.95, 1], y: [0, 1, -1, 0] } : {}}
          transition={{ repeat: Infinity, duration: stretchDuration, ease: 'easeInOut' }}
        />

        {/* Eyestalks peeking from the margins of the shell */}
        <g id="rear-stalks">
          {/* Left peeking eye */}
          <motion.g
            animate={isAnimating ? { rotate: [-10, 5, -10], y: [0, -2, 1, 0] } : {}}
            transition={{ repeat: Infinity, duration: tiltDuration * 1.4, ease: 'easeInOut' }}
            style={{ originX: '28px', originY: '60px' }}
          >
            <path d="M 28 60 Q 15 45 16 35" stroke={color} strokeWidth="4.5" strokeLinecap="round" fill="none" />
            <circle cx="16" cy="35" r="6" fill={color} />
            <circle cx="16" cy="35" r="3" fill="white" />
            <circle cx="16" cy="35" r="1.5" fill="black" />
          </motion.g>

          {/* Right peeking eye */}
          <motion.g
            animate={isAnimating ? { rotate: [10, -5, 10], y: [0, -3, 2, 0] } : {}}
            transition={{ repeat: Infinity, duration: tiltDuration * 1.2, ease: 'easeInOut', delay: 0.15 }}
            style={{ originX: '82px', originY: '60px' }}
          >
            <path d="M 82 60 Q 95 45 94 35" stroke={color} strokeWidth="4.5" strokeLinecap="round" fill="none" />
            <circle cx="94" cy="35" r="6" fill={color} />
            <circle cx="94" cy="35" r="3" fill="white" />
            <circle cx="94" cy="35" r="1.5" fill="black" />
          </motion.g>
        </g>

        {/* Accessory in Rear View */}
        {id === 'sunflower_snail' && (
          <g id="sunflower-petals-rear" transform="translate(55, 58) scale(0.65)">
            {[...Array(6)].map((_, i) => (
              <path
                key={i}
                d="M 0 0 C -12 -22 12 -22 0 0"
                fill="#ffb703"
                stroke="#fb8500"
                strokeWidth="1.5"
                transform={`rotate(${i * 60})`}
              />
            ))}
          </g>
        )}
        {id === 'amanita_snail' && (
          <g id="amanita-hat-rear" transform="translate(55, 20) scale(0.6)">
            <path d="M -20 5 Q 0 -22 20 5 Z" fill="#d90429" stroke="#900" strokeWidth="2" />
            <circle cx="-6" cy="-4" r="2.5" fill="white" />
            <circle cx="6" cy="-6" r="2.5" fill="white" />
            <circle cx="0" cy="0" r="1.5" fill="white" />
          </g>
        )}

        {/* The Huge Gorgeous Shell from behind */}
        <motion.g
          animate={
            isAnimating
              ? {
                  scale: [1, 1.02, 0.98, 1],
                  rotate: [1, -1, 1],
                }
              : {}
          }
          transition={{ repeat: Infinity, duration: tiltDuration, ease: 'easeInOut' }}
          style={{ originX: '55px', originY: '58px' }}
        >
          {/* Base outer shell ring */}
          <circle cx="55" cy="55" r="28" fill={shellColor} stroke="rgba(0,0,0,0.12)" strokeWidth="3.5" />

          {/* Simple rear concentric circles for beautiful spiral projection */}
          <circle cx="55" cy="55" r="21" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="3" />
          <circle cx="55" cy="55" r="14" fill="none" stroke="rgba(0,0,0,0.12)" strokeWidth="2" />
          <circle cx="55" cy="55" r="7" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" />

          {/* Glow reflection on shell */}
          <path
            d="M 32 42 A 26 26 0 0 1 54 29"
            fill="none"
            stroke="white"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.25"
          />
        </motion.g>

        {/* Speeds streak details */}
        {isAnimating && speedLevel > 5 && (
          <g opacity="0.8">
            <line x1="15" y1="45" x2="5" y2="40" stroke="#a7f3d0" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="95" y1="45" x2="105" y2="40" stroke="#a7f3d0" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="20" y1="65" x2="8" y2="62" stroke="#a7f3d0" strokeWidth="2" strokeLinecap="round" />
            <line x1="90" y1="65" x2="102" y2="62" stroke="#a7f3d0" strokeWidth="2" strokeLinecap="round" />
          </g>
        )}
      </svg>
    </div>
  );
};
