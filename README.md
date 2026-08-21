

# djk-research

두바이쫀득쿠키 리서치 플러그인 - AI 전화로 매장 재고를 자동 확인합니다.

---

## 설치 방법

### 1. ElevenLabs API 설정

이 플러그인은 ElevenLabs MCP를 사용하여 전화를 발신합니다.

```bash
# ElevenLabs API 키 발급
# https://elevenlabs.io/app/settings/api-keys

# 환경변수 설정 후 Claude Code 실행
export ELEVENLABS_API_KEY=your-api-key && claude
```

### 2. Marketplace 등록

```bash
# Claude Code에서 마켓플레이스 추가
/plugin marketplace add https://github.com/cooco119/djk-research
```

### 3. 플러그인 설치

```bash
# 마켓플레이스에서 플러그인 설치
/plugin add djk-research
```

### 4. 설치 확인

```bash
# Claude Code에서 실행
두쫀쿠 재고 확인해줘
```

ElevenLabs 연결이 확인되면 설치 완료입니다.

---

## 구조

```
djk-research/
├── skills/
│   ├── stock-check/           # 담당: A - AI 전화로 재고 확인
│   │   └── SKILL.md
│   └── visualization/         # 담당: B - 결과 시각화 대시보드
│       └── SKILL.md
├── templates/
│   └── scenarios/             # 재사용 가능한 시나리오 템플릿
│       └── dubai-cookie.yaml  # 두쫀쿠 재고 확인
├── data/
│   ├── stores/                # 매장 데이터
│   │   └── seoul-bakeries.json
│   └── results/               # 통화 결과 저장
├── .mcp.json                  # ElevenLabs MCP 설정
└── .claude-plugin/
```

---

## 시나리오 기반 설계

### 사용 가능한 시나리오

| ID | 이름 | 설명 | 상태 |
|----|-----|------|-----|
| `dubai-cookie` | 두쫀쿠 재고 확인 | 두바이 쫀득 쿠키 재고 | ✅ |
| `sneakers` | 스니커즈 재고 | 한정판 스니커즈 | 📝 예정 |
| `pharmacy` | 약국 재고 | 의약품 재고 | 📝 예정 |

### Workflow

```
SELECT → PLAN → CONFIRM → CALL → REPORT
시나리오   미리보기   유저확인   순차발신   결과저장
```

---

## 역할 분담

### A: stock-check 스킬
- 시나리오 선택/생성
- ElevenLabs MCP로 매장에 자동 전화
- 재고 여부 질문 및 응답 수집
- 결과를 `data/results/`에 JSON 저장

### B: visualization 스킬
- `data/results/` 읽어서 대시보드 표시
- 지도 뷰 + 통계 + 매장 리스트

---

## 데이터 흐름

```
[stock-check]                        [visualization]
     │                                     │
     │  1. 시나리오 로드                     │
     │     (templates/scenarios/*.yaml)    │
     │                                     │
     │  2. 매장 리스트 로드                  │
     │     (data/stores/*.json)            │
     │                                     │
     │  3. 순차 전화 발신                    │
     │     (ElevenLabs MCP)                │
     │                                     │
     │  4. 결과 저장 ────────────────────▶ │  5. 결과 읽기
     │     (data/results/*.json)           │
     │                                     │  6. 대시보드 표시
     ▼                                     ▼
```

---

## 시나리오 템플릿 (templates/scenarios/dubai-cookie.yaml)

```yaml
name: "두쫀쿠 재고 확인"
id: dubai-cookie
language: ko

product:
  name: "두바이 쫀득 쿠키"
  description: "요즘 인기 있는 피스타치오 카다이프 쿠키"

script:
  first_message: "안녕하세요, 고객인데요. 혹시 두바이 쫀득 쿠키 재고 있을까요?"
  responses:
    in_stock: "몇 개 정도 남았나요?"
    out_of_stock: "입고 예정 있으세요?"

default_stores: "seoul-bakeries.json"
```

---

## 매장 데이터 (data/stores/seoul-bakeries.json)

```json
{
  "stores": [
    { "name": "노티드 성수점", "phone": "+82-2-1234-5678" },
    { "name": "런던베이글뮤지엄 잠실", "phone": "+82-2-2345-6789" },
    { "name": "OO베이커리 강남", "phone": "+82-2-3456-7890" }
  ]
}
```

---

## 결과 스키마 (data/results/{scenario}-{timestamp}.json)

```json
{
  "scenario": "dubai-cookie",
  "product": "두바이 쫀득 쿠키",
  "timestamp": "2024-01-24T15:30:00+09:00",
  "results": [
    { "store": "노티드 성수점", "status": "in_stock", "quantity": 5 },
    { "store": "런던베이글뮤지엄", "status": "out_of_stock", "restock_date": "내일" }
  ],
  "summary": { "total": 5, "in_stock": 2, "out_of_stock": 2, "no_answer": 1 }
}
```

---

## TODO

- [x] stock-check 스킬 설계
- [x] 두쫀쿠 시나리오 템플릿 생성
- [x] 더미 매장 데이터 추가
- [ ] ElevenLabs MCP 연동 테스트
- [ ] visualization 스킬 구현
- [ ] 데모 시나리오 테스트
