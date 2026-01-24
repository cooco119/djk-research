---
name: init
description: Use when first setting up djk-research plugin or when ElevenLabs configuration needs to be verified. Checks API keys, phone numbers, and guides setup.
---

# Init Skill

djk-research 플러그인 초기 설정 및 ElevenLabs 연동 상태를 확인합니다.

## 자동 트리거

stock-check 스킬 실행 전에 자동으로 init 체크가 수행됩니다.
설정이 완료되어 있으면 바로 stock-check으로 진행합니다.

---

## Check Flow

```
┌─────────────────────────────────────────────────────────────┐
│  1. API Key     2. Phone Number    3. Test Call    4. Done  │
│  ──────────     ───────────────    ──────────      ──────   │
│  환경변수 확인   발신번호 확인       테스트 통화     완료      │
└─────────────────────────────────────────────────────────────┘
```

---

## Step 1: API Key 확인

### 1.1 ElevenLabs MCP 연결 확인

```python
# MCP 서버 연결 확인
try:
    list_agents()  # ElevenLabs MCP tool 호출
    status = "connected"
except:
    status = "not_connected"
```

### 1.2 상태 표시

**성공:**
```
🔧 ElevenLabs 설정 상태
════════════════════════════════════════
API Key: ✅ 설정됨
MCP 서버: ✅ 연결됨
════════════════════════════════════════
```

**실패:**
```
❌ ElevenLabs MCP가 연결되지 않았어요.

📋 설정 방법:

1. ElevenLabs API 키 발급
   → https://elevenlabs.io/settings/api-keys

2. 환경변수 설정
   export ELEVENLABS_API_KEY="your-api-key"

3. Claude Code 재시작

도움이 필요하면 "설정 도와줘"라고 말씀해주세요.
```

---

## Step 2: 전화번호 확인

### 2.1 발신 번호 조회

```python
phone_numbers = list_phone_numbers()
```

### 2.2 상태 표시

**성공:**
```
📱 전화번호 상태
════════════════════════════════════════
발신번호: ✅ +1-xxx-xxx-xxxx
상태: Active
════════════════════════════════════════
```

**실패:**
```
❌ 발신용 전화번호가 없어요.

📋 설정 방법:

1. ElevenLabs 대시보드 접속
   → https://elevenlabs.io/conversational-ai

2. Phone Numbers 메뉴에서 Twilio 연동

3. 전화번호 구매 및 등록

자세한 가이드: https://docs.elevenlabs.io/phone
```

---

## Step 3: 테스트 통화 (선택)

### 3.1 테스트 제안

```
✅ 모든 설정이 완료되었어요!

테스트 통화를 해볼까요?
본인 전화번호를 입력하면 간단한 테스트 전화를 발신해요.

예: 010-1234-5678 (또는 "건너뛰기")
```

### 3.2 테스트 실행

```
User: 010-8821-7496

Claude:
📞 테스트 통화 발신 중...

테스트 Agent: "안녕하세요! djk-research 테스트 전화입니다.
              잘 들리시면 '네'라고 말씀해주세요."

[통화 대기 중...]

✅ 테스트 성공!
음성 품질: 좋음
지연시간: 0.3초

이제 재고 확인을 시작할 수 있어요!
```

---

## Step 4: 완료

### 4.1 설정 완료 요약

```
🎉 djk-research 설정 완료!
════════════════════════════════════════

✅ ElevenLabs API: 연결됨
✅ 전화번호: +1-xxx-xxx-xxxx
✅ 테스트 통화: 성공

────────────────────────────────────────

시작하려면:
• "두쫀쿠 재고 확인해줘"
• "시나리오 목록"

════════════════════════════════════════
```

---

## Commands

| 명령어 | 설명 |
|-------|------|
| `설정 확인` | 현재 설정 상태 확인 |
| `설정 도와줘` | 설정 가이드 표시 |
| `테스트 전화 {번호}` | 테스트 통화 발신 |
| `전화번호 목록` | 사용 가능한 발신번호 표시 |

---

## Troubleshooting

### "MCP 서버 연결 실패"

```
원인:
• ELEVENLABS_API_KEY 환경변수 미설정
• .mcp.json 파일 없음
• Claude Code 재시작 필요

해결:
1. 환경변수 확인: echo $ELEVENLABS_API_KEY
2. .mcp.json 파일 확인
3. Claude Code 재시작
```

### "전화번호 없음"

```
원인:
• Twilio 연동 미완료
• 전화번호 미구매

해결:
1. ElevenLabs 대시보드에서 Twilio 연동
2. 전화번호 구매 ($1-2/월)
```

### "테스트 통화 실패"

```
원인:
• 잘못된 전화번호 형식
• 국제전화 미지원 번호
• 네트워크 문제

해결:
1. 전화번호 형식 확인: +82-10-xxxx-xxxx
2. 다른 번호로 시도
```
