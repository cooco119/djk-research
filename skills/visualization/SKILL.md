---
name: visualization
description: 재고 확인 결과 시각화 대시보드
---

# Visualization Skill

두쫀쿠 재고 확인 결과를 시각화 대시보드로 표시합니다.

## Trigger Keywords

다음 키워드가 포함되면 이 스킬을 실행:
- 대시보드
- 시각화
- 결과 보여줘
- 그래프
- 차트

---

## Flow Overview

```
1. 최신 결과 JSON 확인
2. front/public/data/result.json으로 복사
3. Next.js 정적 빌드
4. 브라우저로 열기
```

---

## Step 1: 결과 파일 확인

### 1.1 최신 결과 찾기

```bash
# data/results/ 디렉토리에서 가장 최신 파일 찾기
ls -t data/results/*.json | head -1
```

**결과 파일 있음:**
```
📊 결과 파일 발견: dubai-cookie-20260124-154900.json
시각화 대시보드를 생성합니다...
```
→ Step 2로 진행

**결과 파일 없음:**
```
❌ 표시할 결과가 없습니다.

먼저 재고 확인을 실행해주세요:
→ "두쫀쿠 재고 확인해줘"
```
→ 워크플로우 종료

---

## Step 2: 데이터 준비

### 2.1 결과 파일 복사

```bash
# 최신 결과를 front/public/data/result.json으로 복사
cp data/results/{latest_file} front/public/data/result.json
```

---

## Step 3: 정적 빌드

### 3.1 의존성 설치 (필요 시)

```bash
cd front && pnpm install
```

### 3.2 빌드 실행

```bash
cd front && pnpm build
```

**빌드 성공:**
```
✅ 빌드 완료! 대시보드를 열고 있습니다...
```

**빌드 실패:**
```
❌ 빌드 중 오류가 발생했습니다.
오류 내용을 확인해주세요.
```

---

## Step 4: 브라우저로 열기

### 4.1 로컬 서버로 실행 (권장)

정적 HTML에서 fetch를 사용하므로 로컬 서버가 필요합니다:

```bash
# Python 3
cd front/out && python3 -m http.server 8080 &

# 브라우저 열기
open http://localhost:8080/djk/result/
```

### 4.2 개발 서버로 실행 (대안)

빌드 없이 바로 확인:

```bash
cd front && pnpm dev &
sleep 3
open http://localhost:3000/djk/result
```

---

## 대시보드 기능

### 표시 정보

| 섹션 | 내용 |
|------|------|
| **헤더** | 총 조회 매장 수, 재고 발견 수 |
| **차트** | 재고율 파이 차트 (재고/품절/부재중) |
| **매장 리스트** | 재고 보유 매장 순위 (수량순) |
| **추천** | 베스트 매장 추천 |
| **구매 팁** | 구매 조건 및 주의사항 |

### 색상 코드

| 상태 | 색상 |
|------|------|
| 재고 있음 | 🟢 #4ADE80 |
| 품절 | ⚫ #4B5563 |
| 부재중 | 🔘 #6B7280 |

---

## 파일 구조

```
front/
├── app/djk/result/page.tsx    # 결과 페이지
├── components/djk/dashboard.tsx # 대시보드 컴포넌트
├── public/data/result.json    # 결과 데이터 (빌드 시 복사)
├── next.config.ts             # 정적 빌드 설정
└── out/                       # 빌드 결과물
    └── djk/result/index.html
```

---

## Commands

| 명령어 | 설명 |
|-------|------|
| `대시보드` | 최신 결과로 대시보드 열기 |
| `시각화` | 동일 |
| `결과 보여줘` | 동일 |

---

## 수동 실행

Claude 없이 직접 실행하려면:

```bash
# 프로젝트 루트에서
cd front

# 결과 파일 복사
cp ../data/results/dubai-cookie-*.json public/data/result.json

# 빌드
pnpm build

# 브라우저로 열기
open out/djk/result/index.html
```

---

## 개발 모드

라이브 개발 서버로 확인:

```bash
cd front
pnpm dev
# http://localhost:3000/djk/result 접속
```

---

## Troubleshooting

### 빌드 실패: Mapbox 관련 오류

정적 빌드 시 Mapbox가 window 객체를 참조해서 실패할 수 있습니다.
→ result 페이지는 Mapbox를 사용하지 않아 문제 없음

### 데이터 로드 실패

1. `front/public/data/result.json` 파일 존재 확인
2. JSON 형식 유효성 확인
3. 브라우저 개발자 도구에서 네트워크 탭 확인
