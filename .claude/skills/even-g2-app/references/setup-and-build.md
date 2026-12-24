# 준비와 첫 앱

2026-12-24 기준. 공식 문서: [Quickstart](https://hub.evenrealities.com/docs/get-started/quickstart/first-app)

## 준비물

- Node.js와 npm
- Even Realities 앱 계정(웹 허브는 가입 기능이 없고 앱 계정을 그대로 씀)
- 안경(선택). 없으면 시뮬레이터로 개발

## 버전

| 패키지 | 버전 | 배포일 |
|---|---|---|
| even_hub_sdk | 0.0.16 | 2026-09-24 |
| evenhub-cli | 0.3.1 | 2026-12-04 |
| evenhub-simulator | 0.9.5 | 2026-09-01 |
| pretext | 0.1.4 | 2026-04-16 |

모두 `@evenrealities/` 아래 있다. 문서 사이트는 CLI를 0.2.0으로 적고 있어 npm 값이 더 새롭다.

## 새 프로젝트

```bash
npx degit even-realities/evenhub-templates/minimal my-g2-app
```

템플릿은 `minimal`, `text-heavy`, `asr`, `image` 네 가지다.

```bash
cd my-g2-app && npm install @evenrealities/even_hub_sdk@latest @evenrealities/pretext
```

```bash
npm install -D @evenrealities/evenhub-cli@latest @evenrealities/evenhub-simulator@latest
```

## app.json

```json
{
  "package_id": "com.yourname.appname",
  "edition": "202601",
  "name": "My G2 App",
  "version": "0.1.0",
  "min_sdk_version": "0.0.16",
  "entrypoint": "index.html",
  "permissions": [
    { "name": "network", "desc": "날씨를 가져옵니다.", "whitelist": ["https://api.example.com"] }
  ],
  "supported_languages": ["ko", "en"]
}
```

- `package_id`: 소문자 역도메인. 하이픈·밑줄 불가
- `name`: 20자 이하, "Even" 포함 불가
- `version`: `x.y.z`
- `permissions`: 객체 배열. 안 쓰는 권한은 넣지 않는다
- 권한 이름: `network`, `location`, `g2-microphone`, `phone-microphone`, `album`, `camera`
- `min_app_version`: 지운다. 포장할 때 SDK에 맞춰 자동 기록된다

## 빌드와 포장

먼저 `vite.config.ts`에 상대 경로를 지정한다. 템플릿에는 빠져 있다.

```ts
export default defineConfig({
  base: './',
  server: { host: true, port: 5173 },
  build: { target: 'esnext' },
})
```

```bash
npm run build
```

```bash
npx evenhub pack app.json dist --sdk-ver 0.0.16 -o myapp.ehpk
```

`--sdk-ver`를 빼면 설치한 버전이 아니라 npm 최신 버전 기준으로 최소 앱 버전이 기록된다.
실제 확인: SDK 0.0.16으로 포장하면 최소 앱 버전이 2.2.10으로 기록됐다.

크기는 약 10MB를 넘기지 않는 것이 좋다.
