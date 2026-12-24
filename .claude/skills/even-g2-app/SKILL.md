---
name: even-g2-app
description: "Use when G2 안경용 Even Hub 앱을 기획·개발·시험·배포할 때('G2 앱 만들어', 'ehpk', '심사 거절'). Do not use for 화면 디자인만 다듬거나 소개글만 쓰는 작업."
license: MIT
metadata:
  author: sgustjd2
  version: "1.0.0"
  tags: [even-realities, g2, even-hub, app]
---

# Even G2 앱 개발

## Purpose

G2 앱을 아이디어에서 Even Hub 심사까지 순서대로 진행한다.

## Prerequisites

- Node.js와 npm
- Even Realities 앱 계정(포털 로그인·업로드에 필요)
- 안경은 없어도 시뮬레이터까지 가능


G2 앱은 **폰의 Even 앱 안 WebView에서 도는 웹앱**이다. 안경은 화면과 입력만 담당한다.
TypeScript + Vite + `@evenrealities/even_hub_sdk`를 쓰고, `.ehpk`로 포장해 배포한다.

## 작업 전 확인

1. `npm view @evenrealities/even_hub_sdk version` 등으로 SDK·CLI·시뮬레이터의 최신 버전을 확인한다. 이 문서의 버전은 2026-12-24 기준이다.
2. 안경이 있는지 묻는다. 없으면 시뮬레이터까지만 검증하고 "실기 미확인"이라고 적는다.
3. 공식 문서(https://hub.evenrealities.com/docs)가 이 문서와 다르면 공식 문서를 따른다.

## 순서

| 단계 | 할 일 | 참고 |
|---|---|---|
| 1 기획 | 화면·입력·권한 결정 | [ui-and-input](references/ui-and-input.md) |
| 2 생성 | 템플릿 복사, 버전 올리기 | [setup-and-build](references/setup-and-build.md) |
| 3 구현 | 컨테이너 UI, 이벤트 처리 | [ui-and-input](references/ui-and-input.md) |
| 4 확인 | 시뮬레이터, QR 실기 | [test-and-release](references/test-and-release.md) |
| 5 배포 | 포장, 베타, 심사 | [test-and-release](references/test-and-release.md) |

문제가 생기면 [pitfalls](references/pitfalls.md)부터 본다. 더 찾을 자료는 [resources](references/resources.md)에 있다.

무엇을 만들지 고를 때는 `even-g2-ideas` 스킬을 쓴다.
화면 배치와 가독성은 `even-g2-design` 스킬을 따른다.
올릴 때 필요한 설명, 사용법, 소개글은 `even-g2-publish` 스킬로 만든다.

## 반드시 지킬 것

- `await waitForEvenAppBridge()` 전에는 SDK를 호출하지 않는다.
- 페이지마다 `isEventCapture: 1` 컨테이너는 정확히 하나다.
- 첫 화면의 두 번 누르기는 `shutDownPageContainer(1)`이다. 아니면 심사에서 거절된다.
- 템플릿의 SDK 버전을 그대로 쓰지 않는다(2026-12-24 기준 `minimal`은 0.0.10).
- API 키를 앱에 넣지 않는다. `.ehpk`는 누구나 풀어 볼 수 있다. 자체 서버를 거친다.
- 앱 안의 모든 외부 URL은 `app.json` whitelist와 일치시키고, 서버에 CORS 헤더를 둔다.
- 글 제한은 바이트 기준이다. 한글은 글 상자 333자, 목록 항목 21자까지다.
- 화면 글자는 짧게 쓴다. 이모지는 시뮬레이터에 보여도 안경에서는 빠진다.

## 사람이 해야 하는 일

- `evenhub login`(비밀번호 입력), 개발자 포털 로그인
- `evenhub create`·`upload`·`promote`, 테스터 초대, 심사 제출은 **실행 전에 사용자 승인**을 받는다.
- 안경을 쓴 화면 확인. 확인하지 않은 것은 확인했다고 하지 않는다.

## 예시

"누르면 할 일이 다음 장으로 넘어가는 G2 앱 만들어 줘" → 템플릿 복사, 구현, 시뮬레이터 캡처 확인, `.ehpk` 포장.

```bash
npm run build && npx evenhub pack app.json dist --sdk-ver 0.0.16 -o myapp.ehpk
```

## Troubleshooting

Error handling: 실패하면 결과값과 오류 메시지를 먼저 확인한다.

- **SDK 호출이 실패하면** 반환값을 확인하고 콘솔 오류를 읽는다. 같은 시도를 반복하지 말고 [pitfalls](references/pitfalls.md)를 찾는다.
- **화면이 안 바뀜:** 글이 999바이트를 넘었는지 본다.
- **빈 화면:** `vite.config.ts`의 `base: './'`를 본다.

## Limitations

- 실제 안경, 업로드, 심사는 이 저장소에서 검증하지 않았다.
- 버전과 제한값은 2026-12-24 기준이다.

## 공식 AI 스킬

Even이 [everything-evenhub](https://github.com/even-realities/everything-evenhub)(MIT, SDK 참고 스킬 모음)를 제공한다.
설치는 사용자 승인 후에만 하고, 설치 전에 내용을 읽는다.
