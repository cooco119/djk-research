'use client';

import { motion, AnimatePresence } from 'framer-motion';
import type { StoreStatus } from '@/lib/djk-types';

interface StoreMarkerProps {
  status: StoreStatus;
  storeName?: string;
  quantity?: number;
  isHighlighted?: boolean;
  onClick?: () => void;
}

const statusConfig: Record<
  StoreStatus,
  {
    color: string;
    bgColor: string;
    borderColor: string;
    icon: string;
    glowColor?: string;
  }
> = {
  pending: {
    color: '#6B7280',
    bgColor: 'rgba(107, 114, 128, 0.2)',
    borderColor: '#6B7280',
    icon: '?',
  },
  calling: {
    color: '#FBBF24',
    bgColor: 'rgba(251, 191, 36, 0.2)',
    borderColor: '#FBBF24',
    icon: '📞',
  },
  in_stock: {
    color: '#4ADE80',
    bgColor: 'rgba(74, 222, 128, 0.2)',
    borderColor: '#4ADE80',
    icon: '✓',
    glowColor: '#22C55E',
  },
  out_of_stock: {
    color: '#6B7280',
    bgColor: 'rgba(107, 114, 128, 0.3)',
    borderColor: '#4B5563',
    icon: '✗',
  },
  no_answer: {
    color: '#6B7280',
    bgColor: 'rgba(107, 114, 128, 0.3)',
    borderColor: '#4B5563',
    icon: '✗',
  },
};

export function StoreMarker({
  status,
  storeName,
  quantity,
  isHighlighted = false,
  onClick,
}: StoreMarkerProps) {
  const config = statusConfig[status];
  const showQuantity = status === 'in_stock' && quantity !== undefined && quantity > 0;

  return (
    <motion.div
      className="relative cursor-pointer"
      onClick={onClick}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
    >
      {/* 외부 링 애니메이션 (pending, calling 상태) */}
      <AnimatePresence>
        {(status === 'pending' || status === 'calling') && (
          <>
            {[...Array(status === 'calling' ? 3 : 1)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2"
                style={{ borderColor: config.color }}
                initial={{ width: 32, height: 32, opacity: 0.6 }}
                animate={{
                  width: [32, 60],
                  height: [32, 60],
                  opacity: [0.6, 0],
                }}
                transition={{
                  duration: status === 'calling' ? 1 : 2,
                  repeat: Infinity,
                  delay: i * 0.3,
                  ease: 'easeOut',
                }}
              />
            ))}
          </>
        )}
      </AnimatePresence>

      {/* 글로우 효과 (in_stock 상태) */}
      {status === 'in_stock' && (
        <motion.div
          className="absolute left-1/2 top-1/2 h-12 w-12 -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            background: `radial-gradient(circle, ${config.glowColor}40 0%, transparent 70%)`,
          }}
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.8, 0.4, 0.8],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      )}

      {/* 메인 마커 */}
      <motion.div
        className="relative flex h-8 w-8 items-center justify-center rounded-full border-2 text-sm font-bold"
        style={{
          backgroundColor: config.bgColor,
          borderColor: config.borderColor,
          color: config.color,
          boxShadow:
            status === 'in_stock'
              ? `0 0 20px ${config.glowColor}80, 0 0 40px ${config.glowColor}40`
              : '0 4px 12px rgba(0, 0, 0, 0.3)',
        }}
        animate={
          status === 'calling'
            ? {
                scale: [1, 1.05, 1],
              }
            : status === 'in_stock' && isHighlighted
              ? {
                  scale: [1, 1.1, 1],
                }
              : {}
        }
        transition={{
          duration: status === 'calling' ? 0.5 : 1,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        {config.icon}
      </motion.div>

      {/* 재고 수량 배지 */}
      <AnimatePresence>
        {showQuantity && (
          <motion.div
            className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full text-xs font-bold text-white"
            style={{
              background: 'linear-gradient(135deg, #4ADE80 0%, #22C55E 100%)',
              boxShadow: '0 2px 8px rgba(34, 197, 94, 0.5)',
            }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 500, damping: 25 }}
          >
            {quantity}
          </motion.div>
        )}
      </AnimatePresence>

      {/* 매장명 툴팁 (호버 시 또는 하이라이트 시) */}
      <AnimatePresence>
        {storeName && isHighlighted && (
          <motion.div
            className="absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-medium text-white"
            style={{
              background: 'rgba(26, 26, 46, 0.95)',
              backdropFilter: 'blur(8px)',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)',
            }}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {storeName}
            {showQuantity && (
              <span className="ml-2 text-green-400">{quantity}개</span>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
