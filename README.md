# Even G2 앱 개발 키트

Even Realities **G2 안경**용 앱을 만들고 배포하기 위한 한국어 정리와 Claude Code 스킬입니다.
공식 문서, npm 패키지, Even 디스코드, 커뮤니티 저장소를 **2026-12-24**에 조사했습니다.

![시뮬레이터 한글 표시](docs/images/korean-simulator.png)

## G2 앱이란

- 앱은 폰의 Even 앱 안에서 도는 **웹앱**입니다.
- 안경은 화면 표시와 터치 입력만 담당합니다.
- TypeScript로 만들고 `.ehpk` 파일로 포장해 배포합니다.

```
내 코드 (WebView, 폰)  ←블루투스→  G2 안경
```

## 시작하기

```bash
git clone https://github.com/sgustjd2/even-g2-dev.git && cd even-g2-dev && claude
```

Claude에게 **"G2 앱 만들어 줘"** 라고 말하면 스킬이 적용됩니다.
모든 프로젝트에서 쓰려면 `.claude/skills/` 안의 폴더 네 개를 `~/.claude/skills/`로 복사합니다.

앱을 만든 뒤 **"허브랑 디스코드에 올릴 글 써 줘"** 라고 하면
사용법, 등록 문구, 소개글을 만들고 글자 수를 검사합니다.

화면을 만들 때는 디자인 스킬이 시야를 가리지 않는 배치를 안내합니다.

## 개발에서 배포까지

| 단계 | 하는 일 | 안경 |
|---|---|---|
| 만들기 | 템플릿 복사 | 불필요 |
| 확인 | 시뮬레이터 | 불필요 |
| 실기 | QR로 실행 | 필요 |
| 포장 | `.ehpk` 생성 | 불필요 |
| 베타 | 초대 후 설치 | 필요 |
| 심사 | 포털에서 제출 | — |

## 문서

| 문서 | 내용 |
|---|---|
| [준비와 빌드][setup] | 설치, app.json |
| [화면과 입력][ui] | 제한, 이벤트 |
| [시험과 배포][ship] | 배포 명령, 점검표 |
| [막히는 곳][pit] | 실제 사례 |
| [자료 모음][res] | 링크, 디스코드 |
| [화면 디자인][dsn] | 가시성, 배치 |
| [아이디어][ide] | 앱 동향 |
| [소개글 작성][pub] | 허브, 디스코드 |

[setup]: .claude/skills/even-g2-app/references/setup-and-build.md
[ui]: .claude/skills/even-g2-app/references/ui-and-input.md
[ship]: .claude/skills/even-g2-app/references/test-and-release.md
[pit]: .claude/skills/even-g2-app/references/pitfalls.md
[res]: .claude/skills/even-g2-app/references/resources.md
[dsn]: .claude/skills/even-g2-design/SKILL.md
[ide]: .claude/skills/even-g2-ideas/SKILL.md
[pub]: .claude/skills/even-g2-publish/SKILL.md

## 먼저 알아둘 다섯 가지

1. **화면은 576 × 288, 녹색 단색**입니다. 한 화면에 한글 약 300자가 보입니다.
   글 제한은 바이트 기준이라 글 상자 하나에 한글 333자까지입니다.
2. **공식 템플릿의 SDK 버전이 낡았습니다.** 최신으로 올려야 합니다.
3. **첫 화면 두 번 누르기는 종료 창**을 띄워야 심사를 통과합니다.
4. **폰을 5분 잠그는 시험**은 Beta 설치로만 할 수 있습니다.
5. **이모지는 안경에서 빠집니다.** 시뮬레이터에는 보일 수 있습니다.

## 검증 범위

| 항목 | 상태 |
|---|---|
| 예제 빌드 | ✅ 확인 |
| `.ehpk` 포장 | ✅ 확인 |
| 시뮬레이터 한글 | ✅ 확인 |
| 실제 안경 | ❌ 미확인 |
| 업로드·심사 | ❌ 미확인 |

- 확인 환경: macOS, SDK 0.0.16, CLI 0.3.1, 시뮬레이터 0.9.5
- [앱 카탈로그](https://hub.evenrealities.com/catalogue)는 접속이 차단(403)돼 조사에서 빠졌습니다.
- 디스코드는 아래 범위만 읽었고, 작성자 이름과 원문은 옮기지 않았습니다.
  - dev-chat: 고정 메시지와 일부 검색
  - even-hub-help: 글 제목 135개와 일부 본문
  - even-hub-projects: 글 제목 101개
  - 한국어: 2026-12-17 이후 메시지 중 개발 관련 내용

## 라이선스

[MIT](LICENSE). 링크한 외부 문서와 저장소는 각자의 라이선스를 따릅니다.
