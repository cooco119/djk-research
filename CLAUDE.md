# CLAUDE.md

## Project Overview

**djk-research** - 두바이쫀득쿠키 리서치 플러그인

AI 음성 에이전트(ElevenLabs)를 활용하여 매장에 자동 전화를 걸어 상품 재고를 확인하고, 결과를 시각화하는 Claude Code 플러그인입니다.

## Key Architecture

### 시나리오 기반 설계

재사용 가능한 시나리오 템플릿으로 다양한 상품의 재고 확인을 지원합니다.

```
templates/scenarios/{id}.yaml  →  시나리오 정의
data/stores/{file}.json        →  매장 리스트
data/results/{id}-{ts}.json    →  통화 결과
```

### Workflow

```
SELECT → PLAN → CONFIRM → CALL → REPORT
```

1. **SELECT**: 시나리오 선택 또는 새로 생성
2. **PLAN**: 매장 리스트 로드, 미리보기 표시
3. **CONFIRM**: 사용자 확인 (필수!)
4. **CALL**: ElevenLabs MCP로 순차 발신
5. **REPORT**: 결과 분석 및 저장

## Skills

| 스킬 | 파일 | 설명 |
|-----|------|------|
| stock-check | `skills/stock-check/SKILL.md` | AI 전화로 재고 확인 |
| visualization | `skills/visualization/SKILL.md` | 결과 시각화 대시보드 |

## Available Scenarios

| ID | 이름 | 상태 |
|----|-----|-----|
| `dubai-cookie` | 두쫀쿠 재고 확인 | ✅ 사용 가능 |
| `sneakers` | 스니커즈 재고 | 📝 예정 |
| `pharmacy` | 약국 재고 | 📝 예정 |

## Important Rules

### 전화 발신 전 필수 확인

**CRITICAL**: 전화 발신 전에 반드시 사용자 confirm을 받아야 합니다.
- 미리보기를 보여주고 "확인", "시작" 등의 응답을 받은 후에만 발신
- 수정 요청 시 다시 미리보기 후 재확인

### 결과 저장 형식

결과는 항상 `data/results/{scenario_id}-{timestamp}.json` 형식으로 저장:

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
시나리오 목록              # 사용 가능한 시나리오 표시
두쫀쿠 재고 확인해줘       # dubai-cookie 시나리오 실행
새 시나리오 만들어줘 {상품} # 새 시나리오 생성
매장 목록                  # 현재 매장 리스트
결과 보여줘                # 최근 결과 표시
```

## Dependencies

- ElevenLabs MCP (`elevenlabs-mcp`)
- Twilio (전화 발신용, ElevenLabs 연동)

## File Structure

```
djk-research/
├── CLAUDE.md                  # 이 파일
├── README.md                  # 프로젝트 개요
├── .mcp.json                  # MCP 서버 설정
├── skills/
│   ├── stock-check/SKILL.md   # 재고 확인 스킬
│   └── visualization/SKILL.md # 시각화 스킬
├── templates/
│   └── scenarios/
│       └── dubai-cookie.yaml  # 두쫀쿠 시나리오
├── data/
│   ├── stores/
│   │   └── seoul-bakeries.json
│   └── results/
└── .claude-plugin/
    ├── plugin.json
    └── marketplace.json
```
