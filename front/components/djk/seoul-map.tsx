'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import type { StoreStatus, StoreResult } from '@/lib/djk-types';
import { SEOUL_CENTER } from '@/data/mock-stores';

// Mapbox 토큰 (실제 사용 시 환경변수로 이동)
const MAPBOX_TOKEN = process.env.NEXT_PUBLIC_MAPBOX_TOKEN || 'pk.eyJ1IjoibWFwYm94IiwiYSI6ImNpejY4NXVycTA2emYycXBndHRqcmZ3N3gifQ.rJcFIG214AriISLbB6B5aw';

interface MarkerData {
  id: string;
  name: string;
  lat: number;
  lng: number;
  status: StoreStatus;
  quantity?: number;
}

interface SeoulMapProps {
  markers: MarkerData[];
  highlightedMarkerId?: string;
  onMarkerClick?: (id: string) => void;
  zoomToMarker?: string;
  className?: string;
}

const statusColors: Record<StoreStatus, string> = {
  pending: '#6B7280',
  calling: '#FBBF24',
  in_stock: '#4ADE80',
  out_of_stock: '#4B5563',
  no_answer: '#4B5563',
};

export function SeoulMap({
  markers,
  highlightedMarkerId,
  onMarkerClick,
  zoomToMarker,
  className = '',
}: SeoulMapProps) {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  const markersRef = useRef<Map<string, mapboxgl.Marker>>(new Map());
  const [mapLoaded, setMapLoaded] = useState(false);

  // 마커 엘리먼트 생성
  const createMarkerElement = useCallback(
    (marker: MarkerData, isHighlighted: boolean) => {
      const el = document.createElement('div');
      el.className = 'djk-marker';

      const status = marker.status;
      const color = statusColors[status];
      const showQuantity = status === 'in_stock' && marker.quantity && marker.quantity > 0;
      const isAnimated = status === 'pending' || status === 'calling' || status === 'in_stock';

      // 외부 애니메이션 링 (calling, pending)
      if (status === 'calling' || status === 'pending') {
        const ringCount = status === 'calling' ? 3 : 1;
        for (let i = 0; i < ringCount; i++) {
          const ring = document.createElement('div');
          ring.className = 'djk-marker-ring';
          ring.style.cssText = `
            position: absolute;
            left: 50%;
            top: 50%;
            transform: translate(-50%, -50%);
            width: 32px;
            height: 32px;
            border-radius: 50%;
            border: 2px solid ${color};
            animation: djk-wave ${status === 'calling' ? '1s' : '2s'} ease-out infinite;
            animation-delay: ${i * 0.3}s;
            pointer-events: none;
          `;
          el.appendChild(ring);
        }
      }

      // 글로우 효과 (in_stock)
      if (status === 'in_stock') {
        const glow = document.createElement('div');
        glow.className = 'djk-marker-glow';
        glow.style.cssText = `
          position: absolute;
          left: 50%;
          top: 50%;
          transform: translate(-50%, -50%);
          width: 48px;
          height: 48px;
          border-radius: 50%;
          background: radial-gradient(circle, ${color}40 0%, transparent 70%);
          animation: djk-pulse 2s ease-in-out infinite;
          pointer-events: none;
        `;
        el.appendChild(glow);
      }

      // 메인 마커
      const main = document.createElement('div');
      main.className = 'djk-marker-main';

      const icons: Record<StoreStatus, string> = {
        pending: '?',
        calling: '📞',
        in_stock: '✓',
        out_of_stock: '✗',
        no_answer: '✗',
      };

      main.innerHTML = icons[status];
      main.style.cssText = `
        position: relative;
        width: 32px;
        height: 32px;
        border-radius: 50%;
        border: 2px solid ${color};
        background: ${status === 'in_stock' ? `${color}33` : 'rgba(26, 26, 46, 0.9)'};
        color: ${color};
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 14px;
        font-weight: bold;
        cursor: pointer;
        transition: transform 0.2s, box-shadow 0.2s;
        box-shadow: ${status === 'in_stock'
          ? `0 0 20px ${color}80, 0 0 40px ${color}40`
          : '0 4px 12px rgba(0, 0, 0, 0.3)'};
        ${isAnimated && status === 'calling' ? 'animation: djk-heartbeat 0.5s ease-in-out infinite;' : ''}
        ${isHighlighted ? 'transform: scale(1.2);' : ''}
      `;
      el.appendChild(main);

      // 수량 배지
      if (showQuantity) {
        const badge = document.createElement('div');
        badge.className = 'djk-marker-badge';
        badge.textContent = String(marker.quantity);
        badge.style.cssText = `
          position: absolute;
          top: -8px;
          right: -8px;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: linear-gradient(135deg, #4ADE80 0%, #22C55E 100%);
          color: white;
          font-size: 11px;
          font-weight: bold;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 2px 8px rgba(34, 197, 94, 0.5);
        `;
        el.appendChild(badge);
      }

      // 매장명 라벨 (하이라이트 시)
      if (isHighlighted && marker.name) {
        const label = document.createElement('div');
        label.className = 'djk-marker-label';
        label.innerHTML = `${marker.name}${showQuantity ? `<span style="color: #4ADE80; margin-left: 8px;">${marker.quantity}개</span>` : ''}`;
        label.style.cssText = `
          position: absolute;
          top: 100%;
          left: 50%;
          transform: translateX(-50%);
          margin-top: 8px;
          padding: 6px 12px;
          background: rgba(26, 26, 46, 0.95);
          backdrop-filter: blur(8px);
          border-radius: 8px;
          color: white;
          font-size: 12px;
          font-weight: 500;
          white-space: nowrap;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
          pointer-events: none;
        `;
        el.appendChild(label);
      }

      el.style.cssText = `
        position: relative;
        width: 32px;
        height: 32px;
      `;

      return el;
    },
    []
  );

  // 맵 초기화
  useEffect(() => {
    if (!mapContainer.current || map.current) return;

    mapboxgl.accessToken = MAPBOX_TOKEN;

    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/dark-v11',
      center: [SEOUL_CENTER.lng, SEOUL_CENTER.lat],
      zoom: SEOUL_CENTER.zoom,
      pitch: 45,
      bearing: -10,
    });

    map.current.on('load', () => {
      setMapLoaded(true);
    });

    // 네비게이션 컨트롤 추가
    map.current.addControl(
      new mapboxgl.NavigationControl({ showCompass: false }),
      'bottom-right'
    );

    return () => {
      map.current?.remove();
      map.current = null;
    };
  }, []);

  // 마커 업데이트
  useEffect(() => {
    if (!map.current || !mapLoaded) return;

    // 기존 마커 제거
    markersRef.current.forEach((marker) => marker.remove());
    markersRef.current.clear();

    // 새 마커 추가
    markers.forEach((markerData) => {
      const isHighlighted = highlightedMarkerId === markerData.id;
      const el = createMarkerElement(markerData, isHighlighted);

      const marker = new mapboxgl.Marker({ element: el })
        .setLngLat([markerData.lng, markerData.lat])
        .addTo(map.current!);

      el.addEventListener('click', () => {
        onMarkerClick?.(markerData.id);
      });

      markersRef.current.set(markerData.id, marker);
    });
  }, [markers, highlightedMarkerId, mapLoaded, createMarkerElement, onMarkerClick]);

  // 특정 마커로 줌
  useEffect(() => {
    if (!map.current || !zoomToMarker || !mapLoaded) return;

    const markerData = markers.find((m) => m.id === zoomToMarker);
    if (markerData) {
      map.current.flyTo({
        center: [markerData.lng, markerData.lat],
        zoom: 15,
        pitch: 60,
        bearing: 0,
        duration: 2000,
        essential: true,
      });
    }
  }, [zoomToMarker, markers, mapLoaded]);

  return (
    <div
      ref={mapContainer}
      className={`h-full w-full ${className}`}
      style={{
        background: 'linear-gradient(135deg, #0F0F1A 0%, #1A1A2E 100%)',
      }}
    />
  );
}

// 마커 데이터 변환 헬퍼
export function storeResultToMarker(result: StoreResult): MarkerData {
  return {
    id: result.storeId,
    name: result.store,
    lat: result.lat,
    lng: result.lng,
    status: result.status,
    quantity: result.quantity,
  };
}

export function pendingMarker(store: { id: string; name: string; lat: number; lng: number }): MarkerData {
  return {
    id: store.id,
    name: store.name,
    lat: store.lat,
    lng: store.lng,
    status: 'pending',
  };
}
