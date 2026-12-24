# 시험과 배포

2026-12-24 기준. 공식 문서: [Test](https://hub.evenrealities.com/docs/test/simulator) · [Ship](https://hub.evenrealities.com/docs/ship/app-submission)

## 시험 4단계

| 단계 | 확인할 수 있는 것 | 한계 |
|---|---|---|
| 시뮬레이터 | 배치, 이벤트 로직 | 실기와 다름 |
| QR 실행 | 실제 안경 화면 | 잠금 시험 불가 |
| Private | 포장, 권한 창 | 폰에서 실행 |
| Beta | 잠금, 안경 메뉴 | 심사와 같은 조건 |

## 시뮬레이터

```bash
npm run dev
```

```bash
npx evenhub-simulator http://localhost:5173 --automation-port 9898
```

```bash
curl -o glasses.png http://127.0.0.1:9898/api/screenshot/glasses
```

## 실제 안경 (QR)

먼저 개발자 모드를 켠다. 토글은 없다.

1. hub.evenrealities.com/login에 앱 계정으로 로그인
2. 폰의 Even 앱을 완전히 종료했다가 다시 실행
3. Even Hub 탭 오른쪽 위에 개발자 메뉴가 생김

```bash
npx evenhub qr --url "http://<맥의 IP>:5173"
```

폰이 접속하지 못하면 방화벽, 공유기의 기기 격리를 확인한다. Tailscale IP를 써도 된다.

## 배포

```bash
npx evenhub login
```

처음 한 번은 새 앱을 만든다.

```bash
npx evenhub create myapp.ehpk --name "My G2 App" --tagline "한 줄 소개" --icon icon.png
```

이후 버전은 `version`을 올려 다시 포장하고 업로드한다.

```bash
npx evenhub upload myapp.ehpk -m "변경 내용"
```

```bash
npx evenhub testers add you@example.com
```

```bash
npx evenhub promote 0.1.1 --to beta
```

- 테스터는 초대 메일을 수락해 `Active`가 돼야 설치할 수 있다.
- 앱마다 베타 자리는 하나다.
- **심사 제출과 게시는 개발자 포털에서만** 한다.
- 게시한 버전은 되돌릴 수 없다. 더 높은 버전을 올린다.

## 심사 전 점검

- [ ] 폰을 5분 잠가도 화면과 상태가 유지됨
- [ ] 첫 화면 두 번 누르기에 시스템 종료 창이 뜸
- [ ] 종료 후 다른 안경 앱이 정상 실행됨
- [ ] 권한을 거부해도 안내가 나옴
- [ ] 첫 실행에 설정이 필요하면 안경에 안내가 보임(검은 화면 금지)
- [ ] 안 쓰는 권한을 선언하지 않음
- [ ] 번들 안 URL이 모두 whitelist에 있음
- [ ] 개인정보 처리방침이 모든 권한을 설명함
- [ ] 스크린샷은 최신 시뮬레이터 캡처 원본(투명 배경, 자르거나 늘리지 않음)
- [ ] 아이콘은 24×24, `#F4F4F4`와 투명만, 2×2 블록 단위
- [ ] 언어별 출시 노트 작성
- [ ] 의료 진단·금융 조언 기능 없음

## 심사 소요

공식 처리 기간은 안내돼 있지 않다. 커뮤니티 사례로는 며칠에서 1주 이상이다.
