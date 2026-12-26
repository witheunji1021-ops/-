# 종목 타점 대시보드 PRO (Stock Timing Pro)

주식·ETF·암호화폐의 **타점(매수·매도 참고 구간)**을 정리해 주는 Android 보조 지표 앱입니다.
기기 안에서 실시간 시세를 직접 조회하고, 지표·백테스트를 전부 로컬에서 계산합니다. 서버가 없고, 어떤 개인 데이터도 전송하지 않습니다.

> 이 앱은 지표 정리·리스크 관리 참고용 **보조 도구**이며 매매 권유가 아닙니다. 투자 판단과 책임은 본인에게 있습니다.

## 주요 기능 (v7.0.4)

| 탭 | 내용 |
|---|---|
| **홈** | 종목명·현재가·등락률(▲/▼ + 부호), 한 줄 결론, 종합 점수(0~100), VIX 시장 분위기, 3단 분할매수 플랜, 30초 요약 지표 |
| **차트** | 일봉 캔들 차트(1개월~전체), 이동평균·볼린저·켈트너·기준선 토글, 타점 기준선(돌파·익절·지지·손절), 돌파·거래량 품질, 매수 조건 4/4 체크리스트 |
| **실전투자** | 내가 실제로 보유한 종목의 평단·수량·차수·전략을 등록 → 익절 도달 / 추가매수 타이밍 / 손절 캡 / 보유일 만기 자동 판정 (기기에만 저장) |
| **가상투자** | 1,000만 원 모의투자: 매수·매도, 수수료·세금 반영, 평단·수익률·거래 내역·가상 승률 |
| **검증·가이드** | 172종목 3구간 Walk-Forward 검증 결과, 이 종목 5년 실측 성적표, 고승률 모드 vs 수익률 모드 비교, 6축 공포탐욕 지수, 쉬운 용어 사전 |

## 데이터 출처

- 시세·지수: Yahoo Finance Chart API
- 종목 자동완성: NAVER 금융 자동완성 API, Yahoo Search
- 참고 공포탐욕 지수: CNN Fear & Greed

모든 요청은 앱 내장 비동기 브리지(`NativeBridge.fetchUrlAsync`, 구 버전 호환용 `fetchUrl` 유지)로 HTTPS 직접 조회하며, 결과는 기기 메모리에만 캐시됩니다.

## 버전

- v7.0.4: 실기기 무한로딩 원천차단 — 스켈레톤 안에 200ms마다 경과 초 + 현재 단계 1줄(`0.3s · Yahoo 요청 중…` / `응답 수신, 계산 중…` / `8.0s · 시간 초과`), 3초 안에 실시간 응답이 없으면 **12/24 실측 종가 번들 스냅샷**(`assets/www/fallback_data.js`, 9.7KB, GOOGL·삼성전자·SK하이닉스·KODEX 코스닥150·비트코인)으로 대시보드를 먼저 열고 상단 배지(`오프라인/캐시 기준 · 실시간 갱신 중…` + `다시 시도`), 실패(8초 타임아웃·HTTP 429·JS 오류) 시에도 스켈레톤이 아니라 정상 대시보드 + 상단 1줄 실제 원인 배지 + `다시 시도`, 실시간 응답이 오면 부드럽게 덮어쓰기. Java `query1 ↔ query2.finance.yahoo.com` 호스트 자동 페일오버·리다이렉트·모던 헤더·`WebView.setWebContentsDebuggingEnabled(true)`, `index.html` 최상단 인라인 `window.onerror` + 1.5초 부팅 워치독.
- v7.0.3: 무한 로딩 핫픽스 — 비동기 브리지 8초 요청 타임아웃 + 12초 엔드포인트 상한, 콜백 유실 시 250ms `takeFetchResult` 폴링 + `evaluateJavascript` 재알림(최대 3회), 모든 경로 `Throwable` 격리·오류 봉투(`HTTP 429`·`timeout`·`offline`·`bridge_error`), 부팅 즉시 기본 관심종목 칩 표시, 스켈레톤 대신 오류 원인 카드 + `다시 시도`/`기본 종목 다시 열기`, `window.onerror`/`unhandledrejection` 안전망.
- v7.0.2: 실기기 렉 제거 성능 최적화 — `NativeBridge.fetchUrlAsync`(Java 작업 스레드풀 + `evaluateJavascript` 콜백) 비동기 브리지, 첫 화면 후 시장·공포탐욕 지연 로딩, 백테스트는 검증 탭 최초 진입 시 계산 + 30분 캐시, 탭 더티 플래그 렌더, 차트 메모이제이션, 백드롭 블러 제거.
- v7.0.1: 실행 시 `file:///android_asset/www/index.html` 경로 오류 수정(직전 v7.0.0이 화면을 불러오지 못하던 문제).

## 빌드

```bash
gradle assembleDebug    # app/build/outputs/apk/debug/app-debug.apk
```

(저장소에 워크플로 권한이 열려 있으면 `.github/workflows/build-apk.yml`로 자동 빌드·Release가 가능합니다. 현재 빌드는 로컬 Gradle 8.7 · JDK 17 · Android SDK 34로 수행했고, 결과 APK는 `apk/stock-timing-pro-v7.0.4.apk`에 있습니다.)

## 설치

1. Releases에서 `stock-timing-pro-v7.0.4.apk`를 다운로드합니다.
2. Android 설정에서 "출처를 알 수 없는 앱 설치 허용"을 켠 뒤 APK를 설치합니다. (디버그 서명 APK 안내 문구가 나오면 계속 진행)

## 개인정보

- 계좌·보유 종목·가상투자 기록은 모두 사용자 기기의 로컬 저장소에만 저장됩니다.
- 앱은 어떤 개인정보도 수집·전송하지 않습니다.

## 기술 스택

- Android WebView (minSdk 24, targetSdk 34) + Java 브리지
- 정적 HTML/CSS/JS (프레임워크 없음)
- 온디바이스 지표·백테스트 엔진 (`assets/www/engine.js`)
- 오프라인 번들 스냅샷 (`assets/www/fallback_data.js` — 2026-12-24 실측 종가, 개인정보 없음)
