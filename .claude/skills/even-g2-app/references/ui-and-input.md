# 화면과 입력

2026-12-24 기준. 공식 문서: [Display](https://hub.evenrealities.com/docs/build/display) · [Device APIs](https://hub.evenrealities.com/docs/build/device-apis)

## 하드웨어

| 항목 | 값 |
|---|---|
| 화면 | 576 × 288 px |
| 색 | 녹색 16단계 |
| 마이크 | 16kHz PCM |
| 스피커 | 없음 |
| 카메라 | 없음 |

## 컨테이너

HTML/CSS가 아니라 좌표로 놓는 상자만 쓴다.

| 제한 | 값 |
|---|---|
| 이미지 컨테이너 | 최대 4개 |
| 그 외 컨테이너 | 최대 8개 |
| 입력 받는 컨테이너 | 정확히 1개 |
| 글(생성·교체) | 999바이트 |
| 글(제자리 갱신) | 2,000자(문서) |
| 목록 항목 수 | 20개 |
| 목록 한 항목 | 63바이트 |
| 이미지 크기 | 288 × 144 이하 |

- **제한은 바이트 기준이다.** 한글은 한 글자가 3바이트다. 글 상자 333자, 목록 항목 21자까지다.
- 넘기면 `createStartUpPageContainer`·`rebuildPageContainer`가 실패하고 화면이 안 바뀐다. 보내기 전에 `new TextEncoder().encode(s).length`로 검사한다.
- 공식 문서는 1,000자·64자로 "글자 수"처럼 적고 있다. 위 값은 시뮬레이터 0.9.5에서 직접 확인했고(333자 성공, 334자 실패, 목록 21자 성공, 22자 실패) 실기는 미확인이다.
- 전체 화면에는 영문 약 400~500자(문서), 한글은 한 줄 31자 × 10줄 ≈ 310자(pretext 계산)가 보인다.
- 글꼴·크기·굵기·정렬 선택이 없다.
- 자주 바뀌는 글자는 `textContainerUpgrade`로 갱신한다(깜빡임 없음).
- 배치가 바뀔 때만 `rebuildPageContainer`를 쓴다.
- 이미지는 한 번에 하나씩 보낸다. 전체 화면 갱신은 약 800ms 걸린다.
- 줄바꿈·폭 계산은 `@evenrealities/pretext`를 쓴다.

## 한글

- 시뮬레이터 0.9.5에서 한글이 정상 표시됨(`뷁`, `힣` 포함)
- pretext 기준 한글 한 글자 폭은 18px
- **실제 안경에서는 아직 확인하지 않음**

![시뮬레이터 한글 표시](../../../../docs/images/korean-simulator.png)

## 입력

| 동작 | 이벤트 |
|---|---|
| 누르기 | `CLICK_EVENT` (0) |
| 두 번 누르기 | `DOUBLE_CLICK_EVENT` (3) |
| 위로 밀기 | `SCROLL_TOP_EVENT` (1) |
| 아래로 밀기 | `SCROLL_BOTTOM_EVENT` (2) |
| 길게 누르기 | `LONG_PRESS_EVENT` (9) |

- 글 상자의 누르기는 `sysEvent`, 스크롤은 `textEvent`, 목록 선택은 `listEvent`로 온다.
- `eventType`이 비어 있으면 0(누르기)이다. **해당 이벤트 객체가 있을 때만** 기본값을 채운다.

```ts
bridge.onEvenHubEvent((event) => {
  const sys = event.sysEvent
  if (!sys) return
  switch (sys.eventType ?? OsEventTypeList.CLICK_EVENT) {
    case OsEventTypeList.DOUBLE_CLICK_EVENT:
      bridge.shutDownPageContainer(1) // 첫 화면에서는 반드시 1
      break
  }
})
```

- 길게 누르기는 SDK 0.0.14, Even 앱 2.2.9 이상. 유일한 조작 수단으로 쓰지 않는다.
- R1 링도 같은 동작을 보낸다.

## 백그라운드

- 폰을 잠그면 WebView가 멈추거나 종료될 수 있다.
- 상태는 바뀔 때마다 `bridge.setLocalStorage`로 저장하고 시작할 때 복원한다.
- WebSocket·마이크·위치는 돌아왔을 때 다시 연결한다.

## 위젯과 알림

대시보드에 띄우는 위젯과 알림은 Even 앱 2.5.0, SDK 0.0.16 이상이 필요하다.
폰의 Even 앱이 정해진 주기로 내 서버를 호출하는 방식이다.
[Widgets](https://hub.evenrealities.com/docs/build/widgets) · [Notifications](https://hub.evenrealities.com/docs/build/notifications)
