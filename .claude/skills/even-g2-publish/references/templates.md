# 작성 양식

2026-12-24 기준. 근거: [App submission](https://hub.evenrealities.com/docs/ship/app-submission), evenhub-cli 0.3.1.

## 제한

| 항목 | 제한 |
|---|---|
| 이름 | 20자 |
| 한 줄 소개 | 50자 |
| 설명 | 2,000자 |
| 변경 내용 | 500자 |
| 출시 노트 | 언어별 1~3줄 |
| 디스코드 제목 | 100자 |
| 디스코드 본문 | 2,000자 |

검사 스크립트는 `## ` 제목의 첫 단어로 항목을 구분한다. 제목을 바꾸지 않는다.

## store/listing.md

```markdown
## name
<앱 이름>

## tagline (en)
<What it does in one line>

## tagline (ko)
<한 줄 소개>

## description (en)
<What you see on the glasses, in one or two sentences.>

How to use
- Tap: <action>
- Swipe up / down: <action>
- Double-tap: exit

What you need
- <account, server, cost, or "Nothing else">

Permissions
- <permission>: <why>

Contact: <contact>

## release-notes (en)
<What the user can do now>

## release-notes (ko)
<이제 할 수 있는 것>

## changelog
<이번 버전에서 바뀐 것>
```

`description`은 언어 하나당 2,000자 안에서 쓴다. 포털이 언어별 칸을 주는지 화면에서 확인한다.

## store/guide.md

```markdown
# <앱 이름> 사용법

## 준비
1. Even Hub에서 설치
2. <처음 설정>

## 조작

| 동작 | 결과 |
|---|---|
| 누르기 | <...> |
| 위·아래 밀기 | <...> |
| 두 번 누르기 | 종료 |

## 문제 해결
- **화면에 아무것도 없음:** <확인할 것>
- **연결 실패:** <확인할 것>
```

## store/privacy.md

```markdown
# <App name> Privacy Policy

Last updated: <date>

- Data collected: <list, or "None">
- Why: <one line per permission>
- Sent to: <domains, or "Nowhere">
- Stored: <where and how long>
- Deletion: <how to delete>
- Contact: <contact>
```

코드의 실제 동작과 대조해 쓴다. 법률 자문이 아니다. 공개 URL에 올려야 한다.

## store/discord.md

```markdown
## discord-title
<앱 이름> - <what it does>

## discord-body
<One-sentence hook>

• <feature 1>
• <feature 2>
• <feature 3>

Controls: tap <...> · swipe <...> · double-tap exit
Status: <In development / Beta testers wanted / On Even Hub>
Tested on: <simulator only / real G2>
Link: <store or repo link>

Feedback welcome!

## discord-body (ko)
<한국어 채널용 3~5줄>
```

`demo` 태그를 붙이고 시뮬레이터 화면이나 착용 사진을 첨부한다.
