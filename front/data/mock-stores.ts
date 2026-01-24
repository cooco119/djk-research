import type { Store, StoreResult, StockCheckResult } from '@/lib/djk-types';

// 서울 베이커리 매장 목록 (Mock Data)
export const mockStores: Store[] = [
  {
    id: 'notted-seongsu',
    name: '노티드 성수점',
    phone: '+82-2-1234-5678',
    lat: 37.5445,
    lng: 127.0560,
  },
  {
    id: 'london-bagel-jamsil',
    name: '런던베이글뮤지엄 잠실',
    phone: '+82-2-2345-6789',
    lat: 37.5133,
    lng: 127.1000,
  },
  {
    id: 'montclair-gangnam',
    name: '몬트클레어 강남점',
    phone: '+82-2-3456-7890',
    lat: 37.4979,
    lng: 127.0276,
  },
  {
    id: 'cafe-onion-seongsu',
    name: '카페 어니언 성수',
    phone: '+82-2-4567-8901',
    lat: 37.5448,
    lng: 127.0554,
  },
  {
    id: 'terarosa-samcheong',
    name: '테라로사 삼청점',
    phone: '+82-2-5678-9012',
    lat: 37.5847,
    lng: 126.9825,
  },
  {
    id: 'cafe-layered-yeonnam',
    name: '카페 레이어드 연남',
    phone: '+82-2-6789-0123',
    lat: 37.5660,
    lng: 126.9245,
  },
  {
    id: 'paris-baguette-itaewon',
    name: '파리바게뜨 이태원점',
    phone: '+82-2-7890-1234',
    lat: 37.5347,
    lng: 126.9945,
  },
  {
    id: 'tous-les-jours-hongdae',
    name: '뚜레쥬르 홍대점',
    phone: '+82-2-8901-2345',
    lat: 37.5563,
    lng: 126.9237,
  },
  {
    id: 'butterful-sinsa',
    name: '버터풀앤크리미러스 신사',
    phone: '+82-2-9012-3456',
    lat: 37.5186,
    lng: 127.0227,
  },
  {
    id: 'osulloc-myeongdong',
    name: '오설록 명동점',
    phone: '+82-2-0123-4567',
    lat: 37.5635,
    lng: 126.9869,
  },
];

// 시뮬레이션용 결과 (순차적으로 표시될 예정)
export const mockResults: StoreResult[] = [
  {
    store: '노티드 성수점',
    storeId: 'notted-seongsu',
    lat: 37.5445,
    lng: 127.0560,
    status: 'out_of_stock',
    quantity: 0,
    callDuration: 28,
  },
  {
    store: '런던베이글뮤지엄 잠실',
    storeId: 'london-bagel-jamsil',
    lat: 37.5133,
    lng: 127.1000,
    status: 'in_stock',
    quantity: 5,
    callDuration: 35,
  },
  {
    store: '몬트클레어 강남점',
    storeId: 'montclair-gangnam',
    lat: 37.4979,
    lng: 127.0276,
    status: 'out_of_stock',
    quantity: 0,
    callDuration: 22,
  },
  {
    store: '카페 어니언 성수',
    storeId: 'cafe-onion-seongsu',
    lat: 37.5448,
    lng: 127.0554,
    status: 'no_answer',
    quantity: 0,
    callDuration: 45,
  },
  {
    store: '테라로사 삼청점',
    storeId: 'terarosa-samcheong',
    lat: 37.5847,
    lng: 126.9825,
    status: 'out_of_stock',
    quantity: 0,
    callDuration: 30,
  },
  {
    store: '카페 레이어드 연남',
    storeId: 'cafe-layered-yeonnam',
    lat: 37.5660,
    lng: 126.9245,
    status: 'in_stock',
    quantity: 3,
    callDuration: 25,
  },
  {
    store: '파리바게뜨 이태원점',
    storeId: 'paris-baguette-itaewon',
    lat: 37.5347,
    lng: 126.9945,
    status: 'out_of_stock',
    quantity: 0,
    callDuration: 18,
  },
  {
    store: '뚜레쥬르 홍대점',
    storeId: 'tous-les-jours-hongdae',
    lat: 37.5563,
    lng: 126.9237,
    status: 'no_answer',
    quantity: 0,
    callDuration: 60,
  },
  {
    store: '버터풀앤크리미러스 신사',
    storeId: 'butterful-sinsa',
    lat: 37.5186,
    lng: 127.0227,
    status: 'in_stock',
    quantity: 2,
    callDuration: 32,
  },
  {
    store: '오설록 명동점',
    storeId: 'osulloc-myeongdong',
    lat: 37.5635,
    lng: 126.9869,
    status: 'out_of_stock',
    quantity: 0,
    callDuration: 27,
  },
];

export const mockStockCheckResult: StockCheckResult = {
  product: '두바이 쫀득 쿠키',
  timestamp: new Date().toISOString(),
  results: mockResults,
  summary: {
    total: 10,
    inStock: 3,
    outOfStock: 5,
    noAnswer: 2,
  },
};

// 서울 중심 좌표
export const SEOUL_CENTER = {
  lat: 37.5326,
  lng: 127.0246,
  zoom: 11.5,
};
