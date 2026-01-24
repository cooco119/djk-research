---
name: stock-check
description: Use when checking product stock at stores via automated phone calls. Supports multiple reusable scenarios (dubai-cookie, etc.). Select → Plan → Confirm → Call → Report workflow.
---

# Stock Check Skill

ElevenLabs MCP를 활용하여 매장에 자동 전화를 걸어 재고를 확인합니다.
**시나리오 기반**으로 다양한 상품의 재고 확인을 재사용 가능하게 지원합니다.

## Workflow

```
┌───────────────────────────────────────────────────────────────────────┐
│  1. SELECT      2. PLAN       3. CONFIRM     4. CALL      5. REPORT   │
│  ──────────     ─────────     ──────────     ─────────    ─────────   │
│  시나리오 선택   매장/설정      유저 확인      순차 발신    결과 저장    │
│  또는 생성      미리보기       승인 대기      재고 질문    JSON 출력   │
└───────────────────────────────────────────────────────────────────────┘
```

**CRITICAL: 전화 발신 전 반드시 유저 confirm을 받아야 합니다.**

---

## Available Scenarios

| 시나리오 | ID | 설명 | 상태 |
|---------|-----|------|-----|
| 두쫀쿠 재고 확인 | `dubai-cookie` | 두바이 쫀득 쿠키 재고 확인 | ✅ 사용 가능 |
| 스니커즈 재고 | `sneakers` | 한정판 스니커즈 재고 | 📝 예정 |
| 약국 재고 | `pharmacy` | 약국 의약품 재고 | 📝 예정 |

템플릿 위치: `templates/scenarios/{id}.yaml`

---

## Phase 1: SELECT - 시나리오 선택

### 1.1 기존 시나리오 사용

트리거 키워드로 시나리오 자동 매칭:

| 키워드 | 시나리오 |
|-------|---------|
| 두쫀쿠, 두바이 쿠키, 두바이 초콜릿, 픽스 | `dubai-cookie` |
| 스니커즈, 신발, 나이키, 조던 | `sneakers` |
| 약, 타이레놀, 약국 | `pharmacy` |

### 1.2 새 시나리오 생성

매칭되는 시나리오 없을 때:

```
"포켓몬빵 재고 확인해줘"
→ 기존 시나리오 없음
→ "포켓몬빵 시나리오를 새로 만들까요? (Y/n)"
```

**새 시나리오 생성 시 수집:**
- 상품명 (필수)
- 상품 설명 (직원이 모를 때 사용)
- 언어 (기본: ko)
- 매장 리스트 (기존 사용 or 새로 입력)

---

## Phase 2: PLAN - 설정 및 미리보기

### 2.1 시나리오 로드

```yaml
# templates/scenarios/dubai-cookie.yaml
name: "두쫀쿠 재고 확인"
id: dubai-cookie
product:
  name: "두바이 쫀득 쿠키"
  description: "요즘 인기 있는 피스타치오 카다이프 초콜릿 쿠키"
script:
  first_message: "안녕하세요, 고객인데요. 혹시 두바이 쫀득 쿠키 재고 있을까요?"
default_stores: "seoul-bakeries.json"
```

### 2.2 매장 로드

`data/stores/{default_stores}` 로드

### 2.3 미리보기 표시

```
🍪 재고 확인 미리보기
════════════════════════════════════════

📋 시나리오: 두쫀쿠 재고 확인
🎯 상품: 두바이 쫀득 쿠키
📍 매장 수: 5개
🌐 언어: 한국어

────────────────────────────────────────
📞 첫 멘트:
────────────────────────────────────────
"안녕하세요, 고객인데요.
혹시 두바이 쫀득 쿠키 재고 있을까요?"

────────────────────────────────────────
🔀 응답별 분기:
────────────────────────────────────────
• 있어요 → "몇 개 정도 남았나요?"
• 없어요 → "입고 예정 있으세요?"
• 뭐요? → "요즘 인기 있는 피스타치오 쿠키요!"

────────────────────────────────────────
📋 매장 목록:
────────────────────────────────────────
1. 노티드 성수점 (+82-2-1234-5678)
2. 런던베이글뮤지엄 잠실 (+82-2-2345-6789)
3. OO베이커리 강남 (+82-2-3456-7890)
4. XX카페 홍대 (+82-2-4567-8901)
5. YY디저트 신촌 (+82-2-5678-9012)

════════════════════════════════════════
```

---

## Phase 3: CONFIRM - 유저 확인

```
이 설정으로 재고 확인 전화를 시작할까요?

• 매장 수정: "XX매장 빼줘", "YY매장 추가 (+82...)"
• 스크립트 수정: "첫 멘트 바꿔줘"
• 확인: "확인", "시작", "ㅇㅇ"
• 취소: "취소", "그만"
```

---

## Phase 4: CALL - 전화 발신

### 4.1 Agent 생성

```python
agent = create_agent(
    name=f"재고확인봇 - {scenario.product.name}",
    first_message=scenario.script.first_message,
    system_prompt=scenario.script.system_prompt,
    language=scenario.language
)
```

### 4.2 순차 발신

```
📞 두쫀쿠 재고 확인 중...
════════════════════════════════════════
[1/5] 노티드 성수점......... ✅ 재고 있음 (5개)
[2/5] 런던베이글뮤지엄...... ✅ 품절 (내일 입고)
[3/5] OO베이커리........... 📞 통화 중...
[4/5] XX카페............... ⏳ 대기
[5/5] YY디저트............. ⏳ 대기
════════════════════════════════════════
```

---

## Phase 5: REPORT - 결과 저장

### 5.1 결과 파일

`data/results/{scenario_id}-{timestamp}.json`:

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

### 5.2 결과 표시

```
🍪 두쫀쿠 재고 현황
════════════════════════════════════════

✅ 재고 있음 (2곳)
├─ 노티드 성수점: 5개
└─ OO베이커리: 3개

❌ 품절 (2곳)
├─ 런던베이글뮤지엄: 내일 입고
└─ XX카페: 미정

⏸️ 연결 안 됨 (1곳)
└─ YY디저트

════════════════════════════════════════
📊 5곳 중 2곳 재고 있음
💾 data/results/dubai-cookie-20240124-153000.json
════════════════════════════════════════
```

---

## Commands

| 명령어 | 설명 |
|-------|------|
| `시나리오 목록` | 사용 가능한 시나리오 |
| `두쫀쿠 재고 확인해줘` | dubai-cookie 시나리오 실행 |
| `새 시나리오 만들어줘 {상품}` | 새 시나리오 생성 |
| `매장 목록` | 현재 매장 리스트 |
| `매장 추가 {이름} {번호}` | 매장 추가 |
| `결과 보여줘` | 최근 결과 |

---

## Scenario Template

`templates/scenarios/{id}.yaml`:

```yaml
name: "시나리오 이름"
id: scenario-id
language: ko
objective: "목적"

product:
  name: "상품명"
  aliases: ["별칭"]
  description: "설명"

agent_config:
  max_duration_seconds: 60
  temperature: 0.7

script:
  first_message: "첫 멘트"
  system_prompt: "시스템 프롬프트"
  responses:
    in_stock:
      keywords: ["있어요"]
      follow_up: "몇 개요?"
    out_of_stock:
      keywords: ["없어요"]
      follow_up: "입고 예정?"
  closing: "감사합니다!"

default_stores: "stores.json"

analysis_rules:
  in_stock: ["있어요", "있습니다"]
  out_of_stock: ["없어요", "품절"]
```
