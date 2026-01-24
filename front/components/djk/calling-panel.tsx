'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { SoundWave, WaveRipple } from './sound-wave';

interface CallingPanelProps {
  isActive: boolean;
  currentStore?: string;
  totalStores: number;
  currentIndex: number;
}

export function CallingPanel({
  isActive,
  currentStore,
  totalStores,
  currentIndex,
}: CallingPanelProps) {
  return (
    <motion.div
      className="rounded-2xl border border-white/10 p-4"
      style={{
        background: 'rgba(26, 26, 46, 0.8)',
        backdropFilter: 'blur(12px)',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
      }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex items-center gap-4">
        {/* 전화 아이콘 + 웨이브 */}
        <div className="flex-shrink-0">
          <WaveRipple isActive={isActive} color="#FBBF24" />
        </div>

        {/* 텍스트 영역 */}
        <div className="min-w-0 flex-1">
          <AnimatePresence mode="wait">
            {isActive ? (
              <motion.div
                key="calling"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.2 }}
              >
                <p className="text-sm text-gray-400">AI가 전화를 걸고 있습니다</p>
                <p className="mt-1 truncate text-base font-medium text-white">
                  {currentStore || '매장 연결 중...'}
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="waiting"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.2 }}
              >
                <p className="text-sm text-gray-400">대기 중</p>
                <p className="mt-1 text-base font-medium text-white">
                  다음 매장을 준비하고 있습니다
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* 사운드 웨이브 */}
        <div className="flex-shrink-0">
          <SoundWave isActive={isActive} barCount={5} color="#FBBF24" />
        </div>
      </div>

      {/* 진행률 바 */}
      <div className="mt-4">
        <div className="mb-1 flex justify-between text-xs text-gray-500">
          <span>진행률</span>
          <span>
            {currentIndex}/{totalStores}
          </span>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
          <motion.div
            className="h-full rounded-full"
            style={{
              background: 'linear-gradient(90deg, #D4A574 0%, #7C9A6C 100%)',
            }}
            initial={{ width: 0 }}
            animate={{
              width: `${(currentIndex / totalStores) * 100}%`,
            }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          />
        </div>
      </div>
    </motion.div>
  );
}
