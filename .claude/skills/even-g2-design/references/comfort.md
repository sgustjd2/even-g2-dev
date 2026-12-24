# 오래 써도 덜 피로한 UI

2026-12-24 확인. **G2 앱의 기본값은 "필요할 때만 보인다"이다.**

## 피로를 만드는 것

Even의 안내는 눈 피로의 원인으로 지나친 밝기, 작은 글자를 오래 읽기,
현실과 화면을 자주 번갈아 보기를 꼽는다. 걸으며 긴 글을 읽게 하는 것도 피한다(Android XR).

## 규칙

숫자는 이 스킬의 시작값이다. 연구로 검증된 값이 아니며 착용 후 조정한다.

| 항목 | 시작값 |
|---|---|
| 자동 숨김 | 10초 |
| 화면 글 | 4줄 이하 |
| 핵심 밝기 | 4 |
| 보조 밝기 | 2 |
| 먼저 띄우는 알림 | 최소화 |

1. **쓰고 나면 사라진다.** 조작이 없으면 화면을 비운다. 아무 조작이나 하면 같은 화면이 돌아온다. 깨우는 조작은 장을 넘기지 않는다.
2. **움직이지 않는다.** 흐르는 글, 깜빡임, 장식 애니메이션을 쓰지 않는다. 초 단위 시계처럼 계속 바뀌는 값은 분 단위로 줄인다.
3. **바뀔 때만 갱신한다.** 같은 내용을 다시 보내지 않는다. 배치가 같으면 `textContainerUpgrade`를 쓴다.
4. **먼저 끼어들지 않는다.** 급한 것만 한 줄로 띄우고 스스로 사라지게 한다. 나머지는 사용자가 열 때 보여 준다.
5. **긴 글은 폰에서 읽게 한다.** 안경에는 요약과 "폰에서 보기"만 둔다.
6. **같은 자리에 둔다.** 제목, 본문, 상태의 위치를 화면마다 바꾸지 않는다. 눈이 찾지 않게 한다.
7. **조작을 줄인다.** 자주 하는 일은 한 번 누르기로 끝낸다. 길게 누르기에 의존하지 않는다.
8. **밝기는 사용자에게 맡긴다.** 전체 밝기와 화면 끄기는 안경의 시스템 메뉴에 있다. 앱에서 흉내 내지 않는다.

사용 시간이 긴 앱(자막, 번역, 읽기)은 20분쯤마다 먼 곳을 20초 보도록 안내하는 것을 고려한다(20-20-20).

## 자동 숨김 코드

SDK 0.0.16은 전역 타이머를 바꾸고, `clearTimeout`이 다른 타이머를 지우는 문제가 보고돼 있다.
취소하지 말고 번호로 지난 타이머를 무시한다.

```ts
const HIDE_AFTER_MS = 10_000
let hidden = false
let turnId = 0

function keepAwake() {
  hidden = false
  const id = ++turnId
  setTimeout(() => {
    if (id !== turnId) return
    hidden = true
    show(' ', ' ') // 컨테이너 글을 빈칸으로 갱신
  }, HIDE_AFTER_MS)
}
```

첫 화면은 비우지 않는다(심사에서 검은 화면으로 거절된다).
폰이 잠긴 상태에서 타이머가 제때 도는지는 Beta에서 확인한다.

## 점검

- [ ] 조작이 없으면 화면이 비워진다
- [ ] 스스로 움직이거나 깜빡이는 것이 없다
- [ ] 걸으면서 2초 안에 읽힌다
- [ ] 30분 써 본 뒤 눈·머리 불편이 없는지 기록했다

## 출처

- [Are smart glasses safe](https://www.evenrealities.com/blogs/buyers-guide/are-smart-glasses-safe) (Even, 판매사 안내)
- [AI glasses design principles](https://developer.android.com/design/ui/ai-glasses/guides/foundations/design-principles) (Android XR)
- [Glass design guidelines](https://developers.google.com/glass-enterprise/guides/design-guidelines) (Google)

Android XR과 Google Glass는 다른 기기의 지침이다. 원칙만 가져왔다.
