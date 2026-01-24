import { StockChecker } from '@/components/djk';

export const metadata = {
  title: '두쫀쿠 재고 확인 | Dubai Chewy Cookie Finder',
  description: 'AI가 매장에 전화해서 두바이 쫀득 쿠키 재고를 실시간으로 확인합니다.',
};

export default function DJKPage() {
  return <StockChecker />;
}
