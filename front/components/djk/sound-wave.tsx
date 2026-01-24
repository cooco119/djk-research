'use client';

import { motion } from 'framer-motion';

interface SoundWaveProps {
  isActive?: boolean;
  barCount?: number;
  color?: string;
}

export function SoundWave({
  isActive = true,
  barCount = 5,
  color = '#FBBF24',
}: SoundWaveProps) {
  return (
    <div className="flex items-center justify-center gap-1">
      {[...Array(barCount)].map((_, i) => (
        <motion.div
          key={i}
          className="w-1 rounded-full"
          style={{ backgroundColor: color }}
          animate={
            isActive
              ? {
                  height: [4, 20, 8, 16, 4],
                }
              : { height: 4 }
          }
          transition={{
            duration: 0.8,
            repeat: Infinity,
            delay: i * 0.1,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}

interface WaveRippleProps {
  isActive?: boolean;
  color?: string;
}

export function WaveRipple({ isActive = true, color = '#FBBF24' }: WaveRippleProps) {
  return (
    <div className="relative flex items-center justify-center">
      {isActive &&
        [...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full border-2"
            style={{ borderColor: color }}
            initial={{ width: 40, height: 40, opacity: 0.8 }}
            animate={{
              width: [40, 100],
              height: [40, 100],
              opacity: [0.8, 0],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              delay: i * 0.5,
              ease: 'easeOut',
            }}
          />
        ))}
      <div
        className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full"
        style={{ backgroundColor: color }}
      >
        <PhoneIcon className="h-5 w-5 text-white" />
      </div>
    </div>
  );
}

function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
      />
    </svg>
  );
}
