---
name: even-g2-design
description: "Use when G2 앱 화면을 만들거나 고칠 때('눈 피로', '가독성', '화면 디자인', '그림'). 피로와 시야 방해를 줄인다. Do not use for 웹·모바일 앱 디자인."
license: MIT
metadata:
  author: sgustjd2
  version: "1.0.0"
  tags: [even-realities, g2, ui, ux, accessibility]
---

# G2 화면 디자인

## Purpose

오래 착용해도 덜 피로하고 한눈에 읽히는 G2 화면을 만든다.

## Prerequisites

- SDK 0.0.14 이상(`textColor`)
- 확인용 시뮬레이터, `ffmpeg`
- 폭 계산용 `@evenrealities/pretext`


G2 화면은 **현실 위에 겹쳐 보이는 녹색 빛**이다. 검은 곳은 투명하고, 밝은 곳만 시야를 가린다.
목표는 **한눈에 읽고, 다시 앞을 보는 것**이다.

## 최우선: 오래 써도 덜 피로하게

화면은 **필요할 때만** 띄우고, 조작이 없으면 비운다. 움직임과 알림을 최소화한다.
화면을 만들기 전에 [comfort](references/comfort.md)를 읽고 점검표를 통과시킨다.

## 원칙

1. **가운데를 비운다.** 걷거나 대화할 때 보는 곳이다. 상시 정보는 아래나 위 가장자리에 둔다.
2. **한 화면에 한 가지.** 지금 필요한 것만 보여 주고 나머지는 다음 장으로 넘긴다.
3. **짧게 쓴다.** 상시 화면은 1~4줄, 한 줄은 한글 20자 안팎. 문장보다 낱말과 숫자를 쓴다.
4. **켜는 빛을 줄인다.** 장식 테두리, 큰 그림, 반복 안내문을 빼면 앞이 더 잘 보인다.
5. **밝기로 순서를 만든다.** 핵심은 `textColor: 4`, 보조는 `2`. 0은 쓰지 않는다.
6. **모양으로 상태를 알린다.** 색이 하나뿐이다. `>` 선택, `●○` 상태, `▲▼` 방향을 쓴다.
7. **빈 화면을 만들지 않는다.** 로딩·오류·내용 없음에도 짧은 글을 띄운다.

1~4번은 권장 사항이며 실제 안경에서 검증하지 않았다. 착용 후 값을 조정한다.

## 화면 배치

위치·여백 값은 [layout](references/layout.md), 그림은 [graphics](references/graphics.md)를 읽는다.
상자 높이는 `줄 수×27+8`이고, 넘치면 스크롤 막대가 생기며 글이 잘린다.

```ts
const title = new TextContainerProperty({
  xPosition: 0, yPosition: 150, width: 576, height: 35, paddingLength: 4,
  containerID: 1, containerName: 'title', content: '할 일 1/4',
  textColor: 2, isEventCapture: 0,
})
const body = new TextContainerProperty({
  xPosition: 0, yPosition: 193, width: 576, height: 89, paddingLength: 4,
  containerID: 2, containerName: 'body', content: items,
  textColor: 4, isEventCapture: 1,
})
```

`textColor`는 SDK 0.0.14 이상이다. `textContainerUpgrade`는 밝기를 그대로 유지한다.

## 글자와 기호

- 글꼴은 하나이고 크기·굵기를 못 바꾼다. 강조는 밝기, 위치, 여백으로 한다.
- 폭은 `@evenrealities/pretext`의 `getTextWidth`로 재고, 넘치면 `…`로 자른다.
- 글 제한은 바이트 기준이다(글 상자 999바이트, 한글 333자).
- 이모지와 `░▒▓`는 쓰지 않는다. 새 기호는 시뮬레이터에서 먼저 확인한다.

## Troubleshooting

Error handling: 실패하면 결과값과 오류 메시지를 먼저 확인한다.

- **스크롤 막대가 생김:** 글이 상자보다 길다. 높이를 `줄 수×27+8`로 맞춘다.
- **그림이 안 보임:** `updateImageRawData` 결과를 확인한다. 실패하면 크기(288×144 이하)와 전송 순서를 본다.
- **기호가 사라짐:** 안경 글꼴에 없다. 다른 기호로 바꾼다.

## Limitations

- 위치, 여백, 숨김 시간은 시뮬레이터 값이거나 시작값이며 실제 착용으로 검증하지 않았다.

## 아이콘

24×24, 면을 채운 단순한 모양, 선 굵기 2px 이상. 그라데이션과 가는 외곽선은 뭉개진다.

## 확인 방법

시뮬레이터의 검은 화면만 보고 판단하지 않는다. 캡처는 배경이 투명하므로 밝은 배경에 겹쳐 본다.

```bash
curl -o glasses.png http://127.0.0.1:9898/api/screenshot/glasses
```

```bash
ffmpeg -y -f lavfi -i color=0x9a9a9a:s=576x288 -i glasses.png -filter_complex overlay -frames:v 1 on-gray.png
```

배경을 실제 거리·실내 사진으로 바꿔도 된다. 밝은 곳에서 안 읽히면 줄 수를 줄이고 밝기를 올린다.
이 합성은 근사치다. 최종 판단은 안경을 쓰고 한다.

- [ ] 가운데가 비어 있다
- [ ] 2초 안에 읽힌다
- [ ] 보조 글이 핵심보다 어둡다
- [ ] 잘린 글이 `…`로 끝난다
- [ ] 로딩·오류·빈 상태에 글이 있다

근거: [Design guidelines](https://hub.evenrealities.com/docs/build/design-guidelines), [Display](https://hub.evenrealities.com/docs/build/display) (2026-12-24 확인)
