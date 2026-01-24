'use client';

import { useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import type { StoreResult } from '@/lib/djk-types';

interface CelebrationProps {
  isVisible: boolean;
  store: StoreResult | null;
  onComplete?: () => void;
  duration?: number;
}

export function Celebration({
  isVisible,
  store,
  onComplete,
  duration = 4000,
}: CelebrationProps) {
  const fireConfetti = useCallback(() => {
    // 화면 전체 플래시 효과는 CSS로 처리

    // 컨페티 폭발
    const count = 200;
    const defaults = {
      origin: { y: 0.7 },
      zIndex: 9999,
    };

    function fire(particleRatio: number, opts: confetti.Options) {
      confetti({
        ...defaults,
        ...opts,
        particleCount: Math.floor(count * particleRatio),
      });
    }

    // 첫 번째 웨이브 - 다양한 색상
    fire(0.25, {
      spread: 26,
      startVelocity: 55,
      colors: ['#4ADE80', '#22C55E', '#7C9A6C'],
    });

    fire(0.2, {
      spread: 60,
      colors: ['#D4A574', '#E8C9A8', '#FBBF24'],
    });

    fire(0.35, {
      spread: 100,
      decay: 0.91,
      scalar: 0.8,
      colors: ['#4ADE80', '#D4A574', '#fff'],
    });

    fire(0.1, {
      spread: 120,
      startVelocity: 25,
      decay: 0.92,
      scalar: 1.2,
      colors: ['#22C55E', '#7C9A6C'],
    });

    fire(0.1, {
      spread: 120,
      startVelocity: 45,
      colors: ['#FBBF24', '#E8C9A8'],
    });

    // 두 번째 웨이브 (약간 지연)
    setTimeout(() => {
      confetti({
        particleCount: 50,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.7 },
        colors: ['#4ADE80', '#22C55E', '#D4A574'],
        zIndex: 9999,
      });
      confetti({
        particleCount: 50,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.7 },
        colors: ['#4ADE80', '#22C55E', '#D4A574'],
        zIndex: 9999,
      });
    }, 300);
  }, []);

  useEffect(() => {
    if (isVisible) {
      fireConfetti();

      const timer = setTimeout(() => {
        onComplete?.();
      }, duration);

      return () => clearTimeout(timer);
    }
  }, [isVisible, fireConfetti, duration, onComplete]);

  if (!store) return null;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          {/* 어두운 오버레이 */}
          <motion.div
            className="absolute inset-0 bg-black/70"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          />

          {/* 플래시 효과 */}
          <motion.div
            className="absolute inset-0 bg-white"
            initial={{ opacity: 0.8 }}
            animate={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
          />

          {/* 중앙 콘텐츠 */}
          <motion.div
            className="relative z-10 flex flex-col items-center px-6 text-center"
            initial={{ scale: 0, y: 50 }}
            animate={{ scale: 1, y: 0 }}
            transition={{
              type: 'spring',
              stiffness: 300,
              damping: 20,
              delay: 0.1,
            }}
          >
            {/* "발견!" 텍스트 */}
            <motion.div
              className="mb-6"
              initial={{ scale: 0, rotate: -10 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{
                type: 'spring',
                stiffness: 400,
                damping: 15,
                delay: 0.2,
              }}
            >
              <h1
                className="text-5xl font-black tracking-tight md:text-7xl"
                style={{
                  background: 'linear-gradient(135deg, #4ADE80 0%, #22C55E 50%, #7C9A6C 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  textShadow: '0 0 60px rgba(74, 222, 128, 0.5)',
                }}
              >
                🎉 발견! 🎉
              </h1>
            </motion.div>

            {/* 매장 카드 */}
            <motion.div
              className="relative w-full max-w-sm overflow-hidden rounded-3xl border-2 border-green-500/50 p-6"
              style={{
                background: 'linear-gradient(135deg, rgba(74, 222, 128, 0.1) 0%, rgba(34, 197, 94, 0.05) 100%)',
                backdropFilter: 'blur(20px)',
                boxShadow: '0 0 60px rgba(74, 222, 128, 0.3), 0 0 120px rgba(74, 222, 128, 0.1)',
              }}
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              {/* 골든 오라 효과 */}
              <motion.div
                className="absolute -inset-2 rounded-3xl"
                style={{
                  background: 'linear-gradient(135deg, rgba(212, 165, 116, 0.2) 0%, rgba(124, 154, 108, 0.2) 100%)',
                }}
                animate={{
                  opacity: [0.5, 0.8, 0.5],
                  scale: [1, 1.02, 1],
                }}
                transition={{ duration: 2, repeat: Infinity }}
              />

              {/* 쿠키 아이콘 */}
              <motion.div
                className="relative mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full text-4xl"
                style={{
                  background: 'linear-gradient(135deg, #D4A574 0%, #B8885A 100%)',
                  boxShadow: '0 8px 32px rgba(212, 165, 116, 0.4)',
                }}
                animate={{
                  scale: [1, 1.1, 1],
                  rotate: [0, 5, -5, 0],
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                🧆
              </motion.div>

              {/* 상품명 */}
              <h2 className="relative mb-2 text-xl font-bold text-white">
                두바이 쫀득 쿠키
              </h2>

              {/* 매장명 */}
              <p className="relative mb-4 flex items-center justify-center gap-2 text-lg text-gray-300">
                <span>📍</span>
                {store.store}
              </p>

              {/* 수량 */}
              <motion.div
                className="relative mb-4 inline-flex items-center gap-2 rounded-full px-4 py-2"
                style={{
                  background: 'linear-gradient(135deg, #4ADE80 0%, #22C55E 100%)',
                  boxShadow: '0 4px 20px rgba(74, 222, 128, 0.4)',
                }}
                animate={{
                  scale: [1, 1.05, 1],
                }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                <span className="text-2xl font-black text-white">
                  📦 {store.quantity}개
                </span>
                <span className="text-sm text-green-100">남음!</span>
              </motion.div>

              {/* 거리 정보 (가상) */}
              <p className="relative text-sm text-gray-400">
                🚶 도보 약 15분 거리
              </p>
            </motion.div>

            {/* CTA 버튼 */}
            <motion.button
              className="mt-6 rounded-full px-8 py-4 text-lg font-bold text-white transition-all"
              style={{
                background: 'linear-gradient(135deg, #4ADE80 0%, #22C55E 100%)',
                boxShadow: '0 8px 32px rgba(74, 222, 128, 0.4)',
              }}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6 }}
              whileHover={{ scale: 1.05, boxShadow: '0 12px 40px rgba(74, 222, 128, 0.5)' }}
              whileTap={{ scale: 0.95 }}
              onClick={onComplete}
            >
              🚀 지금 출발하세요!
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
