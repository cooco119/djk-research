'use client';

import { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { IntroPhase } from './intro-phase';
import { SeoulMap, pendingMarker, storeResultToMarker } from './seoul-map';
import { CallingPanel } from './calling-panel';
import { ResultList } from './result-list';
import { Celebration } from './celebration';
import { Dashboard } from './dashboard';
import type { Phase, StoreResult, StoreStatus } from '@/lib/djk-types';
import { mockStores, mockResults, mockStockCheckResult } from '@/data/mock-stores';

// 타이밍 설정 (ms)
const TIMING = {
  INTRO_DURATION: 4000,
  BEFORE_CALL_DELAY: 1500,
  CALLING_DURATION: 2000,
  AFTER_CALL_DELAY: 500,
  BETWEEN_STORES: 1000,
  CELEBRATION_DURATION: 4000,
};

export function StockChecker() {
  const [phase, setPhase] = useState<Phase>('intro');
  const [currentStoreIndex, setCurrentStoreIndex] = useState(-1);
  const [results, setResults] = useState<StoreResult[]>([]);
  const [callingStore, setCallingStore] = useState<string | null>(null);
  const [highlightedStoreId, setHighlightedStoreId] = useState<string | undefined>();
  const [zoomToMarker, setZoomToMarker] = useState<string | undefined>();
  const [firstStockStore, setFirstStockStore] = useState<StoreResult | null>(null);
  const [showCelebration, setShowCelebration] = useState(false);

  // 마커 데이터 계산
  const markers = mockStores.map((store) => {
    const result = results.find((r) => r.storeId === store.id);
    if (result) {
      return storeResultToMarker(result);
    }
    if (callingStore === store.name) {
      return { ...pendingMarker(store), status: 'calling' as StoreStatus };
    }
    return pendingMarker(store);
  });

  // 인트로 완료 핸들러
  const handleIntroComplete = useCallback(() => {
    setPhase('searching');
  }, []);

  // 다음 매장 전화 시뮬레이션
  const processNextStore = useCallback(
    async (index: number) => {
      if (index >= mockResults.length) {
        // 모든 매장 처리 완료
        setCallingStore(null);
        setPhase('dashboard');
        return;
      }

      const storeResult = mockResults[index];

      // 통화 시작
      setCallingStore(storeResult.store);
      setHighlightedStoreId(storeResult.storeId);

      // 통화 중 시뮬레이션
      await new Promise((resolve) => setTimeout(resolve, TIMING.CALLING_DURATION));

      // 결과 반영
      setResults((prev) => [...prev, storeResult]);
      setCallingStore(null);

      // 첫 재고 발견 시 축하
      if (storeResult.status === 'in_stock' && !firstStockStore) {
        setFirstStockStore(storeResult);
        setShowCelebration(true);
        setZoomToMarker(storeResult.storeId);
        setPhase('found');
        return; // 축하 후 계속 진행
      }

      // 다음 매장으로
      await new Promise((resolve) => setTimeout(resolve, TIMING.BETWEEN_STORES));
      setCurrentStoreIndex(index + 1);
    },
    [firstStockStore]
  );

  // 검색 시작 시 첫 매장부터 처리
  useEffect(() => {
    if (phase === 'searching' && currentStoreIndex === -1) {
      const timer = setTimeout(() => {
        setCurrentStoreIndex(0);
      }, TIMING.BEFORE_CALL_DELAY);
      return () => clearTimeout(timer);
    }
  }, [phase, currentStoreIndex]);

  // 현재 인덱스가 변경되면 해당 매장 처리
  useEffect(() => {
    if (phase === 'searching' && currentStoreIndex >= 0) {
      processNextStore(currentStoreIndex);
    }
  }, [phase, currentStoreIndex, processNextStore]);

  // 축하 완료 후 계속 진행
  const handleCelebrationComplete = useCallback(() => {
    setShowCelebration(false);
    setPhase('searching');

    // 다음 매장으로 계속
    setTimeout(() => {
      setCurrentStoreIndex((prev) => prev + 1);
    }, TIMING.BETWEEN_STORES);
  }, []);

  // 마커 클릭 핸들러
  const handleMarkerClick = useCallback((storeId: string) => {
    setHighlightedStoreId(storeId);
  }, []);

  // 리스트 아이템 클릭 핸들러
  const handleListItemClick = useCallback((storeId: string) => {
    setHighlightedStoreId(storeId);
    setZoomToMarker(storeId);
  }, []);

  // 대시보드로 이동
  const handleSkipToDashboard = useCallback(() => {
    // 나머지 결과 모두 추가
    setResults(mockResults);
    setCallingStore(null);
    setPhase('dashboard');
  }, []);

  // 처음부터 다시
  const handleRestart = useCallback(() => {
    setPhase('intro');
    setCurrentStoreIndex(-1);
    setResults([]);
    setCallingStore(null);
    setHighlightedStoreId(undefined);
    setZoomToMarker(undefined);
    setFirstStockStore(null);
    setShowCelebration(false);
  }, []);

  return (
    <div className="relative h-screen w-full overflow-hidden bg-[#0F0F1A]">
      {/* Phase 1: 인트로 */}
      <AnimatePresence>
        {phase === 'intro' && (
          <IntroPhase
            onComplete={handleIntroComplete}
            duration={TIMING.INTRO_DURATION}
          />
        )}
      </AnimatePresence>

      {/* Phase 2-3: 검색 & 업데이트 */}
      <AnimatePresence>
        {(phase === 'searching' || phase === 'found') && (
          <motion.div
            className="relative flex h-full flex-col"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* 지도 영역 */}
            <div className="relative flex-1">
              <SeoulMap
                markers={markers}
                highlightedMarkerId={highlightedStoreId}
                onMarkerClick={handleMarkerClick}
                zoomToMarker={zoomToMarker}
              />

              {/* 상단 타이틀 */}
              <motion.div
                className="absolute left-4 right-4 top-4 z-10"
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
              >
                <div
                  className="mx-auto max-w-md rounded-2xl border border-white/10 px-4 py-3 text-center"
                  style={{
                    background: 'rgba(26, 26, 46, 0.9)',
                    backdropFilter: 'blur(12px)',
                  }}
                >
                  <h1 className="text-lg font-bold text-white">
                    🧆 두바이 쫀득 쿠키 재고 확인
                  </h1>
                </div>
              </motion.div>

              {/* 스킵 버튼 */}
              <motion.button
                className="absolute right-4 top-20 z-10 rounded-full border border-white/20 px-4 py-2 text-sm text-gray-400 transition-colors hover:bg-white/10 hover:text-white"
                style={{
                  background: 'rgba(26, 26, 46, 0.8)',
                  backdropFilter: 'blur(8px)',
                }}
                onClick={handleSkipToDashboard}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                결과 보기 →
              </motion.button>
            </div>

            {/* 하단 패널 */}
            <motion.div
              className="absolute bottom-0 left-0 right-0 z-10 space-y-3 p-4"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              {/* 통화 패널 */}
              <CallingPanel
                isActive={!!callingStore}
                currentStore={callingStore || undefined}
                totalStores={mockStores.length}
                currentIndex={results.length}
              />

              {/* 결과 리스트 */}
              <ResultList
                results={results}
                callingStore={callingStore || undefined}
                onItemClick={handleListItemClick}
                highlightedStoreId={highlightedStoreId}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Phase 4: 축하 (WOW moment) */}
      <Celebration
        isVisible={showCelebration}
        store={firstStockStore}
        onComplete={handleCelebrationComplete}
        duration={TIMING.CELEBRATION_DURATION}
      />

      {/* Phase 5: 대시보드 */}
      <AnimatePresence>
        {phase === 'dashboard' && (
          <motion.div
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <Dashboard
              results={results}
              summary={mockStockCheckResult.summary}
              onStoreClick={handleListItemClick}
            />

            {/* 다시 시작 버튼 */}
            <motion.button
              className="fixed bottom-6 left-1/2 -translate-x-1/2 rounded-full border border-white/20 px-6 py-3 text-white transition-all hover:bg-white/10"
              style={{
                background: 'rgba(26, 26, 46, 0.9)',
                backdropFilter: 'blur(12px)',
              }}
              onClick={handleRestart}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              🔄 다시 시작
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
