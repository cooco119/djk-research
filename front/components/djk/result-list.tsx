'use client';

import { motion, AnimatePresence } from 'framer-motion';
import type { StoreResult, StoreStatus } from '@/lib/djk-types';

interface ResultListProps {
  results: StoreResult[];
  callingStore?: string;
  onItemClick?: (storeId: string) => void;
  highlightedStoreId?: string;
}

const statusConfig: Record<
  StoreStatus,
  {
    label: string;
    color: string;
    bgColor: string;
    icon: string;
  }
> = {
  pending: {
    label: '대기 중',
    color: '#6B7280',
    bgColor: 'rgba(107, 114, 128, 0.2)',
    icon: '?',
  },
  calling: {
    label: '통화 중...',
    color: '#FBBF24',
    bgColor: 'rgba(251, 191, 36, 0.2)',
    icon: '📞',
  },
  in_stock: {
    label: '재고 있음',
    color: '#4ADE80',
    bgColor: 'rgba(74, 222, 128, 0.2)',
    icon: '✓',
  },
  out_of_stock: {
    label: '품절',
    color: '#6B7280',
    bgColor: 'rgba(107, 114, 128, 0.2)',
    icon: '✗',
  },
  no_answer: {
    label: '부재중',
    color: '#6B7280',
    bgColor: 'rgba(107, 114, 128, 0.2)',
    icon: '✗',
  },
};

export function ResultList({
  results,
  callingStore,
  onItemClick,
  highlightedStoreId,
}: ResultListProps) {
  // 통화 중인 매장을 맨 위에 추가
  const displayItems = callingStore
    ? [
        {
          store: callingStore,
          storeId: 'calling',
          status: 'calling' as StoreStatus,
          quantity: 0,
          lat: 0,
          lng: 0,
          callDuration: 0,
        },
        ...results,
      ]
    : results;

  return (
    <div className="djk-scrollbar max-h-[40vh] overflow-y-auto rounded-2xl border border-white/10 p-3 md:max-h-[50vh]"
      style={{
        background: 'rgba(26, 26, 46, 0.8)',
        backdropFilter: 'blur(12px)',
      }}
    >
      <h3 className="mb-3 text-sm font-medium text-gray-400">조회 결과</h3>

      <AnimatePresence mode="popLayout">
        {displayItems.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="py-8 text-center text-sm text-gray-500"
          >
            아직 조회된 매장이 없습니다
          </motion.div>
        ) : (
          <div className="space-y-2">
            {displayItems.map((result, index) => {
              const config = statusConfig[result.status];
              const isHighlighted = highlightedStoreId === result.storeId;
              const showQuantity =
                result.status === 'in_stock' && result.quantity > 0;

              return (
                <motion.div
                  key={`${result.storeId}-${result.status}`}
                  layout
                  initial={{ opacity: 0, x: -20, scale: 0.95 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 20, scale: 0.95 }}
                  transition={{
                    type: 'spring',
                    stiffness: 500,
                    damping: 30,
                    delay: index * 0.05,
                  }}
                  onClick={() => result.storeId !== 'calling' && onItemClick?.(result.storeId)}
                  className={`
                    flex cursor-pointer items-center gap-3 rounded-xl p-3 transition-all
                    ${isHighlighted ? 'ring-2 ring-white/20' : ''}
                  `}
                  style={{
                    background: isHighlighted
                      ? 'rgba(255, 255, 255, 0.1)'
                      : 'rgba(255, 255, 255, 0.03)',
                  }}
                  whileHover={{ backgroundColor: 'rgba(255, 255, 255, 0.08)' }}
                  whileTap={{ scale: 0.98 }}
                >
                  {/* 상태 아이콘 */}
                  <motion.div
                    className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full text-sm"
                    style={{
                      backgroundColor: config.bgColor,
                      color: config.color,
                      border: `2px solid ${config.color}`,
                    }}
                    animate={
                      result.status === 'calling'
                        ? { scale: [1, 1.1, 1] }
                        : result.status === 'in_stock'
                          ? { boxShadow: [`0 0 0 0 ${config.color}40`, `0 0 20px 5px ${config.color}40`, `0 0 0 0 ${config.color}40`] }
                          : {}
                    }
                    transition={{
                      duration: result.status === 'calling' ? 0.5 : 2,
                      repeat: Infinity,
                    }}
                  >
                    {config.icon}
                  </motion.div>

                  {/* 매장 정보 */}
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-white">
                      {result.store}
                    </p>
                    <p
                      className="text-xs"
                      style={{ color: config.color }}
                    >
                      {config.label}
                      {showQuantity && (
                        <motion.span
                          className="ml-2 font-bold"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: 'spring', stiffness: 500 }}
                        >
                          {result.quantity}개 남음!
                        </motion.span>
                      )}
                    </p>
                  </div>

                  {/* 수량 배지 (재고 있을 때) */}
                  {showQuantity && (
                    <motion.div
                      className="flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold text-white"
                      style={{
                        background: 'linear-gradient(135deg, #4ADE80 0%, #22C55E 100%)',
                        boxShadow: '0 2px 8px rgba(34, 197, 94, 0.4)',
                      }}
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: 'spring', stiffness: 500, damping: 20 }}
                    >
                      {result.quantity}
                    </motion.div>
                  )}
                </motion.div>
              );
            })}
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
