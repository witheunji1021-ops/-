'use strict';
/* =====================================================================
   종목 타점 대시보드 PRO — v8.1.0 page script (토스급 극단 심플 홈)
   3 tabs: 홈(오늘 살 것 1초 판단) / 내 투자(실전 | 가상) / 전략(3줄 카드)
   + 종목 상세는 탭이 아니라 뒤로가기 화면(pg-detail) — 종목을 탭하면 즉시 열린다.
   Data: api/load · api/quote · api/backtest · api/market · api/feargreed · api/search
   (APK: window.StockEngine handles the same api/* paths on-device)
   ===================================================================== */

const IS_APK = !!(window.NativeBridge && window.NativeBridge.fetchUrl);
const FEE_SIDE = { KR: 0.0015, US: 0.0005, CRYPTO: 0.0005 };   // 편도 (왕복 KR 0.30% · US/코인 0.10%)
const TABS = ['home', 'detail', 'invest', 'strategy'];
const NAV_TABS = ['home', 'invest', 'strategy'];
const PERIODS = [['1M', '1개월', 22], ['3M', '3개월', 66], ['6M', '6개월', 132], ['1Y', '1년', 252], ['ALL', '전체', 100000]];
const PRESETS = {
  v6r: { name: '초안전 급락줍기 3단 (고승률 기본)', hold: 20, tgtAtr: 0.5, capAtr: 2.5, capPct: 0.10, dropAtr: [1.0, 2.0], w: [0.2, 0.3, 0.5] },
  donchian: { name: '신고가 추세 따라가기 (크게 먹는 추세형)', hold: null },
  custom: { name: '직접 설정', hold: null }
};
const POPULAR = [['069500.KS', 'KODEX 200'], ['005930.KS', '삼성전자'], ['000660.KS', 'SK하이닉스'], ['229200.KS', 'KODEX 코스닥150'], ['000270.KS', '기아'], ['GOOGL', '알파벳 A'], ['BTC-USD', '비트코인']];
/* v7.2.0 국내 전용: 기본 관심종목 칩 5개 = 국내 핵심 (KODEX 200 · 삼성전자 · SK하이닉스 · KODEX 코스닥150 · 기아).
   관심종목 기본 칩은 네트워크를 기다리지 않고 부팅 즉시 띄운다 (0.00초). */
const DEFAULT_SYM = '069500.KS';
const DEFAULT_WATCH = ['069500.KS', '005930.KS', '000660.KS', '229200.KS', '000270.KS'];
const DEFAULT_WATCH_NAMES = { '069500.KS': 'KODEX 200', '005930.KS': '삼성전자', '000660.KS': 'SK하이닉스', '229200.KS': 'KODEX 코스닥150', '000270.KS': '기아' };
/* v7.2.0 국내 전용: Offline-First(0.00초 즉시 오픈) 유지 + 국내 종목은 네이버 금융 한국 서버 직결, 해외만 Yahoo 폴백.
   실시간 갱신은 100% 백그라운드로 돌리고 상단 우측 상태 칩만 갱신한다 (스켈레톤 없음). */
const APP_VERSION = '8.1.0';
const CACHE_PREFIX = 'stp_q_v72:';
const CACHE_IDX_KEY = 'stp_q_v72_idx';
const CACHE_MAX_SYMS = 5;
const CACHE_BARS = 260;
const MACRO_RULE = 'KODEX 200 > 200일선(1년 평균) → 투자 OK';
const MACRO_DEFENSE = '방어 구간(CD금리·금·달러 1/3)';
/* =====================================================================
   v8.0.0 — 🏆 최종 확정 전략: 국내 계좌 올인원 (국내 상장 ETF만 · 환전 없이 ISA/연금저축 하나로)
   창훈 님 최종 확정 — "국내상장 미국 ETF로만 할 거고, 미국 걸 사야 한다면 그렇게"
   ===================================================================== */
const FINAL_ALLIN = {
  title: '국내 계좌 올인원', total: '1,000만 원', end: '1억 669만 원', split: '50 / 30 / 20',
  cagr: 21.20, cagrEx: 16.14, mdd: -20.55,
  sleeves: [
    { no: '①', n: '미국 코어 + 교체', amt: '500만 원', unit: '1칸 50만 원', main: 'TIGER 미국S&P500 (360750)',
      sub: '평소 TIGER 미국S&P500(360750) 보유 → 미국 200일선 아래면 KODEX CD금리액티브(459580)로 대피 → 신호가 뜨면 갈아타기' },
    { no: '②', n: '3단 릴레이', amt: '300만 원', unit: '1칸 30만 원', main: 'KODEX CD금리액티브 (459580)',
      sub: '평소 CD금리(459580) 파킹 → 1순위 → 2순위 → 3순위, ev(기대수익) 높은 순으로 이어 달리기' },
    { no: '③', n: '국내 코어 + 교체', amt: '200만 원', unit: '1칸 20만 원', main: 'KODEX 200 (069500)',
      sub: '평소 KODEX 200(069500) 보유 → 약세장 = ACE KRX금현물(411060) · TIGER 미국달러선물(261240) · KODEX CD금리액티브(459580) 각 1/3 → 국내 신호가 뜨면 갈아타기' }
  ],
  alts: [
    { n: 'T1 초고승률 방어형', cagr: 7.27, win: 87.6 },
    { n: 'T2 균형형', cagr: 12.85, win: 81.6 }
  ],
  taxTip: '국내 상장 ETF는 거래세 0% — 초저수수료 비대면 계좌 + ISA/연금저축 하나로 환전 없이 굴려요.',
  warn: '비용 0.50% 스트레스에선 수익률이 크게 낮아져요(연 21% → 10%대). 수수료가 0%에 가까운 계좌가 이 전략의 전제예요.'
};
/* 최근 252거래일 실현 거래 기대값(ev, %/거래) — research/relay-turnover-king 국내 데이터 12/24 기준 */
const STRAT_EV = { 'TR_atr25': 2.34, 'TR_pct10': 1.55, 'TR_nocap': 2.58, 'R3_atr25': 1.76, 'R3_pct10': 1.14, 'R3_nocap': 2.00,
  'FR_IBS': 0.21, 'D7_v6': 0.14, 'D7_classic': 1.44, 'V6-R3': 0.13, 'V6-R': 0.27, 'B4': 0.86,
  'Donchian': 14.09, 'Keltner': 4.02, 'ETF_MOM': 6.93, 'REL': 0.0 };

/* ---------------- glossary (쉬운 말 + 비유 + 예시) ---------------- */
const GLOSS = {
  score: { t: '참고 점수', e: '0~100점. 지금 이 종목의 차트·지표를 4가지 잣대로 매긴 참고 성적표예요. 매매 판단은 위 결론 카드를 따라요.', x: '거시·국면 25% + 추세·ADX 30% + 모멘텀(매수 조건) 25% + 거래량·윗꼬리 품질 20% 가중 평균. 점수는 참고용이고, 오늘 살지 기다릴지는 매수 신호(결론 카드)로 정해요.' },
  atr: { t: 'ATR (하루 변동폭)', e: '이 종목이 하루에 보통 얼마나 움직이는지 평균폭(cm 같은 것)이에요.', x: 'ATR(14) = 최근 14일 실제 고저 변동의 평균. 평단 −2.5×ATR 을 손절선, 평단 +0.5×ATR 을 익절선으로 씁니다. 변동폭이 크면 같은 손실률에도 비중을 줄여야 해요.' },
  atr20: { t: 'ATR20', e: '최근 20일 평균 하루 변동폭이에요. 실전투자 탭 신호선 계산에 씁니다.', x: 'Wilder 방식으로 계산한 ATR(20). 데이터가 짧으면 ATR(14)로 대신합니다.' },
  vix: { t: 'VIX (공포 지수)', e: '미국 주식시장이 얼마나 겁먹었는지 보여주는 온도계예요.', x: '보통 15~20이 안정, 20~30이 경계(이 구간에서만 V6-R 전략이 진입을 허용), 30 이상은 위험(신규 매수 자제), 40 이상은 패닉.' },
  fg: { t: '공포탐욕 지수', e: '시장 전체 분위기를 0(극단 공포)~100(극단 탐욕)으로 나타낸 숫자예요.', x: '6가지 축(20일 모멘텀·하락 변동성·RSI·52주 고점 대비·단기 추세·장기 추세)을 각 0~100으로 점수화해 단순 평균합니다. 임의 보정 없음.' },
  rsi2: { t: 'RSI(2)', e: '2일 만에 너무 급하게 빠졌나?를 보는 단기 과매도 온도계예요.', x: '0~100. RSI(2) < 5면 "이틀간 과하게 빠졌다"는 뜻으로, 200일선 위 종목에서 TOM(월말·월초) 구간과 함께 반등을 노리는 진입 신호로 씁니다.' },
  ibs: { t: 'IBS (종가 위치)', e: '오늘 종가가 그날 최고~최저 중 어디에 찍혔는지예요. 0 = 최저, 1 = 최고.', x: '(종가−저가)÷(고가−저가). 0.35 이하면 약하게 마감, 0.20 이하면 거의 최저권. 찐공포+IBS 진입 필터로 씁니다.' },
  crsi: { t: 'CRSI (Connors RSI)', e: '3일 열기 + 연속 상승·하락일 + 하루 등락 순위를 섞은 복합 과매도 점수예요.', x: '(RSI3 + 연속등락 RSI2 + 하루 수익률 100일 백분위)÷3. 10 미만이면 극단 과매도로 보고 5일선까지 반등을 목표로 합니다.' },
  adx: { t: 'ADX (추세 강도)', e: '지금 장이 한 방향으로 뚜렷하게 가고 있는지 보여주는 힘의 세기예요.', x: 'ADX ≥ 23이면 추세 강함, < 20이면 횡보·비추세. +DI > −DI면 상승 쪽 힘이 우세합니다.' },
  keltner: { t: '울타리 돌파 (평균선 ±2×변동폭)', e: '20일 평균선 위아래로 "보통 하루 변동폭의 2배"만큼 그린 울타리예요.', x: 'EMA20 ± 2×ATR(14). 종가가 상단을 넘어서면 돌파 신호, 아래로 내려오면 추세 약화.' },
  donchian: { t: '신고가 추세 따라가기 (20일 신고가 돌파)', e: '최근 20일 최고가를 넘어서면 타고, 20일 최저가를 깨면 내리는 큰 추세 전략이에요.', x: '20일 고점 돌파 진입 → 20일 저점 이탈 청산. 승률은 낮지만(44% 안팎) 크게 먹는 "수익률 모드" 대표 전략입니다.' },
  vixgate: { t: 'VIX 20~30 게이트', e: '공포가 적당히 오른 구간(20~30)에서만 사는 안전장치예요.', x: 'VIX가 20 미만이면 너무 평온(반등 여지 작음), 30 이상이면 패닉이라 진입을 막습니다.' },
  scalein: { t: '3단 캡 분할매수', e: '한 번에 다 사지 않고 20% → 30% → 50%로 나눠 사되, 손실 상한(캡)을 미리 정해두는 방법이에요.', x: '1차 20% 진입 → −1 ATR에 2차 30% → −2 ATR에 3차 50%. 평단 기준 손절 캡은 2.5×ATR 또는 −10%. 평단 +0.5×ATR에서 목표 익절, 최대 10~20거래일.' },
  pf: { t: 'PF (수익/손실 비율)', e: '번 돈 ÷ 잃은 돈이에요. 1보다 크면 이긴 총액이 진 총액보다 크다는 뜻.', x: 'Profit Factor. 2.0이면 번 돈이 잃은 돈의 2배. 거래 수가 적으면 숫자가 과장될 수 있어요.' },
  mdd: { t: 'MDD (최대 낙폭)', e: '고점에서 최저점까지 가장 크게 떨어졌던 폭이에요. "가장 아팠던 순간"의 크기.', x: 'Maximum Drawdown. −10%면 한때 계좌가 10%까지 줄었다는 뜻입니다.' },
  sharpe: { t: 'Sharpe (위험 대비 수익)', e: '흔들림 대비 얼마나 꾸준히 벌었는지 점수예요. 높을수록 "덜 흔들리고 더 벌었다".', x: '일수익률 평균 ÷ 표준편차 × √252. 0.5 이상이면 준수, 1.0 이상이면 우수.' },
  random: { t: '무작위 대조군', e: '아무 날이나 그냥 사서 같은 규칙으로 팔아본 비교 실험이에요. 전략이 진짜인지 가려내는 기준선.', x: '예를 들어 V6는 아무 날이나 들어가도 승률이 88.9%까지 나오는 구조(작은 익절·큰 손절 캡)라, 승률 숫자만으로는 우위를 판단할 수 없습니다. 무작위 대조군·PF·MDD를 함께 봐야 합니다.' },
  bb: { t: '볼린저 %B', e: '주가가 볼린저 밴드(20일 평균 ±2σ) 안에서 어디쯤 있는지 보여줘요. 0 = 하단, 100 = 상단.', x: '%B가 2 이하(100일선 아래) 또는 12 이하(100일선 위)면서 %K·CCI·RSI도 동시에 낮을 때만 찐공포 매수 신호.' },
  stoch: { t: '스토캐스틱 %K', e: '최근 14일 고저 범위 안에서 종가가 어디쯤인지 보여줘요. 낮으면 과매도.', x: '0~100. 매수 기준 ≤15(엄격)·≤22(완화), 매도 기준 ≥88.' },
  cci: { t: 'CCI', e: '평균에서 얼마나 멀리 벗어났는지 보여주는 과열·과매도 지표예요.', x: '20일 기준. ≤−130(엄격)·≤−100(완화)이면 과매도, ≥140이면 과열.' },
  rsi14: { t: 'RSI(14)', e: '최근 14일 상승 힘과 하락 힘의 비율이에요. 30 아래면 과매도, 70 위면 과열.', x: '보통 30~70을 정상으로 봅니다. 듀얼 RSI 전략은 200일선 위에서 ≤30, 아래에서 ≤25일 때만 진입합니다.' },
  weekly: { t: '주봉 20주선', e: '큰 흐름(주 단위)에서 20주 평균선 위인지 아래인지예요. 아래면 추세매수는 쉽니다.', x: '주봉 종가가 20주 평균선 아래면 추세추종 매수 신호를 끄고, 극단 역추세 분할만 남깁니다.' },
  sma200: { t: '200일선', e: '1년 평균 가격이에요. 주가가 위면 장기 상승, 아래면 장기 하락으로 봐요.', x: '종가 ≥ 200일선이면 장기 추세 위, 아니면 아래.' },
  rr: { t: '손익비', e: '(목표가 − 매수가) ÷ (매수가 − 손절가). "1만 원 걸고 2만 원 따는" 비율이에요.', x: '1:2 이상이면 손실 1번을 이익 2번으로 만회할 수 있는 구조입니다.' },
  halflkelly: { t: 'Half-Kelly (권장 비중)', e: '과거 승률과 손익비로 계산한 "이 종목에 넣어도 되는 계좌의 최대 비율"이에요.', x: '켈리 공식의 절반, 상한 15%. 변동성이 평소보다 크면 ATR252÷ATR21 배수로 더 줄입니다.' },
  h1: { t: '전일고가 (High-1)', e: '어제 최고가예요. 오늘 종가가 어제 고가를 넘으면 반등 확인으로 봐요.', x: '찐공포+IBS 구성요소의 기본 청산 조건: 종가 > 전일 고가.' },
  hold: { t: '보유일 만기', e: '이 전략은 짧게 먹고 빠지는 방식이라 정해진 날을 넘기면 스스로 점검해요.', x: 'V6-R: Double7·찐공포 20일, TOM+RSI(2) 15일, CRSI 10일. 보유일이 기준을 넘으면 시간 손절을 검토합니다.' },
  realadd: { t: '추가매수(차수)', e: '1차 20% 샀으면, 2차는 −1ATR, 3차는 −2ATR에서 사는 게 V6의 규칙이에요.', x: '평단 기준으로 환산하면 2차는 대략 평단 −1.4ATR 부근이 됩니다(1차만 보유 시 평단 ≈ 1차 가격).' },
  fee: { t: '수수료·세금', e: '사고팔 때 드는 비용이에요. 한국 주식은 왕복 약 0.30%, 미국·코인은 약 0.10%.', x: 'KR: 수수료 0.075%×2 + 거래세 0.15% ≈ 0.30% (편도 0.15%). US·코인: 수수료·슬리피지 0.05%×2 = 0.10% (편도 0.05%).' },
  macro: { t: '매크로 스위칭 신호등 (국내 기준)', e: '지금 주식을 사도 되는 장인지 신호등으로 켜고 끄는 거예요. 국내는 KODEX 200이 1년 평균선 위에 있는지로 봐요.', x: 'KODEX 200 종가 > 200일선(200일 평균, 1년 평균) → 🟢 투자 OK. 아래면 → 🟡 방어 구간(CD금리·금·달러 1/3 = KODEX CD금리액티브 459580 · ACE KRX금현물 411060 · KODEX 미국달러선물 261240). 미국 S&P500(SPY)은 보조로 함께 봅니다. 2015~2026 실측: 200일선 이탈 시 금·달러·단기채 1/3 스위칭 연 12.61% · 최대 낙폭 −40.81% vs KODEX 200 단순보유 연 12.96% · −50.53%.' },
  pead: { t: 'PEAD (실적발표 후 드리프트)', e: '좋은 실적을 발표한 회사 주가는 그 뒤에도 몇 주 천천히 더 오르는 경향이 있어요.', x: '실적발표일 반응(CAR) ≥ +5% 701건: 20일 평균 +2.06% · 승률 56.9% · PF 1.90. +10% 178건: 20일 +4.04% · PF 3.05. 포트폴리오 CAGR 8.93% · MDD −16.37% · Sharpe 0.97. 단 컨센서스가 아닌 발표일 반응 프록시라는 한계.' },
  cashpark: { t: '현금 파킹 (3~3.5%)', e: '전략이 아무것도 안 살 때 놀고 있는 현금에 단기채·파킹통장 이자를 붙이는 거예요.', x: 'V6-R의 자본가중 평균 노출은 0.14% — 돈의 99.86%가 항상 현금이에요. 현금 0%면 CAGR 0.15% → 단기채(SHV) 2.10%(MDD −0.31% · Sharpe 7.06), 국내 3.0~3.5% 가정 시 3.20~3.71%. KODEX 단기채권(153130) 실측 1.94% · MDD −0.47%.' },
  v6r: { t: '초안전 급락줍기 (V6-R / V6-R3)', e: '시장이 크게 출렁일 때만 3번 나눠 사서, 살짝 반등하면 바로 파는 전략이에요.', x: '공포(VIX 20~30) 구간에서 급락 신호(7일 최저가·월말 RSI(2)·CRSI·극단 공포)가 2개 이상 겹치면 1차 20% → −1ATR 2차 30% → −2ATR 3차 50%로 나눠 사고, 평균 매수가 +0.5ATR에 목표를 두고 손절은 −2.5ATR 또는 −10%. 최대 10~20거래일. V6-R3는 3개 이상 겹칠 때만 들어가는 더 보수적인 버전이에요.' },
  b4: { t: '꾸준한 분산 매매 (B4)', e: '5가지 매매 기준 중 2가지 이상이 동시에 켜지면 고르게 나눠 사는 전략이에요.', x: '신고가 돌파(돈치안)·10일선 −3% 눌림·RSI(2)<5·CRSI<10·극단 공포 중 2개 이상이면 10피켓에 나눠 분산 매수. 승률 58.2% · 번 돈/잃은 돈 1.40 · 연 4.60% · 최대 낙폭 −12.8% (코스닥 7.22% vs 코스피 4.23%).' },
  rel: { t: '강한 시장 갈아타기 (REL · 상대모멘텀 120일)', e: '코스피·코스닥·미국 S&P500 중 제일 잘 나가는 곳 1개만 타고, 셋 다 약하면 CD금리로 피하는 전략이에요.', x: '매달 말에 최근 120일 수익률 1등 자산의 ETF를 고릅니다. 셋 다 마이너스면 KODEX CD금리액티브(459580) 100%. 2015~2026 실측 연 19.23% · 최대 낙폭 −46.2% · 위험 대비 수익 0.83. T1~T3 모두 20~25% 담아요.' },
  ev: { t: 'ev (기대수익)', e: '최근 1년(252거래일) 실제로 끝난 거래들의 평균 수익률이에요. 높을수록 그 전략이 요즘 돈을 잘 벌었다는 뜻이에요.', x: 'research/relay-turnover-king 국내 데이터 12/24 기준 직전 252일 실현 거래 평균(표본 20건 미만이면 0): TR 2.34% · R3 1.76% · ETF 승자 따라가기 6.93% · 신고가 추세 따라가기 14.09% · 꾸준한 분산 매매 0.86% · 초안전 급락줍기 0.13%. 후보가 빈 칸보다 많으면 ① ev 높은 전략 → ② RSI(2) 낮은 종목 → ③ 거래대금 순으로 채웁니다.' },
  guard: { t: '평균의 함정 방어선', e: 'KODEX 200이 200일선 아래로 떨어졌을 때, 60일선 위로 다시 올라오면 절반만 먼저 재진입하고 200일선 위로 마감하면 100% 들어가는 규칙이에요.', x: '2026년처럼 급등 뒤 급락하면 200일선이 꼭대기에 끌려가 청산이 늦어집니다. 그래서 ① 종가 > 60일선 AND 20일선 상승 → 50% 조기 재진입, ② 종가 > 200일선 → 100% 재진입, ③ 다시 60일선 아래면 축소. 국내는 이 규칙으로 최대 낙폭이 −40.8% → −25.2%로 줄었습니다(백테스트). 미국 S&P500은 200일선 위면 보유 유지, 아래면 CD금리로 대피.' },
  allin: { t: '국내 계좌 올인원 (50/30/20)', e: '국내 상장 ETF만으로 1,000만 원을 미국 코어 500만 · 3단 릴레이 300만 · 국내 코어 200만 원으로 나눠 굴리는 최종 확정 전략이에요.', x: '① 미국 코어+교체 500만(1칸 50만): 평소 TIGER 미국S&P500(360750) → 미국 200일선 아래면 KODEX CD금리액티브(459580) 대피 → 신호 뜨면 갈아타기. ② 3단 릴레이 300만(1칸 30만): 평소 CD금리(459580) 파킹 → 1순위→2순위→3순위, ev 높은 순으로 이어 달리기. ③ 국내 코어+교체 200만(1칸 20만): 평소 KODEX 200(069500) → 약세장 = ACE KRX금현물(411060)·TIGER 미국달러선물(261240)·KODEX CD금리액티브(459580) 각 1/3 → 국내 신호 뜨면 갈아타기. 12년 실측 연 21.20%(2025~26 제외 16.14%) · 최대 낙폭 −20.55% · 1,000만 → 1억 669만 원. 환전 없이 ISA·연금저축 하나로, 국내 상장 ETF는 거래세 0%.' },
  t1: { t: 'T1 · T2 · T3 (국내 전용 조합)', e: '국내 주식·ETF를 섞어 만든 3가지 실전 조합이에요. 전략·가이드 맨 위에 숫자와 1,000만 원 배분표가 있어요.', x: 'T1 초고승률 방어형(거래 승률 87.6% · 연 7.27% · 최대 낙폭 −13.63%), T2 균형형(81.6% · 12.85% · −22.74%, 추천), T3 공격형(73.6% · 18.27% · −33.41%). 2015~2026 국내 211종목 11.66년 실측, 비용 차감·세전.' }
};

/* =====================================================================
   v7.2.0 — 쉬운 말(생활어) 사전
   화면에 보이는 전략명·신호·배지는 어려운 약어 대신
   3초 안에 이해되는 한국어로 보여준다. 약어는 괄호 안 또는 ? 설명에만 남긴다.
   ===================================================================== */
const EASY = {
  V6R: { n: '초안전 급락줍기', d: '시장이 크게 출렁일 때만 3번 나눠 사서, 살짝 반등하면 바로 파는 전략' },
  V6R3: { n: '초안전 급락줍기', d: '시장이 크게 출렁일 때만 3번 나눠 사서, 살짝 반등하면 바로 파는 전략' },
  V6D: { n: '초안전 급락줍기 (극단형)', d: '공포가 극에 달했을 때만 들어가는 더 보수적인 버전' },
  V6M: { n: '초안전 급락줍기 (AI형)', d: '같은 규칙을 AI가 여러 번 검증해 만장일치일 때만 사는 버전' },
  V6M2: { n: '초안전 급락줍기 (AI형 2)', d: 'AI형의 보정 버전' },
  B4: { n: '꾸준한 분산 매매', d: '5가지 매매 기준 중 2가지 이상이 동시에 켜지면 고르게 나눠 사는 전략' },
  REL: { n: '강한 시장 갈아타기', d: '코스피·코스닥·미국 S&P500 중 제일 잘 나가는 곳 1개만 타기, 다 약하면 CD금리' },
  DONCHIAN: { n: '신고가 추세 따라가기', d: '20일 최고가를 넘으면 사서, 20일 최저가를 깨면 파는 큰 추세 전략' },
  KELTNER: { n: '울타리 돌파', d: '평균선 위로 보통 변동폭의 2배 넘게 치솟으면 따라 사는 전략' },
  RSI2: { n: '이틀 폭락 줍기', d: '2일 만에 너무 빠진 종목을 사서 5일선까지 반등하면 파는 전략' },
  FRIBS: { n: '극단 공포 줍기', d: '공포가 극에 달하고 그날 종가가 최저권일 때만 사는 전략' },
  MOM: { n: 'ETF 승자 따라가기', d: '최근 잘 오른 ETF 상위 3개에 매달 갈아타는 전략' },
  V6R075: { n: '초안전 급락줍기 (조금 일찍 팔기)', d: '목표를 조금 낮춰 더 자주 이기는 변형' },
  CASH: { n: 'CD금리 파킹', d: '아무것도 안 살 때 대기 자금에 이자 받기 (KODEX CD금리액티브)' },
  T1: { n: 'T1 초고승률 방어형', d: '거래 승률 87.6% · 연 7.27% · 최대 낙폭 −13.63% — 제일 안 흔들리는 안전형' },
  T2: { n: 'T2 균형형 (추천)', d: '거래 승률 81.6% · 연 12.85% · 최대 낙폭 −22.74% — 승률과 수익의 균형' },
  T3: { n: 'T3 공격형', d: '거래 승률 73.6% · 연 18.27% · 최대 낙폭 −33.41% — 수익을 키우는 공격형' }
};
function easyName(code) { const e = EASY[String(code || '').toUpperCase()]; return e ? e.n : String(code || ''); }
function easyDesc(code) { const e = EASY[String(code || '').toUpperCase()]; return e ? e.d : ''; }
/* 전략 코드 → 쉬운 이름 (V6-R / V6-R3 / B4 / REL / 돈치안 / 켈트너 / RSI(2) …) */
function easyStratOf(s) {
  const t = String(s || '');
  if (/V6[- ]?R3/i.test(t)) return EASY.V6R3.n;
  if (/V6[- ]?R(?![A-Za-z0-9])/i.test(t)) return EASY.V6R.n;
  if (/V6[- ]?M2/i.test(t)) return EASY.V6M2.n;
  if (/V6[- ]?M(?![A-Za-z0-9])/i.test(t)) return EASY.V6M.n;
  if (/V6[- ]?D(?![A-Za-z0-9])/i.test(t)) return EASY.V6D.n;
  if (/^B4(?![A-Za-z0-9])/i.test(t)) return EASY.B4.n;
  if (/^REL/i.test(t)) return EASY.REL.n;
  if (/돈치안|donchian/i.test(t)) return EASY.DONCHIAN.n;
  if (/켈트너|keltner/i.test(t)) return EASY.KELTNER.n;
  if (/RSI\(?2\)?|RSI2|rsi2/i.test(t)) return EASY.RSI2.n;
  if (/찐공포|IBS/i.test(t)) return EASY.FRIBS.n;
  if (/모멘텀|momentum|MOM/i.test(t)) return EASY.MOM.n;
  if (/단순\s*보유|buy_hold|buy\s*&\s*hold/i.test(t)) return '그냥 들고 있기';
  return t;
}
/* 목표가·손절가를 "가격(+%)" 로: 예) 목표가 30,150원(+6.7%) · 손절가 25,400원(−10%) */
function targetStopText(entry, target, stop, cur) {
  const out = [];
  if (isNum(target) && isNum(entry) && Number(entry) > 0) out.push('목표가 ' + money(target, cur) + '(' + pctS(vsPct(target, entry), 1) + ')');
  if (isNum(stop) && isNum(entry) && Number(entry) > 0) out.push('손절가 ' + money(stop, cur) + '(' + pctS(vsPct(stop, entry), 1) + ')');
  return out.join(' · ');
}

/* ---------------- utils ---------------- */
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
const isNum = v => v != null && v !== '' && isFinite(Number(v));
const nf = (v, d) => { if (!isNum(v)) return '—'; const n = Number(v), dd = d == null ? 2 : d; const p = Math.abs(n).toFixed(dd).split('.'); p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ','); return (n < 0 ? '-' : '') + p.join('.'); };
const fx = (v, d) => !isNum(v) ? '—' : Number(v).toFixed(d == null ? 1 : d);
const pctS = (v, d) => !isNum(v) ? '—' : (v > 0 ? '+' : (v < 0 ? '−' : '')) + Math.abs(Number(v)).toFixed(d == null ? 2 : d) + '%';
const dirCls = v => !isNum(v) ? 'flat' : (v > 0.0001 ? 'up' : (v < -0.0001 ? 'down' : 'flat'));
const arrow = v => !isNum(v) ? '' : (v > 0.0001 ? '▲' : (v < -0.0001 ? '▼' : '–'));
const signed = (v, d) => !isNum(v) ? '—' : (v > 0 ? '+' : (v < 0 ? '−' : '')) + nf(Math.abs(Number(v)), d == null ? 2 : d);
function money(v, cur, withSign) {
  if (!isNum(v)) return '—';
  v = Number(v); const neg = v < 0;
  const sign = withSign ? (v > 0 ? '+' : (neg ? '−' : '')) : (neg ? '−' : '');
  if (cur === 'KRW') return sign + '₩' + String(Math.round(Math.abs(v))).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  /* v8.0.0 fix: USD values >= 100 threw RangeError (minimumFractionDigits 2 > maximumFractionDigits 0) */
  const a = Math.abs(v), d = a >= 100 ? 0 : 2;
  return sign + '$' + a.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
}
function moneyShort(v, cur) {
  if (!isNum(v)) return '—';
  if (cur === 'KRW') { const a = Math.abs(v); if (a >= 1e8) return (v / 1e8).toFixed(2) + '억'; if (a >= 1e4) return Math.round(v / 1e4).toLocaleString('ko-KR') + '만'; return Math.round(v).toLocaleString('ko-KR') + '원'; }
  return '$' + Number(v).toFixed(Math.abs(v) >= 1000 ? 0 : 2);
}
function fmtVol(v) { if (!isNum(v)) return '—'; v = Number(v); if (v >= 1e8) return (v / 1e8).toFixed(1) + '억'; if (v >= 1e4) return (v / 1e4).toFixed(1) + '만'; return String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
function gb(key, label) { const g = GLOSS[key]; if (!g) return esc(label || '?'); return `<button type="button" class="qbtn" data-act="gloss" data-v="${key}" aria-label="${esc(g.t)} 설명">?</button>`; }
function lget(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
function lset(k, v) { try { localStorage.setItem(k, v); } catch (e) { } }
function ldel(k) { try { localStorage.removeItem(k); } catch (e) { } }
let toastTimer = null;
function toast(msg) {
  const el = $('#toast'); if (!el) return;
  el.textContent = msg; el.classList.add('on');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('on'), 2200);
}
/* v7.0.3: raw engine/native error -> 한 줄 원인 (에러 카드에 표시) */
function friendlyError(raw) {
  const s = String(raw == null ? '' : raw).trim();
  if (!s) return '알 수 없는 오류';
  if (/^timeout/i.test(s) || /^네트워크 시간 초과/i.test(s)) return '네트워크 시간 초과 (10초) · 시세 서버 응답 없음';
  const m = /HTTP\s+(\d{3})/.exec(s);
  if (m) {
    if (m[1] === '429') return 'HTTP 429 · 시세 요청이 잠시 막혔어요 (잠시 후 다시 시도)';
    if (m[1] === '401' || m[1] === '403') return 'HTTP ' + m[1] + ' · 접근이 거부됐어요';
    return 'HTTP ' + m[1] + ' · 서버 응답 오류';
  }
  if (/^offline/i.test(s)) return '인터넷 연결 없음 · 5G/Wi-Fi 상태를 확인해 주세요';
  if (/^bridge_missing/i.test(s)) return '앱 브리지 미연결 · 네이티브 통신 객체를 찾지 못했어요';
  if (/^bridge_error/i.test(s)) return '앱 브리지 오류 · ' + s.replace(/^bridge_error[:\s]*/i, '');
  if (/^empty_result/i.test(s)) return '빈 응답 · 데이터를 받지 못했어요';
  if (/^pool_rejected|^native_exception/i.test(s)) return '백그라운드 작업 생성 실패 · ' + s;
  if (/^engine_error/i.test(s)) return '앱 내부 계산 오류 · ' + s.replace(/^engine_error[:\s]*/i, '');
  if (/^app_error/i.test(s)) return '앱 스크립트 오류 · ' + s.replace(/^app_error[:\s]*/i, '');
  if (/^quote_unavailable/i.test(s)) return '시세 데이터 없음 · 시세 응답이 비어 있어요';
  if (/^DNS|UnknownHost|Unable to resolve|ENOTFOUND/i.test(s)) return '인터넷 연결·DNS 확인 필요 · ' + s;
  if (/SocketTimeout|timed out|timeout/i.test(s)) return '네트워크 시간 초과 · ' + s;
  if (/SSL|handshake|certificate/i.test(s)) return '보안 연결(SSL) 실패 · ' + s;
  return s;
}

/* =====================================================================
   v7.1.0 — Offline-First 캐시 + 번들 스냅샷(12/24 실측) + 매크로 스위칭 신호등
   ===================================================================== */
function snapshotAsOf() { try { return (window.STP_FALLBACK && window.STP_FALLBACK.asof) || ''; } catch (e) { return ''; } }
function snapshotQuote(sym) {
  try {
    const f = window.STP_FALLBACK; if (!f || !f.symbols) return null;
    const src = f.symbols[sym]; if (!src) return null;
    const q = JSON.parse(JSON.stringify(src));
    q.snapshot = true; q.stale = false; q.lite = true; q.fromCache = false;
    q.source = '번들 스냅샷 (' + (f.asof || q.asof || '') + ' 종가)';
    return q;
  } catch (e) { return null; }
}
/* ---- localStorage 최근 시세 캐시 (기기 안에만 저장 · 개인정보 없음) ---- */
function trimQuoteForCache(q) {
  const c = q.candles && q.candles.d;
  if (!c || !c.bars || !c.bars.length) return null;
  const n = c.bars.length, start = Math.max(0, n - CACHE_BARS);
  const ind = {};
  Object.keys(c.ind || {}).forEach(k => { const a = c.ind[k]; if (Array.isArray(a)) ind[k] = a.slice(start); });
  const t = {};
  ['symbol', 'ticker', 'name', 'exchange', 'currency', 'market', 'asof', 'asofTime', 'session', 'quote', 'metrics', 'levels', 'weekly', 'regime', 'breakout', 'vendor'].forEach(k => { if (q[k] !== undefined) t[k] = q[k]; });
  t.ok = true; t.lite = false; t.stale = false; t.snapshot = false;
  t.source = '기기 캐시 (' + (q.asof || '') + ' 종가)';
  t.candles = { d: { bars: c.bars.slice(start), ind: ind } };
  t._cachedAt = Date.now();
  return t;
}
function saveQuoteCache(q) {
  if (!q || !q.symbol) return;
  try {
    const t = trimQuoteForCache(q); if (!t) return;
    lset(CACHE_PREFIX + q.symbol, JSON.stringify(t));
    let idx = []; try { idx = JSON.parse(lget(CACHE_IDX_KEY) || '[]'); } catch (e) { idx = []; }
    if (!Array.isArray(idx)) idx = [];
    idx = idx.filter(x => x !== q.symbol); idx.push(q.symbol);
    while (idx.length > CACHE_MAX_SYMS) { const old = idx.shift(); ldel(CACHE_PREFIX + old); }
    lset(CACHE_IDX_KEY, JSON.stringify(idx));
    lset('lastSymV7', q.symbol);
  } catch (e) { }
}
function loadQuoteCache(sym) {
  try {
    const raw = lget(CACHE_PREFIX + sym); if (!raw) return null;
    const q = JSON.parse(raw);
    if (!q || q.symbol !== sym || !q.candles || !q.candles.d || !q.candles.d.bars || !q.candles.d.bars.length) return null;
    q.fromCache = true; q.snapshot = false; q.stale = false; q.lite = false;
    q.source = '기기 캐시 (' + (q.asof || '') + ' 종가)';
    return q;
  } catch (e) { return null; }
}
function saveMarketCache() {
  try { if (S.market && S.market.refIndices) lset('stp_market_v71', JSON.stringify(S.market)); } catch (e) { }
}
function saveFgCache() {
  try { if (S.fg && S.fg.markets) lset('stp_fg_v71', JSON.stringify(S.fg)); } catch (e) { }
}
/* ---- v7.2.0 국내 전용 매크로 스위칭 신호등 ----
   KODEX 200(069500)이 1년 평균선(200일선) 위 → 🟢 투자 OK, 아래 → 🟡 방어 구간(CD금리·금·달러 1/3).
   미국 S&P500(SPY)은 보조 지표, VIX는 참고 값. ---- */
function macroState() {
  const m = S.macro; if (!m) return null;
  const kx = m.kodex || null;
  if (!kx) return null;
  const kv = kx.value != null ? Number(kx.value) : null;
  const ks = kx.sma200 != null ? Number(kx.sma200) : null;
  if (!isNum(kv) || !isNum(ks)) return null;
  const above = kx.above200 != null ? !!kx.above200 : (kv >= ks);
  const sp = m.spy ? { value: Number(m.spy.value), sma200: m.spy.sma200 != null ? Number(m.spy.sma200) : null,
    above200: m.spy.above200 != null ? !!m.spy.above200 : null, gapPct: m.spy.gapPct != null ? Number(m.spy.gapPct) : null } : null;
  const vx = m.vix ? (m.vix.value != null ? Number(m.vix.value) : Number(m.vix)) : null;
  return { kodex: kv, kodexSma200: ks, above200: above, gapPct: kx.gapPct != null ? Number(kx.gapPct) : (kv / ks - 1) * 100,
    spy: sp, vix: isNum(vx) ? vx : null, vixChangePct: m.vix ? m.vix.changePct : null,
    investOk: above, riskOn: above, asof: m.asof || kx.asof || (sp && m.spy.asof) || snapshotAsOf() || '', source: m.source || '네이버 금융(KODEX 200) + Yahoo(SPY·VIX)' };
}
/* ---- v8.0.0: ① 시장 신호등 카드 (토스 스타일 1장 카드) ----
   방어: "지금은 잠시 쉬는 구간이에요" + "남는 돈 → CD금리·금·달러 1/3"
   + 국내 '평균의 함정' 방어선 1줄 숫자 (60일선 86,411 · 200일선 101,493 · 20일선 상승 · 미국 360750 +0.43%)
   탭하면 상세 설명 바텀시트(macroSheet) ---- */
function ma20Rising(q) {
  try {
    const ind = (q && q.candles && q.candles.d && q.candles.d.ind) || {};
    const a = ind.ma20;
    if (Array.isArray(a) && a.length >= 6 && isNum(a[a.length - 1]) && isNum(a[a.length - 6])) return Number(a[a.length - 1]) > Number(a[a.length - 6]);
  } catch (e) { }
  return null;
}
function guardState() {
  const q = S.quotes && S.quotes['069500.KS'];
  if (!q || !q.quote || !isNum(q.quote.price)) return null;
  const m = q.metrics || {};
  const price = Number(q.quote.price);
  const ma60 = isNum(m.ma60) ? Number(m.ma60) : null;
  const ma20 = isNum(m.ma20) ? Number(m.ma20) : null;
  const mm = macroState();
  const ma200 = isNum(m.ma200) ? Number(m.ma200) : (mm ? mm.kodexSma200 : null);
  const up = ma20Rising(q);
  let st;
  if (ma200 != null && price >= ma200) st = 'full';
  else if (ma60 != null && price >= ma60 && up === true) st = 'entry1';
  else if (ma60 != null && price >= ma60) st = 'entry1wait';
  else st = 'def';
  return { price: price, ma60: ma60, ma20: ma20, ma200: ma200, ma20Up: up, st: st };
}
function guardHtml(m) {
  const g = guardState();
  if (!g || g.ma60 == null) return '';
  const nowTxt = {
    full: '200일선 위 — 100% 재진입',
    entry1: '60일선 위 + 20일선 상승 — 1차 50% 조기 재진입',
    entry1wait: '60일선 위 — 20일선 상승 기다리기',
    def: '아직 CD·금·달러 방어 유지'
  }[g.st] || '';
  const us = (m && m.spy && m.spy.above200 != null)
    ? ('S&P500(360750) → 200일선 ' + (m.spy.above200 ? '위' : '아래') + (m.spy.gapPct != null ? '(' + pctS(m.spy.gapPct, 2) + ')' : '') + (m.spy.above200 ? ' 보유 유지' : ' → CD금리(459580) 대피'))
    : '';
  return `<span class="mkt-guard">
      <span class="mg-t">📏 평균의 함정 방어선</span>
      <span class="mg-l now ${g.st}"><b>지금</b> KODEX 200 ${nf(g.price, 0)}원 → ${esc(nowTxt)}</span>
      <span class="mg-l"><b>1차</b> ${nf(g.ma60, 0)}원(60일선) 위 마감 + 20일선 상승 → 50% 조기 재진입</span>
      <span class="mg-l"><b>2차</b> ${g.ma200 == null ? '—' : nf(g.ma200, 0) + '원(200일선)'} 위 마감 → 100% 재진입</span>
      ${us ? `<span class="mg-l us"><b>미국</b> ${esc(us)}</span>` : ''}
    </span>`;
}
function macroSheet() {
  const m = macroState(); if (!m) { toast('매크로 데이터를 아직 불러오지 못했어요'); return; }
  const mmdd = String(m.asof || '').length >= 10 ? m.asof.slice(0, 10) : (m.asof || '');
  const st = m.investOk ? '🟢 투자 OK' : '🟡 방어 구간(CD금리·금·달러 1/3)';
  const sp = m.spy;
  openSheet(`<div class="head"><div class="t">매크로 스위칭 신호등 · 국내 기준</div><button type="button" class="x" data-act="closeSheet" aria-label="닫기">×</button></div>
    <div class="concl ${m.investOk ? 'buy' : 'avoid'}" style="margin-bottom:12px"><span class="dot"></span><div><div class="t">${esc(st)}</div>
      <div class="d">${esc(m.investOk ? 'KODEX 200이 1년 평균선(200일선) 위에 있어요. 국내 주식은 사도 되는 구간이에요.' : 'KODEX 200이 1년 평균선(200일선) 아래예요. 신규 매수는 천천히, 대기 자금은 방어 바스켓에 1/3씩 나눠 두세요.')}</div></div></div>
    <div class="kvlist">
      <div class="kv"><span>KODEX 200 (069500) 종가</span><b class="num">${nf(m.kodex, 0)}원</b></div>
      <div class="kv"><span>KODEX 200 1년 평균선(200일선)</span><b class="num">${nf(m.kodexSma200, 0)}원 (${pctS(m.gapPct, 2)} ${m.above200 ? '위' : '아래'})</b></div>
      ${sp ? `<div class="kv"><span>미국 S&amp;P500(SPY) 보조</span><b class="num">${nf(sp.value, 2)} ${sp.above200 ? '>' : '<'} 200일선 ${sp.sma200 == null ? '—' : nf(sp.sma200, 2)}${sp.gapPct != null ? ' (' + pctS(sp.gapPct, 2) + ')' : ''}</b></div>` : ''}
      ${m.vix != null ? `<div class="kv"><span>VIX (공포지수 · 참고) ${gb('vix')}</span><b class="num">${fx(m.vix, 2)}${m.vixChangePct != null ? ' · ' + pctS(m.vixChangePct) : ''}</b></div>` : ''}
      <div class="kv"><span>기준</span><b>${esc(mmdd)} 종가</b></div>
    </div>
    <div class="sec-title" style="margin-top:14px">쉬운 규칙</div>
    <div class="sub" style="line-height:1.65"><b>KODEX 200 종가가 200일선(1년 평균) 위</b> → 🟢 <b>투자 OK</b>.<br>아래로 내려가면 → 🟡 <b>방어 구간</b>: 대기 자금을 <b>CD금리 · 금 · 달러</b>에 1/3씩 —
    <b>KODEX CD금리액티브(459580) · ACE KRX금현물(411060) · KODEX 미국달러선물(261240)</b>.<br>미국 S&amp;P500(SPY)이 200일선 위인지는 <b>보조</b>로만 같이 봐요.</div>
    <div class="sec-title" style="margin-top:14px">2015~2026 실측 (11.66년 · 국내 거래일 2,938일 · 비용 차감)</div>
    <div class="kvlist">
      <div class="kv"><span>200일선 이탈 → 금·달러·단기채 1/3 스위칭</span><b>연 12.61% · 최대 낙폭 −40.81%</b></div>
      <div class="kv"><span>KODEX 200 단순보유</span><b>연 12.96% · 최대 낙폭 −50.53%</b></div>
      <div class="kv"><span>2022 하락장</span><b>+5.24% (KODEX 200 −24.09%)</b></div>
    </div>
    <div class="note" style="margin-top:10px">수익은 비슷한데 낙폭이 10%p 작아요(2022년엔 +로 버팀). 200일선은 하루 늦게 반응하므로 급락 첫날은 못 피한다는 점만 기억하세요.</div>`);
}
/* ---- 상단 우측 상태 칩: ● 12/24 기준 · 갱신 중… → ● 실시간 / ● 캐시 기준 [재시도] ---- */
function liveChipState() {
  const q = S.quote;
  const asof = (q && q.asof) ? String(q.asof) : (snapshotAsOf() || '');
  const mmdd = asof.length >= 10 ? asof.slice(5, 7) + '/' + asof.slice(8, 10) : (asof || '12/24');
  if (S.liveState === 'live') return { cls: 'ok', text: '● 실시간', tip: '실시간 시세 연결됨 (' + ((S.quote && S.quote.vendor === 'naver') ? '네이버 금융 직결' : 'Yahoo Finance') + ')' };
  if (S.liveState === 'error') return { cls: 'err', text: '● 캐시 기준 [재시도]', tip: S.liveErr ? friendlyError(S.liveErr) : '실시간 갱신 실패' };
  return { cls: 'load', text: '● ' + mmdd + ' 기준 · 갱신 중…', tip: '백그라운드에서 실시간 시세를 갱신하는 중이에요' };
}
function liveChipTap() {
  if (S.liveState === 'error') {
    if (S.liveErr) toast(friendlyError(S.liveErr));
    refreshAll();
  } else if (S.liveState === 'live') {
    toast('실시간 시세 연결됨 · ' + (S.quote && S.quote.asof ? S.quote.asof : ''));
  } else {
    toast('백그라운드에서 실시간 시세를 갱신 중이에요');
  }
}
/* =====================================================================
   v8.0.0 — 🔥 오늘 사야 할 우선순위 대시보드 (signals/latest.json)
   기본 정렬: ev(기대수익) 높은 순 — 최근 252거래일 실현 거래 평균 수익률.
   미국 개별주 신호는 '미국 직접' 배지(국내 대체는 360750 유지).
   0.00초 번들 신호로 즉시 그리고, 뒤에서 GitHub raw JSON 으로 조용히 최신화.
   행을 탭하면 바로 차트(종목 상세) 탭으로 이동한다.
   ===================================================================== */
function wonTxt(v) { return isNum(v) ? nf(v, 0) + '원' : '—'; }
function sigLabelOf(x) {
  const t = String((x && x.strategy) || '');
  if (/^V6[- ]?R/i.test(t)) return '초안전 급락줍기';
  if (/^B4$/i.test(t)) return '꾸준한 분산 매매';
  if (/^REL/i.test(t)) return '강한 시장 갈아타기';
  return (x && (x.strategy_label || easyStratOf(t))) || '오늘의 신호';
}
function sigEv(x) {
  if (!x) return null;
  if (isNum(x.ev_pct)) return Number(x.ev_pct);
  const k = String(x.strategy || '');
  return (STRAT_EV[k] != null) ? Number(STRAT_EV[k]) : null;
}
/* v8.1.0 정렬 최우선 규칙: 전략 순위(1순위 → 2순위 → 3순위) 오름차순, 같은 순위 안에서만 ev 내림차순.
   → 1순위 원익홀딩스(V6-R3)가 무조건 1번 맨 위. 2순위 B4 15건이 그 아래. */
function sigTierRank(kind) { return kind === 'p1' ? 1 : (kind === 'p2' ? 2 : 3); }
function sigTierName(kind) { return kind === 'p1' ? '1순위 급락줍기' : (kind === 'p2' ? '2순위 분산' : '3순위 추세'); }
function prioModel() {
  const sg = S.signals;
  const list = (sg && Array.isArray(sg.signals)) ? sg.signals.filter(Boolean) : [];
  const rel = (sg && sg.rel) || null;
  const all = [];
  list.forEach(x => { all.push({ x: x, kind: /^V6[- ]?R/i.test(x.strategy || '') ? 'p1' : (/^REL/i.test(x.strategy || '') ? 'p3' : 'p2') }); });
  if (rel && rel.state && rel.state !== 'defense' && rel.hold) {
    all.push({ x: { strategy: 'REL', strategy_label: '강한 시장 갈아타기', symbol: rel.symbol || '', name: rel.hold, market: 'KR', note: rel.label || '', price: null, entry: null, target: null, stop: null }, kind: 'p3' });
  }
  all.forEach((it, i) => { it.ev = sigEv(it.x); it._i = i; });
  /* ① 전략 순위(tier) 오름차순 → ② 같은 tier 안에서만 ev 내림차순 → ③ 원래 순서 */
  all.sort((a, b) => {
    const ta = sigTierRank(a.kind), tb = sigTierRank(b.kind);
    if (ta !== tb) return ta - tb;
    const ea = a.ev == null ? -1e9 : a.ev, eb = b.ev == null ? -1e9 : b.ev;
    if (eb !== ea) return eb - ea;
    return a._i - b._i;
  });
  all.forEach((it, i) => { it.rank = i + 1; });
  const out = { p1: [], p2: [], p3: [] };
  all.forEach(it => { out[it.kind].push(it); });
  return { p1: out.p1, p2: out.p2, p3: out.p3, rel: rel,
    counts: (sg && sg.counts) || {}, asof: String((sg && sg.as_of) || ''), total: all.length };
}
function pxTxtOf(v, isKR) { return isNum(v) ? (isKR ? wonTxt(v) : ('$' + nf(v, 2))) : '—'; }
/* =====================================================================
   v8.1.0 단일 판정(Single Source of Truth)
   홈 배지·홈 히어로·종목 상세 결론이 전부 이 함수 하나에서 나온다.
   - 신호가 있는 종목(signals/latest.json 매칭): "1순위 · 소량 매수" / "1순위 매수 신호 · 소량만 들어가세요"
   - 신호가 없는 종목: "지금은 기다려요 · 매수 신호 없음 · CD금리 대기"
   시장 방어 구간(시장 신호등)이면 '소량', 정상장이면 '매수'로만 말한다.
   ===================================================================== */
function marketDefensive() {
  const m = macroState();
  if (m) return !m.investOk;
  const sm = S.signals && S.signals.macro;
  if (sm && sm.invest_ok != null) return !sm.invest_ok;
  return true;
}
function sigFor(sym) {
  const sg = S.signals; if (!sg || !sym) return null;
  if (Array.isArray(sg.signals)) {
    for (let i = 0; i < sg.signals.length; i++) {
      const x = sg.signals[i];
      if (x && x.symbol === sym) return { kind: /^V6[- ]?R/i.test(x.strategy || '') ? 'p1' : (/^REL/i.test(x.strategy || '') ? 'p3' : 'p2'), x: x };
    }
  }
  const rel = sg.rel;
  if (rel && rel.state && rel.state !== 'defense' && rel.hold && rel.symbol && rel.symbol === sym) {
    return { kind: 'p3', x: { strategy: 'REL', strategy_label: '강한 시장 갈아타기', symbol: rel.symbol, name: rel.hold, market: 'KR', price: null, entry: null, target: null, stop: null } };
  }
  return null;
}
function verdictFor(sym) {
  const hit = sigFor(sym);
  const def = marketDefensive();
  if (hit) {
    const tier = hit.kind === 'p1' ? '1순위' : (hit.kind === 'p2' ? '2순위' : '3순위');
    const x = hit.x;
    const entry = isNum(x.entry) ? Number(x.entry) : (isNum(x.price) ? Number(x.price) : null);
    const tpV = isNum(x.target_pct) ? Number(x.target_pct) : ((isNum(x.target) && entry) ? vsPct(x.target, entry) : null);
    const spV = isNum(x.stop_pct) ? Number(x.stop_pct) : ((isNum(x.stop) && entry) ? vsPct(x.stop, entry) : null);
    return { hasSignal: true, kind: hit.kind, tier: tier, x: x,
      badge: tier + ' · ' + (def ? '소량 매수' : '매수'),
      title: tier + ' 매수 신호 · ' + (def ? '소량만 들어가세요' : '들어가세요'),
      reason: def ? '시장 방어 구간이라 평소 절반만, 손절가 꼭 지키세요' : '시장 정상 구간 · 목표가 오면 다 팔고 손절가 꼭 지키세요',
      entry: entry, target: isNum(x.target) ? Number(x.target) : null, stop: isNum(x.stop) ? Number(x.stop) : null,
      tpV: tpV, spV: spV };
  }
  return { hasSignal: false, kind: '', tier: '', x: null, badge: '기다려요', title: '지금은 기다려요',
    reason: '매수 신호 없음 · CD금리 대기', entry: null, target: null, stop: null, tpV: null, spV: null };
}
/* v8.1.0 홈 한 줄 = 딱 2줄 정보. 1줄: [순위] 종목명 ······ 현재가 / 2줄: 1순위 · 소량 매수 ······ 목표% / 손절% */
function prioItemHtml(it) {
  const x = it.x, kind = it.kind;
  const isKR = x.market !== 'US';
  const priceTxt = isNum(x.price) ? (isKR ? (nf(x.price, 0) + '<small>원</small>') : ('$' + nf(x.price, 2))) : '—';
  const tpV = isNum(x.target_pct) ? Number(x.target_pct) : ((isNum(x.target) && isNum(x.entry)) ? vsPct(x.target, x.entry) : null);
  const spV = isNum(x.stop_pct) ? Number(x.stop_pct) : ((isNum(x.stop) && isNum(x.entry)) ? vsPct(x.stop, x.entry) : null);
  const tp = tpV != null ? pctS(tpV, 1) : null, sp = spV != null ? pctS(spV, 1) : null;
  const tpCls = tpV != null && tpV > 0 ? 'up' : (tpV != null && tpV < 0 ? 'down' : 'flat');
  const pts = (tp != null || sp != null)
    ? `<span class="sr-pts num">${tp != null ? '<b class="tp ' + tpCls + '">' + esc(tp) + '</b>' : ''}${tp != null && sp != null ? '<i>/</i>' : ''}${sp != null ? '<b class="sl">' + esc(sp) + '</b>' : ''}</span>` : '';
  return `<button type="button" class="srow${it.rank === 1 ? ' r1' : ''}" data-act="openDetail" data-sym="${esc(x.symbol || '')}" aria-label="${esc(x.name || x.symbol)} 상세 보기">
    <span class="srow-l1"><span class="rank">${it.rank}</span><span class="sname">${esc(x.name || x.symbol)}</span>${x.market === 'US' ? '<span class="pus">미국 직접</span>' : ''}<span class="spx num">${priceTxt}</span></span>
    <span class="srow-l2"><span class="stag2">${esc(verdictFor(x.symbol).badge)}</span>${pts}</span>
  </button>`;
}
/* v8.1.0 히어로 — 오늘 살 종목 한 줄 결론 + 시장 알약 1개(탭하면 방어선 4줄 아코디언) */
function heroCardHtml() {
  const md = S.signals ? prioModel() : null;
  const m = macroState();
  const ok = m ? !!m.investOk : false;
  let main = '오늘의 신호를 불러오는 중…', sub = '';
  if (md) {
    const p1 = md.p1, p2 = md.p2, p3 = md.p3;
    if (md.total === 0) main = '오늘은 쉬어도 돼요';
    else if (p1.length) main = p1.length === 1 ? ('1순위 ' + p1[0].x.name + ' 1건') : ('1순위 ' + p1[0].x.name + ' 외 ' + (p1.length - 1) + '건');
    else if (p2.length) main = '2순위 ' + p2[0].x.name + (p2.length === 1 ? ' 1건' : ' 외 ' + (p2.length - 1) + '건');
    else main = '3순위 ' + p3[0].x.name + (p3.length === 1 ? ' 1건' : ' 외 ' + (p3.length - 1) + '건');
    const rest = [];
    if (p1.length && p2.length) rest.push('나머지 2순위 ' + p2.length + '건');
    if (!p1.length && p3.length && p2.length) rest.push('3순위 ' + p3.length + '건');
    if (p1.length && p3.length) rest.push('3순위 ' + p3.length + '건');
    sub = rest.join(' · ');
  }
  const pillTxt = m ? (ok ? '시장: 투자 OK' : '시장: 방어 (금·달러·CD)') : '시장 확인 중';
  const acc = S.mktOpen ? `<div class="hero-acc">${m ? guardHtml(m) : '<span class="mg-l">시장 정보를 불러오는 중이에요</span>'}</div>` : '';
  return `<div class="card hero-card ${ok ? 'on' : 'def'}" id="heroCard">
    <div class="hero-k">오늘 살 종목</div>
    <div class="hero-v">${esc(main)}</div>
    ${sub ? `<div class="hero-sub">${esc(sub)}</div>` : ''}
    <button type="button" class="hero-pill" data-act="mktToggle" aria-expanded="${S.mktOpen ? 'true' : 'false'}" aria-label="시장 상태 자세히 보기"><span class="hdot ${ok ? 'on' : 'off'}"></span><span class="hpt">${esc(pillTxt)}</span><span class="hchev">${S.mktOpen ? '▲' : '▼'}</span></button>
    ${acc}
  </div>`;
}
/* v8.1.0 TOP 5만 시원하게 + '나머지 N개 더 보기' 버튼 1개 */
function priorityCardHtml() {
  if (!S.signals) {
    return `<div class="card s-list" id="priorityCard"><div class="s-list-h"><span>전체 순위</span></div></div>`;
  }
  const md = prioModel();
  const asof = md.asof;
  const mmdd = asof.length >= 10 ? asof.slice(5, 7) + '/' + asof.slice(8, 10) : (asof || '');
  const all = md.p1.concat(md.p2, md.p3).sort((a, b) => a.rank - b.rank);
  const TOPN = 5;
  const shown = S.sigMore ? all : all.slice(0, TOPN);
  let rows = shown.map(prioItemHtml).join('');
  if (!all.length) rows = '<div class="s-empty">오늘은 쉬어도 돼요 · CD금리 파킹 추천</div>';
  const more = all.length > TOPN
    ? (S.sigMore
      ? `<button type="button" class="smore" data-act="sigMore">접기</button>`
      : `<button type="button" class="smore" data-act="sigMore">나머지 ${all.length - TOPN}개 더 보기</button>`)
    : '';
  return `<div class="card s-list" id="priorityCard">
    <div class="s-list-h"><span>전체 순위</span><span class="src">${mmdd ? esc(mmdd) + ' 종가' : ''}</span></div>
    <div class="slist">${rows}</div>
    ${more}
  </div>`;
}
/* v8.1.0 홈 최상단 보유 액션 카드 (real_holdings 가 있을 때만) — 팔 때예요 / 더 살 때예요 / 그냥 둬요 */
function holdingsCardHtml() {
  const list = S.real || [];
  if (!list.length) return '';
  let urgent = 0;
  const rows = list.map(h => {
    const q = S.quotes && S.quotes[h.sym];
    let b = null, sub = '';
    if (q) {
      const e = evalHolding(h, q);
      if (e.ok) { b = holdBadgeOf(e); if (b.c !== 'keep') urgent++; sub = pctS(e.pnlPct, 1) + ' · 평단 ' + money(h.avg, e.cur); }
    }
    if (!b) { b = { t: '확인 중', c: 'keep' }; sub = '시세를 불러오는 중이에요'; }
    return `<button type="button" class="hrow" data-act="invGo" data-v="real" aria-label="${esc(h.name || catalogName(h.sym))} 내 투자에서 보기">
      <span class="hinfo"><span class="hname">${esc(h.name || catalogName(h.sym))}</span><span class="hsub num">${esc(sub)}</span></span>
      <span class="hbadge ${b.c}">${esc(b.t)}</span><span class="hgo">›</span></button>`;
  }).join('');
  const head = urgent ? ('확인 필요 ' + urgent + '개') : '그냥 둬도 돼요';
  return `<div class="card holdcard" id="holdingsCard">
    <div class="s-list-h"><span>내 보유</span><span class="src">${esc(head)} ›</span></div>
    ${rows}</div>`;
}
/* v8.1.0 종목을 탭하면 상세 화면을 즉시 연다 (탭 끊김 0) */
function openDetail(sym) {
  if (!sym) return;
  if (S.tab !== 'detail') S.detailFrom = (NAV_TABS.indexOf(S.tab) >= 0 ? S.tab : 'home');
  S.detailSym = sym;
  selectSymbol(sym);
  goTab('detail');
}
function detailBack() {
  const to = (S.detailFrom && NAV_TABS.indexOf(S.detailFrom) >= 0) ? S.detailFrom : 'home';
  goTab(to);
}
function sigPick(sym) { openDetail(sym); }
function sigChartGo(sym) { openDetail(sym); }
function sigFilterGo(v) { S.sigFilter = (v === 'p1' || v === 'p2' || v === 'p3') ? v : 'all'; markDirty('home'); render(); }
function sigMoreGo() { S.sigMore = !S.sigMore; markDirty('home'); if (S.tab === 'home') renderTab('home'); }
function mktToggleGo() { S.mktOpen = !S.mktOpen; markDirty('home'); if (S.tab === 'home') renderTab('home'); }
function signalNameOf(sym) {
  const sg = S.signals; if (!sg || !Array.isArray(sg.signals)) return '';
  for (let i = 0; i < sg.signals.length; i++) { const x = sg.signals[i]; if (x && x.symbol === sym) return x.name || ''; }
  return '';
}
function sigMoney(v, market) {
  if (!isNum(v)) return '—';
  const n = Number(v);
  const str = market === 'KR' ? String(Math.round(n)) : n.toFixed(2);
  const parts = str.split('.');
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return (market === 'KR' ? '₩' : '$') + parts.join('.');
}
function loadSignalsLive(force) {
  if (S.signalsBusy) return Promise.resolve();
  S.signalsBusy = true;
  return apiGet('api/signals' + (force ? '?fresh=1' : '')).then(r => {
    S.signalsBusy = false;
    if (r && r.ok && r.json && r.json.ok && r.json.signals && Array.isArray(r.json.signals.signals)) {
      S.signals = r.json.signals; S.signalsAt = Date.now(); S.signalsErr = '';
      try { lset('stp_signals_v72', JSON.stringify(S.signals)); } catch (e) { }
      markDirty(['home', 'detail']);
      if (S.tab === 'home') renderTab('home'); else if (S.tab === 'detail') renderTab('detail');
    } else {
      S.signalsErr = (r && r.json && r.json.error) ? r.json.error : 'signals_failed';
    }
  }, e => { S.signalsBusy = false; S.signalsErr = String((e && e.message) || e); });
}

/* ---------------- state ---------------- */
const S = {
  catalog: [], watch: DEFAULT_WATCH.slice(), sym: DEFAULT_SYM, quote: null, quotes: {}, market: null, fg: null,
  bt: null, btSym: null, btSeq: 0, btLoading: false, btError: '', btAt: 0, btTab: 'full', btCache: {},
  tab: 'home', vseg: 'bt', fgTab: 'KOSPI',
  /* v8.1.0: 3탭 구조 — 상세 화면 상태 · 홈 접기/더보기 · 내 투자 세그먼트 · 가상투자 독립 종목 */
  detailSym: '', detailFrom: 'home', sigMore: false, mktOpen: false, invSeg: 'real',
  paperSym: DEFAULT_SYM, paperSearch: { q: '', res: [], busy: false, seq: 0, timer: null },
  chart: { period: '3M', ma: true, bb: true, kc: false, ref: false, zoom: 1, pan: 0 },
  loading: false, error: '', updatedAt: 0,
  search: { q: '', res: [], busy: false, seq: 0, timer: null },
  recent: [], paper: null, real: [], realLoading: {}, liveTried: {}, wired: false,
  form: null, sellQty: null,
  /* v7.0.2 perf state */
  dirty: { home: true, detail: true, invest: true, strategy: true }, rendered: {}, booted: false,
  marketAt: 0, fgAt: 0, marketBusy: false, fgBusy: false, idleTimer: 0, renderRaf: 0, chartRaf: 0, symSeq: 0,
  /* v7.0.3 error state */
  fatal: '', loadingSince: 0,
  /* v7.1.0 offline-first: 백그라운드 실시간 상태 + 매크로 스위칭 + 표시 중인 시세 출처 */
  liveState: 'loading', liveErr: '', liveSeq: 0, macro: null, macroAt: 0, macroBusy: false, source: 'none',
  /* v7.1.0: 오늘 신호 뜬 종목 (공개 피드 · 12/24 번들) */
  signals: null, signalsAt: 0, signalsBusy: false, signalsErr: '', sigFilter: 'all'
};
const lossPct = 1;   // 1회 허용 손실률 기본 1%
const BT_TTL = 30 * 60 * 1000;   // 백테스트 결과 캠시 30분
const IDLE_DELAY = 350;         // 첫 화면 렌더 후 시장·공포탐욕 지연 로딩까지
const SEARCH_DEBOUNCE = 260;    // 검색 입력 디바운스
const RAF = (typeof window !== 'undefined' && window.requestAnimationFrame) ? window.requestAnimationFrame.bind(window) : (fn => setTimeout(fn, 16));

/* ---------------- API ---------------- */
function apiGet(path) {
  const p = path.replace(/^\//, '');
  if (window.StockEngine && window.StockEngine.available) {
    /* v7.0.2: async bridge (Promise) — the JS thread is never blocked by HTTP. */
    if (window.StockEngine.handleAsync) {
      return window.StockEngine.handleAsync(p).then(r => ({ ok: r.status < 400, status: r.status, json: r.json }))
        .catch(e => ({ ok: false, status: 500, json: { ok: false, error: String(e && e.message || e) } }));
    }
    try { const r = window.StockEngine.handle(p); return Promise.resolve({ ok: r.status < 400, status: r.status, json: r.json }); }
    catch (e) { return Promise.resolve({ ok: false, status: 500, json: { ok: false, error: String(e && e.message || e) } }); }
  }
  return fetch(p).then(r => r.json().then(j => ({ ok: r.ok, status: r.status, json: j })).catch(() => ({ ok: r.ok, status: r.status, json: null })))
    .catch(() => ({ ok: false, status: 0, json: null }));
}
function markDirty(t) { if (Array.isArray(t)) t.forEach(x => { S.dirty[x] = true; }); else if (t) S.dirty[t] = true; else TABS.forEach(x => { S.dirty[x] = true; }); }
function renderIfActive(tab) { markDirty(tab); if (S.tab === tab) { renderTab(tab); renderAppbar(); } }
/* coalesce several background invalidations into one paint */
function scheduleRender() {
  if (S.renderRaf) return;
  S.renderRaf = RAF(() => { S.renderRaf = 0; if (S.dirty[S.tab]) render(); });
}
/* ---------------- backtest cache (30 min, memory + localStorage) ---------------- */
function loadBtCache(sym) {
  if (!sym) return null;
  let row = S.btCache[sym];
  if (!row) {
    try { const o = JSON.parse(lget('bt_v7_' + sym) || 'null'); if (o && o.at && o.data && o.data.symbol === sym) { row = o; S.btCache[sym] = row; } } catch (e) { }
  }
  if (row && (Date.now() - row.at) < BT_TTL) return row;
  return null;
}
function saveBtCache(sym, data) {
  if (!sym || !data) return;
  const row = { at: Date.now(), data: data };
  S.btCache[sym] = row;
  try {
    lset('bt_v7_' + sym, JSON.stringify(row));
    let idx = []; try { idx = JSON.parse(lget('bt_v7_idx') || '[]'); } catch (e) { idx = []; }
    if (!Array.isArray(idx)) idx = [];
    idx = idx.filter(x => x !== sym); idx.push(sym);
    while (idx.length > 4) { const old = idx.shift(); ldel('bt_v7_' + old); }
    lset('bt_v7_idx', JSON.stringify(idx));
  } catch (e) { }
}
function dropBtCache(sym) {
  if (!sym) return;
  delete S.btCache[sym]; ldel('bt_v7_' + sym);
}
function loadPrefs() {
  try { const r = JSON.parse(lget('recentV7') || '[]'); if (Array.isArray(r)) S.recent = r.slice(0, 6); } catch (e) { S.recent = []; }
  const last = lget('lastTab'); if (NAV_TABS.indexOf(last) >= 0) S.tab = last;
  try { const c = JSON.parse(lget('chartV7') || 'null'); if (c && typeof c === 'object') S.chart = Object.assign(S.chart, c); } catch (e) { }
  try { const p = JSON.parse(lget('paper_v1') || 'null'); S.paper = normalizePaper(p); } catch (e) { S.paper = normalizePaper(null); }
  try { const h = JSON.parse(lget('real_holdings') || '[]'); S.real = Array.isArray(h) ? h : []; } catch (e) { S.real = []; }
}
function savePaper() { lset('paper_v1', JSON.stringify(S.paper)); }
function saveReal() { lset('real_holdings', JSON.stringify(S.real)); lset('real_holdings_updated', new Date().toISOString()); }
function saveChart() { lset('chartV7', JSON.stringify(S.chart)); }
function pushRecent(sym, name) {
  S.recent = [{ sym: sym, name: name || '' }].concat(S.recent.filter(x => x.sym !== sym)).slice(0, 6);
  lset('recentV7', JSON.stringify(S.recent));
}

/* ---------------- analysis (same rules as v6) ---------------- */
function volQualityScore(vr) { if (!isNum(vr)) return null; vr = Number(vr); if (vr < 1.0) return 45; if (vr < 1.5) return 65; if (vr <= 3.0) return 90; return 55; }
function wickScore(w) { if (!isNum(w)) return null; w = Number(w); if (w < 20) return 90; if (w < 45) return 60; return 30; }
function vsPct(level, base) { return (isNum(level) && isNum(base) && Number(base) > 0) ? (Number(level) / Number(base) - 1) * 100 : null; }

function diagnose(q) {
  const out = { ok: false, fake: null, rebreak: null, curBelow: null, retLow: null, low20: null, avg60: null };
  const c = q && q.candles && q.candles.d;
  if (!c || !c.bars || c.bars.length < 25) return out;
  const bars = c.bars, ma20 = (c.ind && c.ind.ma20) || [], n = bars.length;
  out.ok = true;
  for (let i = n - 1; i >= Math.max(20, n - 10); i--) {
    let ph = -Infinity; for (let j = i - 20; j < i; j++) ph = Math.max(ph, bars[j][2]);
    if (bars[i][2] > ph * 1.001 && bars[i][4] < ph) { out.fake = { date: bars[i][0], high: bars[i][2], close: bars[i][4], prior: ph }; break; }
  }
  for (let i = n - 1; i >= Math.max(1, n - 5); i--) {
    if (ma20[i] != null && ma20[i - 1] != null && bars[i][4] < ma20[i] && bars[i - 1][4] >= ma20[i - 1]) { out.rebreak = { date: bars[i][0] }; break; }
  }
  out.curBelow = ma20[n - 1] != null ? bars[n - 1][4] < ma20[n - 1] : null;
  let lo20 = Infinity; for (let i = n - 20; i < n; i++) lo20 = Math.min(lo20, bars[i][3]);
  out.low20 = lo20;
  out.retLow = lo20 > 0 ? (bars[n - 1][4] / lo20 - 1) * 100 : null;
  /* v7.0.4: 25봉 번들 스냅샷처럼 짧은 시리즈에서도 안전하게 (n < 60 이면 있는 만큼) */
  const s60 = Math.max(0, n - 60); let s = 0; for (let i = s60; i < n; i++) s += bars[i][4];
  out.avg60 = s / (n - s60);
  return out;
}

function analyze() {
  const q = S.quote, m = q ? (q.metrics || {}) : {}, mk = S.market || {}, mac = mk.macro || {};
  const refKey = (q && q.market === 'KR') ? 'KOSPI' : 'SPX';
  const ref = (mk.refIndices && mk.refIndices[refKey]) || null;
  const refName = ref ? ref.name : (refKey === 'KOSPI' ? '코스피' : 'S&P 500');
  const weekly = q ? (q.weekly || {}) : {}, lv = q ? (q.levels || {}) : {}, cur = q ? q.currency : 'USD';
  const v = {
    price: q ? q.quote.price : null, sma20: m.ma20, sma60: m.ma60, sma200: m.ma200, sma100: m.ma100,
    pctB: m.pctB, pctK: m.stochK, cci: m.cci, rsi: m.rsi, atrPct: m.atrPct,
    vix: (mac.vix && mac.vix.value != null) ? mac.vix.value : (function () { const mm = macroState(); return mm ? mm.vix : null; })(),
    dxy: mac.dxy && mac.dxy.value != null ? mac.dxy.value : null,
    us10y: mac.us10y && mac.us10y.value != null ? mac.us10y.value : null
  };
  const above100 = (v.price != null && v.sma100 != null) ? (v.price >= v.sma100) : null;
  const condMode = above100 === true ? 'relaxed' : 'strict';
  const Tbuy = condMode === 'relaxed' ? { pctB: 12, k: 22, cci: -100, rsi: 36 } : { pctB: 2, k: 15, cci: -130, rsi: 28 };
  const Tsell = { pctB: 96, k: 88, cci: 140, rsi: 75 };
  const buyItems = [
    { key: 'pctB', name: '볼린저 밴드 위치(%B)', val: v.pctB, thr: Tbuy.pctB, span: 60 },
    { key: 'pctK', name: '스토캐스틱 위치(%K)', val: v.pctK, thr: Tbuy.k, span: 50 },
    { key: 'cci', name: 'CCI 과열·과매도', val: v.cci, thr: Tbuy.cci, span: 150 },
    { key: 'rsi', name: 'RSI(14) 과매도 온도', val: v.rsi, thr: Tbuy.rsi, span: 20 }
  ].map(it => { let met = null, closeness = null; if (it.val != null) { met = it.val <= it.thr; closeness = met ? 100 : clamp(100 - (it.val - it.thr) / it.span * 100, 0, 100); } return Object.assign(it, { met: met, closeness: closeness }); });
  const sellItems = [
    { key: 'pctB', name: '볼린저 %B', val: v.pctB, thr: Tsell.pctB }, { key: 'pctK', name: '스토캐스틱 %K', val: v.pctK, thr: Tsell.k },
    { key: 'cci', name: 'CCI', val: v.cci, thr: Tsell.cci }, { key: 'rsi', name: 'RSI 14', val: v.rsi, thr: Tsell.rsi }
  ].map(it => { let met = null; if (it.val != null) met = it.val >= it.thr; return Object.assign(it, { met: met }); });
  const buyMet = buyItems.filter(x => x.met === true).length, sellMet = sellItems.filter(x => x.met === true).length;
  const knownBuy = buyItems.filter(x => x.closeness != null);
  const buySub = knownBuy.length ? knownBuy.reduce((a, x) => a + x.closeness, 0) / knownBuy.length : null;

  const idxAbove200 = ref ? ref.above200 : null;
  let envRaw = 50, envN = 0;
  if (idxAbove200 != null) { envRaw += idxAbove200 ? 14 : -16; envN++; }
  if (ref && ref.above20 != null) { envRaw += ref.above20 ? 8 : -8; envN++; }
  if (ref && ref.streakAbove20 != null) { envRaw += ref.streakAbove20 >= 3 ? 6 : 0; envN++; }
  if (v.vix != null) { envRaw += v.vix < 18 ? 10 : v.vix < 22 ? 2 : v.vix < 28 ? -8 : v.vix < 40 ? -15 : -22; envN++; }
  if (v.dxy != null) { envRaw += v.dxy < 106 ? 4 : -8; envN++; }
  if (v.us10y != null) { envRaw += v.us10y < 4.5 ? 5 : v.us10y < 5 ? -1 : -9; envN++; }
  if (ref && ref.volRatio != null && ref.changePct != null && ref.volRatio >= 1.2) { envRaw += ref.changePct >= 0 ? 4 : -4; envN++; }
  const env = envN ? clamp(Math.round(envRaw), 0, 100) : null;

  const vixHist = (mk.vixHistory || []).filter(isNum);
  const vix5ok = vixHist.length >= 5 ? vixHist.slice(-5).every(x => x < 18) : (v.vix != null ? v.vix < 18 : null);
  const escItems = [
    { n: 1, label: 'VIX ≥ 22', hit: v.vix == null ? null : v.vix >= 22, detail: v.vix == null ? '미확인' : 'VIX ' + fx(v.vix, 2) },
    { n: 2, label: '달러인덱스 ≥ 106', hit: v.dxy == null ? null : v.dxy >= 106, detail: v.dxy == null ? '미확인' : fx(v.dxy, 2) },
    { n: 3, label: '미 10년물 ≥ 5%', hit: v.us10y == null ? null : v.us10y >= 5, detail: v.us10y == null ? '미확인' : fx(v.us10y, 3) + '%' },
    { n: 4, label: refName + ' 200일선 하회', hit: idxAbove200 == null ? null : !idxAbove200, detail: ref && ref.sma200 != null ? '지수 ' + nf(ref.close, 2) + ' / 200D ' + nf(ref.sma200, 2) : '미확인' }
  ];
  const recItems = [
    { n: 1, label: '지수 20일선 위 3일 연속 마감', hit: ref && ref.streakAbove20 != null ? ref.streakAbove20 >= 3 : null, detail: ref ? ref.streakAbove20 + '일 연속' : '미확인' },
    { n: 2, label: 'VIX < 18 5일 유지', hit: vix5ok, detail: v.vix == null ? '미확인' : (vixHist.length >= 5 ? '최근 5일 ' + vixHist.slice(-5).map(x => Number(x).toFixed(1)).join('·') : fx(v.vix, 2)) },
    { n: 3, label: '거래량 1.2배 이상 반등', hit: ref && ref.volRatio != null && ref.changePct != null ? (ref.volRatio >= 1.2 && ref.changePct > 0) : null, detail: ref ? '거래량 ' + fx(ref.volRatio, 2) + '배 · ' + pctS(ref.changePct) : '미확인' }
  ];
  const escCount = escItems.filter(x => x.hit === true).length, recCount = recItems.filter(x => x.hit === true).length;
  const escAction = escCount >= 2 ? '시장 방어 구간 — 신호 종목만 평소 절반으로' : '시장 정상 구간 — 신호 종목 그대로';
  const cashGuide = escCount >= 2 ? '절반' : '평소대로';

  let ts = 50, tn = 0;
  if (v.price != null && v.sma100 != null) { ts += v.price >= v.sma100 ? 14 : -14; tn++; }
  if (v.price != null && v.sma200 != null) { ts += v.price >= v.sma200 ? 10 : -12; tn++; }
  if (v.sma20 != null && v.sma60 != null) { ts += v.sma20 >= v.sma60 ? 8 : -8; tn++; }
  if (m.ma60Slope != null) { ts += m.ma60Slope > 0 ? 8 : -8; tn++; }
  if (weekly.above != null) { ts += weekly.above ? 12 : -16; tn++; }
  if (v.price != null && v.sma20 != null) { ts += v.price >= v.sma20 ? 5 : -5; tn++; }
  const trend = tn ? clamp(Math.round(ts), 0, 100) : null;
  const adx = isNum(m.adx) ? Number(m.adx) : null, pdi = isNum(m.pdi) ? Number(m.pdi) : null, mdiV = isNum(m.mdi) ? Number(m.mdi) : null;
  const regime = (q && q.regime) ? q.regime : null;
  let trendAx = trend;
  if (trendAx != null) {
    if (adx != null) {
      if (adx >= 23 && pdi != null && mdiV != null && pdi > mdiV) trendAx = clamp(trendAx + 8, 0, 100);
      else if (adx >= 23 && pdi != null && mdiV != null && pdi < mdiV) trendAx = clamp(trendAx - 8, 0, 100);
      if (adx < 20) trendAx = Math.min(trendAx, 55);
    }
    if (weekly.above === true) trendAx = clamp(trendAx + 5, 0, 100);
    if (weekly.above === false) trendAx = Math.min(trendAx, 35);
  }
  let momAx = buySub == null ? null : Math.round(buySub);
  const dualRsiOn = (v.rsi != null && v.price != null && v.sma200 != null) && (v.price >= v.sma200 ? v.rsi <= 30 : v.rsi <= 25);
  if (momAx != null && dualRsiOn) momAx = clamp(momAx + 10, 0, 100);
  const volQ = volQualityScore(m.volRatio), wickQ = wickScore(m.upperWickPct);
  const qParts = [[volQ, 0.55], [wickQ, 0.45]].filter(p => p[0] != null);
  const qWsum = qParts.reduce((a, p) => a + p[1], 0);
  const qualAx = qParts.length ? Math.round(qParts.reduce((a, p) => a + p[0] * p[1], 0) / qWsum) : null;
  const axes = [
    { key: 'macro', n: '시장 환경', score: env, w: 0.25 },
    { key: 'trend', n: '추세·힘', score: trendAx == null ? null : Math.round(trendAx), w: 0.30 },
    { key: 'momentum', n: '과매도(매수 조건)', score: momAx, w: 0.25 },
    { key: 'quality', n: '거래량·꼬리 품질', score: qualAx, w: 0.20 }
  ];
  const axParts = axes.filter(a => a.score != null), axW = axParts.reduce((a, x) => a + x.w, 0);
  const score = (v.price != null && axW > 0) ? Math.round(axParts.reduce((a, x) => a + x.score * x.w, 0) / axW) : null;
  const band = score == null ? null : score >= 80 ? 'buy' : score >= 60 ? 'watch' : score >= 40 ? 'mixed' : 'cash';
  const bandText = { buy: '매수 우위', watch: '눈여겨보기', mixed: '팽팽', cash: '대기' }[band] || '보류';
  const statusText = escCount >= 3 ? '방어' : (band === 'buy' ? '분할 매수' : band === 'watch' ? '눈여겨보기' : '대기');
  const statusCls = (statusText === '방어' || statusText === '대기') ? 'warn' : statusText === '눈여겨보기' ? 'hold' : 'buy';
  const defenseLabel = (escCount >= 2 || (score != null && score < 40)) ? '대기' : score == null ? '보류' : score >= 80 ? '매수 우위 · 분할 허용' : score >= 60 ? '선별 검토' : '대기';

  const first = lv.firstBuy == null ? null : lv.firstBuy, second = lv.secondBuy == null ? null : lv.secondBuy;
  const t1 = lv.target1 == null ? null : lv.target1, t2 = lv.target2 == null ? null : lv.target2, stop = lv.stop == null ? null : lv.stop;
  const atrW = v.atrPct ? Math.min(15, lossPct / (2 * v.atrPct) * 100) : null;
  const stopW = (first != null && stop != null && first > 0) ? (first - stop) / first * 100 : null;
  const realW = stopW ? Math.min(15, lossPct / stopW * 100) : null;
  const diag = diagnose(q);

  /* v8.1.0 단일 판정: 오늘의 매수·대기 결론은 verdictFor() 하나만 말한다. (옛 점수판 결론 폐기) */
  const concl = { cls: 'hold', t: (score == null ? '참고 점수 —' : '참고 점수 ' + score + '점'), d: '오늘의 판단은 종목 상세의 결론 카드를 따라요.' };

  return { q: q, m: m, mk: mk, mac: mac, ref: ref, refKey: refKey, refName: refName, weekly: weekly, lv: lv, cur: cur, v: v,
    above100: above100, condMode: condMode, Tbuy: Tbuy, buyItems: buyItems, sellItems: sellItems, buyMet: buyMet, sellMet: sellMet, buySub: buySub,
    env: env, esc: escItems, rec: recItems, escCount: escCount, recCount: recCount, escAction: escAction, cashGuide: cashGuide,
    trend: trend, score: score, band: band, bandText: bandText, axes: axes, regime: regime, adx: adx, pdi: pdi, mdi: mdiV,
    statusText: statusText, statusCls: statusCls, defenseLabel: defenseLabel, first: first, second: second, t1: t1, t2: t2, stop: stop,
    atrW: atrW, realW: realW, diag: diag, dualRsiOn: dualRsiOn, concl: concl };
}

/* ---------------- data loading ---------------- */
function setQuote(q) {
  if (!q || !q.symbol) return;
  q.fromCache = false; q.snapshot = false;
  S.quote = q; S.sym = q.symbol; S.quotes[q.symbol] = q;
  if (q.market && typeof q.market === 'object') { S.market = q.market; S.marketAt = Date.now(); }
  S.updatedAt = Date.now(); S.error = '';
  S.source = 'live'; S.liveState = 'live'; S.liveErr = '';
}
/* v7.1.0: 실시간 시세를 백그라운드에서 조용히 갱신.
   성공 → 보던 화면을 자연스럽게 덮어쓰기(● 실시간), 실패 → 표시 중인 캐시/스냅샷 유지 + 칩 '캐시 기준 [재시도]' */
function liveRefreshQuote(opts) {
  const fresh = !opts || opts.fresh !== false;
  const sym = S.sym;
  if (!sym) return Promise.resolve(false);
  const seq = ++S.liveSeq;
  S.liveState = 'loading'; S.liveErr = '';
  renderAppbar();
  return apiGet('api/quote?symbol=' + encodeURIComponent(sym) + (fresh ? '&fresh=1' : '')).then(r => {
    if (seq !== S.liveSeq) return false;
    if (r && r.ok && r.json && r.json.ok !== false && r.json.quote) {
      setQuote(r.json);
      lset('lastSymV7', r.json.symbol);
      saveQuoteCache(r.json);
      pushRecent(r.json.symbol, r.json.name);
      markDirty();
      render();                 // 라이브 데이터로 자연스럽게 덮어쓰기
      ensureVerifyData();
      return true;
    }
    S.liveState = 'error';
    S.liveErr = (r && r.json && r.json.error) ? r.json.error : ('quote 실패' + (r && r.status ? ' (status ' + r.status + ')' : ''));
    renderAppbar();
    markDirty(['home', 'detail']);
    if (S.tab === 'home') renderTab('home'); else if (S.tab === 'detail') renderTab('detail');   // 캐시 화면은 그대로 유지
    return false;
  }, e => {
    if (seq !== S.liveSeq) return false;
    S.liveState = 'error'; S.liveErr = String((e && e.message) || e);
    renderAppbar();
    return false;
  });
}
function selectSymbol(sym) {
  if (!sym) return;
  closeSheet();
  S.sym = sym; S.error = ''; S.fatal = '';
  S.bt = null; S.btSym = null; S.btError = ''; S.btLoading = false; S.chart.zoom = 1; S.chart.pan = 0;
  /* 0.00초 즉시 표시: 세션 캐시 → localStorage 최근 캐시 → 번들 스냅샷(5종목) */
  let q = S.quotes[sym] || null;
  let src = q ? (q.fromCache ? 'cache' : (q.snapshot ? 'snapshot' : 'live')) : null;
  if (!q) { q = loadQuoteCache(sym); if (q) { S.quotes[sym] = q; src = 'cache'; } }
  if (!q) { q = snapshotQuote(sym); if (q) { S.quotes[sym] = q; src = 'snapshot'; } }
  S.quote = q; S.source = src || 'none';
  markDirty();
  render();
  if (S.tab === 'strategy') ensureVerifyData();
  ensureHoldingQuotes();
  /* 뒤에서 실시간 갱신 — 화면은 이미 완성된 캐시/스냅샷을 보여주고 있다 */
  liveRefreshQuote({ fresh: true });
}
/* v7.0.2: backtest is computed/fetched only when the 검증 tab is opened (or requested), and its
   result is cached for 30 min in memory + localStorage so re-entering shows it instantly. */
function fetchBacktest(sym, opts) {
  if (!sym) return;
  opts = opts || {};
  const force = !!opts.fresh;
  if (!force) {
    const c = loadBtCache(sym);
    if (c) {
      S.bt = c.data; S.btSym = sym; S.btAt = c.at; S.btLoading = false; S.btError = '';
      markDirty('strategy');
      if (S.tab === 'strategy') renderTab('strategy');
      return;
    }
  } else dropBtCache(sym);
  const mySeq = ++S.btSeq; S.btLoading = true; S.btError = ''; S.btSym = sym;
  if (S.tab === 'strategy') renderTab('strategy');   // skeleton first, then compute in a later task
  apiGet('api/backtest?symbol=' + encodeURIComponent(sym)).then(r => {
    if (mySeq !== S.btSeq) return;
    S.btLoading = false; S.btAt = Date.now();
    if (r.ok && r.json && r.json.ok !== false) { S.bt = r.json; S.btError = ''; saveBtCache(sym, r.json); }
    else { S.bt = null; S.btError = (r.json && r.json.error) ? r.json.error : '백테스트를 불러오지 못했어요'; }
    markDirty('strategy');
    if (S.tab === 'strategy') renderTab('strategy');
    else renderAppbar();
  });
}
function ensureVerifyData() {
  if (S.tab !== 'strategy') return;
  if (S.vseg === 'bt') {
    if (!S.bt || S.btSym !== S.sym) { if (!(S.btLoading && S.btSym === S.sym)) fetchBacktest(S.sym); }
  } else if (S.vseg === 'market') {
    if (!S.market) loadMarketLazy(false);
    if (!S.fg || !Object.keys(S.fg.markets || {}).length) loadFearLazy(false);
  }
}
function refreshAll() {
  if (!S.booted) return;
  const seq = ++S.liveSeq;
  const sym = S.sym;
  S.loading = true; S.loadingSince = Date.now(); renderAppbar();
  const pQ = apiGet('api/quote?symbol=' + encodeURIComponent(sym) + '&fresh=1').then(r => {
    if (seq !== S.liveSeq) return;
    if (r && r.ok && r.json && r.json.ok !== false && r.json.quote) {
      setQuote(r.json);
      lset('lastSymV7', r.json.symbol);
      saveQuoteCache(r.json);
      pushRecent(r.json.symbol, r.json.name);
    } else {
      S.liveState = 'error';
      S.liveErr = (r && r.json && r.json.error) ? r.json.error : '조회 실패';
      toast('갱신 실패 · ' + friendlyError(S.liveErr));
    }
  });
  const pM = apiGet('api/market?fresh=1').then(r => { if (r.ok && r.json && r.json.market) { S.market = r.json.market; S.marketAt = Date.now(); saveMarketCache(); } });
  const pF = apiGet('api/feargreed?fresh=1').then(r => { if (r.ok && r.json && r.json.feargreed) { S.fg = r.json.feargreed; S.fgAt = Date.now(); saveFgCache(); } });
  const pX = loadMacroLive(true);
  const pS = loadSignalsLive(true);
  Promise.all([pQ, pM, pF, pX, pS]).then(() => {
    S.loading = false; S.updatedAt = Date.now();
    dropBtCache(sym);
    markDirty(); render();
    ensureVerifyData();
    ensureHoldingQuotes(true);
  }).catch(e => {
    S.loading = false;
    S.liveState = 'error'; S.liveErr = String((e && e.message) || e || 'refresh_failed');
    toast('갱신 실패 · ' + friendlyError(S.liveErr));
    renderAppbar(); render();
  });
}
function ensureQuote(sym) {
  if (!sym) return Promise.resolve(null);
  const cur = S.quotes[sym];
  /* v8.0.0: 번들 스냅샷·기기 캐시로 먼저 보여준 종목도 보유종목 배지·가상투자를 위해 실시간으로 한 번 승격 */
  if (cur && !cur.snapshot && !cur.fromCache) return Promise.resolve(cur);
  if (S.realLoading[sym] || S.liveTried[sym]) return Promise.resolve(cur || null);
  S.realLoading[sym] = true; S.liveTried[sym] = true;
  return apiGet('api/quote?symbol=' + encodeURIComponent(sym)).then(r => {
    S.realLoading[sym] = false;
    if (r.ok && r.json && r.json.ok !== false && r.json.quote) { S.quotes[sym] = r.json; markDirty(['invest', 'home']); }
    return S.quotes[sym] || null;
  });
}
function ensureHoldingQuotes(force) {
  if (force) { S.real.forEach(h => { delete S.quotes[h.sym]; delete S.liveTried[h.sym]; }); }
  const list = S.real.map(h => h.sym).concat(Object.keys(S.paper.pos || {}));
  const need = s => { const q = S.quotes[s]; return !q || q.snapshot || q.fromCache; };
  const uniq = list.filter((s, i) => list.indexOf(s) === i && need(s) && !S.liveTried[s]);
  if (!uniq.length) return;
  uniq.forEach(s => {
    ensureQuote(s).then(q => {
      if (q) { markDirty(['invest', 'home']); scheduleRender(); }
    });
  });
}
/* v7.1.0: 매크로 스위칭 신호등 (VIX + SPY 200일선 — ^VIX·SPY 2개 차트만 조회) */
function loadMacroLive(force) {
  if (S.macroBusy) return Promise.resolve();
  if (!force && S.macro && S.macroAt && (Date.now() - S.macroAt) < 10 * 60 * 1000) return Promise.resolve();
  S.macroBusy = true;
  return apiGet('api/macro' + (force ? '?fresh=1' : '')).then(r => {
    S.macroBusy = false;
    if (r.ok && r.json && r.json.ok && r.json.macro && r.json.macro.vix && r.json.macro.spy) {
      S.macro = r.json.macro; S.macroAt = Date.now();
      try { lset('stp_macro_v72', JSON.stringify(S.macro)); } catch (e) { }
      markDirty(['home', 'strategy']);
      scheduleRender();
    }
  }, () => { S.macroBusy = false; });
}
/* v7.0.2: market snapshot (13 charts) + 6-axis fear&greed run after the first screen is up. */
function loadMarketLazy(force) {
  if (S.marketBusy) return;
  if (!force && S.market && (Date.now() - S.marketAt) < 5 * 60 * 1000) return;
  S.marketBusy = true;
  apiGet('api/market' + (force ? '?fresh=1' : '')).then(mr => {
    S.marketBusy = false;
    if (mr.ok && mr.json && mr.json.market) {
      S.market = mr.json.market; S.marketAt = Date.now();
      saveMarketCache();
      markDirty(['home', 'strategy', 'invest']);
      scheduleRender();
    }
  });
}
function loadFearLazy(force) {
  if (S.fgBusy) return;
  if (!force && S.fg && S.fg.markets && Object.keys(S.fg.markets).length && (Date.now() - S.fgAt) < 10 * 60 * 1000) return;
  S.fgBusy = true;
  apiGet('api/feargreed' + (force ? '?fresh=1' : '')).then(fr => {
    S.fgBusy = false;
    if (fr.ok && fr.json && fr.json.feargreed) {
      S.fg = fr.json.feargreed; S.fgAt = Date.now();
      saveFgCache();
      markDirty(['home', 'strategy']);
      scheduleRender();
    }
  });
}
function scheduleIdleData(delay) {
  if (S.idleTimer) return;
  S.idleTimer = setTimeout(() => {
    S.idleTimer = 0;
    loadMarketLazy(false);
    loadFearLazy(false);
  }, delay == null ? IDLE_DELAY : delay);
}

/* =====================================================================
   SHEETS
   ===================================================================== */
function openSheet(inner) {
  const bg = $('#sheetBg'), sh = $('#sheet');
  sh.innerHTML = '<div class="grab"></div>' + inner;
  bg.classList.add('on'); bg.setAttribute('aria-hidden', 'false');
}
function closeSheet() { const bg = $('#sheetBg'); if (bg) { bg.classList.remove('on'); bg.setAttribute('aria-hidden', 'true'); } S.form = null; }
function glossSheet(key) {
  const g = GLOSS[key]; if (!g) return;
  openSheet(`<div class="head"><div class="t">${esc(g.t)}</div><button type="button" class="x" data-act="closeSheet" aria-label="닫기">×</button></div>
    <div class="h2" style="margin-bottom:6px">${esc(g.e)}</div>
    <div class="sub" style="line-height:1.6">${esc(g.x)}</div>
    <div class="note" style="margin-top:12px">용어가 더 궁금하면 <b>전략·가이드 → 쉬운 가이드</b>에서 한 번에 볼 수 있어요.</div>`);
}

/* ---------- search sheet ---------- */
function openSearchSheet(pickMode) {
  S.search = { q: '', res: [], busy: false, seq: 0, timer: null, pick: pickMode || null };
  const recent = S.recent.map(r => `<button type="button" class="tab" data-act="pick" data-sym="${esc(r.sym)}">${esc(r.name || r.sym)}</button>`).join('');
  const pop = POPULAR.map(p => `<button type="button" class="tab" data-act="pick" data-sym="${esc(p[0])}">${esc(p[1])}</button>`).join('');
  openSheet(`<div class="head"><div class="t">종목 찾기</div><button type="button" class="x" data-act="closeSheet" aria-label="닫기">×</button></div>
    <input class="input" id="searchInput" type="search" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="종목명 · 티커 · 6자리 코드 (현대차, TSLA, 005930)" aria-label="종목 검색" value="">
    <div class="sec-title" style="margin-top:14px">인기 종목</div>
    <div class="pastsearches">${pop}</div>
    ${recent ? `<div class="sec-title">최근 본 종목</div><div class="pastsearches">${recent}</div>` : ''}
    <div id="searchRes"></div>`);
  const inp = $('#searchInput');
  if (inp) { inp.addEventListener('input', onSearchInput); setTimeout(() => inp.focus(), 60); }
  renderSearchRes();
}
function localSearch(q) {
  const qq = String(q || '').trim().toLowerCase().replace(/\s+/g, '');
  if (!qq) return [];
  const exact = [], part = [];
  (S.catalog || []).forEach(c => {
    const nm = String(c.name || '').toLowerCase().replace(/\s+/g, ''), sy = String(c.symbol || '').toLowerCase();
    if (nm === qq || sy === qq || sy.split('.')[0] === qq) exact.push(c);
    else if (nm.indexOf(qq) >= 0 || sy.indexOf(qq) >= 0) part.push(c);
  });
  return exact.concat(part).slice(0, 8).map(c => ({ symbol: c.symbol, name: c.name, market: c.market, ticker: c.symbol }));
}
function searchResults() {
  const out = [], seen = {};
  localSearch(S.search.q).forEach(it => { const k = it.symbol.toUpperCase(); if (!seen[k]) { seen[k] = 1; out.push(it); } });
  (S.search.res || []).forEach(it => { const k = String(it.symbol || '').toUpperCase(); if (k && !seen[k]) { seen[k] = 1; out.push(it); } });
  return out.slice(0, 14);
}
function sugHtml(it) {
  const b = it.badge || it.market || '';
  return `<button type="button" class="sug-item" data-act="pick" data-sym="${esc(it.symbol)}"><span class="n">${esc(it.name)}</span><span class="mkt">${esc(b)}</span>${it.exchange ? `<span class="ex">${esc(it.exchange)}</span>` : ''}<span class="c">${esc(it.ticker || it.symbol)}</span></button>`;
}
function renderSearchRes() {
  const box = $('#searchRes'); if (!box) return;
  const qq = S.search.q.trim();
  if (!qq) { box.innerHTML = ''; return; }
  const list = searchResults();
  let html = list.map(sugHtml).join('');
  if (S.search.busy) html += '<div class="sug-empty">전 종목 실시간 검색 중…</div>';
  const direct = /^\d{6}$/.test(qq) || /^[A-Za-z][A-Za-z0-9.\-^=]{0,11}$/.test(qq) || /[가-힣]/.test(qq);
  if (direct && !list.some(x => String(x.symbol).toUpperCase() === qq.toUpperCase() || String(x.symbol).split('.')[0] === qq || x.name === qq)) {
    html += `<button type="button" class="sug-item" data-act="pick" data-sym="${esc(qq)}"><span class="n">“${esc(qq)}” 직접 조회</span><span class="c">→</span></button>`;
  }
  if (!html) html = '<div class="sug-empty">검색 결과가 없어요. 종목명이나 티커를 다시 확인해 주세요.</div>';
  box.innerHTML = html;
}
function onSearchInput(e) {
  const v = e.target.value;
  S.search.q = v; S.search.res = [];
  const qq = v.trim();
  if (S.search.timer) clearTimeout(S.search.timer);
  if (qq) {
    S.search.busy = true;
    const seq = ++S.search.seq;
    S.search.timer = setTimeout(() => {
      apiGet('api/search?q=' + encodeURIComponent(qq)).then(r => {
        if (seq !== S.search.seq) return;
        S.search.res = (r.ok && r.json && r.json.ok && r.json.results) ? r.json.results : [];
        S.search.busy = false;
        renderSearchRes();
      });
    }, SEARCH_DEBOUNCE);
  } else { S.search.busy = false; S.search.seq++; }
  renderSearchRes();
}

/* =====================================================================
   TAB: HOME
   ===================================================================== */
function renderAppbar() {
  const b = $('#btnRefresh'); if (b) b.classList.toggle('spin', !!S.loading);
  const chip = $('#liveChip'); if (!chip) return;
  const st = liveChipState();
  chip.className = 'livechip ' + st.cls;
  chip.textContent = st.text;
  try { chip.setAttribute('title', st.tip || st.text); } catch (e) { }
}
function watchChipsHtml(active) {
  const chips = S.watch.map(sym => {
    const nm = catalogName(sym);
    return `<span class="chip ${sym === active ? 'on' : ''}"><button type="button" data-act="pick" data-sym="${esc(sym)}">${esc(nm)}</button></span>`;
  }).join('');
  return `<div class="chips">${chips}<button type="button" class="chip add" data-act="openSearch" aria-label="종목 추가">＋ 종목</button></div>`;
}
function catalogName(sym) {
  const hit = (S.catalog || []).find(c => c.symbol === sym);
  if (hit) return hit.name.length > 12 ? hit.name.slice(0, 12) + '…' : hit.name;
  const sgn = signalNameOf(sym); if (sgn) return sgn;
  if (S.quote && S.quote.symbol === sym && S.quote.name) return S.quote.name;
  if (DEFAULT_WATCH_NAMES[sym]) return DEFAULT_WATCH_NAMES[sym];
  if (sym === 'BTC-USD') return '비트코인';
  return sym;
}
function scoreColor(sc) { return sc == null ? 'var(--dim)' : sc >= 60 ? 'var(--up)' : sc >= 40 ? 'var(--warn)' : 'var(--down)'; }
function vixState(vix) {
  if (vix == null) return { l: '미확인', cls: 'on-mut', lamp: 0 };
  if (vix < 18) return { l: '안정 (18 미만)', cls: 'on-mut', lamp: 0 };
  if (vix < 22) return { l: '보통 (18~22)', cls: 'on-mut', lamp: 1 };
  if (vix < 30) return { l: '경계 (22~30)', cls: 'on-warn', lamp: 2 };
  return { l: '위험 (30 이상) · 신규매수 자제', cls: 'on-down', lamp: 3 };
}
function fgScoreOf(key) {
  const fg = S.fg || {}; const m = (fg.markets || {})[key || 'KOSPI'];
  return m ? m.value : null;
}
function plan3(A) {
  const lv = A.lv, cur = A.cur, m = A.m;
  const p0 = lv.firstBuy != null ? lv.firstBuy : null;
  const atr = isNum(m.atr) ? Number(m.atr) : null;
  if (p0 == null || atr == null) return null;
  const p2 = p0 - atr, p3 = p0 - 2 * atr;
  const avg = 0.2 * p0 + 0.3 * p2 + 0.5 * p3;
  const stop = Math.max(avg - 2.5 * atr, avg * 0.90);
  const tgt1 = p0 + 0.5 * atr;                       // 1차만 들어간 경우 목표
  const tgtAvg = avg + 0.5 * atr;                    // 3단 모두 들어간 경우 목표
  return { p0: p0, p2: p2, p3: p3, avg: avg, stop: stop, tgt1: tgt1, tgtAvg: tgtAvg, atr: atr };
}
/* ---- v8.0.0: ② 내 보유종목 액션 카드 (real_holdings 가 있을 때만 최상단 강조) ---- */
function holdBadgeOf(e) {
  const k = e.sig.key;
  if (k === 'add') return { t: '더 살 때예요', c: 'add' };
  if (k === 'keep') return { t: '그냥 둬요', c: 'keep' };
  return { t: '팔 때예요', c: 'sell' };   // sell / stop / time
}
function renderHome() {
  const host = $('#pg-home'); if (!host) return;
  let html = '';
  html += holdingsCardHtml();
  html += heroCardHtml();
  html += priorityCardHtml();
  html += `<div class="note home-note">참고용 정보예요 · 투자 판단은 본인 몫이에요</div>`;
  host.innerHTML = html;
}
function marketStateOf(q) {
  if (!q) return '—';
  if (q.market === 'CRYPTO') return '24시간 거래';
  const s = q.session || {}; const now = Math.floor(Date.now() / 1000);
  if (s.pre && s.regular && s.post) {
    if (now < s.pre[0]) return '장마감'; if (now < s.regular[0]) return '프리마켓'; if (now < s.regular[1]) return '정규장'; if (now < s.post[1]) return '애프터마켓'; return '장마감';
  }
  return '정규장';
}

/* =====================================================================
   TAB: CHART
   ===================================================================== */
/* v7.0.2: zoom / pan / period taps and resize are coalesced to one repaint per animation frame */
function scheduleChartRender() {
  if (S.chartRaf) return;
  S.chartRaf = RAF(() => { S.chartRaf = 0; markDirty('detail'); if (S.tab === 'detail') renderTab('detail'); });
}
function chartSlice() {
  const q = S.quote; if (!q || !q.candles) return null;
  const c = q.candles.d; if (!c || !c.bars || !c.bars.length) return null;
  return c;
}
function periodBars() { const p = PERIODS.find(x => x[0] === S.chart.period) || PERIODS[1]; return p[2]; }
function chartWindow(c) {
  const n = c.bars.length;
  const base = Math.min(n, periodBars());
  const shown = clamp(Math.round(base * S.chart.zoom), Math.min(n, 20), n);
  S.chart.pan = clamp(S.chart.pan, 0, Math.max(0, n - shown));
  const end = n - S.chart.pan;
  return { start: end - shown, end: end, shown: shown, n: n };
}
function pxAxis(v, cur) {
  if (v == null || !isFinite(v)) return '—';
  if (cur === 'KRW') return Math.round(v).toLocaleString('ko-KR');
  if (Math.abs(v) >= 10000) return Math.round(v).toLocaleString('en-US');
  return Number(v).toFixed(Math.abs(v) >= 1000 ? 0 : 2);
}
function buildChartSVG(A) {
  const c = chartSlice(); if (!c) return null;
  const cur = A.cur, w = chartWindow(c), start = w.start, end = w.end, shown = w.shown;
  const bars = c.bars, ind = c.ind || {};
  const T = S.chart;
  let lo = Infinity, hi = -Infinity;
  for (let i = start; i < end; i++) { hi = Math.max(hi, bars[i][2]); lo = Math.min(lo, bars[i][3]); }
  const expand = arr => { if (!arr) return; for (let i = start; i < end; i++) { const x = arr[i]; if (x != null && isFinite(x) && x > 0) { if (x < lo) lo = x; if (x > hi) hi = x; } } };
  if (T.ma) { expand(ind.ma5); expand(ind.ma20); expand(ind.ma60); expand(ind.ma100); }
  if (T.bb) { expand(ind.bbu); expand(ind.bbl); }
  if (T.kc) { expand(ind.kcu); expand(ind.kcl); }
  const levels = [
    { key: 'br', label: '돌파', value: A.lv.breakout, color: '#F5A524' },
    { key: 'tp', label: '익절', value: A.lv.takeProfit1 != null ? A.lv.takeProfit1 : A.lv.target1, color: '#F04452' },
    { key: 'now', label: '현재', value: A.v.price, color: '#F2F5FA' },
    { key: 'sup', label: '지지', value: A.lv.support != null ? A.lv.support : A.lv.firstBuy, color: '#3182F6' },
    { key: 'stop', label: '손절', value: A.lv.stop, color: '#3182F6' }
  ];
  if (T.ref) levels.forEach(L => { if (L.value == null || !isFinite(L.value) || L.value <= 0 || L.key === 'now') return; const rng = (hi - lo) || 1; if (L.value >= lo - rng * 0.35 && L.value <= hi + rng * 0.35) { lo = Math.min(lo, L.value); hi = Math.max(hi, L.value); } });
  if (!(lo > 0)) lo = Math.max(hi * 0.01, 0.0001);
  if (!(hi > lo)) hi = lo * 1.02;
  const pad = ((hi - lo) || 1) * 0.05; lo -= pad; hi += pad;
  if (!(lo > 0)) lo = hi * 0.001;
  const W = 360, plotL = 3, axisW = 46, plotR = W - axisW, plotW = plotR - plotL;
  const priceTop = 8, priceBot = 214, PH = priceBot - priceTop;
  const rsiTop = 236, rsiBot = 296, RH = rsiBot - rsiTop;
  const H = 322;
  const yOf = p => priceBot - (p - lo) / (hi - lo) * PH;
  const xOf = i => plotL + ((i - start) + 0.5) * (plotW / shown);
  const cw = Math.max(1, Math.min(9, (plotW / shown) * 0.66));
  const out = [];
  out.push(`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="캔들 차트">`);
  out.push(`<rect x="${plotL}" y="${priceTop}" width="${plotW}" height="${PH}" fill="#1B2330"/>`);
  out.push(`<rect x="${plotL}" y="${rsiTop}" width="${plotW}" height="${RH}" fill="#1B2330"/>`);
  const mid = (lo + hi) / 2;
  [[hi, priceTop], [mid, (priceTop + priceBot) / 2], [lo, priceBot]].forEach(pair => {
    out.push(`<line x1="${plotL}" y1="${pair[1].toFixed(1)}" x2="${plotR}" y2="${pair[1].toFixed(1)}" stroke="#2C3749" stroke-width="0.6" stroke-dasharray="2 3"/>`);
    out.push(`<text x="${plotR + 4}" y="${(pair[1] + 3).toFixed(1)}" font-size="9" fill="#9AA6B8" font-family="ui-monospace,Menlo,monospace">${pxAxis(pair[0], cur)}</text>`);
  });
  out.push(`<text x="${plotL}" y="${H - 4}" font-size="9" fill="#727E91" font-family="ui-monospace,Menlo,monospace">${bars[start][0]}</text>`);
  out.push(`<text x="${plotR}" y="${H - 4}" font-size="9" fill="#727E91" text-anchor="end" font-family="ui-monospace,Menlo,monospace">${bars[end - 1][0]}</text>`);
  if (T.bb && ind.bbu && ind.bbl) {
    const up = [], low = [];
    for (let i = start; i < end; i++) if (ind.bbu[i] != null && ind.bbl[i] != null) { up.push(xOf(i).toFixed(1) + ',' + yOf(ind.bbu[i]).toFixed(1)); low.push(xOf(i).toFixed(1) + ',' + yOf(ind.bbl[i]).toFixed(1)); }
    if (up.length > 1) {
      out.push(`<polygon points="${up.join(' ')} ${low.slice().reverse().join(' ')}" fill="rgba(154,166,184,0.08)" stroke="none"/>`);
      out.push(`<polyline points="${up.join(' ')}" fill="none" stroke="#9AA6B8" stroke-width="0.8" stroke-dasharray="2 2"/>`);
      out.push(`<polyline points="${low.join(' ')}" fill="none" stroke="#9AA6B8" stroke-width="0.8" stroke-dasharray="2 2"/>`);
    }
  }
  for (let i = start; i < end; i++) {
    const b = bars[i], up = b[4] >= b[1], col = up ? '#F04452' : '#3182F6', x = xOf(i);
    const yo = yOf(b[1]), yc = yOf(b[4]), top = Math.min(yo, yc), h = Math.max(1, Math.abs(yc - yo));
    if (cw >= 1.6) out.push(`<line x1="${x.toFixed(1)}" y1="${yOf(b[2]).toFixed(1)}" x2="${x.toFixed(1)}" y2="${yOf(b[3]).toFixed(1)}" stroke="${col}" stroke-width="0.9"/>`);
    out.push(`<rect x="${(x - cw / 2).toFixed(1)}" y="${top.toFixed(1)}" width="${cw.toFixed(1)}" height="${h.toFixed(1)}" fill="${col}" rx="0.4"/>`);
  }
  const drawLine = (arr, color, width, dash) => {
    if (!arr) return; let d = '', pen = false;
    for (let i = start; i < end; i++) { const val = arr[i]; if (val == null || !isFinite(val)) { pen = false; continue; } d += (pen ? 'L' : 'M') + xOf(i).toFixed(1) + ' ' + yOf(val).toFixed(1) + ' '; pen = true; }
    if (d) out.push(`<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}"${dash ? ` stroke-dasharray="${dash}"` : ''} stroke-linejoin="round"/>`);
  };
  if (T.ma) { drawLine(ind.ma5, '#F2F5FA', 1.0); drawLine(ind.ma20, '#F5A524', 1.1); drawLine(ind.ma60, '#9AA6B8', 1.0); drawLine(ind.ma100, '#727E91', 0.9, '3 3'); }
  if (T.kc && ind.kcu && ind.kcl) { drawLine(ind.kcu, '#F5A524', 0.9, '4 2'); drawLine(ind.kcl, '#F5A524', 0.9, '4 2'); }
  if (T.ref) {
    const labs = [];
    levels.forEach(L => {
      if (L.value == null || !isFinite(L.value)) return;
      let y = yOf(L.value); const edge = y < priceTop ? priceTop + 1 : y > priceBot ? priceBot - 1 : y;
      out.push(`<line x1="${plotL}" y1="${edge.toFixed(1)}" x2="${plotR}" y2="${edge.toFixed(1)}" stroke="${L.color}" stroke-width="${L.key === 'now' ? 0.9 : 0.8}" stroke-dasharray="${L.key === 'now' ? '2 2' : '4 3'}" opacity="0.9"/>`);
      labs.push({ edge: edge, text: L.label + ' ' + pxAxis(L.value, cur), color: L.color });
    });
    labs.sort((a, b) => a.edge - b.edge);
    let prev = -Infinity;
    labs.forEach(L => {
      let ly = Math.max(L.edge - 3, priceTop + 9); if (ly < prev + 10.5) ly = prev + 10.5; ly = Math.min(ly, priceBot + 3); prev = ly;
      out.push(`<text x="${plotL + 3}" y="${ly.toFixed(1)}" font-size="8" font-weight="700" fill="${L.color}" opacity="0.95">${L.text}</text>`);
    });
  }
  /* RSI pane */
  const yR = val => rsiBot - clamp(val, 0, 100) / 100 * RH;
  out.push(`<line x1="${plotL}" y1="${yR(70).toFixed(1)}" x2="${plotR}" y2="${yR(70).toFixed(1)}" stroke="#F04452" stroke-width="0.6" stroke-dasharray="3 3" opacity="0.6"/>`);
  out.push(`<line x1="${plotL}" y1="${yR(30).toFixed(1)}" x2="${plotR}" y2="${yR(30).toFixed(1)}" stroke="#3182F6" stroke-width="0.6" stroke-dasharray="3 3" opacity="0.6"/>`);
  out.push(`<text x="${plotR + 4}" y="${(rsiTop + 9).toFixed(1)}" font-size="8.5" fill="#9AA6B8">RSI 14</text>`);
  if (ind.rsi) {
    let d = '', pen = false;
    for (let i = start; i < end; i++) { const val = ind.rsi[i]; if (val == null || !isFinite(val)) { pen = false; continue; } d += (pen ? 'L' : 'M') + xOf(i).toFixed(1) + ' ' + yR(val).toFixed(1) + ' '; pen = true; }
    if (d) out.push(`<path d="${d}" fill="none" stroke="#F2F5FA" stroke-width="1.1" stroke-linejoin="round"/>`);
    const lastR = ind.rsi[ind.rsi.length - 1];
    if (lastR != null) out.push(`<text x="${plotR + 4}" y="${(yR(lastR) + 3).toFixed(1)}" font-size="9.5" font-weight="700" fill="#F2F5FA" font-family="ui-monospace,Menlo,monospace">${Number(lastR).toFixed(1)}</text>`);
  }
  out.push('</svg>');
  return { html: out.join(''), range: bars[start][0] + ' ~ ' + bars[end - 1][0], shown: shown };
}
function renderDetail() {
  const host = $('#pg-detail'); if (!host) return;
  const A = analyze(), q = A.q, sym = S.sym;
  const V = verdictFor(sym);
  const sigX = V.x;
  const name = (q && q.name) || (sigX && sigX.name) || catalogName(sym) || sym;
  const cur = (q && q.currency) || (sigX && sigX.market === 'US' ? 'USD' : 'KRW');
  const px = (q && q.quote && isNum(q.quote.price)) ? q.quote.price : (sigX && isNum(sigX.price) ? sigX.price : null);
  const chgPct = (q && q.quote && isNum(q.quote.changePct)) ? q.quote.changePct : null;
  const T = S.chart;
  const v = A.v, lv = A.lv;

  let html = '';
  /* ① 뒤로가기(좌측) + 종목명 + 현재가 */
  html += `<div class="d-top">
    <button type="button" class="d-back" data-act="detailBack" aria-label="뒤로 가기"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button>
    <div class="d-nm"><span class="dn">${esc(name)}</span><span class="dt">${esc((q && q.ticker) || sym)}</span></div>
    <div class="d-pxwrap"><span class="d-px num ${dirCls(chgPct)}">${px != null ? money(px, cur) : '—'}</span>${chgPct != null ? `<span class="d-chg num ${dirCls(chgPct)}">${arrow(chgPct)} ${pctS(chgPct, 2)}</span>` : ''}</div>
  </div>`;

  /* ② 결론 카드 — 홈 배지·히어로와 같은 verdictFor() 하나 (단일 판정) */
  html += `<div class="card vcard2 ${V.hasSignal ? 'sig' : 'wait'}" id="detailVerdict">
    <div class="vd-t">${esc(V.title)}</div>
    <div class="vd-r">${esc(V.reason)}</div>
  </div>`;

  /* ③ 3개 숫자 박스: 매수가 / 목표가 / 손절가 */
  const eTxt = V.hasSignal && V.entry != null ? money(V.entry, cur) : '—';
  const tTxt = V.hasSignal && V.target != null ? money(V.target, cur) : '—';
  const sTxt = V.hasSignal && V.stop != null ? money(V.stop, cur) : '—';
  const tpTxt = V.hasSignal && V.tpV != null ? pctS(V.tpV, 1) : '';
  const spTxt = V.hasSignal && V.spV != null ? pctS(V.spV, 1) : '';
  html += `<div class="num3" id="detailNums">
    <div class="n3"><span class="n3-k">매수가</span><span class="n3-v num">${eTxt}</span></div>
    <div class="n3"><span class="n3-k">목표가</span><span class="n3-v num ${tpTxt ? (V.tpV > 0 ? 'up' : 'down') : ''}">${tTxt}</span>${tpTxt ? `<span class="n3-p num ${V.tpV > 0 ? 'up' : 'down'}">${tpTxt}</span>` : ''}</div>
    <div class="n3"><span class="n3-k">손절가</span><span class="n3-v num sl">${sTxt}</span>${spTxt ? `<span class="n3-p num">${spTxt}</span>` : ''}</div>
  </div>`;

  /* ④ 캔들 차트 */
  html += `<div class="card chart-card" id="detailChart">
    <div class="tabs tstrip" style="margin-bottom:8px">${PERIODS.map(p => `<button type="button" class="tab ${T.period === p[0] ? 'on' : ''}" data-act="cPeriod" data-v="${p[0]}">${p[1]}</button>`).join('')}</div>`;
  const svg = buildChartSVG(A);
  if (svg) html += `<div class="chart-wrap">${svg.html}</div>`;
  else html += `<div class="chart-wrap"><div class="empty">${q ? '차트 데이터가 없어요' : '차트를 불러오는 중이에요'}</div></div>`;
  html += `</div>`;

  /* ⑤ 큰 버튼 2개 */
  html += `<div class="act2">
    <button type="button" class="btn primary act-big" data-act="addReal">실전투자에 담기</button>
    <button type="button" class="btn act-big" data-act="paperBuySheet" data-sym="${esc(sym)}">가상매수</button>
  </div>`;

  if (q) {
    const sc = A.score; const col = scoreColor(sc);
    const vixSt = vixState(v.vix); const fgV = fgScoreOf('KOSPI');
    const m = A.m, bk = q.breakout || {};
    let d = '';
    /* 차트 옵션 */
    d += `<div class="tabs tstrip" style="margin-bottom:6px">${[['ma', '이동평균'], ['bb', '볼린저'], ['kc', '켈트너'], ['ref', '기준선']].map(t => `<button type="button" class="tab ${T[t[0]] ? 'on' : ''}" data-act="cToggle" data-v="${t[0]}">${t[1]}</button>`).join('')}</div>`;
    d += `<div class="chart-ctl"><button type="button" class="btn sm no-grow" data-act="cPan" data-v="left" aria-label="과거로">◀</button><button type="button" class="btn sm" data-act="cZoom" data-v="in">＋ 확대</button><button type="button" class="btn sm" data-act="cZoom" data-v="out">－ 축소</button><button type="button" class="btn sm no-grow" data-act="cPan" data-v="right" aria-label="최근으로">▶</button></div>`;
    /* 참고 점수 */
    d += `<div class="sec-title" style="margin-top:14px">참고 점수</div>
      <div class="gauge-wrap"><div class="gauge-num num" style="color:${col}">${sc == null ? '—' : sc}<small>/100</small></div>
        <div style="flex:1;min-width:0"><div class="bar"><i style="width:${sc == null ? 0 : sc}%;background:${col}"></i></div></div></div>
      ${(A.axes || []).map(a => `<div class="axisrow"><span class="k">${esc(a.n)}</span><span class="bar"><i style="width:${a.score == null ? 0 : a.score}%;background:${col}"></i></span><span class="sc num">${a.score == null ? '—' : a.score}</span></div>`).join('')}
      <div class="hr"></div>
      <div class="grid2">
        <div class="stat"><div class="k">VIX</div><div class="v num">${fx(v.vix, 1)}</div><div class="s">시장 분위기 · ${esc(vixSt.l)}</div></div>
        <div class="stat"><div class="k">공포탐욕</div><div class="v num ${fgV == null ? '' : (fgV >= 56 ? 'up' : fgV <= 44 ? 'down' : 'flat')}">${fgV == null ? '—' : fx(fgV, 0)}</div><div class="s">코스피 · 0=공포 100=탐욕</div></div>
      </div>`;
    /* 3단 분할 참고 — 신호 없는 종목에만 (신호 종목은 위 3숫자 박스가 기준) */
    const pl = !V.hasSignal ? plan3(A) : null;
    if (pl) {
      const dPct = x => vsPct(x, v.price);
      d += `<div class="sec-title" style="margin-top:14px">3단 분할 참고 (초안전 급락줍기 기준)</div>
        <div class="plan">
          <div class="planrow"><span class="st">1차</span><span class="w">20%</span><span class="p num">${money(pl.p0, cur)}</span><span class="d num ${dirCls(dPct(pl.p0))}">${pctS(dPct(pl.p0), 1)}</span></div>
          <div class="planrow"><span class="st">2차</span><span class="w">30%</span><span class="p num">${money(pl.p2, cur)}</span><span class="d num ${dirCls(dPct(pl.p2))}">${pctS(dPct(pl.p2), 1)}</span></div>
          <div class="planrow"><span class="st">3차</span><span class="w">50%</span><span class="p num">${money(pl.p3, cur)}</span><span class="d num ${dirCls(dPct(pl.p3))}">${pctS(dPct(pl.p3), 1)}</span></div>
        </div>`;
    }
    /* 한눈에 보기 */
    const d100 = vsPct(v.sma100, v.price);
    const rsiCls = v.rsi == null ? '' : v.rsi <= 30 ? 'down' : v.rsi >= 70 ? 'up' : '';
    d += `<div class="sec-title" style="margin-top:14px">한눈에 보기</div>
      <div class="grid2">
        <div class="stat"><div class="k">과열·과매도 온도 RSI(14)</div><div class="v num ${rsiCls}">${fx(v.rsi, 1)}</div><div class="s">${v.rsi == null ? '—' : v.rsi <= 30 ? '과매도 구간' : v.rsi >= 70 ? '과열 구간' : '중립 구간'}</div></div>
        <div class="stat"><div class="k">100일 평균선 대비</div><div class="v num ${A.above100 === false ? 'down' : A.above100 === true ? 'up' : ''}">${pctS(d100, 1)}</div><div class="s">${A.above100 === true ? '100일선 위 (눌림 기준)' : A.above100 === false ? '100일선 아래 (패닉 기준)' : '미확인'}</div></div>
        <div class="stat"><div class="k">거래량 (20일 대비)</div><div class="v num">${m.volRatio == null ? '—' : fx(m.volRatio, 2) + '배'}</div><div class="s">${esc(m.volGradeLabel || '미확인')} · 1.5~3배가 적정</div></div>
        <div class="stat"><div class="k">하루 변동폭</div><div class="v num">${A.v.atrPct == null ? '—' : fx(A.v.atrPct, 1) + '%'}</div><div class="s">권장 비중 ${A.atrW == null ? '—' : fx(A.atrW, 1) + '%'} (손실 ${lossPct}% 기준)</div></div>
      </div>
      <div class="note" style="margin-top:10px">매수 조건 ${A.buyMet}/4 · ${esc(A.regime ? A.regime.label : '')} 국면 · 기준일 ${esc(q.asof)} · ${q.fromCache ? '기기 캐시' : (q.snapshot ? '번들 스냅샷' : (q.vendor === 'naver' ? '네이버 금융 직결' : 'Yahoo Finance'))}</div>`;
    /* 돌파·거래량 품질 */
    const wickTag = m.wickGrade === 'good' ? '우수' : m.wickGrade === 'warn' ? '주의' : (m.wickGradeLabel || '—');
    const volTag = m.volGradeLabel || '—';
    d += `<div class="sec-title" style="margin-top:14px">돌파·거래량 품질</div>
      <div class="grid2">
        <div class="stat"><div class="k">윗꼬리(위로 밀린 흔적)</div><div class="v num">${m.upperWickPct == null ? '—' : fx(m.upperWickPct, 0) + '%'}</div><div class="s ${m.wickGrade === 'warn' ? 'up' : ''}">${esc(wickTag)} · 20% 아래가 우수</div></div>
        <div class="stat"><div class="k">거래량 비율</div><div class="v num">${m.volRatio == null ? '—' : fx(m.volRatio, 2) + '배'}</div><div class="s">${esc(volTag)} · 1.5~3배 적정</div></div>
      </div>
      <div class="note" style="margin-top:10px">${bk.last ? `최근 20봉 돌파 ${bk.heldCount}회 안착 / ${bk.failCount}회 이탈 · 마지막 돌파 ${esc(bk.last.date)} (${bk.last.daysAgo === 0 ? '오늘' : bk.last.daysAgo + '봉 전'}) — ${bk.last.held ? '종가 안착' : '종가 이탈'}` : '최근 20봉 동안 20일 고점 돌파 없음'}</div>`;
    /* 급락 매수 조건 */
    const modeTxt = A.condMode === 'relaxed' ? '100일선 위 (완화 기준)' : '100일선 아래 (엄격 기준)';
    d += `<div class="sec-title" style="margin-top:14px">급락 매수 조건 — 4개 중 ${A.buyMet}개 충족 <span class="src">${modeTxt}</span></div>` +
      A.buyItems.map(it => { const cls = it.met === true ? 'met' : 'no'; const st = it.met === true ? '✓ 충족' : it.met === false ? '✗ 미충족' : '미확인'; return `<div class="condrow ${cls}"><span class="nm">${esc(it.name)}</span><span class="val num">${it.val == null ? '—' : fx(it.val, 1)}</span><span class="thr">≤ ${it.thr}</span><span class="st">${st}</span></div>`; }).join('');
    /* 상세 지표 */
    const w = A.weekly || {};
    d += `<details class="more" style="margin-top:12px"><summary>상세 지표 펼치기</summary>
      <div class="kvlist" style="margin-top:8px">
        <div class="kv"><span>추세 강도 ADX</span><b>${m.adx == null ? '—' : fx(m.adx, 1)} · ${esc(m.adxState || '')}</b></div>
        <div class="kv"><span>상승 힘 +DI / 하락 힘 −DI</span><b>${m.pdi == null ? '—' : fx(m.pdi, 1)} / ${m.mdi == null ? '—' : fx(m.mdi, 1)}</b></div>
        <div class="kv"><span>켈트너 라인</span><b>${money(m.keltnerLower, cur)} ~ ${money(m.keltnerUpper, cur)}</b></div>
        <div class="kv"><span>이틀 과매도 RSI(2)</span><b>${m.rsi2 == null ? '—' : fx(m.rsi2, 1)}</b></div>
        <div class="kv"><span>종가 위치 IBS</span><b>${m.ibs == null ? '—' : fx(m.ibs, 2)}</b></div>
        <div class="kv"><span>복합 과매도 CRSI</span><b>${m.crsi == null ? '—' : fx(m.crsi, 1)}</b></div>
        <div class="kv"><span>주봉 20주선</span><b>${w.above === false ? '아래' : w.above === true ? '위' : '—'} · ${money(w.ma20, cur)}</b></div>
        <div class="kv"><span>52주 고점 대비</span><b>${m.pos52w == null ? '—' : fx(m.pos52w, 0) + '%'}</b></div>
        <div class="kv"><span>200일선</span><b>${money(m.ma200, cur)}</b></div>
        <div class="kv"><span>하루 변동폭(14일)</span><b>${money(m.atr, cur)} (${m.atrPct == null ? '—' : fx(m.atrPct, 2) + '%'})</b></div>
        <div class="kv"><span>5일 / 20일 / 60일 수익률</span><b>${pctS(m.ret5, 1)} / ${pctS(m.ret20, 1)} / ${pctS(m.ret60, 1)}</b></div>
      </div></details>`;
    html += `<details class="more card ref-acc" id="detailMore"><summary>참고 지표 보기</summary>
      <div class="note" style="margin:8px 0 10px">아래는 참고용 지표예요. 오늘의 판단은 위 결론 카드를 따라요.</div>${d}</details>`;
  }
  host.innerHTML = html;
}
/* v8.1.0: 종목 상세 '가상매수' 큰 버튼 → 금액 시트 → 가상 매수 */
function openPaperBuySheet(sym) {
  sym = sym || S.sym; if (!sym) return;
  const q = S.quotes[sym] || (S.quote && S.quote.symbol === sym ? S.quote : null);
  const name = (q && q.name) || catalogName(sym) || sym;
  const price = q && q.quote && isNum(q.quote.price) ? q.quote.price : null;
  const p = S.paper;
  const defAmt = Math.min(Math.max(0, Math.floor(p.cash)), 1000000);
  openSheet(`<div class="head"><div class="t">${esc(name)} 가상매수</div><button type="button" class="x" data-act="closeSheet" aria-label="닫기">×</button></div>
    <input type="hidden" id="pbSym" value="${esc(sym)}">
    <div class="sub" style="margin-bottom:10px">현재가 ${price != null ? money(price, q.currency) : '—'} · 가상 현금 ${money(p.cash, 'KRW')}</div>
    <div class="field"><label for="pbAmt">매수 금액 (원)</label><input class="input num" id="pbAmt" type="number" inputmode="numeric" min="0" step="1000" value="${defAmt}"></div>
    <div class="row" style="margin-bottom:12px"><button type="button" class="btn sm" data-act="pbPct" data-v="25">25%</button><button type="button" class="btn sm" data-act="pbPct" data-v="50">50%</button><button type="button" class="btn sm" data-act="pbPct" data-v="100">전액</button></div>
    <button type="button" class="tbtn buy block" data-act="paperBuyConfirm">매수</button>
    <div class="note" style="margin-top:8px">가상 거래라 실제 돈이 들지 않아요.</div>`);
  const inp = $('#pbAmt');
  if (inp) inp.addEventListener('input', () => { try { inp.value = inp.value.replace(/[^0-9.]/g, ''); } catch (e) { } });
}
function paperBuyConfirm() {
  const sym = ($('#pbSym') || {}).value; const amt = parseFloat(($('#pbAmt') || {}).value);
  if (!sym) return;
  if (!isFinite(amt) || amt <= 0) { toast('금액을 입력해 주세요'); return; }
  S.paperSym = sym; lset('paperSymV81', sym);
  paperBuy(sym, amt); closeSheet();
}
/* =====================================================================
   TAB: REAL (실전투자 — 내 실제 보유의 매도·추매 타이밍)
   ===================================================================== */
function atr20Of(q) {
  const c = q && q.candles && q.candles.d;
  if (!c || !c.bars || c.bars.length < 21) return q && q.metrics ? q.metrics.atr : null;
  const b = c.bars, n = b.length;
  const tr = [];
  for (let i = n - 21; i < n; i++) {
    const hi = b[i][2], lo = b[i][3], pc = b[i - 1][4];
    tr.push(Math.max(hi - lo, Math.abs(hi - pc), Math.abs(lo - pc)));
  }
  let a = tr.slice(0, 20).reduce((x, y) => x + y, 0) / 20;
  a = (a * 19 + tr[20]) / 20;
  return a;
}
function prevHighOf(q) {
  const c = q && q.candles && q.candles.d;
  if (!c || !c.bars || c.bars.length < 2) return null;
  return c.bars[c.bars.length - 2][2];
}
function low20Of(q) {
  const c = q && q.candles && q.candles.d;
  if (!c || !c.bars || c.bars.length < 21) return null;
  const b = c.bars, n = b.length; let lo = Infinity;
  for (let i = n - 21; i < n - 1; i++) lo = Math.min(lo, b[i][3]);
  return lo;
}
function bizDaysSince(dateStr) {
  if (!dateStr) return null;
  const a = new Date(dateStr + 'T00:00:00'); const now = new Date();
  if (isNaN(a.getTime())) return null;
  let cnt = 0; const d = new Date(a.getTime());
  for (let k = 0; k < 800; k++) {
    d.setDate(d.getDate() + 1);
    if (d > now) break;
    const wd = d.getDay(); if (wd !== 0 && wd !== 6) cnt++;
  }
  return cnt;
}
function feeSideOf(cur, market) { return market === 'KR' || cur === 'KRW' ? FEE_SIDE.KR : FEE_SIDE.US; }

function evalHolding(h, q) {
  const out = { ok: false };
  if (!q) return out;
  const price = q.quote && q.quote.price, cur = q.currency || 'USD', mkt = q.market || 'US';
  const atr = atr20Of(q), prevHigh = prevHighOf(q), low20 = low20Of(q);
  if (!isNum(price) || !isNum(h.avg) || !isNum(h.qty)) return out;
  const avg = Number(h.avg), qty = Number(h.qty), preset = PRESETS[h.preset] ? h.preset : 'v6r';
  const feeSide = feeSideOf(cur, mkt);
  const heldDays = bizDaysSince(h.buyDate);
  let target = null, stop = null, addPrice = null, addQty = null, hold = PRESETS[preset].hold || null, note = '';
  const stage = clamp(parseInt(h.stage || 1, 10), 1, 3);
  if (preset === 'v6r') {
    if (atr != null && atr > 0) {
      const baseTgt = stage === 1 ? avg : avg;
      target = baseTgt + 0.5 * atr;
      stop = Math.max(avg - 2.5 * atr, avg * 0.90);
      if (stage === 1) addPrice = avg - 1.0 * atr;        // 2차 (-1 ATR from 1st entry)
      else if (stage === 2) addPrice = avg - 1.4 * atr;   // 3차 (avg ≈ P0 − 0.6ATR)
      if (addPrice != null) {
        const siz = stage === 1 ? qty / 0.2 : qty / 0.5;
        const wAdd = stage === 1 ? 0.3 : 0.5;
        addQty = Math.floor(wAdd * siz / addPrice);
        if (addQty <= 0) addQty = null;
      }
      note = '초안전 급락줍기 3단 · ' + (stage === 1 ? '1차 20% 보유' : stage === 2 ? '2차 50% 보유' : '3차 100% 완료');
    }
  } else if (preset === 'donchian') {
    stop = low20; target = null; hold = null;
    note = '신고가 추세 따라가기 · 20일 저점을 깨면 청산';
  } else {
    const tp = isNum(h.targetPct) ? Number(h.targetPct) : 7, sp2 = isNum(h.stopPct) ? Number(h.stopPct) : 7;
    target = avg * (1 + tp / 100); stop = avg * (1 - sp2 / 100);
    note = '직접 설정 · 익절 +' + tp + '% / 손절 −' + sp2 + '%';
  }
  const cost = avg * qty, evalV = price * qty;
  const pnl = (price - avg) * qty, pnlPct = (price / avg - 1) * 100;
  const netPnl = qty * (price * (1 - feeSide) - avg * (1 + feeSide));
  let sig;
  if (stop != null && price <= stop) sig = { key: 'stop', badge: '손절 기준선 도달', emoji: '🔴', msg: '손절 기준선 이탈 · 리스크 관리 점검', sub: '손절선 ' + money(stop, cur) + ' (현재가보다 ' + fx((stop / price - 1) * 100, 1) + '% 위)' };
  else if (target != null && price >= target) sig = { key: 'sell', badge: '목표가 도달 — 다 팔기', emoji: '🟢', msg: '목표가에 닿았어요. 전량 매도 기준 (수익 ' + money((target - avg) * qty, cur) + ' 예상)', sub: '목표가 ' + money(target, cur) + ' · 수수료 반영 약 ' + money(netPnl, cur) };
  else if (addPrice != null && price <= addPrice) sig = { key: 'add', badge: '추가로 살 타이밍 (' + (stage === 1 ? '2차' : '3차') + ')', emoji: '🔵', msg: money(addPrice, cur) + ' 부근 · ' + (addQty ? '약 ' + addQty.toLocaleString('ko-KR') + '주 (' + money(addQty * addPrice, cur) + ') 더 사는 구간' : '더 사는 구간 도달'), sub: '추가매수 기준 −' + fx((1 - addPrice / price) * 100, 1) + '% 아래' };
  else if (hold != null && heldDays != null && heldDays >= hold) sig = { key: 'time', badge: '갖고 있던 기한 도달', emoji: '🟠', msg: '기한이 다 됐어요 — 팔지 더 버틸지 점검', sub: '보유 ' + heldDays + '거래일 (기준 ' + hold + '일)' };
  else sig = { key: 'keep', badge: '갖고 있을 구간', emoji: '⚪', msg: target != null ? '목표가까지 ' + fx((target / price - 1) * 100, 1) + '% · 손절가까지 ' + fx((1 - stop / price) * 100, 1) + '%' : '추세 유지 중', sub: hold != null && heldDays != null ? '보유 ' + heldDays + '거래일 / 기준 ' + hold + '일' : (heldDays != null ? '보유 ' + heldDays + '거래일' : '') };
  const posPct = (target != null && stop != null && target > stop) ? clamp((price - stop) / (target - stop) * 100, 0, 100) : null;
  return { ok: true, price: price, cur: cur, mkt: mkt, atr: atr, prevHigh: prevHigh, low20: low20, target: target, stop: stop, addPrice: addPrice, addQty: addQty,
    hold: hold, stage: stage, heldDays: heldDays, cost: cost, evalV: evalV, pnl: pnl, pnlPct: pnlPct, netPnl: netPnl, feeSide: feeSide, sig: sig, posPct: posPct, note: note, preset: preset };
}

function renderReal() {
  const host = $('#investBody'); if (!host) return;
  const list = S.real || [];
  let html = '';
  html += `<div class="card tight"><div class="sub">실제로 가진 종목을 넣으면 지금 팔지·더 살지 알려드려요.</div>
    <button type="button" class="btn primary block" style="margin-top:12px" data-act="holdAdd">＋ 종목 추가하기</button></div>`;

  if (!list.length) {
    html += `<div class="card"><div class="empty"><div class="t">아직 등록한 종목이 없어요</div>실제로 보유 중인 종목을 등록하면<br>지금 팔아야 할지, 더 사야 할지 알려드려요.<div class="note" style="margin-top:10px">기록은 이 기기에만 저장돼요. 어디에도 전송되지 않아요.</div></div></div>`;
  } else {
    list.forEach(h => {
      const q = S.quotes[h.sym];
      const head = `<div class="top"><div><div class="nm">${esc(h.name || catalogName(h.sym))}</div><div class="tk">${esc(h.sym)} · 평단 ${money(h.avg, q ? q.currency : (h.cur || 'KRW'))} × ${Number(h.qty).toLocaleString('ko-KR')}주</div></div>`;
      if (!q) {
        html += `<div class="hold">${head}<div style="margin-left:auto" class="sub">시세 불러오는 중…</div></div></div>`;
        return;
      }
      const e = evalHolding(h, q);
      if (!e.ok) { html += `<div class="hold">${head}</div><div class="note">시세를 계산하지 못했어요</div></div>`; return; }
      const cur = e.cur, cl = dirCls(e.pnl);
      html += `<div class="hold">
        ${head}<div class="pnl"><div class="a num ${cl}">${arrow(e.pnl)} ${signed(e.pnl, cur === 'KRW' ? 0 : 2)}</div><div class="b num ${cl}">${pctS(e.pnlPct, 2)}</div></div></div>
        <div class="badge ${e.sig.key}"><i></i>${esc(e.sig.badge)}</div>
        <div class="msg">${esc(e.sig.msg)}</div>
        ${e.sig.sub ? `<div class="submsg">${esc(e.sig.sub)}</div>` : ''}
        ${e.posPct != null ? `<div class="distbar"><div class="bar ${e.posPct >= 85 ? 'up' : e.posPct <= 15 ? 'down' : ''}"><i style="width:${e.posPct.toFixed(0)}%"></i></div><div class="distrow"><span>손절 ${money(e.stop, cur)}</span><span>${e.posPct.toFixed(0)}%</span><span>익절 ${money(e.target, cur)}</span></div></div>` : ''}
        <div class="grid2" style="margin-top:12px">
          <div class="stat"><div class="k">현재가</div><div class="v num">${money(e.price, cur)}</div><div class="s">20일 변동폭 ${e.atr == null ? '—' : fx(e.atr, cur === 'KRW' ? 0 : 2)}</div></div>
          <div class="stat"><div class="k">평가금액</div><div class="v num">${money(e.evalV, cur)}</div><div class="s">${e.heldDays == null ? '매수일 미입력' : '보유 ' + e.heldDays + '거래일'}</div></div>
          <div class="stat"><div class="k">목표가 (여기 오면 팔기)</div><div class="v num up">${money(e.target, cur)}</div><div class="s">${e.target == null ? '추세를 따라가요 (목표 없음)' : '현재가 대비 ' + pctS(vsPct(e.target, e.price), 1)}</div></div>
          <div class="stat"><div class="k">손절가 (여기서 팔기)</div><div class="v num down">${money(e.stop, cur)}</div><div class="s">${e.stop == null ? '—' : '현재가 대비 ' + pctS(vsPct(e.stop, e.price), 1)}</div></div>
          ${e.addPrice != null ? `<div class="stat"><div class="k">다음 추가매수 (${e.stage === 1 ? '2차 30%' : '3차 50%'})</div><div class="v num">${money(e.addPrice, cur)}</div><div class="s">${e.addQty ? '약 ' + e.addQty.toLocaleString('ko-KR') + '주' : '수량 계산 불가'} · 현재가 대비 ${pctS(vsPct(e.addPrice, e.price), 1)}</div></div>` : ''}
          <div class="stat"><div class="k">수수료 반영 예상 손익 ${gb('fee')}</div><div class="v num ${dirCls(e.netPnl)}">${arrow(e.netPnl)} ${signed(e.netPnl, cur === 'KRW' ? 0 : 2)}</div><div class="s">지금 다 팔면 · 전일고가 ${money(e.prevHigh, cur)}</div></div>
        </div>
        <div class="note" style="margin-top:8px">${esc(e.note)}${e.hold != null ? ' · 최대 보유 ' + e.hold + '거래일' : ''}</div>
        <div class="acts"><button type="button" class="btn sm" data-act="holdEdit" data-id="${esc(h.id)}">수정</button><button type="button" class="btn sm" data-act="holdSell" data-id="${esc(h.id)}">일부매도</button><button type="button" class="btn sm ghost down" data-act="holdDel" data-id="${esc(h.id)}">전량삭제</button></div>
      </div>`;
    });
  }

  /* 피클 알림 연결 */
  if (IS_APK) {
    html += `<div class="card tight"><div class="sec-title">알림 받기</div><div class="sub">APK 단독 실행 중에는 피클에게 알림을 보낼 수 없어요. 보유 목록을 복사해 두고, 필요할 때 피클 채팅에 붙여넣어 확인을 부탁하세요.</div>
      <button type="button" class="btn sm block" style="margin-top:10px" data-act="copyHoldings">보유 목록 복사</button></div>`;
  } else {
    html += `<div class="card tight"><div class="sec-title">피클에게 알림 부탁하기</div><div class="sub">등록한 보유 종목을 피클이 매일 확인해서 매도·추가매수 타이밍을 알려드려요.</div>
      <a class="btn primary block" style="margin-top:10px" href="prompt:실제 보유 탭에 넣은 종목들 매일 확인해서 매도·추가매수 타이밍 알려 줘">피클에게 매도·추매 알림 부탁하기</a></div>`;
  }
  html += `<div class="note" style="padding:4px 4px 10px">기준: 최근 20일 변동폭(ATR20) · 어제 최고가 · 초안전 급락줍기 3단 분할 규칙(목표가 = 평균 매수가 +0.5×변동폭, 손절가 = 평균 매수가 −2.5×변동폭 또는 −10%, 추가매수 −1·−2×변동폭, 최대 20거래일). 투자 판단과 책임은 본인에게 있습니다.</div>`;
  host.innerHTML = html;
}

function holdFormHtml(h) {
  const isEdit = !!h;
  const cur = S.quote && S.quote.symbol ? S.quote : null;
  const sym = h ? h.sym : (S.sym || DEFAULT_SYM);
  const name = h ? (h.name || catalogName(h.sym)) : (cur ? cur.name : sym);
  const f = {
    avg: h ? h.avg : '', qty: h ? h.qty : '', buyDate: h ? (h.buyDate || '') : new Date().toISOString().slice(0, 10),
    stage: h ? String(h.stage || 1) : '1', preset: h ? (h.preset || 'v6r') : 'v6r',
    targetPct: h && h.targetPct != null ? h.targetPct : 7, stopPct: h && h.stopPct != null ? h.stopPct : 7
  };
  const today = new Date().toISOString().slice(0, 10);
  return `<div class="head"><div class="t">${isEdit ? '보유 종목 수정' : '실제 보유 종목 추가'}</div><button type="button" class="x" data-act="closeSheet" aria-label="닫기">×</button></div>
    <input type="hidden" id="hfId" value="${isEdit ? esc(h.id) : ''}"><input type="hidden" id="hfSym" value="${esc(sym)}">
    <div class="field"><label for="hfSymQ">종목</label>
      <input class="input" id="hfSymQ" type="search" autocomplete="off" placeholder="현재 조회 종목 또는 종목명 검색" value="${esc(name + ' (' + sym + ')')}">
      <div id="hfSug"></div></div>
    <div class="inline2">
      <div class="field"><label for="hfAvg">평단가</label><input class="input num" id="hfAvg" type="number" inputmode="decimal" step="any" min="0" placeholder="예: 72000" value="${esc(f.avg)}"></div>
      <div class="field"><label for="hfQty">보유 수량(주)</label><input class="input num" id="hfQty" type="number" inputmode="decimal" step="any" min="0" placeholder="예: 10" value="${esc(f.qty)}"></div>
    </div>
    <div class="inline2">
      <div class="field"><label for="hfDate">매수일</label><input class="input num" id="hfDate" type="date" value="${esc(f.buyDate)}" max="${today}"></div>
      <div class="field"><label for="hfStage">현재 분할 차수</label><select class="input" id="hfStage">
        <option value="1" ${f.stage === '1' ? 'selected' : ''}>1차 (20%)</option><option value="2" ${f.stage === '2' ? 'selected' : ''}>2차 (50%)</option><option value="3" ${f.stage === '3' ? 'selected' : ''}>3차 (100%)</option></select></div>
    </div>
    <div class="field"><label for="hfPreset">전략 프리셋</label><select class="input" id="hfPreset">
      <option value="v6r" ${f.preset === 'v6r' ? 'selected' : ''}>초안전 급락줍기 3단 (고승률 기본)</option>
      <option value="donchian" ${f.preset === 'donchian' ? 'selected' : ''}>신고가 추세 따라가기 (크게 먹는 추세형)</option>
      <option value="custom" ${f.preset === 'custom' ? 'selected' : ''}>직접 설정</option></select></div>
    <div class="inline2 ${f.preset === 'custom' ? '' : 'hide'}" id="hfCustom">
      <div class="field"><label for="hfTp">목표 수익률 (%)</label><input class="input num" id="hfTp" type="number" inputmode="decimal" step="0.1" value="${esc(f.targetPct)}"></div>
      <div class="field"><label for="hfSp">손절 손실률 (%)</label><input class="input num" id="hfSp" type="number" inputmode="decimal" step="0.1" value="${esc(f.stopPct)}"></div>
    </div>
    <button type="button" class="btn primary block" data-act="holdSave">${isEdit ? '수정 저장' : '보유 종목 등록'}</button>
    <div class="note" style="margin-top:10px">평단가는 수수료를 뺀 내 체결 평균가, 차수는 초안전 급락줍기 3단 분할(1차 20% → 2차 30% → 3차 50%) 기준이에요. 입력값은 이 기기에만 저장됩니다.</div>`;
}
function openHoldForm(h) {
  S.form = { type: 'hold', id: h ? h.id : null };
  openSheet(holdFormHtml(h));
  const symQ = $('#hfSymQ'), sug = $('#hfSug'), preset = $('#hfPreset'), custom = $('#hfCustom');
  if (symQ) {
    symQ.addEventListener('input', () => {
      const list = localSearch(symQ.value.replace(/\(.*\)/, '')).slice(0, 6);
      if (sug) sug.innerHTML = list.map(c => `<button type="button" class="sug-item" data-act="hfPick" data-sym="${esc(c.symbol)}" data-name="${esc(c.name)}"><span class="n">${esc(c.name)}</span><span class="c">${esc(c.symbol)}</span></button>`).join('');
      $('#hfSym').value = '';
    });
  }
  if (preset) preset.addEventListener('change', () => { if (custom) custom.classList.toggle('hide', preset.value !== 'custom'); });
}
function saveHoldForm() {
  const id = ($('#hfId') || {}).value || '';
  const sym = ($('#hfSym') || {}).value || '';
  const name = ($('#hfSymQ') || {}).value || '';
  const avg = parseFloat(($('#hfAvg') || {}).value);
  const qty = parseFloat(($('#hfQty') || {}).value);
  if (!sym) { toast('종목을 검색해서 선택해 주세요'); return; }
  if (!isFinite(avg) || avg <= 0) { toast('평단가를 입력해 주세요'); return; }
  if (!isFinite(qty) || qty <= 0) { toast('보유 수량을 입력해 주세요'); return; }
  const rec = {
    id: id || ('h' + Date.now().toString(36) + Math.floor(Math.random() * 1000)),
    sym: sym, name: (name || '').replace(/\s*\(.*\)$/, '') || catalogName(sym),
    avg: avg, qty: qty, buyDate: ($('#hfDate') || {}).value || '', stage: parseInt(($('#hfStage') || {}).value || '1', 10),
    preset: ($('#hfPreset') || {}).value || 'v6r',
    targetPct: parseFloat(($('#hfTp') || {}).value), stopPct: parseFloat(($('#hfSp') || {}).value),
    updatedAt: new Date().toISOString()
  };
  if (id) { S.real = S.real.map(x => x.id === id ? rec : x); toast('보유 종목을 수정했어요'); }
  else { S.real = S.real.concat([rec]); toast('보유 종목을 등록했어요'); }
  saveReal(); closeSheet();
  if (S.tab === 'detail') { S.invSeg = 'real'; goTab('invest'); } else render();
  ensureQuote(rec.sym).then(() => { markDirty('invest'); scheduleRender(); });
}
function holdSellSheet(id) {
  const h = S.real.find(x => x.id === id); if (!h) return;
  const q = S.quotes[h.sym]; const cur = q ? q.currency : 'KRW';
  openSheet(`<div class="head"><div class="t">일부매도 기록</div><button type="button" class="x" data-act="closeSheet" aria-label="닫기">×</button></div>
    <div class="sub" style="margin-bottom:12px">${esc(h.name || catalogName(h.sym))} · 보유 ${Number(h.qty).toLocaleString('ko-KR')}주 · 평단 ${money(h.avg, cur)}</div>
    <input type="hidden" id="hsId" value="${esc(h.id)}">
    <div class="field"><label for="hsQty">매도한 수량(주)</label><input class="input num" id="hsQty" type="number" inputmode="decimal" step="any" min="0" max="${h.qty}" placeholder="예: ${Math.max(1, Math.floor(h.qty / 2))}" value=""></div>
    <div class="row" style="margin-bottom:12px"><button type="button" class="btn sm" data-act="hsHalf">절반</button><button type="button" class="btn sm" data-act="hsAll">전량</button></div>
    <button type="button" class="btn primary block" data-act="holdSellSave">매도 기록하기</button>`);
}
function holdSellSave() {
  const id = ($('#hsId') || {}).value; const h = S.real.find(x => x.id === id); if (!h) return;
  const n = parseFloat(($('#hsQty') || {}).value);
  if (!isFinite(n) || n <= 0) { toast('수량을 입력해 주세요'); return; }
  if (n >= h.qty) { S.real = S.real.filter(x => x.id !== id); toast('전량 매도로 정리했어요'); }
  else { h.qty = h.qty - n; h.updatedAt = new Date().toISOString(); toast('일부 매도를 기록했어요'); }
  saveReal(); closeSheet(); render();
}

/* =====================================================================
   TAB: PAPER (가상투자 — 1,000만 원 모의투자)
   ===================================================================== */
function normalizePaper(p) {
  const base = { cash: 10000000, start: 10000000, pos: {}, trades: [], feeOn: true, createdAt: Date.now() };
  if (!p || typeof p !== 'object') return base;
  return { cash: isNum(p.cash) ? Number(p.cash) : base.cash, start: isNum(p.start) ? Number(p.start) : base.start, pos: (p.pos && typeof p.pos === 'object') ? p.pos : {}, trades: Array.isArray(p.trades) ? p.trades : [], feeOn: p.feeOn !== false, createdAt: p.createdAt || Date.now() };
}
function fxRate() {
  const k = S.market && S.market.macro && S.market.macro.krw;
  return (k && isNum(k.value) && k.value > 0) ? Number(k.value) : 1450;
}
function toKrw(v, cur) { return cur === 'KRW' ? Number(v) : Number(v) * fxRate(); }
function roundQty(qty, market) { if (market === 'KR') return Math.floor(qty); if (market === 'CRYPTO') return Math.floor(qty * 1e6) / 1e6; return Math.floor(qty * 1e4) / 1e4; }
function fmtQty(qty) { return Number(qty).toLocaleString('ko-KR', { maximumFractionDigits: 4 }); }
function paperTotals() {
  const p = S.paper; let evalKrw = 0, costKrw = 0;
  Object.keys(p.pos).forEach(sym => {
    const ps = p.pos[sym]; const q = S.quotes[sym];
    const px = q && q.quote && isNum(q.quote.price) ? q.quote.price : ps.avg;
    evalKrw += toKrw(ps.qty * px, ps.cur); costKrw += ps.costKrw;
  });
  const total = p.cash + evalKrw;
  const pnl = total - p.start;
  const sells = p.trades.filter(t => t.side === 'sell');
  const wins = sells.filter(t => t.realizedKrw > 0).length;
  const winRate = sells.length ? Math.round(wins / sells.length * 1000) / 10 : null;
  const realized = sells.reduce((a, t) => a + t.realizedKrw, 0);
  return { total: total, evalKrw: evalKrw, costKrw: costKrw, pnl: pnl, pnlPct: p.start ? pnl / p.start * 100 : 0, sells: sells.length, wins: wins, winRate: winRate, realized: realized, unreal: evalKrw - costKrw };
}
function paperBuy(sym, krwAmount) {
  const q = S.quotes[sym] || (S.quote && S.quote.symbol === sym ? S.quote : null);
  if (!q) { toast('시세를 불러오는 중이에요'); return; }
  const p = S.paper, price = q.quote.price, cur = q.currency, mkt = q.market;
  const fxr = fxRate();
  let nativeBudget = cur === 'KRW' ? krwAmount : krwAmount / fxr;
  const feeSide = p.feeOn ? feeSideOf(cur, mkt) : 0;
  const unit = price * (1 + feeSide);
  let qty = nativeBudget / unit;
  qty = roundQty(qty, mkt);
  if (!(qty > 0)) { toast('금액이 너무 작아요'); return; }
  const costNative = qty * price, feeNative = costNative * feeSide, totalKrw = toKrw(costNative + feeNative, cur);
  if (totalKrw > p.cash + 0.5) { toast('현금이 부족해요 (필요 ' + money(totalKrw, 'KRW') + ')'); return; }
  p.cash -= totalKrw;
  const old = p.pos[sym];
  if (old) {
    const nq = old.qty + qty;
    old.avg = (old.qty * old.avg + qty * price) / nq;
    old.qty = nq; old.costKrw += totalKrw;
  } else {
    p.pos[sym] = { sym: sym, name: q.name, cur: cur, market: mkt, qty: qty, avg: price, costKrw: totalKrw, openedAt: Date.now() };
  }
  p.trades.unshift({ ts: Date.now(), sym: sym, name: q.name, side: 'buy', qty: qty, price: price, cur: cur, krw: totalKrw, fee: toKrw(feeNative, cur), realizedKrw: null, realizedPct: null });
  savePaper(); toast(q.name + ' ' + fmtQty(qty) + '주 가상 매수'); render();
}
function paperSell(sym, qty, ratio) {
  const p = S.paper, ps = p.pos[sym]; if (!ps) { toast('이 종목은 보유 중이 아니에요 · 먼저 매수하세요'); return; }
  const q = S.quotes[sym]; const price = q && q.quote && isNum(q.quote.price) ? q.quote.price : ps.avg;
  const cur = ps.cur, mkt = ps.market;
  if (ratio != null) qty = mkt === 'KR' ? Math.floor(ps.qty * ratio) : Math.floor(ps.qty * ratio * 1e4) / 1e4;
  if (ratio === 1) qty = ps.qty;
  if (!(qty > 0) || qty > ps.qty + 1e-9) { toast('수량을 확인해 주세요'); return; }
  const feeSide = p.feeOn ? feeSideOf(cur, mkt) : 0;
  const gross = qty * price, fee = gross * feeSide, proceedsKrw = toKrw(gross - fee, cur);
  const costPortion = ps.costKrw * (qty / ps.qty);
  const realizedKrw = proceedsKrw - costPortion;
  const realizedPct = costPortion ? realizedKrw / costPortion * 100 : 0;
  p.cash += proceedsKrw;
  if (qty >= ps.qty - 1e-9) delete p.pos[sym]; else { ps.qty -= qty; ps.costKrw -= costPortion; }
  p.trades.unshift({ ts: Date.now(), sym: sym, name: ps.name, side: 'sell', qty: qty, price: price, cur: cur, krw: proceedsKrw, fee: toKrw(fee, cur), realizedKrw: realizedKrw, realizedPct: realizedPct });
  savePaper(); toast(ps.name + ' ' + fmtQty(qty) + '주 가상 매도 · ' + (realizedKrw >= 0 ? '+' : '−') + Math.round(Math.abs(realizedKrw)).toLocaleString('ko-KR') + '원'); render();
}
function paperSymOf() { return S.paperSym || DEFAULT_SYM; }
function paperQuoteOf(sym) { return S.quotes[sym] || (S.quote && S.quote.symbol === sym ? S.quote : null); }
function paperEnsureQuote(sym) {
  if (!sym) return;
  const cur = S.quotes[sym];
  if (cur && !cur.snapshot && !cur.fromCache) return;
  if (S.liveTried[sym] || S.realLoading[sym]) return;
  ensureQuote(sym).then(q => {
    const now = S.quotes[sym];
    if (q && now && !now.snapshot && !now.fromCache) { markDirty('invest'); scheduleRender(); }
  });
}
function paperSearchResults() {
  const out = [], seen = {};
  localSearch(S.paperSearch.q).forEach(it => { const k = String(it.symbol).toUpperCase(); if (!seen[k]) { seen[k] = 1; out.push(it); } });
  (S.paperSearch.res || []).forEach(it => { const k = String(it.symbol || '').toUpperCase(); if (k && !seen[k]) { seen[k] = 1; out.push(it); } });
  return out.slice(0, 10);
}
function renderPaperSug() {
  const box = $('#paperSug'); if (!box) return;
  const qq = String(S.paperSearch.q || '').trim();
  if (!qq) { box.innerHTML = ''; return; }
  const list = paperSearchResults();
  let html = list.map(it => `<button type="button" class="sug-item" data-act="paperPick" data-sym="${esc(it.symbol)}"><span class="n">${esc(it.name)}</span>${it.market ? `<span class="mkt">${esc(it.market)}</span>` : ''}<span class="c">${esc(it.ticker || it.symbol)}</span></button>`).join('');
  if (!list.length && !S.paperSearch.busy) {
    const direct = /^\d{6}$/.test(qq) || /^[A-Za-z][A-Za-z0-9.\-]{0,11}$/.test(qq);
    if (direct) html += `<button type="button" class="sug-item" data-act="paperPick" data-sym="${esc(qq)}"><span class="n">“${esc(qq)}” 직접 조회</span><span class="c">→</span></button>`;
    else html += '<div class="sug-empty">검색 결과가 없어요. 종목명이나 코드를 확인해 주세요.</div>';
  }
  if (S.paperSearch.busy) html += '<div class="sug-empty">검색 중…</div>';
  box.innerHTML = html;
}
function onPaperSearchInput(e) {
  const v = e && e.target ? e.target.value : '';
  S.paperSearch.q = v; S.paperSearch.res = [];
  const qq = String(v || '').trim();
  if (S.paperSearch.timer) clearTimeout(S.paperSearch.timer);
  if (qq) {
    S.paperSearch.busy = true;
    const seq = ++S.paperSearch.seq;
    S.paperSearch.timer = setTimeout(() => {
      apiGet('api/search?q=' + encodeURIComponent(qq)).then(r => {
        if (seq !== S.paperSearch.seq) return;
        S.paperSearch.res = (r.ok && r.json && r.json.ok && r.json.results) ? r.json.results : [];
        S.paperSearch.busy = false;
        renderPaperSug();
      }, () => { if (seq === S.paperSearch.seq) { S.paperSearch.busy = false; renderPaperSug(); } });
    }, SEARCH_DEBOUNCE);
  } else { S.paperSearch.busy = false; S.paperSearch.seq++; }
  renderPaperSug();
}
function paperPick(sym) {
  if (!sym) return;
  S.paperSym = sym; lset('paperSymV81', sym);
  S.paperSearch = { q: '', res: [], busy: false, seq: 0, timer: null };
  paperEnsureQuote(sym);
  markDirty('invest');
  if (S.tab === 'invest') renderTab('invest');
}
function renderPaper() {
  const host = $('#investBody'); if (!host) return;
  const p = S.paper;
  const tot = paperTotals();
  const selSym = paperSymOf();
  const q = paperQuoteOf(selSym);
  const cur = q ? q.currency : 'KRW';
  let html = '';
  /* summary */
  html += `<div class="card">
    <div class="sec-title">총 자산 (가상) <span class="sp"></span><span class="src">초기 ${money(p.start, 'KRW')}</span></div>
    <div class="big-num num">${money(tot.total, 'KRW')}</div>
    <div class="chg num ${dirCls(tot.pnl)}">${arrow(tot.pnl)} ${signed(tot.pnl, 0)}원 (${pctS(tot.pnlPct, 2)})</div>
    <div class="grid2" style="margin-top:14px">
      <div class="stat"><div class="k">보유 평가손익</div><div class="v num ${dirCls(tot.unreal)}">${arrow(tot.unreal)} ${signed(tot.unreal, 0)}원</div></div>
      <div class="stat"><div class="k">누적 실현손익</div><div class="v num ${dirCls(tot.realized)}">${arrow(tot.realized)} ${signed(tot.realized, 0)}원</div></div>
      <div class="stat"><div class="k">가상 승률</div><div class="v num">${tot.winRate == null ? '—' : fx(tot.winRate, 1) + '%'}</div><div class="s">${tot.sells}번 매도 중 ${tot.wins}번 이익</div></div>
      <div class="stat"><div class="k">남은 현금</div><div class="v num">${money(p.cash, 'KRW')}</div></div>
    </div>
  </div>`;

  /* ① 종목 검색 — 가상 탭만의 독립 선택 (차트에서 본 종목에 종속되지 않는다) */
  html += `<div class="card psearch-card">
    <div class="sec-title"><span>가상투자 종목 검색</span><span class="sp"></span><span class="src nw">차트와 따로 움직여요</span></div>
    <div class="psearch"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>
      <input class="input pinput" id="paperSearch" type="search" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="종목명·코드 검색" aria-label="가상투자 종목 검색 (예: 삼성, 현대차, 035720)" value="${esc(S.paperSearch.q || '')}"></div>
    <div id="paperSug"></div>
  </div>`;

  /* ② 선택 종목 주문창 — 매수(빨강) / 매도(파랑) 큰 글씨 버튼 */
  if (!q) {
    html += `<div class="card order-card" id="paperOrder"><div class="ord-nm">${esc(catalogName(selSym) || selSym)}</div><div class="sub">시세를 불러오는 중이에요…</div></div>`;
  } else {
    const price = q.quote.price;
    const chgPct = q.quote.changePct;
    const held = p.pos[selSym];
    html += `<div class="card order-card" id="paperOrder">
      <div class="ord-head">
        <div class="ord-l"><div class="ord-nm">${esc(q.name)}</div><div class="ord-tk">${esc(q.ticker || selSym)}</div></div>
        <div class="ord-r"><div class="ord-px num ${dirCls(chgPct)}">${money(price, cur)}</div><div class="ord-chg num ${dirCls(chgPct)}">${chgPct != null ? arrow(chgPct) + ' ' + pctS(chgPct, 2) : ''}</div></div>
      </div>
      <div class="field" style="margin:12px 0 6px"><label for="paperAmt">매수 금액 (원)</label>
        <input class="input num" id="paperAmt" type="number" inputmode="numeric" min="0" step="1000" placeholder="금액을 입력하거나 비율을 누르세요" value=""></div>
      <div class="qtyrow">
        <button type="button" class="tab" data-act="paperPct" data-v="10">10%</button>
        <button type="button" class="tab" data-act="paperPct" data-v="25">25%</button>
        <button type="button" class="tab" data-act="paperPct" data-v="50">50%</button>
        <button type="button" class="tab" data-act="paperPct" data-v="100">전액</button>
      </div>
      <div class="trade-sum" id="paperSum"></div>
      <div class="trade2">
        <button type="button" class="tbtn buy" data-act="paperBuy">매수</button>
        <button type="button" class="tbtn sell" data-act="paperSellCur">매도</button>
      </div>
      <div class="ord-sub">매도는 ${esc(q.name)} 보유분 전량이에요 · ${held ? '보유 ' + fmtQty(held.qty) + '주 · 평단 ' + money(held.avg, cur) : '보유 없음'}</div>
      <div class="note" style="margin-top:6px">수수료·세금 ${p.feeOn ? '반영 중' : '미반영'} · <button type="button" class="lnk" data-act="paperFee">${p.feeOn ? '끄기' : '켜기'}</button></div>
    </div>`;
  }

  /* ③ 보유 종목 — 행 탭 → 주문창 전환, 매도 버튼(파랑) */
  const syms = Object.keys(p.pos);
  html += `<div class="card"><div class="sec-title"><span>보유 종목</span><span class="sp"></span><span class="src">${syms.length}개</span></div>`;
  if (!syms.length) html += `<div class="empty" style="padding:16px 0">아직 가상으로 산 종목이 없어요.<div class="note" style="margin-top:6px">위에서 종목을 검색해 [매수]를 눌러 보세요.</div></div>`;
  syms.forEach(sym => {
    const ps = p.pos[sym], qq = S.quotes[sym];
    const px = qq && qq.quote && isNum(qq.quote.price) ? qq.quote.price : ps.avg;
    const val = toKrw(ps.qty * px, ps.cur), pnlPct = (px / ps.avg - 1) * 100;
    const pnlKrw = toKrw(ps.qty * (px - ps.avg), ps.cur);
    html += `<div class="pos${sym === selSym ? ' on' : ''}">
      <button type="button" class="pos-main" data-act="paperPick" data-sym="${esc(sym)}" aria-label="${esc(ps.name || catalogName(sym))} 주문창 열기">
        <span class="pos-i"><span class="n">${esc(ps.name || catalogName(sym))}</span><span class="l">${fmtQty(ps.qty)}주 · 평단 ${money(ps.avg, ps.cur)}</span></span>
        <span class="pos-r"><span class="a num ${dirCls(pnlKrw)}">${arrow(pnlKrw)} ${signed(pnlKrw, 0)}원</span><span class="b num ${dirCls(pnlKrw)}">${pctS(pnlPct, 2)}</span></span>
      </button>
      <button type="button" class="pbtn-sell" data-act="paperSellAll" data-sym="${esc(sym)}" aria-label="${esc(ps.name || catalogName(sym))} 가상 매도">매도</button>
    </div>`;
  });
  html += `</div>`;

  /* ④ 거래 내역 */
  html += `<div class="card"><div class="sec-title"><span>거래 내역</span><span class="sp"></span><span class="src">${p.trades.length}건</span></div>`;
  if (!p.trades.length) html += `<div class="empty" style="padding:14px 0">거래 내역이 아직 없어요.</div>`;
  p.trades.slice(0, 30).forEach(t => {
    const d = new Date(t.ts);
    const when = (d.getMonth() + 1) + '.' + d.getDate() + ' ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
    const isSell = t.side === 'sell';
    html += `<div class="trade-item"><div class="l"><div class="n">${esc(t.name)} ${isSell ? '매도' : '매수'}</div><div class="m">${when} · ${fmtQty(t.qty)}주 @ ${money(t.price, t.cur)} · ${money(t.krw, 'KRW')}</div></div>
      <div class="r ${isSell ? dirCls(t.realizedKrw) : ''}">${isSell ? (arrow(t.realizedKrw) + ' ' + signed(t.realizedKrw, 0) + '원') : '—'}<div class="m">${isSell ? pctS(t.realizedPct, 1) : '매수'}</div></div></div>`;
  });
  html += `</div>`;

  html += `<div class="card tight"><button type="button" class="btn ghost block down" data-act="paperReset">가상 자금 초기화 (1,000만 원)</button><div class="note" style="margin-top:8px">가상 거래는 실제 돈이 들지 않아요. 수익률·승률은 연습 기록일 뿐 투자 성과가 아닙니다.</div></div>`;
  host.innerHTML = html;
  updatePaperSum();
  renderPaperSug();
  paperEnsureQuote(selSym);
  const si = $('#paperSearch');
  if (si) si.addEventListener('input', onPaperSearchInput);
}
function paperInputKrw() {
  const el = $('#paperAmt'); const v = el ? parseFloat(el.value) : NaN;
  return isFinite(v) && v > 0 ? v : 0;
}
function updatePaperSum() {
  const box = $('#paperSum'); if (!box) return;
  const q = paperQuoteOf(paperSymOf()), p = S.paper; if (!q) return;
  const krw = paperInputKrw();
  if (!krw) { box.innerHTML = '<div><span>금액을 입력하면</span><b>예상 수량·수수료를 계산해요</b></div>'; return; }
  const cur = q.currency, price = q.quote.price, feeSide = p.feeOn ? feeSideOf(cur, q.market) : 0;
  let native = cur === 'KRW' ? krw : krw / fxRate();
  let qty = native / (price * (1 + feeSide));
  qty = roundQty(qty, q.market);
  const cost = qty * price, fee = cost * feeSide, total = toKrw(cost + fee, cur);
  box.innerHTML = `<div><span>예상 수량</span><b class="num">${fmtQty(qty)}주</b></div><div><span>주문 금액</span><b class="num">${money(toKrw(cost, cur), 'KRW')}</b></div><div><span>수수료·세금</span><b class="num">${money(toKrw(fee, cur), 'KRW')}</b></div><div><span>총 차감</span><b class="num ${total > p.cash ? 'down' : ''}">${money(total, 'KRW')}${total > p.cash ? ' (현금 부족)' : ''}</b></div>`;
}
function paperResetSheet() {
  openSheet(`<div class="head"><div class="t">가상 자금 초기화</div><button type="button" class="x" data-act="closeSheet" aria-label="닫기">×</button></div>
    <div class="sub" style="margin-bottom:14px">가상 자금을 <b>1,000만 원</b>으로 되돌릴까요? 보유 종목과 거래 내역이 모두 지워져요.</div>
    <div class="row"><button type="button" class="btn" style="flex:1" data-act="closeSheet">취소</button><button type="button" class="btn down" style="flex:1" data-act="paperResetYes">초기화</button></div>`);
}

/* =====================================================================
   TAB: VERIFY · GUIDE
   ===================================================================== */
function btName(key) {
  const names = { fear_reversal: '극단 공포 줍기', keltner_breakout: '울타리 돌파', rsi_meanrev: '과매도 반등 사기', adx_trend: '추세 강할 때 따라가기', dual_rsi: '과매도 반등 사기 (200일선 기준)', donchian: '신고가 추세 따라가기', tom_rsi2: '이틀 폭락 줍기 (월말·월초)', double7: '7일 최저가 줍기 (Double 7s)', buy_hold: '그냥 들고 있기' };
  return names[key] || key || '—';
}
function btPfTxt(s) { if (!s) return '—'; return s.pfInf ? '∞' : (s.pf == null ? '—' : fx(s.pf, 2)); }
function easySignal(s) { return ({ '진입': '지금 사기', '보유': '갖고 있기', '관찰': '갖고 있기', '관망': '기다리기', '청산': '팔기' })[s] || s || '—'; }
/* =====================================================================
   v7.2.0 — 🇰🇷 국내 전용 T1 / T2 / T3 + 1,000만 원 배분 + 살아남은 비기 vs 버린 속설 + 세금 팁
   출처: research/kr-only-strategy/results.json
        국내 개별주 181 + 국내 ETF 30 · 2015-01-02 ~ 2026-12-24 (국내 거래일 2,938일 = 11.66년)
        비용 차감 · 세전 · 손절 캡 유지 · 룩어헤드 0
   ===================================================================== */
const KR_T = [
  { id: 'T1', name: 'T1 초고승률 방어형', tag: '제일 안전', rec: false,
    win: '87.6', pf: '2.23', cagr: '7.27', mdd: '−13.63', sharpe: '1.05', monthly: '75.7', use: '19.7', krw: '2,266만 원', worst: '2022 −7.30%', neg: '2/12',
    how: '10번 거래해서 9번 가까이 이겨요. 대신 한 번 이길 때 조금씩만 벌어서 연 7.3% 정도로 잔잔해요.',
    crisis: '2020-02~04 −6.56% · 2022 −7.30% · 2024-07~08 −0.63% · 2026-06~11 −6.45%',
    alloc: [['개별주 · 초안전 급락줍기', '300만', '30%'], ['개별주 · 극단 공포 줍기', '250만', '25%'], ['ETF · 초안전 급락줍기', '200만', '20%'], ['강한 시장 갈아타기 (REL)', '250만', '25%']],
    tax: ['2,266만 (7.27%)', '1,843만 (5.38%)', '2,204만 (7.01%)', '2,196만 (6.98%)'] },
  { id: 'T2', name: 'T2 균형형', tag: '추천', rec: true,
    win: '81.6', pf: '1.97', cagr: '12.85', mdd: '−22.74', sharpe: '1.03', monthly: '61.1', use: '43.1', krw: '4,094만 원', worst: '2022 −17.58%', neg: '3/12',
    how: '승률과 수익의 균형형. 거의 이기면서 연 12.9% — KODEX 200과 수익은 비슷한데 낙폭은 절반이에요.',
    crisis: '2020-02~04 −3.98% · 2022 −17.58% · 2024-07~08 −3.10% · 2026-06~11 −16.27%',
    alloc: [['개별주 · 초안전 급락줍기', '200만', '20%'], ['개별주 · 극단 공포 줍기', '100만', '10%'], ['개별주 · 코스닥 신고가 추세 따라가기', '150만', '15%'], ['ETF · 울타리 돌파', '200만', '20%'], ['ETF · 승자 따라가기 (1년)', '100만', '10%'], ['강한 시장 갈아타기 (REL)', '250만', '25%']],
    tax: ['4,094만 (12.85%)', '3,374만 (10.99%)', '3,826만 (12.20%)', '3,924만 (12.44%)'] },
  { id: 'T3', name: 'T3 공격형', tag: '수익 극대화', rec: false,
    win: '73.6', pf: '1.93', cagr: '18.27', mdd: '−33.41', sharpe: '0.94', monthly: '57.6', use: '58.4', krw: '7,075만 원', worst: '2022 −20.92%', neg: '4/12',
    how: '수익을 키우는 공격형. 연 18.3%지만 2026년 하반기처럼 −33%까지 빠질 수 있어요.',
    crisis: '2020-02~04 −5.59% · 2022 −20.92% · 2024-07~08 −6.63% · 2026-06~11 −22.37%',
    alloc: [['개별주 · 초안전 급락줍기', '100만', '10%'], ['개별주 · 코스닥 신고가 추세 따라가기', '300만', '30%'], ['ETF · 이틀 폭락 줍기', '150만', '15%'], ['ETF · 승자 따라가기 (6개월)', '250만', '25%'], ['강한 시장 갈아타기 (REL)', '200만', '20%']],
    tax: ['7,075만 (18.27%)', '5,724만 (16.14%)', '6,342만 (17.17%)', '6,741만 (17.78%)'] }
];
const KR_SURVIVED = [
  ['밤사이 오르고 낮에 빠진다 (오버나이트 효과)', 'KODEX 200: "전날 종가에 사서 아침 시가에 팔기" 연 +16.8% vs "아침에 사서 종가에 팔기" −3.4% · 개별주 181 동일가중 +28.9% vs −3.6% → 수익의 거의 전부가 밤사이. 그래서 이 앱의 모든 신호가 "종가에 사기"예요.'],
  ['강한 시장 갈아타기 (상대모멘텀 120일)', '코스피·코스닥·미국 S&amp;P500 중 제일 잘 나가는 곳 1개만 타기 → 연 19.23% · 최대 낙폭 −46.2% · 위험 대비 수익 0.83. T1~T3 모두 20~25% 편입한 수익 엔진.'],
  ['코스닥 신고가 추세 따라가기 (코스닥 돈치안 20/20)', '연 20.98% (코스피 4.25%) · 번 돈/잃은 돈 1.96 vs 1.58 → T2 15% · T3 30% 편입.'],
  ['ETF로 갈아타면 거래세 0 (거래세 절감)', '같은 매매를 개별주(왕복 0.30%) → ETF(0.10%)로 돌리면 이틀 폭락 줍기 연 10.44% → 18.49%(+8.0%p). 자주 사고파는 전략일수록 ETF가 유리해요.'],
  ['초안전 급락줍기(V6-R3) · 극단 공포 줍기', '거래 승률 87.6% / 87.2% · 번 돈/잃은 돈 1.64 / 2.60 → 승률 엔진 (T1·T2·T3 핵심).'],
  ['꾸준한 분산 매매 (B4)', '승률 58.2% · 번 돈/잃은 돈 1.40 · 연 4.60% · 최대 낙폭 −12.8% — 코스닥 7.22% vs 코스피 4.23%.'],
  ['조금 일찍 팔기 (V6-R 0.75ATR)', '승률 69.6% · 번 돈/잃은 돈 1.91 · 위험 대비 수익 1.79 · 최대 낙폭 −3.06% — 방어 슬리브.']
];
const KR_DISCARDED = [
  ['갭다운 반전 ("아침에 −2% 빠진 종목 사기")', '하루 +0.22%/건으로 엣지가 약함 · 10피켓으로 굴리면 연 −0.17% · 최대 낙폭 −71.6% → 실전 기각.'],
  ['코덱스 레버리지 200일선 / 듀얼모멘텀 스위칭', '연 15.3~24.8%지만 최대 낙폭 −68~−81% 폭탄 (레버리지 그냥 보유 −80.99% · 200일선 일간 스위칭 연 15.29% · −68.37% · 월간+금달러 연 24.79% · −72.60%). 반토막을 못 버티면 절대 금지.'],
  ['5월에 팔고 11월에 다시 사기 (Sell in May)', '11~4월만 보유 연 11.52% < 그냥 보유 12.96% → 기각.'],
  ['월말 3일 + 월초 3일 효과 (TOM)', 'KODEX 200 연 4.37% (통계 0.56) → 우연일 수 있음 → 기각.'],
  ['12월 배당락 / 연말 랠리', '12월 말 10거래일 평균 +1.2% (12년 중 8번) → 약함 → 기각.'],
  ['ETF 승자 따라가기 전체 30종 (12-1)', '연 12.67% · 최대 낙폭 −57.6% → 단독 기각. (레버리지·인버스 뺀 판 14.32%만 편입)'],
  ['KODEX 200 200일선 단독 → 단기채', '연 10.30% · 최대 낙폭 −40.8% → 단기채만 담는 판은 기각. 금·달러·단기채 1/3 판(연 12.61%)만 채택.'],
  ['외국인·기관 수급 전환 따라가기', '수급 전환 뒤 20일 +2.04% vs 기준 +1.05%로 엣지는 있지만, 단독 전략은 연 11.58% · 최대 낙폭 −49.6% < KODEX 200 → 기각.']
];
const KR_TODAY = [
  ['개별주 · 초안전 급락줍기 (V6-R3)', '보유 4종목(한진칼·삼현·코웨이·가온전선, 1차 분할만) 유지. 12/24 신규 신호는 <b>원익홀딩스(030530)</b> — 12/28(월) 종가에 신호를 다시 확인하고 빈 슬롯 1개로 1차 20%만 진입.'],
  ['개별주 · 극단 공포 줍기 / ETF · 초안전 급락줍기', '오늘 신호 0건 → 대기(돈은 KODEX CD금리액티브 459580 파킹).'],
  ['개별주 · 코스닥 신고가 추세 따라가기 (돈치안)', '10종목 꽉 참(JYP Ent.·안랩·와이씨·삼현·피에스케이홀딩스·레인보우로보틱스·에스엠·휴젤·코스메카코리아·메지온) → 보유 유지, 20일 저점을 깨면 청산.'],
  ['ETF · 울타리 돌파 (켈트너)', 'KODEX CD금리액티브(459580) · KODEX KOFR금리액티브(423160) 2종목 보유(12/17 진입) → 보유 유지, 나머지 8슬롯 대기.'],
  ['ETF · 이틀 폭락 줍기 (RSI(2)≤10)', 'KODEX 인버스(114800) 1종목 보유(12/21 진입) → 보유 유지(종가가 5일선 위로 오면 청산).'],
  ['ETF · 승자 따라가기 (월간 모멘텀)', '12/01 기준 — 1년판: KODEX 머니마켓액티브(488770)·TIGER 미국배당다우존스(458730)·현금 1/3. 6개월판: KODEX 코스닥150선물인버스(251340)·KODEX 인버스(114800)·KODEX 머니마켓액티브(488770) 1/3씩. 다음 재판정은 12월 마지막 거래일 종가.'],
  ['강한 시장 갈아타기 (REL)', '코스피(−37.5%)·코스닥(−29.5%)·미국S&amp;P500(−15.8%) 모멘텀이 전부 마이너스 → <b>방어: KODEX CD금리액티브(459580) 100%</b>. 12월 마지막 거래일 종가에 재판정(12/24 미리보기 −39.2 / −29.7 / −14.7 → 여전히 방어).']
];
function finalAllinHtml() {
  const F = FINAL_ALLIN;
  return `<div class="card final-card" id="krFinal">
    <div class="sec-title">🏆 최종 확정 전략 — ${esc(F.title)}<span class="sp"></span><span class="tag-mini">국내 상장 ETF만</span></div>
    <div class="fin-top"><div class="fin-split"><b>${esc(F.total)}</b> → <b>${esc(F.end)}</b></div>
      <div class="fin-perf num">실측 연 <b>${F.cagr.toFixed(2)}%</b> · 최대 낙폭 ${F.mdd.toFixed(2).replace('-', '−')}% · 2025~26 폭등 2년 제외 연 ${F.cagrEx.toFixed(2)}%</div></div>
    <div class="fin-note">${esc(F.split)} 배분 — 환전 없이 ISA·연금저축 계좌 하나로 국내 상장 ETF만 사고팔아요. 코어·방어 ETF도 전부 국내 상장 코드예요.</div>
    ${F.sleeves.map(s => `<div class="fin-sleeve">
      <div class="fs-h"><span class="fs-no">${esc(s.no)}</span><b>${esc(s.n)}</b><span class="fs-amt num">${esc(s.amt)}</span><span class="fs-unit">${esc(s.unit)}</span></div>
      <div class="fs-main">${esc(s.main)}</div>
      <div class="fs-sub">${esc(s.sub)}</div>
    </div>`).join('')}
    <div class="fin-alt"><b>국내 전용 대안 비교</b> — ${F.alts.map(a => esc(a.n) + ' 연 ' + a.cagr + '% · 승률 ' + a.win + '%').join(' / ')}</div>
    <div class="fin-tax"><b>절세·수수료</b> ${esc(F.taxTip)}</div>
    <div class="note" style="margin-top:6px">${esc(F.warn)}</div>
  </div>`;
}
function krTop3Html() {
  const m = macroState();
  const lampTxt = m ? (m.investOk ? '🟢 투자 OK' : '🟡 방어 구간(CD금리·금·달러 1/3)') : '';
  let html = '';
/* 1) 국내 전용 대안 T1/T2/T3 */
  html += `<div class="card final-card" id="krTop3">
    <div class="sec-title">🇰🇷 국내 전용 대안 — T1 · T2 · T3<span class="sp"></span><span class="tag-mini">국내 211종목 · 12년 실측</span></div>
    <div class="sub" style="line-height:1.6">국내 개별주 181 + 국내 ETF 30을 2015~2026년(국내 거래일 2,938일 = 11.66년) 그대로 굴려본 결과예요. 비용 차감 · 세전, 손절은 항상 지키는 규칙 그대로.</div>
    ${KR_T.map(t => `<div class="krT ${t.rec ? 'rec' : ''}">
      <div class="krh"><b>${esc(t.name)}</b>${t.rec ? '<span class="fh-tag">추천</span>' : `<span class="kr-tag">${esc(t.tag)}</span>`}</div>
      <div class="krmain"><span>거래 승률 <b class="num">${t.win}%</b></span><span>연 <b class="num">${t.cagr}%</b></span><span>최대 낙폭 <b class="num">${t.mdd}%</b></span><span>1,000만 → <b class="num">${t.krw}</b></span></div>
      <div class="src">번 돈/잃은 돈 ${t.pf} · 위험 대비 수익 ${t.sharpe} · 월별 승률 ${t.monthly}% · 자본활용률 ${t.use}% · 최악의 해 ${t.worst} · 마이너스 해 ${t.neg}</div>
      <div class="sub" style="margin-top:6px">${esc(t.how)}</div>
      <div class="src" style="margin-top:4px">위기 구간: ${esc(t.crisis)}</div>
    </div>`).join('')}
    <div class="note" style="margin-top:8px">비교 — KODEX 200 그냥 들고 있기: 연 12.96% · 최대 낙폭 −50.53% · 위험 대비 수익 0.61 · 1,000만 → 4,141만 원. 같은 기간 T1~T3은 낙폭이 훨씬 작아요.</div>
    <div class="note" style="margin-top:4px">승률 읽는 법: 거래 단위 승률이에요. T1은 돈이 일하는 비율(자본활용률)이 19.7%라 나머지 8할은 CD금리 파킹 — "승률은 높지만 수익은 작다"가 정직한 설명이에요.${lampTxt ? ' · 지금 신호: ' + esc(lampTxt) : ''}</div>
  </div>`;

  return html;
}
function krAllocHtml() {
  let html = '';
/* 2) 1,000만 원 실전 배분표 */
  html += `<div class="card" id="krAlloc">
    <div class="sec-title">💰 1,000만 원 실전 배분표 <span class="sp"></span><span class="src">슬리브 안 논 돈은 전부 KODEX CD금리액티브(459580) 파킹</span></div>
    <div class="sub" style="margin-bottom:6px;line-height:1.6">T1·T2·T3 중 하나만 고르세요. 셋 다 "국내 개별주 + 국내 ETF + 강한 시장 갈아타기" 조합이고 차이는 공격성뿐이에요.</div>
    ${KR_T.map(t => `<div class="krtbl">
      <div class="krt-h">${t.id} · ${esc(t.name)}${t.rec ? ' (추천)' : ''} — 1,000만 원</div>
      ${t.alloc.map(a => `<div class="kv"><span>${esc(a[0])}</span><b class="num">${esc(a[1])} <small class="src">${a[2]}</small></b></div>`).join('')}
      <div class="kv total"><span>합계</span><b class="num">1,000만 원</b></div>
    </div>`).join('')}
    <div class="note" style="margin-top:8px"><b>파킹 이자</b>: 슬리브에서 놀고 있는 자금은 <b>KODEX CD금리액티브(459580)</b>(총보수 0.02%)에 넣어 두면 실측 연 2.0% 수익이 붙어요. 위 성적에도 이미 반영돼 있어요.</div>
  </div>`;

  return html;
}
function krTodayHtml() {
  let html = '';
/* 3) 오늘(12/24 종가) 기준 행동 */
  html += `<div class="card" id="krToday">
    <div class="sec-title">⚡ 오늘(12/24 종가) 1,000만 원은 이렇게 <span class="sp"></span><span class="src">다음 거래일 12/28(월)</span></div>
    <div class="kvlist">${KR_TODAY.map(x => `<div class="kv"><span>${esc(x[0])}</span><b style="font-weight:600;line-height:1.55">${x[1]}</b></div>`).join('')}</div>
    <div class="note" style="margin-top:8px">규칙은 "신호 당일 종가에 진입"이에요. 다음 거래일 아침에 전날 신호를 쫓아 사는 건 백테스트에 없는 행동이니, 12/28 종가에 신호를 다시 확인하세요. T3은 초안전 급락줍기 100만 원·10슬롯이라 1차분(2만 원)이 1주도 못 사는 경우가 있어요 — 슬롯을 5개로 줄이거나 V6 예산을 키우는 게 실무적이에요.</div>
  </div>`;

  return html;
}
function krSurvivorsHtml() {
  let html = '';
/* 4) 살아남은 비기 vs 버린 속설 */
  html += `<div class="card" id="krSurvivors">
    <div class="sec-title">🏆 살아남은 비기 vs ❌ 버린 속설 <span class="sp"></span><span class="src">국내 특화 6가지 포함 실측</span></div>
    <div class="kr-sub win">🏆 살아남은 비기</div>
    ${KR_SURVIVED.map(x => `<div class="krrow good"><div class="t">${esc(x[0])}</div><div class="d">${x[1]}</div></div>`).join('')}
    <div class="kr-sub bad">❌ 버린 속설</div>
    ${KR_DISCARDED.map(x => `<div class="krrow bad"><div class="t">${esc(x[0])}</div><div class="d">${x[1]}</div></div>`).join('')}
  </div>`;

  return html;
}
function krTaxHtml() {
  let html = '';
/* 5) 국내 계좌 세금 팁 */
  html += `<div class="card" id="krTax">
    <div class="sec-title">🧾 국내 계좌 세금 팁 <span class="sp"></span><span class="src">T1~T3 · 1,000만 원 · 12년</span></div>
    <div class="krtax">
      ${KR_T.map(t => `<div class="krtax-card">
        <div class="krtax-t"><b>${t.id}</b><span>${esc(t.name)}</span></div>
        <div class="krtax-g">
          <div class="krtax-c"><span>세전</span><b class="num">${esc(t.tax[0])}</b></div>
          <div class="krtax-c"><span>일반 위탁 (보수)</span><b class="num">${esc(t.tax[1])}</b></div>
          <div class="krtax-c"><span>ISA 일반형</span><b class="num">${esc(t.tax[2])}</b></div>
          <div class="krtax-c"><span>연금저축</span><b class="num">${esc(t.tax[3])}</b></div>
        </div>
      </div>`).join('')}
    </div>
    <div class="kvlist" style="margin-top:10px">
      <div class="kv kvstack"><span><b>1.</b> 자주 사고파는 개별주(초안전 급락줍기 · 극단 공포 줍기 · 코스닥 신고가 · 이틀 폭락 줍기)</span><b style="font-weight:600;line-height:1.55">→ 일반 위탁계좌. 국내 개별주 매매차익은 (소액주주) 비과세. 거래세 0.18~0.20%는 이미 비용에 포함.</b></div>
      <div class="kv kvstack"><span><b>2.</b> ETF · 갈아타기(ETF 울타리 돌파 · ETF 이틀 폭락 줍기 · ETF 승자 따라가기 · 강한 시장 갈아타기 · 200일선 스위칭)</span><b style="font-weight:600;line-height:1.55">→ ISA · 연금저축 우선. 해외주식형(TIGER 미국S&amp;P500) · 금현물(411060) · 달러선물(261240) · 채권/CD · 인버스 ETF 매매차익은 15.4% 배당소득세 → ISA(200만 비과세 + 초과 9.9%) 또는 연금저축(과세이연, 수령 시 5.5%)이 유리.</b></div>
      <div class="kv kvstack"><span><b>3.</b> 연금저축 · IRP</span><b style="font-weight:600;line-height:1.55">→ 연금저축은 개별주 직접 매매 불가(ETF·펀드만), ETF 슬리브 전용. IRP는 위험자산 70% 제한·부분인출 불가라 자주 사고파는 전략과 안 맞아요.</b></div>
      <div class="kv kvstack"><span><b>4.</b> ISA 한도</span><b style="font-weight:600;line-height:1.55">→ 연 2,000만 · 5년 1억, 의무 3년. 총급여 7,500만 원이면 일반형(비과세 200만). 3년 만기 후 연금계좌로 옮기면 전환액 10%(최대 300만) 추가 공제.</b></div>
    </div>
    <div class="note" style="margin-top:8px">모델 가정: 일반 위탁은 ETF·갈아타기 이익 전액에 연 15.4%를 보수적으로 매긴 상한 값이에요(국내주식형 ETF 매매차익은 실제로 비과세라 세금은 이보다 작아요). 세액공제(연 600만×13.2%=79.2만, IRP 합산 900만이면 118.8만)는 위 금액에 미반영.</div>
  </div>`;

  return html;
}
function krCaveatsHtml() {
  let html = '';
/* 6) 꼭 읽어야 할 한계 · 주의사항 */
  html += `<div class="card" id="krCaveats">
    <div class="sec-title">꼭 읽어야 할 한계 · 주의사항</div>
    <div class="caution"><span class="i">!</span><span><b>생존 편향</b> — 국내 개별주 181은 지금 시총 상위(코스피 110 + 코스닥 71)라 상장폐지·밀려난 종목이 빠져 있어요. 결과가 실제보다 좋게 나왔을 수 있어요.</span></div>
    <div class="caution"><span class="i">!</span><span><b>2025~2026년 쏠림</b> — 최근 2년이 초대형 상승장이라 전체 성적을 끌어올렸어요. 2015~2024(10년)만 자르면 T1 5.12% · T2 8.55% · T3 12.52% · KODEX 200 4.80% (낙폭 −13.6% / −18.4% / −28.9% / −38.1%) — 순위는 같지만 수익은 훨씬 낮아요.</span></div>
    <div class="caution"><span class="i">!</span><span><b>사후 최적화</b> — 비중은 2015~2026년 전 기간 결과에서 고른 값이라 미래엔 비슷하지 않을 수 있어요.</span></div>
    <div class="caution"><span class="i">!</span><span><b>승률의 함정</b> — T1은 이기면 조금, 지면 더 잃는 구조이고 돈이 일하는 비율은 평균 19.7%예요. 승률만 보고 크게 베팅하면 안 돼요.</span></div>
    <div class="caution"><span class="i">!</span><span><b>종가 진입 가정</b> — 모든 신호는 "그날 종가에 사고 판다"는 가정이에요. 다음 날 아침(시가)에 사면 성적이 크게 떨어져요. 레버리지·인버스 ETF(ETF 승자 따라가기 · ETF 이틀 폭락 줍기)는 방향성 상품이라 위험해요.</span></div>
    <div class="caution"><span class="i">!</span><span><b>과거는 미래를 보장하지 않아요</b> — 이 앱은 보조 지표 도구이며 매매 권유가 아닙니다.</span></div>
  </div>`;
  return html;
}

/* =====================================================================
   TAB: 전략 (v8.1.0 — 딱 3줄 카드 + 접힌 자세히 보기)
   ===================================================================== */
function strategyLinesHtml() {
  const F = FINAL_ALLIN;
  const g = guardState();
  const m = macroState();
  const ok = m ? !!m.investOk : false;
  const ma60 = (g && g.ma60 != null) ? Number(g.ma60) : null;
  const ma200 = (g && g.ma200 != null) ? Number(g.ma200) : (m ? m.kodexSma200 : null);
  let mktSub;
  if (ok) mktSub = 'KODEX 200 ' + (m ? nf(m.kodex, 0) : '—') + '원 · 200일선 위 — 100% 투자 중';
  else mktSub = 'KODEX 200 ' + (ma60 == null ? '—' : nf(ma60, 0) + '원') + ' 넘으면 절반 재진입, ' + (ma200 == null ? '—' : nf(ma200, 0) + '원') + ' 넘으면 100%';
  return `<div class="stg-lines" id="stgLines">
    <button type="button" class="card stg-line" data-act="stgDetail" data-v="allin" aria-label="국내 계좌 올인원 자세히 보기">
      <span class="sl-t">국내 계좌 올인원 (50/30/20)</span>
      <span class="sl-d">360750 500만 · 릴레이 300만 · 069500+방어3종 200만</span>
      <span class="sl-p num">12년 연 <b>21.2%</b> / 폭등 제외 <b>16.1%</b></span>
    </button>
    <button type="button" class="card stg-line" data-act="stgDetail" data-v="market" aria-label="지금 시장 규칙 자세히 보기">
      <span class="sl-t">지금 시장(${ok ? '투자 OK' : '방어'})</span>
      <span class="sl-d num">${esc(mktSub)}</span>
    </button>
    <button type="button" class="card stg-line" data-act="stgDetail" data-v="order" aria-label="순서 자세히 보기">
      <span class="sl-t">순서</span>
      <span class="sl-d">1순위 급락줍기 → 2순위 분산 → 3순위 추세</span>
    </button>
  </div>`;
}
function renderStrategy() {
  const host = $('#pg-strategy'); if (!host) return;
  let html = strategyLinesHtml();
  html += `<details class="card stg-det" id="stg-allin"><summary>자세히 보기 — 국내 계좌 올인원 · 1,000만 원 배분</summary>
    <div class="stg-in">${finalAllinHtml()}${krAllocHtml()}</div></details>`;
  html += `<details class="card stg-det" id="stg-order"><summary>자세히 보기 — 오늘의 행동 · T1·T2·T3 대안</summary>
    <div class="stg-in">${krTodayHtml()}${krTop3Html()}</div></details>`;
  html += `<details class="card stg-det" id="stg-tax"><summary>자세히 보기 — 절세 팁 · 한계</summary>
    <div class="stg-in">${krTaxHtml()}${krCaveatsHtml()}</div></details>`;
  html += `<details class="card stg-det" id="stg-surv"><summary>자세히 보기 — 살아남은 비기 vs 버린 속설</summary>
    <div class="stg-in">${krSurvivorsHtml()}</div></details>`;
  html += `<details class="card stg-det" id="stg-guide"><summary>자세히 보기 — 백테스트 · 시장심리 · 쉬운 가이드</summary>
    <div class="stg-in"><div class="seg" role="tablist">
      <button type="button" class="${S.vseg === 'bt' ? 'on' : ''}" data-act="vseg" data-v="bt">백테스트</button>
      <button type="button" class="${S.vseg === 'market' ? 'on' : ''}" data-act="vseg" data-v="market">시장심리</button>
      <button type="button" class="${S.vseg === 'guide' ? 'on' : ''}" data-act="vseg" data-v="guide">쉬운 가이드</button>
    </div>${S.vseg === 'bt' ? verifyBacktestHtml() : (S.vseg === 'market' ? verifyMarketHtml() : verifyGuideHtml())}</div></details>`;
  host.innerHTML = html;
}
function verifyBacktestHtml() {
  const A = analyze(), q = A.q, bt = S.bt && q && S.bt.symbol === q.symbol ? S.bt : null;
  const bench = bt ? (bt.benchmark || null) : null;
  const ens = bench ? (bench.ens || []) : [];
  let html = '';
  /* 고승률 vs 수익률 */
  html += `<div class="card"><div class="sec-title">두 가지 모드 — 내 성향에 맞게 고르세요</div>
    <div class="mode-grid">
      <div class="mode on"><div class="t">고승률 모드 · 초안전 급락줍기</div><div class="v num up">승률 90%+</div><div class="d">잘 안 잃는 저격수형. 한 번에 조금씩 자주 이겨요. 장이 안 맞으면 기다렸다가 들어가요.</div></div>
      <div class="mode"><div class="t">수익률 모드 · 신고가 추세 / 꾸준한 분산 매매</div><div class="v num">승률 44~62%</div><div class="d">크게 먹는 추세형. 맞으면 오래 끌고 가지만 자주 팔아요. 최대 낙폭이 더 커요.</div></div>
    </div>
    <div class="note" style="margin-top:10px">초안전 급락줍기는 "자주 조금씩 이기고 크게 한 번 잃지 않는" 구조라 낙폭이 작아요. 신고가 추세·꾸준한 분산 매매는 승률은 낮지만 큰 추세 수익을 노려요.</div></div>`;

  /* 초안전 급락줍기 5 cards */
  const v6map = [
    ['V6R', '초안전 급락줍기 (규칙형 · 공포 20~30 & 겹치는 신호 2개 이상)', '이 종목에서도 계산돼요'],
    ['V6R3', '초안전 급락줍기 (규칙형 · 겹치는 신호 3개 이상)', '이 종목에서도 계산돼요'],
    ['V6D', '초안전 급락줍기 (극단형 · 시장 전체가 공포일 때)', '172종목 연구 성적'],
    ['V6M', '초안전 급락줍기 (AI형 · 만장일치)', '172종목 연구 성적'],
    ['V6M2', '초안전 급락줍기 (AI형 2 · 보정)', '172종목 연구 성적']
  ];
  html += `<div class="card"><div class="sec-title">초안전 급락줍기 검증 결과 — 최근 3년(처음 보는 기간)<span class="sp"></span><span class="src nw">172종목</span></div>`;
  v6map.forEach(m => {
    const e = ens.find(x => x.id === m[0]); if (!e) return;
    const p3 = e.p3 || {};
    html += `<div class="vcard" style="padding:14px;margin-bottom:8px"><div class="top"><b>${esc(m[1])}</b><span class="tag">${m[0] === 'V6R' || m[0] === 'V6R3' ? '실시간 계산' : '연구 성적'}</span></div>
      <div class="big num">${fx(p3.winRate, 1)}%<small>과거 ${p3.trades == null ? '—' : p3.trades.toLocaleString('ko-KR') + '번 중'} 승률</small></div>
      <div class="src" style="margin-top:4px">최대 낙폭 ${fx(p3.mdd, 1)}% · 3/3 생존 ${fx(p3.surv, 0)}% · 수수료 0.5%에서도 승률 ${fx((e.c50 || {}).winRate, 1)}%</div></div>`;
  });
  if (!ens.length) html += `<div class="note">백테스트를 불러오는 중…</div>`;
  html += `<div class="note">승률은 "산 뒤 며칠 안에 작은 목표를 먼저 맞히는" 구조라 높게 나와요. 그래서 승률만 보지 말고 번 돈/잃은 돈(PF)·최대 낙폭·무작위 대조군을 함께 봐야 해요.</div></div>`;

  /* 이 종목 5년 실측 */
  html += `<div class="card"><div class="sec-title">이 종목 5년 실측 성적표 <span class="sp"></span><span class="src">${q ? esc(q.name) : ''}</span></div>`;
  if (!bt) {
    if (S.btError) html += `<div class="sub">${esc(S.btError)}</div>`;
    else html += `<div class="sub" style="padding:6px 0">이 종목 5년 백테스트를 계산하는 중…</div>`;
  } else {
    const rt = (bt.ensembles || []).filter(e => e.id === 'V6R' || e.id === 'V6R3' || e.id === 'W5');
    if (rt.length) rt.forEach(e => {
      const wins = e.trades != null && e.winRate != null ? Math.round(e.trades * e.winRate / 100) : null;
      const nm = e.id === 'W5' ? '3전략 분할매매' : easyStratOf(e.id);
      html += `<div class="vcard" style="padding:14px;margin-bottom:8px"><div class="top"><b>${esc(nm)}</b><span class="tag">${esc(e.id)}</span></div>
        <div class="big num">${wins != null ? '과거 ' + e.trades + '번 중 ' + wins + '번 목표 달성' : '거래 없음'} <small>(${fx(e.winRate, 1)}%)</small></div>
        <div class="src" style="margin-top:4px">번 돈/잃은 돈 ${btPfTxt(e)} · 최대 낙폭 ${fx(e.mdd, 1)}% · 지금 신호 ${esc(easySignal(e.signal))} · ${esc((bt.period || {}).from || '')}~${esc((bt.period || {}).to || '')}</div></div>`;
    });
    const rg = bt.regime || {};
    html += `<div class="verdict" style="font-size:13px;color:var(--muted)">지금 장세: <b>${esc(rg.label || '—')}</b>${rg.adx != null ? ' · 추세 강도 ' + fx(rg.adx, 1) : ''} · 지금 잘 맞는 전략: <b>${esc(btName((bt.recommended || {}).primary))}</b></div>`;
    html += `<details class="more"><summary>전략 9가지 성적 자세히 보기</summary><div class="kvlist" style="margin-top:8px">` + (bt.strategies || []).filter(s => s.key !== 'buy_hold').map(s => `<div class="kv"><span>${esc(btName(s.key))} <span class="src">(${s.trades == null ? 0 : s.trades}회)</span></span><b>승률 ${fx(s.winRate, 1)}% · 번 돈/잃은 돈 ${btPfTxt(s)} · 최대 낙폭 ${fx(s.mdd, 1)}%</b></div>`).join('') + `</div><div class="note" style="margin-top:8px">비용 가정: ${esc(bt.costNote || '')}</div></details>`;
  }
  html += `</div>`;

  /* 주의사항 */
  html += `<div class="card"><div class="sec-title">꼭 알아야 할 주의사항</div>
    <div class="caution"><span class="i">!</span><span><b>아무 날이나 사도 승률은 높게 나와요</b> — "작은 목표에서 먼저 팔고, 손절은 크게 잡는" 구조라 아무 날이나 들어가도 승률 88.9%까지 나와요. 승률 숫자만으론 우위를 알 수 없어요.</span></div>
    <div class="caution"><span class="i">!</span><span><b>한 종목에 거는 돈은 0.6~4.5%</b> — 한 번에 크게 걸지 않고 20/30/50%로 나눠 작게 들어가요. 수익률 숫자가 작게 보이는 게 정상이에요.</span></div>
    <div class="caution"><span class="i">!</span><span><b>승률이 높다고 큰 수익은 아니에요</b> — 이기면 목표가(평균보다 조금 위), 지면 손절가(평균보다 −2.5ATR 또는 −10%)라서 번 돈/잃은 돈, 최대 낙폭, 수수료(왕복 0.5%에서도 버티는지)를 함께 봐야 해요.</span></div>
    <div class="caution"><span class="i">!</span><span><b>과거는 미래를 보장하지 않아요</b> — 이 앱은 보조 지표 도구이며 매매 권유가 아닙니다.</span></div>
    <div class="note" style="margin-top:8px">172종목 · 3구간(2015~18 / 2019~22 / 2023~26) 검증 — 마지막 구간은 앞 구간으로 만든 규칙을 한 번도 보지 않은 기간에 시험한 성적이에요.</div>
  </div>`;
  return html;
}

function fgColor(v) { return v == null ? '#727E91' : v <= 44 ? '#3182F6' : v <= 55 ? '#9AA6B8' : '#F04452'; }
function buildGauge(value) {
  const cx = 160, cy = 138, r = 104, sw = 17;
  const zones = [[0, 44, '#3182F6'], [45, 55, '#9AA6B8'], [56, 100, '#F04452']];
  const polar = (val, rad) => { const a = Math.PI * (1 - val / 100); return { x: cx + rad * Math.cos(a), y: cy - rad * Math.sin(a) }; };
  let s = `<svg viewBox="0 0 320 152" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="공포탐욕 게이지">`;
  s += `<path d="M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}" fill="none" stroke="#1B2330" stroke-width="${sw}"/>`;
  zones.forEach(z => {
    const a = polar(Math.max(0, z[0] - 0.6), r), b = polar(Math.min(100, z[1] + 0.6), r);
    s += `<path d="M ${a.x.toFixed(1)} ${a.y.toFixed(1)} A ${r} ${r} 0 0 1 ${b.x.toFixed(1)} ${b.y.toFixed(1)}" fill="none" stroke="${z[2]}" stroke-width="${sw - 3}" stroke-linecap="butt" opacity="${value != null && value >= z[0] && value <= z[1] ? 1 : 0.32}"/>`;
  });
  if (value != null) {
    const ang = Math.PI * (1 - clamp(value, 0, 100) / 100);
    const tip = { x: cx + (r - 22) * Math.cos(ang), y: cy - (r - 22) * Math.sin(ang) };
    const tail = { x: cx - 10 * Math.cos(ang), y: cy + 10 * Math.sin(ang) };
    s += `<line x1="${tail.x.toFixed(1)}" y1="${tail.y.toFixed(1)}" x2="${tip.x.toFixed(1)}" y2="${tip.y.toFixed(1)}" stroke="#F2F5FA" stroke-width="3" stroke-linecap="round"/>`;
    s += `<circle cx="${cx}" cy="${cy}" r="7" fill="#0B0F17" stroke="#F2F5FA" stroke-width="2"/>`;
  }
  s += `<text x="${cx - r}" y="${cy + 15}" text-anchor="middle" font-size="10" fill="#9AA6B8">0</text><text x="${cx}" y="${cy - r - 8}" text-anchor="middle" font-size="10" fill="#9AA6B8">50</text><text x="${cx + r}" y="${cy + 15}" text-anchor="middle" font-size="10" fill="#9AA6B8">100</text></svg>`;
  return s;
}
function verifyMarketHtml() {
  const A = analyze(), mk = S.market || {}, mac = mk.macro || {}, fg = S.fg || {};
  const tabs = [['KOSPI', '코스피'], ['KOSDAQ', '코스닥'], ['NASDAQ', '나스닥'], ['DOW', '다우'], ['CRYPTO', '암호화폐']];
  const m = (fg.markets || {})[S.fgTab];
  let html = '';
  if (!m) html += '<div class="card"><div class="sub">시장 심리를 계산하는 중…</div></div>';
  else {
    const col = fgColor(m.value);
    html += `<div class="card"><div class="tabs tstrip" style="margin-bottom:8px">${tabs.map(t => `<button type="button" class="tab ${S.fgTab === t[0] ? 'on' : ''}" data-act="fgTab" data-v="${t[0]}">${t[1]}</button>`).join('')}</div>
      <div class="fg-wrap">${buildGauge(m.value)}<div class="fg-val num" style="color:${col}">${fx(m.value, 1)}</div><div class="fg-lab" style="color:${col}">${esc(m.label)}</div><div class="src">${esc(m.asof)} 기준 · ${esc(m.source || '')}</div></div>
      <div class="cmp4">${[['전일', m.compare && m.compare.prev], ['1주', m.compare && m.compare.week], ['1개월', m.compare && m.compare.month], ['1년 전', m.compare && m.compare.year]].map(c => { const vv = c[1] ? c[1].v : null; return `<div class="cmp"><div class="k">${c[0]}</div><div class="v num" style="color:${fgColor(vv)}">${vv == null ? '—' : fx(vv, 1)}</div><div class="l">${c[1] ? esc(c[1].label) : '—'}</div></div>`; }).join('')}</div>
      <div class="sec-title" style="margin-top:8px">6가지 축 (높을수록 탐욕)</div>
      ${(m.axes || []).map(a => `<div class="axisrow"><span class="k">${esc(a.name)}</span><span class="bar"><i style="width:${a.score == null ? 0 : a.score}%;background:${fgColor(a.score)}"></i></span><span class="sc num">${a.score == null ? '—' : fx(a.score, 0)}</span></div>`).join('')}
      ${fg.cnn ? `<div class="note" style="margin-top:10px">미국 CNN 공포탐욕 참고값: <b>${fx(fg.cnn.score, 1)} (${esc(fg.cnn.label)})</b> · ${esc(fg.cnn.date || '')}</div>` : ''}
    </div>`;
  }
  /* macro */
  const vix = mac.vix, dxy = mac.dxy, us10y = mac.us10y, krw = mac.krw;
  const btc = mac.btc;
  html += `<div class="card"><div class="sec-title">시장 온도계 <span class="sp"></span><span class="src">${esc(mk.asof || '—')} 기준</span></div>
    <div class="grid2">
      <div class="stat"><div class="k">VIX (공포지수) ${gb('vix')}</div><div class="v num">${vix ? fx(vix.value, 1) : '—'}</div><div class="s ${vix ? dirCls(vix.changePct) : ''}">${vix ? arrow(vix.changePct) + ' ' + pctS(vix.changePct) : '미확인'}</div></div>
      <div class="stat"><div class="k">달러인덱스</div><div class="v num">${dxy ? fx(dxy.value, 1) : '—'}</div><div class="s">106 이상이면 위험자산 압박</div></div>
      <div class="stat"><div class="k">미 10년물 금리</div><div class="v num">${us10y ? fx(us10y.value, 2) + '%' : '—'}</div><div class="s">5% 이상이면 긴축 부담</div></div>
      <div class="stat"><div class="k">원/달러 환율</div><div class="v num">${krw ? nf(krw.value, 0) + '원' : '—'}</div><div class="s ${krw ? dirCls(krw.changePct) : ''}">${krw ? arrow(krw.changePct) + ' ' + pctS(krw.changePct) : '미확인'}</div></div>
      ${btc ? `<div class="stat" style="grid-column:1/-1"><div class="k">비트코인</div><div class="v num">${money(btc.value, 'USD')} <small class="${dirCls(btc.changePct)}" style="font-size:13px">${arrow(btc.changePct)} ${pctS(btc.changePct)}</small></div><div class="s">원화 ${money(btc.krw, 'KRW')} · 200주선 ${btc.aboveW200 ? '위' : '아래'} (${pctS(btc.gapW200Pct, 1)}) · 주봉 추세 ${btc.wkTrendMet}/4</div></div>` : ''}
    </div>
  </div>`;
  /* indices */
  const idx = mk.indices || [];
  if (idx.length) html += `<div class="card"><div class="sec-title">주요 지수</div><div class="grid2">${idx.map(it => `<div class="stat"><div class="k">${esc(it.name)}</div><div class="v num ${dirCls(it.change)}">${nf(it.value, 2)}</div><div class="s num ${dirCls(it.change)}">${arrow(it.change)} ${pctS(it.changePct)}</div></div>`).join('')}</div></div>`;
  /* 탈출/회복 */
  html += `<div class="card"><div class="sec-title">경계 신호 ${A.escCount}/4 · 회복 신호 ${A.recCount}/3</div>
    <div class="bar ${A.escCount >= 2 ? 'warn-t' : ''}"><i style="width:${A.escCount / 4 * 100}%"></i></div>
    <div class="kvlist" style="margin-top:8px">${A.esc.map(x => `<div class="kv"><span>${x.hit === true ? '●' : '○'} ${esc(x.label)}</span><b class="${x.hit === true ? 'warn-t' : ''}">${esc(x.detail)}</b></div>`).join('')}</div>
    <div class="sub" style="margin-top:8px">${esc(A.escAction)}</div>
    <div class="kvlist" style="margin-top:10px">${A.rec.map(x => `<div class="kv"><span>${x.hit === true ? '●' : '○'} ${esc(x.label)}</span><b>${esc(x.detail)}</b></div>`).join('')}</div>
    <div class="sub" style="margin-top:8px">권장 현금 비중 <b>${esc(A.cashGuide)}</b></div>
  </div>`;
  return html;
}
function verifyGuideHtml() {
  const keys = ['allin', 'ev', 'guard', 'v6r', 'b4', 'rel', 'macro', 't1', 'atr', 'vix', 'rsi2', 'ibs', 'crsi', 'adx', 'keltner', 'donchian', 'rsi14', 'sma200', 'score', 'scalein', 'bb', 'stoch', 'cci', 'weekly', 'rr', 'pf', 'mdd', 'sharpe', 'random', 'hold', 'h1', 'halflkelly', 'cashpark', 'fee'];
  let html = `<div class="card"><div class="sec-title">3초 사용법</div>
    <div class="kvlist"><div class="kv"><span>🏆 최종 확정</span><b>국내 계좌 올인원 50/30/20 — 국내 상장 ETF만 (환전 0)</b></div><div class="kv"><span>① 홈</span><b>오늘 살 종목 1순위 한 줄 — 종목을 탭하면 상세</b></div><div class="kv"><span>② 종목 상세</span><b>결론 · 매수가·목표가·손절가 · 차트 · 실전투자에 담기 / 가상매수</b></div><div class="kv"><span>③ 내 투자</span><b>실전 | 가상 전환 — 보유 타이밍 · 가상 매수/매도</b></div><div class="kv"><span>④ 전략</span><b>국내 계좌 올인원 · 지금 시장 · 순서 (자세히 보기 접힘)</b></div></div>
    <div class="note" style="margin-top:10px">모르는 단어 옆 <b>?</b>를 누르면 바로 설명이 열려요. 국내 종목은 <b>네이버 금융</b>에서 바로 받아요.</div></div>`;
  html += `<div class="card"><div class="sec-title">쉬운 용어 사전 <span class="sp"></span><span class="src">${keys.length}개</span></div>`;
  keys.forEach(k => { const g = GLOSS[k]; if (!g) return; html += `<div class="guide"><div class="t">${esc(g.t)}</div><div class="a">${esc(g.e)}</div><div class="e">${esc(g.x)}</div></div>`; });
  html += `</div>`;
  return html;
}

/* =====================================================================
   RENDER ROUTER
   v7.0.2: pages are kept in the DOM; only the active tab is rebuilt and only when it is
   marked dirty. Background data arrivals mark the affected tabs dirty and just request one
   coalesced repaint (scheduleRender) instead of rebuilding a hidden tab.
   ===================================================================== */
function paintChrome() {
  $$('.page').forEach(p => p.classList.toggle('on', p.id === 'pg-' + S.tab));
  $$('.bnav button').forEach(b => b.classList.toggle('on', b.dataset.tab === (S.tab === 'detail' ? (S.detailFrom || 'home') : S.tab)));
  const nav = $('#bnav'); if (nav) nav.classList.toggle('hide', S.tab === 'detail');
}
function renderInvestTab() {
  const host = $('#pg-invest'); if (!host) return;
  const seg = S.invSeg === 'paper' ? 'paper' : 'real';
  host.innerHTML = `<div class="seg invseg" role="tablist" aria-label="실전·가상 전환">
    <button type="button" class="${seg === 'real' ? 'on' : ''}" data-act="invSeg" data-v="real">실전</button>
    <button type="button" class="${seg === 'paper' ? 'on' : ''}" data-act="invSeg" data-v="paper">가상</button>
  </div><div id="investBody"></div>`;
  if (seg === 'paper') renderPaper(); else renderReal();
  ensureHoldingQuotes();
  if (seg === 'paper') paperEnsureQuote(paperSymOf());
}
function renderTab(tab) {
  if (tab === 'home') renderHome();
  else if (tab === 'detail') renderDetail();
  else if (tab === 'invest') renderInvestTab();
  else if (tab === 'strategy') renderStrategy();
  S.dirty[tab] = false; S.rendered[tab] = true;
}
function render() {
  paintChrome();
  renderTab(S.tab);
  renderAppbar();
}
function goTab(tab) {
  if (TABS.indexOf(tab) < 0) return;
  if (tab === 'detail' && !S.detailSym) S.detailSym = S.sym;
  S.tab = tab;
  if (tab !== 'detail') lset('lastTab', tab);
  window.scrollTo(0, 0);
  paintChrome();
  /* v7.0.2: switching back to a tab whose data has not changed keeps the existing DOM (no rebuild) */
  if (!S.rendered[tab] || S.dirty[tab]) renderTab(tab);
  renderAppbar();
  if (tab === 'strategy') ensureVerifyData();
}

/* =====================================================================
   EVENTS
   ===================================================================== */
function wire() {
  if (S.wired) return; S.wired = true;
  document.addEventListener('click', function (e) {
    if (e.target.id === 'sheetBg') { closeSheet(); return; }
    const t = e.target.closest('[data-act]');
    if (!t) return;
    const act = t.dataset.act;
    if (act === 'gloss') { glossSheet(t.dataset.v); return; }
    if (act === 'liveChip') { liveChipTap(); return; }
    if (act === 'macroSheet') { macroSheet(); return; }
    if (act === 'mktToggle') { mktToggleGo(); return; }
    if (act === 'sigMore') { sigMoreGo(); return; }
    if (act === 'openDetail' || act === 'sigGo' || act === 'sigPick' || act === 'sigChart' || act === 'quickChart') { openDetail(t.dataset.sym); return; }
    if (act === 'detailBack') { detailBack(); return; }
    if (act === 'sigFilter') { sigFilterGo(t.dataset.v); return; }
    if (act === 'goTab') { goTab(t.dataset.v); return; }
    if (act === 'invGo') { S.invSeg = (t.dataset.v === 'paper') ? 'paper' : 'real'; goTab('invest'); return; }
    if (act === 'invSeg') { S.invSeg = (t.dataset.v === 'paper') ? 'paper' : 'real'; markDirty('invest'); if (S.tab === 'invest') renderTab('invest'); return; }
    if (act === 'stgDetail') {
      const d = $('#stg-' + (t.dataset.v || 'allin'));
      if (d) { d.open = true; try { d.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (x) { } }
      return;
    }
    if (act === 'closeSheet') { closeSheet(); return; }
    if (act === 'dismissOnboard') { lset('onboardV7', '1'); render(); return; }
    if (act === 'openSearch') { openSearchSheet(); return; }
    if (act === 'pick') { closeSheet(); openDetail(t.dataset.sym); return; }
    if (act === 'refresh') { refreshAll(); return; }
    if (act === 'retryLoad') { retryLoad(); return; }
    if (act === 'openDefault') { openDefaultSymbol(); return; }
    if (act === 'toggleWatch') {
      const sym = S.sym; if (!sym) return;
      if (S.watch.indexOf(sym) >= 0) S.watch = S.watch.filter(x => x !== sym); else S.watch.push(sym);
      lset('watchV7', JSON.stringify(S.watch)); toast(S.watch.indexOf(sym) >= 0 ? '관심종목에 추가했어요' : '관심종목에서 뺐어요'); render(); return;
    }
    if (act === 'cPeriod') { S.chart.period = t.dataset.v; S.chart.zoom = 1; S.chart.pan = 0; saveChart(); scheduleChartRender(); return; }
    if (act === 'cToggle') { const k = t.dataset.v; S.chart[k] = !S.chart[k]; saveChart(); scheduleChartRender(); return; }
    if (act === 'cZoom') { S.chart.zoom = clamp(S.chart.zoom * (t.dataset.v === 'in' ? 1.25 : 0.8), 0.5, 4); scheduleChartRender(); return; }
    if (act === 'cPan') {
      const c = chartSlice(); if (!c) return;
      const n = c.bars.length; const shown = clamp(Math.round(Math.min(n, periodBars()) * S.chart.zoom), Math.min(n, 20), n);
      const step = Math.max(1, Math.round(shown * 0.3));
      S.chart.pan = clamp(S.chart.pan + (t.dataset.v === 'left' ? step : -step), 0, Math.max(0, n - shown)); scheduleChartRender(); return;
    }
    if (act === 'vseg') { S.vseg = t.dataset.v; markDirty('strategy'); renderTab('strategy'); ensureVerifyData(); return; }
    if (act === 'fgTab') { S.fgTab = t.dataset.v; markDirty('strategy'); renderTab('strategy'); return; }
    if (act === 'addReal' || act === 'holdAdd') { openHoldForm(null); return; }
    if (act === 'holdEdit') { const h = S.real.find(x => x.id === t.dataset.id); if (h) openHoldForm(h); return; }
    if (act === 'holdDel') {
      const h = S.real.find(x => x.id === t.dataset.id); if (!h) return;
      openSheet(`<div class="head"><div class="t">전량 삭제</div><button type="button" class="x" data-act="closeSheet" aria-label="닫기">×</button></div>
        <div class="sub" style="margin-bottom:14px"><b>${esc(h.name || catalogName(h.sym))}</b> 보유 기록을 지울까요? 되돌릴 수 없어요.</div>
        <div class="row"><button type="button" class="btn" style="flex:1" data-act="closeSheet">취소</button><button type="button" class="btn down" style="flex:1" data-act="holdDelYes" data-id="${esc(h.id)}">삭제</button></div>`);
      return;
    }
    if (act === 'holdDelYes') { S.real = S.real.filter(x => x.id !== t.dataset.id); saveReal(); closeSheet(); toast('보유 기록을 삭제했어요'); render(); return; }
    if (act === 'holdSell') { holdSellSheet(t.dataset.id); return; }
    if (act === 'hsHalf' || act === 'hsAll') {
      const h = S.real.find(x => x.id === ($('#hsId') || {}).value); const inp = $('#hsQty'); if (!h || !inp) return;
      inp.value = act === 'hsAll' ? h.qty : Math.max(1, Math.floor(h.qty / 2)); return;
    }
    if (act === 'holdSellSave') { holdSellSave(); return; }
    if (act === 'hfPick') {
      const sym = t.dataset.sym, nm = t.dataset.name;
      const hs = $('#hfSym'), hq = $('#hfSymQ'), sg = $('#hfSug');
      if (hs) hs.value = sym; if (hq) hq.value = nm + ' (' + sym + ')'; if (sg) sg.innerHTML = '';
      ensureQuote(sym); return;
    }
    if (act === 'holdSave') { saveHoldForm(); return; }
    if (act === 'copyHoldings') {
      const txt = S.real.map(h => `${h.name || h.sym}(${h.sym}) 평단 ${h.avg} · ${h.qty}주 · ${h.stage}차 · ${(PRESETS[h.preset] || PRESETS.v6r).name}`).join('\n') || '보유 종목 없음';
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(() => toast('보유 목록을 복사했어요'), () => toast(txt));
        else toast(txt);
      } catch (e) { toast(txt); }
      return;
    }
    if (act === 'paperFee') { S.paper.feeOn = !S.paper.feeOn; savePaper(); render(); return; }
    if (act === 'paperPct') {
      const pct = Number(t.dataset.v) / 100; const inp = $('#paperAmt');
      if (inp) inp.value = String(Math.floor(S.paper.cash * pct));
      updatePaperSum(); return;
    }
    if (act === 'paperBuySheet') { openPaperBuySheet(t.dataset.sym || S.sym); return; }
    if (act === 'paperBuyConfirm') { paperBuyConfirm(); return; }
    if (act === 'pbPct') { const pct = Number(t.dataset.v) / 100; const inp = $('#pbAmt'); if (inp) inp.value = String(Math.floor(S.paper.cash * pct)); return; }
    if (act === 'paperPick') { paperPick(t.dataset.sym); return; }
    if (act === 'paperBuy') { const krw = paperInputKrw(); if (!krw) { toast('금액을 입력해 주세요'); return; } paperBuy(paperSymOf(), krw); return; }
    if (act === 'paperAuto') { const inp = $('#paperAmt'); if (inp) inp.value = String(Math.round(Number(t.dataset.krw) || 0)); updatePaperSum(); return; }
    if (act === 'paperSellCur') { paperSell(paperSymOf(), null, 1); return; }
    if (act === 'paperSellHalf') { paperSell(t.dataset.sym, null, 0.5); return; }
    if (act === 'paperSellAll') { paperSell(t.dataset.sym, null, 1); return; }
    if (act === 'paperReset') { paperResetSheet(); return; }
    if (act === 'paperResetYes') {
      S.paper = normalizePaper(null); savePaper(); closeSheet(); toast('가상 자금을 1,000만 원으로 초기화했어요'); render(); return;
    }
  });
  document.addEventListener('input', function (e) {
    if (e.target && e.target.id === 'paperAmt') updatePaperSum();
  });
  $$('.bnav button').forEach(b => b.addEventListener('click', () => goTab(b.dataset.tab)));
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && S.booted && Date.now() - S.updatedAt > 120000 && !S.loading) refreshAll();
  });
  /* v7.0.2: viewport resize repaints the chart at most once per frame burst */
  let resizeTimer = 0;
  window.addEventListener('resize', function () {
    if (S.tab !== 'detail') return;
    if (resizeTimer) clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () { resizeTimer = 0; markDirty('detail'); if (S.tab === 'detail') renderTab('detail'); }, 120);
  }, { passive: true });
}

/* =====================================================================
   BOOT — v7.1.0 Offline-First (0.00초 즉시 오픈)
   - 첫 프레임에 localStorage 최근 캐시 → 번들 스냅샷(12/24 실측)으로 홈·차트·결론을 즉시 완전히 렌더 (회색 스켈레톤 없음)
   - 실시간 Yahoo 갱신은 100% 백그라운드에서 조용히 실행, 상단 우측 상태 칩만 갱신
     (● 12/24 기준 · 갱신 중… → ● 실시간 / ● 캐시 기준 [재시도])
   - window.onerror 는 index.html 최상단 인라인 스크립트에서 boot() 전부터 잡는다 */
function reportFatal(msg, src, line) {
  const text = String(msg || 'unknown error') + (line ? ' (line ' + line + ')' : '');
  S.fatal = text;
  try {
    if (!S.quote) {
      const snap = snapshotQuote(S.sym || DEFAULT_SYM) || snapshotQuote(DEFAULT_SYM);
      if (snap) { S.quote = snap; S.sym = snap.symbol; S.quotes[snap.symbol] = snap; S.source = 'snapshot'; }
    }
    S.liveState = 'error'; S.liveErr = S.liveErr || ('app_error: ' + text);
    markDirty(); render();
  } catch (e) { }
}
window.__reportFatal = reportFatal;
window.onerror = function (msg, src, line, col, err) {
  const m = (err && err.message) ? (err.message + ' @' + String(src || '').split('/').pop() + ':' + line) : String(msg || 'error');
  reportFatal(m, src, line);
  return false;
};
window.addEventListener('unhandledrejection', function (ev) {
  const r = ev && ev.reason;
  reportFatal('promise: ' + String((r && r.message) || r || 'unhandled rejection'));
});
/* index.html 최상단 인라인 스크립트가 boot() 전에 잡아 둔 오류(__earlyErrors)를 재생 */
if (window.__earlyErrors && window.__earlyErrors.length) {
  const ee = window.__earlyErrors.splice(0, window.__earlyErrors.length);
  ee.forEach(function (e) {
    try { reportFatal(String(e[0] || 'unknown error') + (e[1] ? ' @' + String(e[1]).split('/').pop() + ':' + e[2] : ''), e[1], e[2]); } catch (x) { }
  });
}

/* 첫 프레임 데이터: localStorage 최근 캐시 → 없으면 번들 스냅샷. 네트워크는 전혀 기다리지 않는다. */
function preloadFirstFrame() {
  try {
    if ((!S.catalog || !S.catalog.length) && window.StockEngine && window.StockEngine.catalog) S.catalog = window.StockEngine.catalog.slice();
  } catch (e) { }
  const stored = lget('watchV7');
  if (stored != null) { try { const w = JSON.parse(stored || '[]'); S.watch = Array.isArray(w) && w.length ? w : DEFAULT_WATCH.slice(); } catch (e) { S.watch = DEFAULT_WATCH.slice(); } }
  if (!S.watch || !S.watch.length) S.watch = DEFAULT_WATCH.slice();
  let last = null; try { last = lget('lastSymV7'); } catch (e) { last = null; }
  const sym = (last && String(last).length <= 24) ? String(last) : (S.sym || DEFAULT_SYM);
  S.sym = sym;
  /* ① localStorage 최근 캐시 → ② 번들 스냅샷(12/24 · 5종목) */
  let q = loadQuoteCache(sym);
  if (q) { S.source = 'cache'; }
  else {
    q = snapshotQuote(sym) || snapshotQuote(DEFAULT_SYM);
    if (q) { S.sym = q.symbol; S.source = 'snapshot'; }
  }
  if (q) { S.quote = q; S.quotes[q.symbol] = q; }
  /* 시장 요약(지수·VIX·200일선): 어제 캐시 → 번들 12/24 시장 스냅샷 */
  let mk = null; try { mk = JSON.parse(lget('stp_market_v71') || 'null'); } catch (e) { mk = null; }
  if (!mk || !mk.refIndices) { try { mk = (window.STP_FALLBACK && window.STP_FALLBACK.market) || null; } catch (e) { mk = null; } }
  if (mk && mk.refIndices) { S.market = mk; S.marketAt = 0; }
  /* 공포탐욕 최근 캐시 */
  try { const fg = JSON.parse(lget('stp_fg_v71') || 'null'); if (fg && fg.markets) { S.fg = fg; S.fgAt = 0; } } catch (e) { }
  /* 매크로 스위칭 신호등: 어제 캐시 → 번들 12/24 */
  try { const mc = JSON.parse(lget('stp_macro_v72') || 'null'); if (mc && mc.kodex && mc.kodex.sma200 != null) { S.macro = mc; S.macroAt = 0; } } catch (e) { }
  if (!S.macro) { try { S.macro = (window.STP_FALLBACK && window.STP_FALLBACK.macro) || null; } catch (e) { } }
  /* 오늘 신호 뜬 종목: 어제 캐시 → 번들 signals(12/24) — 0.00초 즉시 표시 */
  try { const sg = JSON.parse(lget('stp_signals_v72') || 'null'); if (sg && Array.isArray(sg.signals)) S.signals = sg; } catch (e) { }
  if (!S.signals) { try { S.signals = (window.STP_FALLBACK && window.STP_FALLBACK.signals) || null; } catch (e) { } }
  /* v8.0.0: 관심종목·보유종목이 번들 스냅샷(12/24)에 있으면 0.00초에 바로 채워 홈 보유 카드 배지를 즉시 계산 */
  try {
    (S.watch || []).concat((S.real || []).map(h => h.sym)).forEach(function (sym) {
      if (sym && !S.quotes[sym]) { const sq = snapshotQuote(sym); if (sq) S.quotes[sym] = sq; }
    });
  } catch (e) { }
  S.liveState = 'loading';
  S.liveErr = '';
}

/* 실시간 갱신은 전부 백그라운드: ① 현재 종목 시세 ② 매크로 신호등 ③ 카탈로그(미니앱만) → 그 뒤 시장·공포탐욕 지연 */
function startBackgroundRefresh() {
  const pQ = liveRefreshQuote({ fresh: true });
  const pX = loadMacroLive(true);
  loadSignalsLive(true);          // 🔥 오늘 신호 뜬 종목 최신화 (조용히)
  ensureCatalog();
  const after = function () { scheduleIdleData(400); };
  Promise.all([pQ, pX]).then(after, after);
  ensureHoldingQuotes();
}
function ensureCatalog() {
  if (S.catalog && S.catalog.length) return;
  if (window.StockEngine && window.StockEngine.catalog) { S.catalog = window.StockEngine.catalog.slice(); return; }
  apiGet('api/load?fg=0').then(r => {
    if (r.ok && r.json && r.json.catalog) {
      S.catalog = r.json.catalog.map(c => Array.isArray(c) ? { symbol: c[0], name: c[1], market: c[2] } : c);
      markDirty(); scheduleRender();
    }
  }, () => { });
}
function retryLoad() {
  S.error = ''; S.fatal = '';
  if (S.quote) { refreshAll(); return; }
  selectSymbol(S.sym || DEFAULT_SYM);
}
function openDefaultSymbol() {
  S.error = ''; S.fatal = '';
  selectSymbol(DEFAULT_SYM);
}
function boot() {
  window.__stpBooted = true;
  try {
    loadPrefs();
    wire();
    if (window.StockEngine && window.StockEngine.warmup) { try { window.StockEngine.warmup(); } catch (e) { } }
    preloadFirstFrame();
    S.booted = true;
    S.updatedAt = Date.now();
    markDirty();
    render();                      // ← 0.00초: 홈·차트·결론까지 완성된 대시보드
    if (S.tab === 'strategy') ensureVerifyData();
    startBackgroundRefresh();      // ← 100% 백그라운드 실시간 갱신
  } catch (e) {
    reportFatal('app_error: ' + String((e && e.message) || e));
  }
}
window.__handleBack = function () {
  const bg = $('#sheetBg');
  if (bg && bg.classList.contains('on')) { closeSheet(); return true; }
  if (S.tab === 'detail') { detailBack(); return true; }
  if (S.tab !== 'home') { goTab('home'); return true; }
  return false;
};
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
else boot();
