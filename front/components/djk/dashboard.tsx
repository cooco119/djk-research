'use client';

import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import type { StoreResult, ResultSummary } from '@/lib/djk-types';

interface DashboardProps {
  results: StoreResult[];
  summary: ResultSummary;
  onStoreClick?: (storeId: string) => void;
}

const COLORS = {
  in_stock: '#4ADE80',
  out_of_stock: '#4B5563',
  no_answer: '#6B7280',
};

export function Dashboard({ results, summary, onStoreClick }: DashboardProps) {
  const inStockStores = results.filter((r) => r.status === 'in_stock');

  const chartData = [
    { name: '재고 있음', value: summary.inStock, color: COLORS.in_stock },
    { name: '품절', value: summary.outOfStock, color: COLORS.out_of_stock },
    { name: '부재중', value: summary.noAnswer, color: COLORS.no_answer },
  ].filter((d) => d.value > 0);

  const successRate = Math.round((summary.inStock / summary.total) * 100);

  return (
    <motion.div
      className="flex min-h-screen flex-col overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #0F0F1A 0%, #1A1A2E 50%, #252540 100%)',
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* 헤더 */}
      <motion.header
        className="border-b border-white/10 px-6 py-6"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1 }}
      >
        <h1
          className="text-center text-2xl font-bold md:text-3xl"
          style={{
            background: 'linear-gradient(135deg, #D4A574 0%, #7C9A6C 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          &quot;당신을 위해 {summary.total}곳에 전화했습니다&quot;
        </h1>
        <p className="mt-2 text-center text-lg text-gray-400">
          {summary.inStock}곳에서 두쫀쿠를 찾았습니다!
        </p>
      </motion.header>

      {/* 메인 콘텐츠 */}
      <div className="flex flex-1 flex-col gap-6 p-6 lg:flex-row">
        {/* 차트 섹션 */}
        <motion.div
          className="flex flex-col items-center justify-center rounded-3xl border border-white/10 p-6 lg:w-1/3"
          style={{
            background: 'rgba(26, 26, 46, 0.6)',
            backdropFilter: 'blur(12px)',
          }}
          initial={{ x: -30, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="mb-4 text-lg font-medium text-gray-400">조회 결과</h2>

          <div className="relative h-48 w-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={4}
                  dataKey="value"
                  stroke="none"
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>

            {/* 중앙 텍스트 */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span
                className="text-3xl font-bold"
                style={{ color: '#4ADE80' }}
              >
                {successRate}%
              </span>
              <span className="text-sm text-gray-500">재고율</span>
            </div>
          </div>

          {/* 범례 */}
          <div className="mt-6 space-y-2">
            {chartData.map((item) => (
              <div key={item.name} className="flex items-center gap-3">
                <div
                  className="h-3 w-3 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-sm text-gray-400">
                  {item.name}: {item.value}곳
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* 매장 리스트 섹션 */}
        <motion.div
          className="djk-scrollbar flex-1 overflow-y-auto rounded-3xl border border-white/10 p-6"
          style={{
            background: 'rgba(26, 26, 46, 0.6)',
            backdropFilter: 'blur(12px)',
          }}
          initial={{ x: 30, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <h2 className="mb-4 text-lg font-medium text-gray-400">재고 보유 매장</h2>

          {inStockStores.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <span className="mb-4 text-5xl">😢</span>
              <p className="text-gray-400">
                안타깝게도 재고가 있는 매장을 찾지 못했습니다
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {inStockStores
                .sort((a, b) => b.quantity - a.quantity)
                .map((store, index) => (
                  <motion.div
                    key={store.storeId}
                    className="flex cursor-pointer items-center gap-4 rounded-2xl p-4 transition-all hover:bg-white/5"
                    style={{
                      background: 'rgba(74, 222, 128, 0.05)',
                      border: '1px solid rgba(74, 222, 128, 0.2)',
                    }}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    onClick={() => onStoreClick?.(store.storeId)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {/* 순위 */}
                    <div
                      className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full text-lg font-bold"
                      style={{
                        background:
                          index === 0
                            ? 'linear-gradient(135deg, #D4A574 0%, #B8885A 100%)'
                            : 'rgba(107, 114, 128, 0.3)',
                        color: index === 0 ? 'white' : '#9CA3AF',
                      }}
                    >
                      {index + 1}
                    </div>

                    {/* 매장 정보 */}
                    <div className="min-w-0 flex-1">
                      <h3 className="truncate font-medium text-white">
                        {store.store}
                      </h3>
                      <p className="text-sm text-gray-400">
                        통화 시간: {store.callDuration}초
                      </p>
                    </div>

                    {/* 수량 */}
                    <div className="flex flex-col items-end">
                      <span
                        className="text-2xl font-bold"
                        style={{ color: '#4ADE80' }}
                      >
                        {store.quantity}개
                      </span>
                      <span className="text-xs text-gray-500">남음</span>
                    </div>

                    {/* 거리 (가상) */}
                    <div className="hidden flex-col items-end text-right md:flex">
                      <span className="text-sm text-gray-400">
                        {(Math.random() * 3 + 0.5).toFixed(1)}km
                      </span>
                      <span className="text-xs text-gray-500">
                        도보 {Math.floor(Math.random() * 20 + 10)}분
                      </span>
                    </div>
                  </motion.div>
                ))}
            </div>
          )}
        </motion.div>
      </div>

      {/* 하단 요약 */}
      <motion.footer
        className="border-t border-white/10 px-6 py-4"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-gray-500">
          <span>📞 총 {summary.total}곳 조회</span>
          <span>✅ {summary.inStock}곳 재고</span>
          <span>❌ {summary.outOfStock}곳 품절</span>
          <span>📵 {summary.noAnswer}곳 부재중</span>
        </div>
      </motion.footer>
    </motion.div>
  );
}
