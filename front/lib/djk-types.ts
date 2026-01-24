// 두쫀쿠 재고 확인 시스템 타입 정의

export type StoreStatus =
  | 'pending'      // 대기 중 (?)
  | 'calling'      // 통화 중 (🟡)
  | 'in_stock'     // 재고 있음 (🟢)
  | 'out_of_stock' // 품절 (⚫)
  | 'no_answer';   // 부재중 (⚫ + X)

export interface Store {
  id: string;
  name: string;
  phone: string;
  lat: number;
  lng: number;
}

export interface StoreResult {
  store: string;
  storeId: string;
  lat: number;
  lng: number;
  status: StoreStatus;
  quantity: number;
  callDuration: number;
}

export interface ResultSummary {
  total: number;
  inStock: number;
  outOfStock: number;
  noAnswer: number;
}

export interface StockCheckResult {
  product: string;
  timestamp: string;
  results: StoreResult[];
  summary: ResultSummary;
}

export type Phase =
  | 'intro'      // 인트로 (품절 대란 분위기)
  | 'searching'  // 탐색 중 (AI 전화 중)
  | 'updating'   // 결과 업데이트 중
  | 'found'      // 재고 발견! (WOW moment)
  | 'dashboard'; // 대시보드

export interface PhaseState {
  phase: Phase;
  currentStoreIndex: number;
  results: StoreResult[];
  hasFoundStock: boolean;
  firstStockStore: StoreResult | null;
}
