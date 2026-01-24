---
name: stock-check
description: Use when user wants to check product stock at stores via automated phone calls. Triggers on keywords like "재고", "확인", "두쫀쿠", "두바이 쿠키". Follows INIT → SCENARIO → STORES → CALL → RESULT flow.
---

# Stock Check Skill

ElevenLabs MCP를 활용하여 매장에 자동 전화를 걸어 재고를 확인합니다.

## Trigger Keywords

다음 키워드가 포함되면 이 스킬을 실행:
- 재고, 확인, 조사
- 두쫀쿠, 두바이 쿠키, 두바이 초콜릿
- 있는지, 파는지

---

## Flow Overview

```
INIT → SCENARIO → STORES → CALL → RESULT
```

각 단계에서 유저 응답을 기다리고, 필요 시 이전 단계로 돌아갑니다.

---

## Step 1: INIT - ElevenLabs 설정 확인

### 1.1 MCP 연결 확인

ElevenLabs MCP 도구 호출하여 연결 상태 확인:

```python
try:
    phone_numbers = list_phone_numbers()
    status = "ready"
except:
    status = "not_configured"
```

### 1.2 상태 표시

**설정 완료 시:**
```
ElevenLabs 설정 확인... ✅ 준비됨!
```
→ Step 2로 진행

**미설정 시:**
```
❌ ElevenLabs API가 설정되지 않았어요.

📋 설정 방법:
1. https://elevenlabs.io 에서 API 키 발급
2. 환경변수 설정:
   export ELEVENLABS_API_KEY="your-api-key"
3. Claude Code 재시작

설정 완료 후 다시 시도해주세요!
```
→ 워크플로우 종료

---

## Step 2: SCENARIO - 시나리오 선택

### 2.1 키워드 매칭

사용자 요청에서 시나리오 자동 감지:

| 키워드 | 시나리오 ID | 템플릿 |
|-------|------------|--------|
| 두쫀쿠, 두바이 쿠키, 두바이 초콜릿 | `dubai-cookie` | `templates/scenarios/dubai-cookie.yaml` |
| 스니커즈, 신발, 나이키, 조던 | `sneakers` | (예정) |
| 약, 타이레놀, 약국 | `pharmacy` | (예정) |

### 2.2 시나리오 로드 및 표시

**매칭 성공:**
```
dubai-cookie 시나리오를 사용할게요.

📋 시나리오 정보
════════════════════════════════════════
이름: 두쫀쿠 재고 확인
상품: 두바이 쫀득 쿠키
언어: 한국어
예상 시간: 매장당 30초
════════════════════════════════════════
```
→ Step 3로 진행

### 2.3 새 시나리오 생성

**매칭 실패 시:**
```
"{상품명}" 시나리오가 없어요. 새로 만들까요?

📝 새 시나리오 생성
════════════════════════════════════════
상품명: {상품명}
설명: (직원이 모를 때 사용)
→ 어떻게 설명하면 될까요?
```

**사용자 입력 후:**
```
📞 첫 멘트:
"안녕하세요, 고객인데요.
혹시 {상품명} 재고 있을까요?
{사용자 설명}"

이 스크립트로 진행할까요?
```

→ 확인 시 새 시나리오 저장 후 Step 3로

---

## Step 3: STORES - 매장 설정

### 3.1 매장 리스트 로드

시나리오의 `default_stores` 파일 로드:

```python
stores = load_json(f"data/stores/{scenario.default_stores}")
```

### 3.2 매장 목록 표시

```
📋 매장 목록 (seoul-bakeries.json)
════════════════════════════════════════
1. 노티드 성수점 (+82-2-1234-5678)
2. 런던베이글뮤지엄 잠실 (+82-2-2345-6789)
3. OO베이커리 강남 (+82-2-3456-7890)
4. XX카페 홍대 (+82-2-4567-8901)
5. YY디저트 신촌 (+82-2-5678-9012)
════════════════════════════════════════

• 매장 추가: "ZZ카페 추가해줘 010-1234-5678"
• 매장 삭제: "3번 빼줘"
• 확인: "확인" 또는 "시작"
```

### 3.3 매장 수정 처리

| 사용자 입력 | 처리 |
|------------|------|
| "3번 빼줘" | 3번 매장 삭제 → 목록 다시 표시 |
| "XX 추가 010-xxxx" | 매장 추가 → 목록 다시 표시 |
| "내 번호 추가 010-xxxx" | "테스트"로 추가 |
| "확인", "ㅇㅇ", "시작" | → Step 3.4로 |

### 3.4 최종 미리보기

```
🍪 재고 확인 미리보기
════════════════════════════════════════

📋 시나리오: 두쫀쿠 재고 확인
🎯 상품: 두바이 쫀득 쿠키
📍 매장 수: 5개
🌐 언어: 한국어
⏱️ 예상 시간: 약 2-3분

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
• 뭐요? → "피스타치오 들어간 그 쿠키요!"

════════════════════════════════════════

⚠️ 실제 전화가 발신됩니다!
정말 시작할까요? (확인/취소)
```

| 응답 | 처리 |
|-----|------|
| "확인", "ㅇㅇ", "시작" | → Step 4로 |
| "취소", "그만" | 워크플로우 종료 |
| 수정 요청 | → Step 3.2로 돌아가기 |

---

## Step 4: CALL - 전화 발신

### 4.1 Agent 생성

```
📞 두쫀쿠 재고 확인 시작!
════════════════════════════════════════

🤖 Agent 생성 중... ✅ 완료 (agent_xxx)
📱 전화번호 확인... ✅ +1-xxx-xxx-xxxx

────────────────────────────────────────
[1/5] 노티드 성수점......... 📞 발신 중
────────────────────────────────────────
```

### 4.2 ElevenLabs API 호출

```python
# Agent 생성
agent = create_agent(
    name=f"재고확인봇 - {scenario.product.name}",
    first_message=scenario.script.first_message,
    system_prompt=scenario.script.system_prompt,
    language=scenario.language
)

# 전화번호 조회
phone_numbers = list_phone_numbers()
phone_id = phone_numbers[0].id
```

### 4.3 순차 발신 및 진행 표시

```python
results = []
for i, store in enumerate(stores):
    # 발신
    call = make_outbound_call(
        agent_id=agent.id,
        agent_phone_number_id=phone_id,
        to_number=store.phone
    )

    # 진행 상황 표시
    update_progress(i, len(stores), store.name, "calling")

    # 통화 완료 대기
    conversation = wait_and_get_conversation(call.conversation_id)

    # 결과 분석
    result = analyze_transcript(conversation.transcript, scenario.analysis_rules)
    results.append(result)

    # 진행 상황 업데이트
    update_progress(i, len(stores), store.name, result.status)
```

**진행 상황 표시:**
```
📞 두쫀쿠 재고 확인 진행 중...
════════════════════════════════════════
[1/5] 노티드 성수점......... ✅ 재고 있음 (5개)
[2/5] 런던베이글뮤지엄...... ✅ 품절 (내일 입고)
[3/5] XX카페............... 📞 통화 중... 🔊
[4/5] YY디저트............. ⏳ 대기
[5/5] 테스트............... ⏳ 대기
════════════════════════════════════════
경과 시간: 1분 23초
```

### 4.4 오류 처리

```
[4/5] YY디저트............. ❌ 연결 실패
      → 재시도? (y/n/skip)
```

| 응답 | 처리 |
|-----|------|
| y | 해당 매장 재시도 |
| n, skip | 건너뛰고 다음 매장 |

---

## Step 5: RESULT - 결과 확인

### 5.1 결과 저장

`data/results/{scenario_id}-{timestamp}.json`:

```json
{
  "scenario": "dubai-cookie",
  "product": "두바이 쫀득 쿠키",
  "timestamp": "2024-01-24T15:30:00+09:00",
  "agent_id": "agent_xxx",
  "results": [
    {
      "store": "노티드 성수점",
      "phone": "+82-2-1234-5678",
      "status": "in_stock",
      "quantity": 5,
      "conversation_id": "conv_xxx",
      "duration_seconds": 28,
      "transcript": "..."
    }
  ],
  "summary": {
    "total": 5,
    "in_stock": 2,
    "out_of_stock": 2,
    "no_answer": 1
  }
}
```

### 5.2 요약 결과 표시

```
🍪 두쫀쿠 재고 현황
════════════════════════════════════════

✅ 재고 있음 (2곳)
├─ 노티드 성수점: 5개
└─ XX카페: 3개

❌ 품절 (2곳)
├─ 런던베이글뮤지엄: 내일 입고 예정
└─ 테스트: 품절

⏸️ 연결 안 됨 (1곳)
└─ YY디저트

════════════════════════════════════════
📊 5곳 중 2곳 재고 있음 (40%)
⏱️ 총 소요시간: 3분 12초
💾 저장: data/results/dubai-cookie-20240124-153000.json
════════════════════════════════════════

다음 작업:
• "상세 결과 보여줘" - 각 통화 transcript 확인
• "대시보드 열어줘" - 시각화 대시보드
• "노티드 전화해줘" - 특정 매장 재확인
• "결과 공유해줘" - 결과 링크 생성
```

### 5.3 후속 명령 처리

| 명령 | 처리 |
|-----|------|
| "상세 결과" | transcript 포함 상세 표시 |
| "대시보드" | visualization 스킬 호출 |
| "{매장} 전화해줘" | 해당 매장만 재발신 |
| "{매장} 위치" | 매장 주소 및 재고 표시 |

---

## Commands Summary

| 명령어 | 설명 |
|-------|------|
| `두쫀쿠 재고 확인해줘` | 전체 플로우 시작 |
| `시나리오 목록` | 사용 가능한 시나리오 |
| `매장 목록` | 현재 매장 리스트 |
| `결과 보여줘` | 최근 결과 표시 |
| `상세 결과` | transcript 포함 결과 |
| `{매장} 다시 전화해줘` | 특정 매장 재시도 |

---

## Scenario Template

`templates/scenarios/{id}.yaml`:

```yaml
name: "시나리오 이름"
id: scenario-id
language: ko

product:
  name: "상품명"
  aliases: ["별칭1", "별칭2"]
  description: "직원에게 설명할 내용"

agent_config:
  max_duration_seconds: 60
  temperature: 0.7

script:
  first_message: "안녕하세요, 고객인데요. 혹시 {상품명} 재고 있을까요?"
  system_prompt: |
    당신은 친절한 고객입니다...
  responses:
    in_stock:
      keywords: ["있어요", "있습니다"]
      follow_up: "몇 개 정도 남았나요?"
    out_of_stock:
      keywords: ["없어요", "품절"]
      follow_up: "입고 예정 있으세요?"
  closing: "감사합니다! 좋은 하루 되세요~"

default_stores: "seoul-bakeries.json"

analysis_rules:
  in_stock: ["있어요", "있습니다", "남아있"]
  out_of_stock: ["없어요", "품절", "다 팔렸"]
  restock: ["내일", "모레", "입고"]
```
