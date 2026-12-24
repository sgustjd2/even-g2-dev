---
name: even-g2-ideas
description: "Use when G2 앱 아이디어를 고르거나 남들이 뭘 어떻게 만드는지 알고 싶을 때('뭐 만들지', '인기 앱', '아이디어'). Do not use for 구현·배포·화면 디자인."
license: MIT
metadata:
  author: sgustjd2
  version: "1.0.0"
  tags: [even-realities, g2, ideas, research]
---

# G2 앱 아이디어와 개발 흐름

## Purpose

다른 개발자가 만드는 것과 만드는 방식을 근거로, 만들 앱을 고른다.

## Prerequisites

- 없음. 조사를 새로 하려면 `gh` 로그인이 필요하다.

## 순서

1. [landscape](references/landscape.md)에서 이미 많은 것과 적은 것을 확인한다.
2. 사용자가 **매일 겪는 일** 하나를 묻는다.
3. 아래 질문으로 거른다.
   - 안경으로 2초 안에 읽을 수 있는가
   - 폰을 꺼내기보다 나은가
   - 비슷한 앱이 있다면 무엇이 다른가
   - 서버·API 비용과 마이크 권한이 꼭 필요한가
4. 같은 분야 공개 저장소를 찾아 구조를 참고한다. 라이선스를 확인하고 복사한다.
5. [practices](references/practices.md)의 흔한 구성으로 시작한다.

## 예시

"G2로 뭐 만들면 좋을까?" → 하루 일과를 묻고, 후보 3개를 비슷한 앱·난이도와 함께 제시한다.

```bash
gh search repos "even g2 transit" --limit 20
```

## Troubleshooting

Error handling: 검색이 실패하면 `gh auth status`를 확인한다. 검색 제한에 걸리면 1분 쉰다.

- **비슷한 앱이 이미 있음:** 언어, 지역, 조작 방식 중 무엇을 다르게 할지 정한다.

## Limitations

- 2026-12-24의 한 번 조사다. 분류는 키워드 기반 근사치다.
- 공개 저장소와 디스코드 게시글만 봤다. 스토어 카탈로그는 접속이 막혀 제외했다.
- 만든 수가 많다고 쓰는 사람이 많은 것은 아니다.
