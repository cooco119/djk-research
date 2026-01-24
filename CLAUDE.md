# CLAUDE.md

## Project Overview

**djk-research** - 두바이쫀득쿠키 리서치 플러그인

AI 음성 에이전트(ElevenLabs)를 활용하여 매장에 자동 전화를 걸어 상품 재고를 확인하고, 결과를 시각화하는 Claude Code 플러그인입니다.

## User Flow

```
INIT → SCENARIO → STORES → CALL → RESULT
```

1. **INIT**: ElevenLabs 설정 확인
2. **SCENARIO**: 시나리오 선택/생성 (예: dubai-cookie)
3. **STORES**: 매장 리스트 확인/수정
4. **CALL**: 순차 전화 발신 (유저 confirm 후)
5. **RESULT**: 결과 표시 및 저장

**상세 플로우**: `USER_FLOW.md` 참조

## Skills

| 스킬 | 트리거 | 설명 |
|-----|-------|------|
| `stock-check` | 재고, 확인, 두쫀쿠 | AI 전화로 재고 확인 |
| `init` | 설정, 도와줘 | ElevenLabs 설정 확인 |
| `visualization` | 대시보드, 시각화 | 결과 대시보드 |

## Trigger Keywords

다음 키워드 감지 시 `stock-check` 스킬 실행:
- 재고, 확인, 조사
- 두쫀쿠, 두바이 쿠키, 두바이 초콜릿
- 있는지, 파는지

## Available Scenarios

| ID | 이름 | 상태 |
|----|-----|-----|
| `dubai-cookie` | 두쫀쿠 재고 확인 | ✅ |
| `sneakers` | 스니커즈 재고 | 📝 예정 |
| `pharmacy` | 약국 재고 | 📝 예정 |

## Critical Rules

### 1. 전화 발신 전 필수 확인

**CRITICAL**: 전화 발신 전에 반드시 사용자 confirm 필요!

```
⚠️ 실제 전화가 발신됩니다!
정말 시작할까요? (확인/취소)
```

→ "확인", "ㅇㅇ", "시작" 응답 시에만 발신

### 2. 단계별 응답 대기

각 단계에서 사용자 응답을 기다리고 처리:
- 수정 요청 → 이전 단계로
- 확인 → 다음 단계로
- 취소 → 워크플로우 종료

### 3. 결과 저장 형식

`data/results/{scenario_id}-{timestamp}.json`:

```json
{
  "scenario": "dubai-cookie",
  "product": "두바이 쫀득 쿠키",
  "timestamp": "ISO8601",
  "results": [...],
  "summary": { "total": N, "in_stock": N, ... }
}
```

## Commands

```
두쫀쿠 재고 확인해줘    # 전체 플로우 시작
시나리오 목록           # 사용 가능한 시나리오
매장 목록              # 현재 매장 리스트
결과 보여줘            # 최근 결과
상세 결과              # transcript 포함
대시보드               # 시각화
```

## File Structure

```
djk-research/
├── CLAUDE.md                  # 이 파일
├── README.md
├── USER_FLOW.md               # 상세 유저 플로우
├── .mcp.json                  # ElevenLabs MCP 설정
├── skills/
│   ├── stock-check/SKILL.md   # 메인 스킬
│   ├── init/SKILL.md          # 초기 설정
│   └── visualization/SKILL.md
├── templates/scenarios/
│   └── dubai-cookie.yaml
├── data/
│   ├── stores/
│   └── results/
└── .claude-plugin/
```

## Dependencies

- ElevenLabs MCP (`elevenlabs-mcp`)
- 환경변수: `ELEVENLABS_API_KEY`
