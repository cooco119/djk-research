'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

interface IntroPhaseProps {
  onComplete: () => void;
  duration?: number;
}

export function IntroPhase({ onComplete, duration = 4000 }: IntroPhaseProps) {
  const [showStamp, setShowStamp] = useState(false);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    // 쿠키 등장 후 스탬프 표시
    const stampTimer = setTimeout(() => {
      setShowStamp(true);
    }, 1500);

    // 전체 인트로 종료
    const exitTimer = setTimeout(() => {
      setIsExiting(true);
    }, duration - 500);

    const completeTimer = setTimeout(() => {
      onComplete();
    }, duration);

    return () => {
      clearTimeout(stampTimer);
      clearTimeout(exitTimer);
      clearTimeout(completeTimer);
    };
  }, [duration, onComplete]);

  return (
    <AnimatePresence>
      {!isExiting && (
        <motion.div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, #0F0F1A 0%, #1A1A2E 50%, #252540 100%)',
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* 배경 파티클 효과 */}
          <div className="absolute inset-0 overflow-hidden">
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute rounded-full"
                style={{
                  width: Math.random() * 4 + 2,
                  height: Math.random() * 4 + 2,
                  background: `rgba(212, 165, 116, ${Math.random() * 0.3 + 0.1})`,
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                }}
                animate={{
                  y: [0, -30, 0],
                  opacity: [0.3, 0.8, 0.3],
                }}
                transition={{
                  duration: Math.random() * 3 + 2,
                  repeat: Infinity,
                  delay: Math.random() * 2,
                }}
              />
            ))}
          </div>

          {/* 3D 쿠키 (CSS 기반 pseudo-3D) */}
          <motion.div
            className="relative mb-8"
            initial={{ scale: 0, rotateY: -180 }}
            animate={{
              scale: 1,
              rotateY: 0,
            }}
            transition={{
              type: 'spring',
              stiffness: 200,
              damping: 20,
              duration: 1,
            }}
          >
            <motion.div
              className="relative"
              animate={{
                rotateY: [0, 10, -10, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              style={{
                transformStyle: 'preserve-3d',
                perspective: '1000px',
              }}
            >
              {/* 쿠키 본체 */}
              <div
                className="relative flex h-32 w-32 items-center justify-center rounded-full md:h-40 md:w-40"
                style={{
                  background: 'linear-gradient(145deg, #D4A574 0%, #B8885A 50%, #8B6942 100%)',
                  boxShadow: `
                    0 20px 60px rgba(212, 165, 116, 0.4),
                    inset 0 -10px 20px rgba(0, 0, 0, 0.2),
                    inset 0 10px 20px rgba(255, 255, 255, 0.1)
                  `,
                }}
              >
                {/* 피스타치오 토핑 */}
                <div
                  className="absolute h-16 w-16 rounded-full md:h-20 md:w-20"
                  style={{
                    background: 'linear-gradient(145deg, #9AB88A 0%, #7C9A6C 50%, #5A7A4C 100%)',
                    boxShadow: 'inset 0 -5px 15px rgba(0, 0, 0, 0.2)',
                  }}
                />
                {/* 카다이프 텍스처 라인 */}
                {[...Array(6)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute h-0.5 w-full opacity-20"
                    style={{
                      background: '#FFF8F0',
                      top: `${30 + i * 8}%`,
                      transform: `rotate(${-20 + i * 8}deg)`,
                    }}
                  />
                ))}
              </div>

              {/* 쿠키 그림자 */}
              <div
                className="absolute -bottom-8 left-1/2 h-4 w-24 -translate-x-1/2 rounded-full md:w-32"
                style={{
                  background: 'radial-gradient(ellipse, rgba(0,0,0,0.3) 0%, transparent 70%)',
                }}
              />
            </motion.div>

            {/* 품절 스탬프 */}
            <AnimatePresence>
              {showStamp && (
                <motion.div
                  className="absolute -right-4 -top-4 flex h-20 w-20 items-center justify-center rounded-full border-4 border-red-500 md:-right-8 md:-top-8 md:h-28 md:w-28 md:border-[6px]"
                  style={{
                    background: 'rgba(239, 68, 68, 0.15)',
                    backdropFilter: 'blur(4px)',
                  }}
                  initial={{ scale: 3, rotate: -15, opacity: 0 }}
                  animate={{ scale: 1, rotate: -12, opacity: 1 }}
                  transition={{
                    type: 'spring',
                    stiffness: 300,
                    damping: 15,
                  }}
                >
                  <span
                    className="text-lg font-black tracking-wider text-red-500 md:text-2xl"
                    style={{
                      fontFamily: 'system-ui, -apple-system, sans-serif',
                      textShadow: '0 2px 4px rgba(239, 68, 68, 0.3)',
                    }}
                  >
                    품절
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* 타이틀 텍스트 */}
          <motion.div
            className="relative z-10 text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            <h1
              className="mb-4 text-3xl font-bold tracking-tight text-white md:text-5xl"
              style={{
                fontFamily: 'system-ui, -apple-system, sans-serif',
                textShadow: '0 4px 20px rgba(0, 0, 0, 0.5)',
              }}
            >
              두바이 쫀득 쿠키를 찾아서...
            </h1>
            <motion.p
              className="text-lg text-gray-400 md:text-xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.5 }}
            >
              AI가 당신을 위해 전화를 걸어드립니다
            </motion.p>
          </motion.div>

          {/* FOMO 텍스트 - 하단 */}
          <motion.div
            className="absolute bottom-12 left-0 right-0 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: showStamp ? 1 : 0 }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-sm text-gray-500">
              &quot;삼성전자·하이닉스와 나란히...&quot; - 구하기 어려움의 상징
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
