# djk-research

두바이쫀득쿠키 리서치 플러그인

## 구조

```
djk-research/
├── skills/
│   ├── stock-check/       # 담당: A
│   │   └── SKILL.md       # AI 전화로 재고 확인
│   └── visualization/     # 담당: B
│       └── SKILL.md       # 결과 시각화 대시보드
├── data/
│   ├── stores/            # 매장 더미 데이터
│   └── results/           # 통화 결과 저장
└── .claude-plugin/
```

---

## 역할 분담

### A: stock-check 스킬
- ElevenLabs MCP로 매장에 자동 전화
- 재고 여부 질문 및 응답 수집
- 결과를 `data/results/`에 JSON 저장

### B: visualization 스킬
- `data/results/` 읽어서 대시보드 표시
- 지도 뷰 + 통계 + 매장 리스트

---

## 데이터 흐름

```
[stock-check]                    [visualization]
     │                                 │
     │  1. 매장 리스트 로드              │
     │     (data/stores/*.json)        │
     │                                 │
     │  2. 순차 전화 발신               │
     │     (ElevenLabs MCP)            │
     │                                 │
     │  3. 결과 저장 ──────────────────▶│  4. 결과 읽기
     │     (data/results/*.json)       │
     │                                 │  5. 대시보드 표시
     ▼                                 ▼
```

---

## 더미 데이터 (data/stores/seoul-bakeries.json)

```json
{
  "stores": [
    { "name": "노티드 성수점", "phone": "+82-2-1234-5678", "lat": 37.544, "lng": 127.056 },
    { "name": "런던베이글뮤지엄 잠실", "phone": "+82-2-2345-6789", "lat": 37.513, "lng": 127.100 },
    { "name": "OO베이커리 강남", "phone": "+82-2-3456-7890", "lat": 37.498, "lng": 127.028 }
  ]
}
```

---

## 결과 스키마 (data/results/*.json)

```json
{
  "product": "두바이 쫀득 쿠키",
  "timestamp": "2024-01-24T15:30:00+09:00",
  "results": [
    {
      "store": "노티드 성수점",
      "status": "in_stock",
      "quantity": 5,
      "call_duration": 28
    }
  ],
  "summary": {
    "total": 10,
    "in_stock": 3,
    "out_of_stock": 5,
    "no_answer": 2
  }
}
```

---

## TODO

- [ ] stock-check 스킬 구현
- [ ] visualization 스킬 구현
- [ ] 더미 매장 데이터 추가
- [ ] 데모 시나리오 테스트
