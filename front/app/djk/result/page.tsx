'use client';

import { useEffect, useState } from 'react';
import { Dashboard } from '@/components/djk/dashboard';
import type { StoreResult, ResultSummary } from '@/lib/djk-types';

interface ResultData {
  scenario: string;
  product: string;
  timestamp: string;
  results: Array<{
    store: string;
    phone: string;
    status: string;
    quantity: number;
    purchase_limit?: string;
    bundle_required?: string;
    sale_time?: string;
    reservation_required?: boolean;
    reservation_available?: boolean;
    restock_today?: boolean;
    conversation_id: string;
    duration_seconds: number;
    confidence: number;
    notes?: string;
  }>;
  summary: {
    total: number;
    in_stock: number;
    out_of_stock: number;
    no_answer: number;
    success_rate: number;
  };
  recommendation?: {
    best_store: string;
    reason: string;
  };
  purchase_tips?: string[];
}

function transformResults(data: ResultData): { results: StoreResult[]; summary: ResultSummary } {
  const results: StoreResult[] = data.results.map((r, idx) => ({
    store: r.store,
    storeId: `store-${idx}`,
    lat: 37.5326 + (Math.random() - 0.5) * 0.1,
    lng: 127.0246 + (Math.random() - 0.5) * 0.1,
    status: r.status as StoreResult['status'],
    quantity: r.quantity,
    callDuration: r.duration_seconds,
  }));

  const summary: ResultSummary = {
    total: data.summary.total,
    inStock: data.summary.in_stock,
    outOfStock: data.summary.out_of_stock,
    noAnswer: data.summary.no_answer,
  };

  return { results, summary };
}

export default function ResultPage() {
  const [data, setData] = useState<{ results: StoreResult[]; summary: ResultSummary } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [rawData, setRawData] = useState<ResultData | null>(null);

  useEffect(() => {
    fetch('/data/result.json')
      .then((res) => {
        if (!res.ok) throw new Error('결과 데이터를 찾을 수 없습니다');
        return res.json();
      })
      .then((json: ResultData) => {
        setRawData(json);
        setData(transformResults(json));
      })
      .catch((err) => setError(err.message));
  }, []);

  if (error) {
    return (
      <div className="flex h-screen items-center justify-center bg-[#0F0F1A]">
        <div className="text-center text-white">
          <p className="mb-2 text-xl">데이터 로드 실패</p>
          <p className="text-gray-400">{error}</p>
        </div>
      </div>
    );
  }

  if (!data || !rawData) {
    return (
      <div className="flex h-screen items-center justify-center bg-[#0F0F1A]">
        <div className="text-center text-white">
          <p className="text-xl">로딩 중...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen">
      <Dashboard results={data.results} summary={data.summary} />

      {/* 추가 정보 패널 */}
      {rawData.recommendation && (
        <div className="fixed bottom-20 left-1/2 z-20 -translate-x-1/2">
          <div
            className="rounded-2xl border border-white/10 px-6 py-4"
            style={{
              background: 'rgba(26, 26, 46, 0.95)',
              backdropFilter: 'blur(12px)',
            }}
          >
            <p className="text-center text-sm text-gray-400">추천 매장</p>
            <p className="mt-1 text-center font-medium text-white">
              {rawData.recommendation.best_store}
            </p>
            <p className="mt-1 text-center text-sm text-green-400">
              {rawData.recommendation.reason}
            </p>
          </div>
        </div>
      )}

      {/* 구매 팁 */}
      {rawData.purchase_tips && rawData.purchase_tips.length > 0 && (
        <div
          className="fixed bottom-4 left-4 right-4 z-20 rounded-xl border border-yellow-500/20 p-4"
          style={{
            background: 'rgba(26, 26, 46, 0.95)',
            backdropFilter: 'blur(12px)',
          }}
        >
          <p className="mb-2 text-sm font-medium text-yellow-400">구매 팁</p>
          <ul className="space-y-1 text-sm text-gray-300">
            {rawData.purchase_tips.map((tip, idx) => (
              <li key={idx}>• {tip}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
