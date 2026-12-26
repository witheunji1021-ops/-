(function(global){
'use strict';
const ED = {"CATALOG":[{"symbol":"005930.KS","name":"삼성전자","market":"KR"},{"symbol":"000660.KS","name":"SK하이닉스","market":"KR"},{"symbol":"373220.KS","name":"LG에너지솔루션","market":"KR"},{"symbol":"207940.KS","name":"삼성바이오로직스","market":"KR"},{"symbol":"005380.KS","name":"현대차","market":"KR"},{"symbol":"000270.KS","name":"기아","market":"KR"},{"symbol":"068270.KS","name":"셀트리온","market":"KR"},{"symbol":"005490.KS","name":"POSCO홀딩스","market":"KR"},{"symbol":"051910.KS","name":"LG화학","market":"KR"},{"symbol":"006400.KS","name":"삼성SDI","market":"KR"},{"symbol":"105560.KS","name":"KB금융","market":"KR"},{"symbol":"055550.KS","name":"신한지주","market":"KR"},{"symbol":"086790.KS","name":"하나금융지주","market":"KR"},{"symbol":"316140.KS","name":"우리금융지주","market":"KR"},{"symbol":"028260.KS","name":"삼성물산","market":"KR"},{"symbol":"032830.KS","name":"삼성생명","market":"KR"},{"symbol":"017670.KS","name":"SK텔레콤","market":"KR"},{"symbol":"030200.KS","name":"KT","market":"KR"},{"symbol":"015760.KS","name":"한국전력","market":"KR"},{"symbol":"033780.KS","name":"KT&G","market":"KR"},{"symbol":"066570.KS","name":"LG전자","market":"KR"},{"symbol":"003670.KS","name":"포스코퓨처엠","market":"KR"},{"symbol":"096770.KS","name":"SK이노베이션","market":"KR"},{"symbol":"010950.KS","name":"S-Oil","market":"KR"},{"symbol":"011170.KS","name":"롯데케미칼","market":"KR"},{"symbol":"078930.KS","name":"GS","market":"KR"},{"symbol":"003490.KS","name":"대한항공","market":"KR"},{"symbol":"090430.KS","name":"아모레퍼시픽","market":"KR"},{"symbol":"051900.KS","name":"LG생활건강","market":"KR"},{"symbol":"271560.KS","name":"오리온","market":"KR"},{"symbol":"004370.KS","name":"농심","market":"KR"},{"symbol":"097950.KS","name":"CJ제일제당","market":"KR"},{"symbol":"000080.KS","name":"하이트진로","market":"KR"},{"symbol":"012450.KS","name":"한화에어로스페이스","market":"KR"},{"symbol":"034020.KS","name":"두산에너빌리티","market":"KR"},{"symbol":"329180.KS","name":"HD현대중공업","market":"KR"},{"symbol":"042660.KS","name":"한화오션","market":"KR"},{"symbol":"010140.KS","name":"삼성중공업","market":"KR"},{"symbol":"009540.KS","name":"HD한국조선해양","market":"KR"},{"symbol":"064350.KS","name":"현대로템","market":"KR"},{"symbol":"047810.KS","name":"한국항공우주","market":"KR"},{"symbol":"079550.KS","name":"LIG넥스원","market":"KR"},{"symbol":"272210.KS","name":"한화시스템","market":"KR"},{"symbol":"034220.KS","name":"LG디스플레이","market":"KR"},{"symbol":"009150.KS","name":"삼성전기","market":"KR"},{"symbol":"018260.KS","name":"삼성에스디에스","market":"KR"},{"symbol":"011200.KS","name":"HMM","market":"KR"},{"symbol":"161390.KS","name":"한국타이어","market":"KR"},{"symbol":"241560.KS","name":"두산밥캣","market":"KR"},{"symbol":"000810.KS","name":"삼성화재","market":"KR"},{"symbol":"088350.KS","name":"한화생명","market":"KR"},{"symbol":"138040.KS","name":"메리츠금융지주","market":"KR"},{"symbol":"323410.KS","name":"카카오뱅크","market":"KR"},{"symbol":"377300.KS","name":"카카오페이","market":"KR"},{"symbol":"035420.KS","name":"NAVER","market":"KR"},{"symbol":"035720.KS","name":"카카오","market":"KR"},{"symbol":"259960.KS","name":"크래프톤","market":"KR"},{"symbol":"036570.KS","name":"엔씨소프트","market":"KR"},{"symbol":"251270.KS","name":"넷마블","market":"KR"},{"symbol":"263750.KS","name":"펄어비스","market":"KR"},{"symbol":"302440.KS","name":"SK바이오사이언스","market":"KR"},{"symbol":"326030.KS","name":"SK바이오팜","market":"KR"},{"symbol":"000100.KS","name":"유한양행","market":"KR"},{"symbol":"128940.KS","name":"한미약품","market":"KR"},{"symbol":"069620.KS","name":"대웅제약","market":"KR"},{"symbol":"001040.KS","name":"CJ","market":"KR"},{"symbol":"003550.KS","name":"LG","market":"KR"},{"symbol":"021240.KS","name":"코웨이","market":"KR"},{"symbol":"139480.KS","name":"이마트","market":"KR"},{"symbol":"023530.KS","name":"롯데쇼핑","market":"KR"},{"symbol":"282330.KS","name":"BGF리테일","market":"KR"},{"symbol":"007310.KS","name":"오뚜기","market":"KR"},{"symbol":"352820.KS","name":"하이브","market":"KR"},{"symbol":"010130.KS","name":"고려아연","market":"KR"},{"symbol":"000880.KS","name":"한화","market":"KR"},{"symbol":"267250.KS","name":"HD현대","market":"KR"},{"symbol":"039490.KS","name":"키움증권","market":"KR"},{"symbol":"005940.KS","name":"NH투자증권","market":"KR"},{"symbol":"006800.KS","name":"미래에셋증권","market":"KR"},{"symbol":"016360.KS","name":"삼성증권","market":"KR"},{"symbol":"029780.KS","name":"삼성카드","market":"KR"},{"symbol":"402340.KS","name":"SK스퀘어","market":"KR"},{"symbol":"361610.KS","name":"SK아이이테크놀로지","market":"KR"},{"symbol":"247540.KQ","name":"에코프로비엠","market":"KR"},{"symbol":"086520.KQ","name":"에코프로","market":"KR"},{"symbol":"196170.KQ","name":"알테오젠","market":"KR"},{"symbol":"028300.KQ","name":"HLB","market":"KR"},{"symbol":"000250.KQ","name":"삼천당제약","market":"KR"},{"symbol":"058470.KQ","name":"리노공업","market":"KR"},{"symbol":"039030.KQ","name":"이오테크닉스","market":"KR"},{"symbol":"403870.KQ","name":"HPSP","market":"KR"},{"symbol":"240810.KQ","name":"원익IPS","market":"KR"},{"symbol":"084370.KQ","name":"유진테크","market":"KR"},{"symbol":"357780.KQ","name":"솔브레인","market":"KR"},{"symbol":"042700.KQ","name":"한미반도체","market":"KR"},{"symbol":"293490.KQ","name":"카카오게임즈","market":"KR"},{"symbol":"112040.KQ","name":"위메이드","market":"KR"},{"symbol":"041510.KQ","name":"에스엠","market":"KR"},{"symbol":"035900.KQ","name":"JYP Ent.","market":"KR"},{"symbol":"122870.KQ","name":"와이지엔터테인먼트","market":"KR"},{"symbol":"214150.KQ","name":"클래시스","market":"KR"},{"symbol":"145020.KQ","name":"휴젤","market":"KR"},{"symbol":"086900.KQ","name":"메디톡스","market":"KR"},{"symbol":"005290.KQ","name":"동진쎄미켐","market":"KR"},{"symbol":"095340.KQ","name":"ISC","market":"KR"},{"symbol":"298380.KQ","name":"에이비엘바이오","market":"KR"},{"symbol":"141080.KQ","name":"리가켐바이오","market":"KR"},{"symbol":"068760.KQ","name":"셀트리온제약","market":"KR"},{"symbol":"290650.KQ","name":"엘앤씨바이오","market":"KR"},{"symbol":"222800.KQ","name":"심텍","market":"KR"},{"symbol":"237690.KQ","name":"에스티팜","market":"KR"},{"symbol":"195940.KQ","name":"HK이노엔","market":"KR"},{"symbol":"041830.KQ","name":"인바디","market":"KR"},{"symbol":"328130.KQ","name":"루닛","market":"KR"},{"symbol":"069500.KS","name":"KODEX 200","market":"KR"},{"symbol":"102110.KS","name":"TIGER 200","market":"KR"},{"symbol":"122630.KS","name":"KODEX 레버리지","market":"KR"},{"symbol":"114800.KS","name":"KODEX 인버스","market":"KR"},{"symbol":"233740.KS","name":"KODEX 코스닥150레버리지","market":"KR"},{"symbol":"229200.KS","name":"KODEX 코스닥150","market":"KR"},{"symbol":"360750.KS","name":"TIGER 미국S&P500","market":"KR"},{"symbol":"133690.KS","name":"TIGER 미국나스닥100","market":"KR"},{"symbol":"379800.KS","name":"KODEX 미국S&P500TR","market":"KR"},{"symbol":"381170.KS","name":"TIGER 미국테크TOP10 INDXX","market":"KR"},{"symbol":"091160.KS","name":"KODEX 반도체","market":"KR"},{"symbol":"305720.KS","name":"KODEX 2차전지산업","market":"KR"},{"symbol":"371160.KS","name":"TIGER 차이나항셍테크","market":"KR"},{"symbol":"148020.KS","name":"RISE 200","market":"KR"},{"symbol":"252670.KS","name":"KODEX 200선물인버스2X","market":"KR"},{"symbol":"251340.KS","name":"KODEX 코스닥150선물인버스","market":"KR"},{"symbol":"GOOGL","name":"알파벳 Class A","market":"US"},{"symbol":"GOOG","name":"알파벳 Class C","market":"US"},{"symbol":"AAPL","name":"애플","market":"US"},{"symbol":"MSFT","name":"마이크로소프트","market":"US"},{"symbol":"NVDA","name":"엔비디아","market":"US"},{"symbol":"TSLA","name":"테슬라","market":"US"},{"symbol":"AMZN","name":"아마존","market":"US"},{"symbol":"META","name":"메타","market":"US"},{"symbol":"AVGO","name":"브로드컴","market":"US"},{"symbol":"TSM","name":"TSMC","market":"US"},{"symbol":"AMD","name":"AMD","market":"US"},{"symbol":"INTC","name":"인텔","market":"US"},{"symbol":"MU","name":"마이크론","market":"US"},{"symbol":"QCOM","name":"퀄컴","market":"US"},{"symbol":"NFLX","name":"넷플릭스","market":"US"},{"symbol":"PLTR","name":"팔란티어","market":"US"},{"symbol":"ORCL","name":"오라클","market":"US"},{"symbol":"CRM","name":"세일즈포스","market":"US"},{"symbol":"ADBE","name":"어도비","market":"US"},{"symbol":"JPM","name":"JP모건","market":"US"},{"symbol":"BRK-B","name":"버크셔해서웨이","market":"US"},{"symbol":"V","name":"비자","market":"US"},{"symbol":"MA","name":"마스터카드","market":"US"},{"symbol":"COST","name":"코스트코","market":"US"},{"symbol":"WMT","name":"월마트","market":"US"},{"symbol":"XOM","name":"엑슨모빌","market":"US"},{"symbol":"LLY","name":"일라이릴리","market":"US"},{"symbol":"KO","name":"코카콜라","market":"US"},{"symbol":"PEP","name":"펩시","market":"US"},{"symbol":"DIS","name":"디즈니","market":"US"},{"symbol":"BA","name":"보잉","market":"US"},{"symbol":"CAT","name":"캐터필러","market":"US"},{"symbol":"UBER","name":"우버","market":"US"},{"symbol":"MSTR","name":"스트래티지","market":"US"},{"symbol":"COIN","name":"코인베이스","market":"US"},{"symbol":"HOOD","name":"로빈후드","market":"US"},{"symbol":"QQQ","name":"나스닥100 (QQQ)","market":"US"},{"symbol":"SPY","name":"S&P500 ETF (SPY)","market":"US"},{"symbol":"VOO","name":"뱅가드 S&P500 (VOO)","market":"US"},{"symbol":"DIA","name":"다우존스 ETF (DIA)","market":"US"},{"symbol":"IWM","name":"러셀2000 (IWM)","market":"US"},{"symbol":"TQQQ","name":"나스닥100 3X (TQQQ)","market":"US"},{"symbol":"SOXL","name":"반도체 3X (SOXL)","market":"US"},{"symbol":"SCHD","name":"배당성장 (SCHD)","market":"US"},{"symbol":"VTI","name":"전체시장 (VTI)","market":"US"},{"symbol":"BTC-USD","name":"비트코인","market":"CRYPTO"},{"symbol":"ETH-USD","name":"이더리움","market":"CRYPTO"},{"symbol":"SOL-USD","name":"솔라나","market":"CRYPTO"},{"symbol":"XRP-USD","name":"리플","market":"CRYPTO"},{"symbol":"DOGE-USD","name":"도지코인","market":"CRYPTO"},{"symbol":"^KS11","name":"코스피","market":"INDEX"},{"symbol":"^KQ11","name":"코스닥","market":"INDEX"},{"symbol":"^IXIC","name":"나스닥 종합","market":"INDEX"},{"symbol":"^GSPC","name":"S&P 500","market":"INDEX"},{"symbol":"^DJI","name":"다우존스","market":"INDEX"},{"symbol":"^VIX","name":"VIX","market":"INDEX"},{"symbol":"^VXN","name":"VXN","market":"INDEX"},{"symbol":"^TNX","name":"미 10년물","market":"INDEX"},{"symbol":"DX-Y.NYB","name":"달러인덱스","market":"INDEX"},{"symbol":"KRW=X","name":"원/달러 환율","market":"INDEX"}],"KR_NAME":{"005930":"삼성전자","000660":"SK하이닉스","373220":"LG에너지솔루션","207940":"삼성바이오로직스","005380":"현대차","000270":"기아","068270":"셀트리온","005490":"POSCO홀딩스","051910":"LG화학","006400":"삼성SDI","105560":"KB금융","055550":"신한지주","086790":"하나금융지주","316140":"우리금융지주","028260":"삼성물산","032830":"삼성생명","017670":"SK텔레콤","030200":"KT","015760":"한국전력","033780":"KT&G","066570":"LG전자","003670":"포스코퓨처엠","096770":"SK이노베이션","010950":"S-Oil","011170":"롯데케미칼","078930":"GS","003490":"대한항공","090430":"아모레퍼시픽","051900":"LG생활건강","271560":"오리온","004370":"농심","097950":"CJ제일제당","000080":"하이트진로","012450":"한화에어로스페이스","034020":"두산에너빌리티","329180":"HD현대중공업","042660":"한화오션","010140":"삼성중공업","009540":"HD한국조선해양","064350":"현대로템","047810":"한국항공우주","079550":"LIG넥스원","272210":"한화시스템","034220":"LG디스플레이","009150":"삼성전기","018260":"삼성에스디에스","011200":"HMM","161390":"한국타이어","241560":"두산밥캣","000810":"삼성화재","088350":"한화생명","138040":"메리츠금융지주","323410":"카카오뱅크","377300":"카카오페이","035420":"NAVER","035720":"카카오","259960":"크래프톤","036570":"엔씨소프트","251270":"넷마블","263750":"펄어비스","302440":"SK바이오사이언스","326030":"SK바이오팜","000100":"유한양행","128940":"한미약품","069620":"대웅제약","001040":"CJ","003550":"LG","021240":"코웨이","139480":"이마트","023530":"롯데쇼핑","282330":"BGF리테일","007310":"오뚜기","352820":"하이브","010130":"고려아연","000880":"한화","267250":"HD현대","039490":"키움증권","005940":"NH투자증권","006800":"미래에셋증권","016360":"삼성증권","029780":"삼성카드","402340":"SK스퀘어","361610":"SK아이이테크놀로지","247540":"에코프로비엠","086520":"에코프로","196170":"알테오젠","028300":"HLB","000250":"삼천당제약","058470":"리노공업","039030":"이오테크닉스","403870":"HPSP","240810":"원익IPS","084370":"유진테크","357780":"솔브레인","042700":"한미반도체","293490":"카카오게임즈","112040":"위메이드","041510":"에스엠","035900":"JYP Ent.","122870":"와이지엔터테인먼트","214150":"클래시스","145020":"휴젤","086900":"메디톡스","005290":"동진쎄미켐","095340":"ISC","298380":"에이비엘바이오","141080":"리가켐바이오","068760":"셀트리온제약","290650":"엘앤씨바이오","222800":"심텍","237690":"에스티팜","195940":"HK이노엔","041830":"인바디","328130":"루닛","069500":"KODEX 200","102110":"TIGER 200","122630":"KODEX 레버리지","114800":"KODEX 인버스","233740":"KODEX 코스닥150레버리지","229200":"KODEX 코스닥150","360750":"TIGER 미국S&P500","133690":"TIGER 미국나스닥100","379800":"KODEX 미국S&P500TR","381170":"TIGER 미국테크TOP10 INDXX","091160":"KODEX 반도체","305720":"KODEX 2차전지산업","371160":"TIGER 차이나항셍테크","148020":"RISE 200","252670":"KODEX 200선물인버스2X","251340":"KODEX 코스닥150선물인버스"},"US_NAME":{"GOOGL":"알파벳 Class A","GOOG":"알파벳 Class C","AAPL":"애플","MSFT":"마이크로소프트","NVDA":"엔비디아","TSLA":"테슬라","AMZN":"아마존","META":"메타","AVGO":"브로드컴","TSM":"TSMC","AMD":"AMD","INTC":"인텔","MU":"마이크론","QCOM":"퀄컴","NFLX":"넷플릭스","PLTR":"팔란티어","ORCL":"오라클","CRM":"세일즈포스","ADBE":"어도비","JPM":"JP모건","BRK-B":"버크셔해서웨이","V":"비자","MA":"마스터카드","COST":"코스트코","WMT":"월마트","XOM":"엑슨모빌","LLY":"일라이릴리","KO":"코카콜라","PEP":"펩시","DIS":"디즈니","BA":"보잉","CAT":"캐터필러","UBER":"우버","MSTR":"스트래티지","COIN":"코인베이스","HOOD":"로빈후드","QQQ":"나스닥100 (QQQ)","SPY":"S&P500 ETF (SPY)","VOO":"뱅가드 S&P500 (VOO)","DIA":"다우존스 ETF (DIA)","IWM":"러셀2000 (IWM)","TQQQ":"나스닥100 3X (TQQQ)","SOXL":"반도체 3X (SOXL)","SCHD":"배당성장 (SCHD)","VTI":"전체시장 (VTI)"},"CR_NAME":{"BTC-USD":"비트코인","ETH-USD":"이더리움","SOL-USD":"솔라나","XRP-USD":"리플","DOGE-USD":"도지코인"},"IDX_NAME":{"^KS11":"코스피","^KQ11":"코스닥","^IXIC":"나스닥 종합","^GSPC":"S&P 500","^DJI":"다우존스","^VIX":"VIX","^VXN":"VXN","^TNX":"미 10년물","DX-Y.NYB":"달러인덱스","KRW=X":"원/달러 환율"},"EXCHANGE_KR":{"NMS":"나스닥 증권거래소","NGM":"나스닥 증권거래소","NCM":"나스닥 증권거래소","NAS":"나스닥 증권거래소","NYQ":"뉴욕 증권거래소(NYSE)","PCX":"NYSE Arca","ASE":"NYSE American","BTS":"Cboe BZX","KSC":"코스피 유가증권시장","KSE":"코스피 유가증권시장","KOE":"코스닥시장","KOSDAQ":"코스닥시장","CXI":"Cboe 지수","CGI":"Cboe 지수","WCB":"Cboe 지수","NYB":"ICE 선물","CCC":"암호화폐","CCY":"외환","SNP":"S&P 다우존스 지수","NIM":"나스닥 지수"},"FG_MARKETS":{"KOSPI":{"name":"코스피","symbol":"^KS11","kind":"index"},"KOSDAQ":{"name":"코스닥","symbol":"^KQ11","kind":"index"},"CRYPTO":{"name":"암호화폐","symbol":"BTC-USD","kind":"crypto"},"NASDAQ":{"name":"나스닥","symbol":"^IXIC","kind":"vxn"},"DOW":{"name":"다우존스","symbol":"^DJI","kind":"index"}},"MARKET_SYMBOLS":["^KS11","^KQ11","^IXIC","^GSPC","^VIX","DX-Y.NYB","^TNX","BTC-USD","KRW=X","^VXN","^DJI","QQQ"],"TXT_MAP":{"extreme fear":"극단 공포","fear":"공포","neutral":"중립","greed":"탐욕","extreme greed":"극단 탐욕"},"V3_KR_ETF":["069500.KS","091160.KS","102110.KS","114800.KS","122630.KS","133690.KS","148020.KS","161510.KS","229200.KS","233740.KS","251340.KS","252670.KS","278530.KS","305720.KS","329200.KS","360750.KS","371160.KS","379800.KS","381170.KS","411060.KS"],"V3_US_ETF":["ARKK","DIA","EWY","GLD","HYG","IEF","IVV","IWM","JEPI","QQQ","SCHD","SHY","SLV","SMH","SOXX","SPY","TLT","VNQ","VOO","VT","VTI","VUG","VWO","VYM","XLB","XLC","XLE","XLF","XLI","XLK","XLP","XLU","XLV","XLY"],"US_ETF_SET":["DIA","IWM","QQQ","SCHD","SOXL","SPY","TQQQ","VOO","VTI"],"KR_ETF_PREFIX":["KODEX","TIGER","RISE","ARIRANG","ACE","PLUS","SOL","HANARO","TIMEFOLIO","1Q","KOSEF","WOORI","FOCUS","BNK","마이다스","히어로즈","파워","히어로"],"NAVER_IDX_MAP":{"KOSPI":"^KS11","KOSDAQ":"^KQ11","KPI200":"^KS200","KPI100":"^KS100"},"YAHOO_OK_EXCH":["ASE","BTS","KOE","KOSDAQ","KSC","KSE","NCM","NGM","NMS","NYQ","PCX"],"V4_UNIVERSE_N":172,"V4_NAMES":{"fear_reversal":"찐공포 역추세","keltner_breakout":"켈트너 채널 돌파","rsi_meanrev":"RSI 평균회귀","adx_trend":"ADX 추세추종","dual_rsi":"듀얼 타임프레임 RSI","donchian":"돈치안 돌파 (터틀)","tom_rsi2":"TOM+RSI(2) 극단","double7":"Double 7s","buy_hold":"단순 보유 (Buy & Hold)"},"V4_DESC":{"fear_reversal":"4조건(또는 100일선 위 완화) 찐공포 매수 → RSI 65+·BB 상단·20봉 고점·ATR 2.5배 손절(코인 2.0)","keltner_breakout":"종가 > EMA20 + 2.0×ATR14 진입 → 종가 < EMA20 청산","rsi_meanrev":"RSI(14) ≤ 25 진입 → RSI ≥ 65 또는 +12%/−8% 청산 (2구간 P2 약세 주의)","adx_trend":"20일선 상향 + ADX(14) ≥ 23 + +DI > −DI 진입 → 20일선 종가 이탈 청산","dual_rsi":"200일선 위 RSI ≤ 30(눌림) · 아래 RSI ≤ 25(패닉) 진입 → RSI ≥ 65 또는 +12%/−8%","donchian":"20일 고점 돌파 진입 → 20일 저점 이탈 청산 (터틀 · 3구간 모두 PF>1)","tom_rsi2":"v4 신규: 월말 3거래일+월초 3거래일(TOM) 구간에 Close>SMA200 & RSI(2)<5 → Close>SMA5 (최대 10일). 승률 74.1%·MDD −5.3%","double7":"v4 신규: Close>SMA200 & Close ≤ 7일 종가 최저 → Close ≥ 7일 종가 최고 청산. 승률 68.5%","buy_hold":"첫 봉 종가 매수 → 마지막 봉 종가 보유"},"V4_ORDER":["fear_reversal","keltner_breakout","rsi_meanrev","adx_trend","dual_rsi","donchian","tom_rsi2","double7","buy_hold"],"V4_BENCH":{"한국 개별주":{"n":49,"s":{"fear_reversal":[81.6,77.6,2.52,0.41,0.29,-22.0,63.0,181],"keltner_breakout":[57.1,53.1,1.41,0.19,0.07,-34.7,35.6,486],"rsi_meanrev":[72.5,59.2,3.53,0.59,0.4,-5.5,59.8,112],"adx_trend":[46.9,36.7,0.92,-0.01,-0.12,-40.0,27.9,823],"dual_rsi":[66.7,57.1,2.11,0.32,0.2,-10.9,57.1,133],"donchian":[59.2,55.1,1.31,0.22,0.02,-46.1,37.9,443],"tom_rsi2":[79.2,77.6,3.43,0.42,0.36,-7.8,72.4,203],"double7":[79.6,75.5,1.55,0.41,0.24,-29.5,67.1,1176]}},"미국 개별주":{"n":66,"s":{"fear_reversal":[81.8,78.8,2.41,0.45,0.33,-16.75,63.1,331],"keltner_breakout":[74.2,65.2,1.52,0.29,0.14,-23.3,38.6,753],"rsi_meanrev":[80.7,68.2,2.91,0.43,0.3,-10.0,60.6,188],"adx_trend":[59.1,57.6,1.28,0.19,0.08,-23.2,33.4,999],"dual_rsi":[86.9,80.3,2.25,0.43,0.33,-12.85,60.2,241],"donchian":[78.8,71.2,2.0,0.46,0.24,-32.95,44.9,619],"tom_rsi2":[71.9,69.7,3.62,0.34,0.28,-4.75,69.3,274],"double7":[74.2,71.2,1.54,0.43,0.24,-22.45,68.8,1750]}},"국내 ETF":{"n":20,"s":{"fear_reversal":[57.9,55.0,1.18,0.11,0.03,-20.45,41.0,117],"keltner_breakout":[65.0,65.0,2.92,0.83,0.59,-23.55,41.0,217],"rsi_meanrev":[80.0,80.0,2.0,0.34,0.21,-14.4,48.9,94],"adx_trend":[65.0,65.0,2.01,0.51,0.34,-28.0,36.8,299],"dual_rsi":[70.0,65.0,1.32,0.12,0.04,-14.65,46.1,102],"donchian":[65.0,65.0,5.29,1.0,1.14,-23.7,45.6,149],"tom_rsi2":[75.0,75.0,5.69,0.34,0.28,-6.5,74.6,71],"double7":[65.0,65.0,1.44,0.33,0.17,-21.55,67.9,464]}},"미국 ETF":{"n":34,"s":{"fear_reversal":[88.2,88.2,5.26,0.64,0.61,-8.1,72.9,144],"keltner_breakout":[61.8,61.8,1.17,0.14,0.06,-12.35,31.4,420],"rsi_meanrev":[93.9,88.2,9.99,0.54,0.7,-5.95,83.3,54],"adx_trend":[61.8,61.8,1.38,0.23,0.11,-11.7,33.5,427],"dual_rsi":[84.8,82.4,9.99,0.59,0.65,-6.7,76.8,82],"donchian":[76.5,76.5,1.83,0.39,0.26,-13.8,46.6,328],"tom_rsi2":[91.2,91.2,9.99,0.7,0.83,-1.65,87.1,147],"double7":[76.5,76.5,1.8,0.57,0.4,-12.55,73.8,1056]}},"코인":{"n":3,"s":{"fear_reversal":[33.3,33.3,0.98,0.01,-0.07,-42.5,38.1,42],"keltner_breakout":[66.7,66.7,1.56,0.39,0.18,-40.3,39.0,41],"rsi_meanrev":[33.3,33.3,0.75,-0.18,-0.14,-31.0,40.6,32],"adx_trend":[66.7,66.7,1.17,0.12,0.01,-43.8,31.7,63],"dual_rsi":[33.3,33.3,0.62,-0.33,-0.19,-36.6,38.2,34],"donchian":[66.7,66.7,1.41,0.29,0.09,-50.3,42.1,38],"tom_rsi2":[66.7,66.7,9.99,0.5,0.76,-2.8,63.6,11],"double7":[33.3,33.3,0.54,-0.38,-0.36,-62.2,56.3,87]}},"전체":{"n":172,"s":{"fear_reversal":[79.5,76.7,2.33,0.43,0.32,-17.4,60.4,815],"keltner_breakout":[65.7,61.0,1.41,0.22,0.08,-24.45,36.6,1917],"rsi_meanrev":[80.4,70.3,4.23,0.5,0.37,-8.35,59.4,480],"adx_trend":[57.0,53.5,1.19,0.12,0.04,-26.8,32.1,2611],"dual_rsi":[78.0,71.5,2.25,0.43,0.3,-12.6,58.1,592],"donchian":[70.9,66.9,1.65,0.34,0.19,-34.7,43.3,1577],"tom_rsi2":[78.1,76.7,5.58,0.44,0.45,-4.75,74.4,706],"double7":[74.4,72.1,1.52,0.4,0.23,-24.25,69.2,4533]}}},"V4_WF":{"한국 개별주":{"fear_reversal":[1,1,1],"keltner_breakout":[0,1,1],"rsi_meanrev":[1,0,1],"adx_trend":[0,1,1],"dual_rsi":[1,0,1],"donchian":[1,1,1],"tom_rsi2":[1,1,1],"double7":[1,0,1]},"미국 개별주":{"fear_reversal":[1,1,1],"keltner_breakout":[1,1,1],"rsi_meanrev":[1,0,1],"adx_trend":[1,1,1],"dual_rsi":[1,1,1],"donchian":[1,1,1],"tom_rsi2":[1,1,1],"double7":[1,1,1]},"국내 ETF":{"fear_reversal":[1,0,1],"keltner_breakout":[1,1,1],"rsi_meanrev":[0,0,1],"adx_trend":[1,0,1],"dual_rsi":[0,0,1],"donchian":[1,1,1],"tom_rsi2":[0,1,1],"double7":[1,0,1]},"미국 ETF":{"fear_reversal":[1,0,1],"keltner_breakout":[0,1,1],"rsi_meanrev":[1,0,1],"adx_trend":[0,0,1],"dual_rsi":[1,0,1],"donchian":[1,1,1],"tom_rsi2":[1,1,1],"double7":[1,1,1]},"코인":{"fear_reversal":[1,1,1],"keltner_breakout":[1,1,1],"rsi_meanrev":[1,0,1],"adx_trend":[1,1,1],"dual_rsi":[1,0,0],"donchian":[1,1,1],"tom_rsi2":[0,1,1],"double7":[1,1,0]},"전체":{"fear_reversal":[1,1,1],"keltner_breakout":[1,1,1],"rsi_meanrev":[1,0,1],"adx_trend":[0,1,1],"dual_rsi":[1,0,1],"donchian":[1,1,1],"tom_rsi2":[1,1,1],"double7":[1,1,1]}},"V4_GLOB_DOTS":{"fear_reversal":[1,1,1],"keltner_breakout":[1,1,1],"rsi_meanrev":[1,0,1],"adx_trend":[0,1,1],"dual_rsi":[1,0,1],"donchian":[1,1,1],"tom_rsi2":[1,1,1],"double7":[1,1,1]},"V4_COST":{"fear_reversal":{"c50PF":1.94,"c50Surv":80.2,"ok":true,"wf33":35.8,"win":60.0,"pf":2.19,"sh":0.37,"cal":0.24,"mdd":-18.2,"etf":false},"keltner_breakout":{"c50PF":1.38,"c50Surv":65.1,"ok":true,"wf33":30.4,"win":39.3,"pf":1.6,"sh":0.32,"cal":0.15,"mdd":-26.65,"etf":false},"rsi_meanrev":{"c50PF":3.24,"c50Surv":80.2,"ok":true,"wf33":25.6,"win":61.2,"pf":3.84,"sh":0.45,"cal":0.29,"mdd":-10.45,"etf":true},"adx_trend":{"c50PF":1.19,"c50Surv":58.1,"ok":true,"wf33":20.3,"win":33.7,"pf":1.42,"sh":0.24,"cal":0.11,"mdd":-27.35,"etf":false},"dual_rsi":{"c50PF":2.14,"c50Surv":79.0,"ok":true,"wf33":25.4,"win":59.8,"pf":2.46,"sh":0.42,"cal":0.24,"mdd":-13.75,"etf":true},"donchian":{"c50PF":1.83,"c50Surv":69.2,"ok":true,"wf33":43.6,"win":44.0,"pf":2.07,"sh":0.45,"cal":0.26,"mdd":-36.25,"etf":false},"tom_rsi2":{"c50PF":2.84,"c50Surv":71.9,"ok":true,"wf33":43.1,"win":74.1,"pf":4.43,"sh":0.42,"cal":0.33,"mdd":-5.3,"etf":true},"double7":{"c50PF":1.27,"c50Surv":62.8,"ok":true,"wf33":39.0,"win":68.5,"pf":1.5,"sh":0.39,"cal":0.19,"mdd":-26.05,"etf":false}},"V4_ENSEMBLES":[{"id":"W1","name":"① 고승률·저낙폭 W1","short":"① 고승률·저낙폭 W1","recipe":"TOM+RSI(2) 25% · CRSI 20% · 10일선 눌림 15% · Double7 20% · 찐공포+IBS 20% (각 × 변동성 배수)","weights":[["tom_rs2",0.25,true],["crsi10_ma5",0.2,true],["mr10_ma10",0.15,true],["double7",0.2,true],["fr_ibs35",0.2,true]],"dots":[1,1,1],"rc":99.7,"wf33":53.7,"p3":{"winRate":68.0,"pf":1.67,"sharpe":0.48,"calmar":0.35,"mdd":-6.5,"surv":84.9,"cum":9.75},"c50":{"pf":1.43,"surv":73.3,"wf33":34.9},"groups":{"한국 개별주":{"winRate":67.5,"pf":1.73,"sharpe":0.48,"calmar":0.36,"mdd":-8.0,"surv":85.7,"trades":3078,"wf33":51.2},"미국 개별주":{"winRate":67.9,"pf":1.75,"sharpe":0.53,"calmar":0.38,"mdd":-6.6,"surv":83.3,"trades":4201,"wf33":58.3},"국내 ETF":{"winRate":63.3,"pf":1.53,"sharpe":0.43,"calmar":0.23,"mdd":-8.1,"surv":75.0,"trades":1101,"wf33":46.2},"미국 ETF":{"winRate":72.5,"pf":1.97,"sharpe":0.74,"calmar":0.68,"mdd":-3.05,"surv":94.1,"trades":1996,"wf33":51.5},"코인":{"winRate":60.2,"pf":1.49,"sharpe":0.5,"calmar":0.27,"mdd":-16.4,"surv":66.7,"trades":284,"wf33":50.0},"전체":{"winRate":68.0,"pf":1.67,"sharpe":0.48,"calmar":0.35,"mdd":-6.5,"surv":84.9,"trades":10660,"wf33":53.7}}},{"id":"B4","name":"② Sharpe·Calmar 올라운더 B4","short":"② Sharpe·Calmar 올라운더 B4","recipe":"RSI(2) 20% · CRSI 20% · 떨사오팔 20% · 찐공포+IBS 20% · 돈치안 20% (동일비중 × 변동성 배수)","weights":[["rs2_5_nots",0.2,true],["crsi10_ma5",0.2,true],["dev10_ma5",0.2,true],["fr_ibs35",0.2,true],["v3_donchian",0.2,true]],"dots":[1,1,1],"rc":100.0,"wf33":54.7,"p3":{"winRate":61.6,"pf":1.83,"sharpe":0.62,"calmar":0.41,"mdd":-9.7,"surv":84.3,"cum":15.2},"c50":{"pf":1.46,"surv":79.7,"wf33":36.7},"groups":{"한국 개별주":{"winRate":61.0,"pf":1.56,"sharpe":0.51,"calmar":0.36,"mdd":-13.7,"surv":87.8,"trades":4807,"wf33":43.9},"미국 개별주":{"winRate":61.9,"pf":1.78,"sharpe":0.61,"calmar":0.42,"mdd":-10.2,"surv":83.3,"trades":5640,"wf33":65.0},"국내 ETF":{"winRate":57.8,"pf":2.02,"sharpe":0.65,"calmar":0.37,"mdd":-8.95,"surv":80.0,"trades":1470,"wf33":57.1},"미국 ETF":{"winRate":65.6,"pf":2.09,"sharpe":0.69,"calmar":0.63,"mdd":-3.95,"surv":82.4,"trades":2015,"wf33":48.5},"코인":{"winRate":59.1,"pf":1.64,"sharpe":0.73,"calmar":0.4,"mdd":-18.9,"surv":100.0,"trades":484,"wf33":50.0},"전체":{"winRate":61.6,"pf":1.83,"sharpe":0.62,"calmar":0.41,"mdd":-9.7,"surv":84.3,"trades":14416,"wf33":54.7}}}],"V4_CORR":{"pairs":{"full":{"v3_donchian~v3_fear":0.07,"v3_donchian~fr_ibs35":0.054,"v3_donchian~tom_rs2":0.125,"tom_rs2~fr_ibs35":0.027,"crsi10_ma5~fr_ibs35":0.082,"v3_donchian~rs2_5_nots":0.176,"v3_keltner~v3_donchian":0.786,"v3_fear~v3_dual":0.511,"tom_long~v3_fear":0.208,"tom_long~v3_donchian":0.337,"double7~tom_rs2":0.219,"double7~crsi10_ma5":0.461},"p3":{"v3_donchian~v3_fear":0.084,"v3_donchian~fr_ibs35":0.074,"v3_donchian~tom_rs2":0.162,"tom_rs2~fr_ibs35":0.022,"crsi10_ma5~fr_ibs35":0.171,"v3_donchian~rs2_5_nots":0.244,"v3_keltner~v3_donchian":0.847,"v3_fear~v3_dual":0.593,"tom_long~v3_fear":0.373,"tom_long~v3_donchian":0.267,"double7~tom_rs2":0.283,"double7~crsi10_ma5":0.543}},"withinW1":{"full":0.308,"p3":0.417},"withinB4":{"full":0.29,"p3":0.367}},"V4_BENCH_NOTE":"최근 3년(OOS) 종목별 결과의 자산군 집계 · native 비용 · 3구간 P1/P2/P3 Walk-Forward 검증","V4_REGIME_BEST":{"up":{"primary":"donchian","also":["fear_reversal","adx_trend"],"pf":{"donchian":2.09,"fear_reversal":1.73,"adx_trend":1.49,"keltner_breakout":1.42},"n":351,"note":"상승 국면 OOS PF · 돈치안 20일 고점 돌파가 1위"},"down":{"primary":"fear_reversal","also":["dual_rsi","rsi_meanrev"],"pf":{"fear_reversal":2.06,"dual_rsi":2.04,"rsi_meanrev":2.04,"donchian":1.76},"n":713,"note":"하락 국면 OOS PF · 찐공포 역추세(ATR 2.5)가 1위"},"range":{"primary":"donchian","also":["keltner_breakout"],"pf":{"donchian":2.19,"keltner_breakout":2.05,"fear_reversal":1.49,"dual_rsi":1.42,"adx_trend":1.3},"n":1057,"note":"횡보 국면 OOS PF · 돈치안·켈트너 돌파 우위, RSI 역추세는 표본 1건"},"neutral":{"primary":"dual_rsi","also":["fear_reversal","donchian"],"pf":{"dual_rsi":2.46,"fear_reversal":2.19,"donchian":2.07,"keltner_breakout":1.6,"rsi_meanrev":3.84},"n":172,"note":"혼조 국면 — 200일선 위/아래 분리 규칙(듀얼 RSI)이 균형 우수"}},"REGIME_REC":{"up":{"primary":"donchian","also":["fear_reversal","adx_trend"],"note":"상승 추세 — 돈치안 20일 고점 돌파(청산 20일 저점)가 OOS 상승 국면 PF 2.09로 1위. 추격보다 20일 고점 돌파 확인 후 분할."},"down":{"primary":"fear_reversal","also":["dual_rsi","rsi_meanrev"],"note":"하락 방어 — 찐공포 역추세(ATR 2.5)가 OOS 하락 국면 PF 2.06으로 가장 견고. 신규 매수는 소액 분할만, 현금 비중 우선."},"range":{"primary":"donchian","also":["keltner_breakout"],"note":"횡보·박스권(ADX<20) — 추세 돌파(돈치안 PF 2.19 · 켈트너 PF 2.05)만 유효. RSI 역추세 신호는 이 국면에서 거의 발생하지 않음(172종목 OOS 표본 1건)."},"neutral":{"primary":"dual_rsi","also":["fear_reversal","donchian"],"note":"중립·혼조 — 200일선 위/아래를 나눠 적용하는 듀얼 RSI(≤30/≤25)가 OOS 중앙 PF 2.46·Calmar 0.50으로 균형 우수."}},"V5_ENSEMBLES":[{"id":"W5","name":"① 고승률·저낙폭 W5","short":"① 고승률·저낙폭 W5","recipe":"찐공포+IBS High-1 청산·캡분할매수 40% · TOM+RSI(2) 캡분할매수 30% · CRSI<10 캡분할매수 30% (각 × 변동성 배수)","runtime":true,"tag":"규칙 기반 · 이 종목 실측 가능","weights":[["fr_ibs35_h1_si_A1_cA25",0.4,true],["tom_rs2_si_A1_c10_h15",0.3,true],["crsi10_si_d3_c10_h10",0.3,true]],"dots":[1,1,1],"rc":97.5,"wf33":46.3,"p3":{"winRate":76.7,"pf":2.91,"sharpe":0.57,"calmar":0.52,"mdd":-2.05,"surv":82.0,"trades":3062,"cum":3.4,"pooledPF":2.08},"c50":{"pf":2.1,"surv":73.8,"wf33":null,"winRate":71.9},"groups":{"한국 개별주":{"winRate":77.4,"pf":2.39,"sharpe":0.55,"calmar":0.41,"mdd":-2.5,"surv":89.8,"trades":778,"wf33":41.5},"미국 개별주":{"winRate":76.5,"pf":2.73,"sharpe":0.57,"calmar":0.45,"mdd":-2.55,"surv":81.8,"trades":1252,"wf33":56.7},"국내 ETF":{"winRate":69.6,"pf":2.48,"sharpe":0.47,"calmar":0.45,"mdd":-2.55,"surv":60.0,"trades":358,"wf33":15.4},"미국 ETF":{"winRate":80.8,"pf":5.06,"sharpe":0.86,"calmar":0.71,"mdd":-0.9,"surv":85.3,"trades":599,"wf33":45.5},"코인":{"winRate":73.3,"pf":1.04,"sharpe":0.02,"calmar":0.0,"mdd":-7.4,"surv":66.7,"trades":75,"wf33":50.0}}},{"id":"MetaW","name":"② Meta-W 메타 레이블링","short":"② Meta-W 메타 레이블링","recipe":"TOM+RSI(2) 메타(P≥0.70)+캡분할매수 50% · 찐공포+IBS High-1 메타(P≥0.70)+캡분할매수 50% · GBM(P1+P2 학습→P3 OOS) × 변동성 배수","runtime":false,"tag":"ML 메타 필터 · 172종목 연구 성적","weights":[],"dots":[1,1,1],"rc":97.0,"wf33":66.7,"p3":{"winRate":81.9,"pf":9.99,"sharpe":0.51,"calmar":0.48,"mdd":-1.15,"surv":85.2,"trades":1001,"cum":2.25,"pooledPF":2.76},"c50":{"pf":6.07,"surv":81.1,"wf33":null,"winRate":78.1},"groups":{"한국 개별주":{"winRate":81.5,"pf":6.77,"sharpe":0.44,"calmar":0.44,"mdd":-1.4,"surv":89.8,"trades":270,"wf33":50.0},"미국 개별주":{"winRate":80.5,"pf":9.22,"sharpe":0.52,"calmar":0.46,"mdd":-1.25,"surv":81.8,"trades":421,"wf33":68.3},"국내 ETF":{"winRate":76.3,"pf":7.33,"sharpe":0.42,"calmar":0.39,"mdd":-1.4,"surv":76.5,"trades":93,"wf33":70.0},"미국 ETF":{"winRate":88.3,"pf":9.99,"sharpe":0.79,"calmar":1.29,"mdd":-0.45,"surv":91.2,"trades":197,"wf33":87.1},"코인":{"winRate":80.0,"pf":1.3,"sharpe":0.16,"calmar":0.08,"mdd":-4.6,"surv":66.7,"trades":20,"wf33":0.0}}},{"id":"W2","name":"③ W2 자산군 라우터","short":"③ W2 자산군 라우터","recipe":"자산군별 P1/P2 성적만으로 4개 구성요소 선택(동일비중 25%) — 한국개별주: CRSI·RSI2 VIX게이트 분할매수 / 미국개별주: TOM+RSI2·찐공포IBS·CRSI·RSI2 분할매수 / 국내ETF: CRSI 분할매수 2종 / 미국ETF: CRSI·TOM+RSI2·Double7·CRSI게이트 / 코인: Double7 분할매수","runtime":false,"tag":"자산군 라우터 · 랜덤 87.7(90 미달) 참고안","weights":[],"dots":[1,1,1],"rc":87.7,"wf33":49.3,"p3":{"winRate":77.3,"pf":2.28,"sharpe":0.45,"calmar":0.31,"mdd":-2.15,"surv":76.7,"trades":4044,"cum":2.4,"pooledPF":1.6},"c50":{"pf":1.66,"surv":68.0,"wf33":null,"winRate":71.6},"groups":{"한국 개별주":{"winRate":78.6,"pf":3.21,"sharpe":0.3,"calmar":0.23,"mdd":-1.6,"surv":73.5,"trades":548,"wf33":45.0},"미국 개별주":{"winRate":79.0,"pf":3.04,"sharpe":0.56,"calmar":0.53,"mdd":-1.65,"surv":84.8,"trades":1199,"wf33":55.0},"국내 ETF":{"winRate":62.2,"pf":1.7,"sharpe":0.3,"calmar":0.16,"mdd":-4.8,"surv":60.0,"trades":275,"wf33":27.3},"미국 ETF":{"winRate":79.2,"pf":1.69,"sharpe":0.51,"calmar":0.32,"mdd":-2.9,"surv":76.5,"trades":1869,"wf33":50.0},"코인":{"winRate":63.4,"pf":1.15,"sharpe":0.2,"calmar":0.06,"mdd":-29.7,"surv":66.7,"trades":153,"wf33":100.0}}}],"V5_COMPONENTS":{"fr_ibs35_h1_si_A1_cA25":{"signal":"fr_ibs35","exit":"high1","drop":["atr",1.0],"cap":["atr",2.5],"hold":20},"tom_rs2_si_A1_c10_h15":{"signal":"tom_rsi2","exit":"ma5","drop":["atr",1.0],"cap":["pct",0.1],"hold":15},"crsi10_si_d3_c10_h10":{"signal":"crsi_ma5","exit":"ma5","drop":["pct",0.03],"cap":["pct",0.1],"hold":10}},"V5_BENCH_NOTE":"v5 — 캡 분할매수(1차 50%+2차 50%·평단 손절 캡)·High-1 청산·메타 레이블링 반영 · 172종목 3구간(P1 2015~18·P2 2019~22·P3 OOS 2023~26) native 비용","V6_ENSEMBLES":[{"id":"V6R","name":"① V6-R 규칙형 · VIX 공포+동시성","short":"① V6-R 규칙형 (VIX 20~30 & 동시성≥2)","recipe":"Double7 40% · TOM+RSI(2) 20% · CRSI<10 20% · 찐공포+IBS 20% — 각각 동시성(다른 역추세 신호 ≥2) & VIX 20~30 게이트 · 3단 캡 분할매수(20/30/50 · -1/-2ATR · 평단 캡 2.5ATR/-10%) · 0.5ATR 목표 익절 + 기본 청산 · 최대 10~20일 · 변동성 배수","runtime":true,"tag":"규칙 기반 · 이 종목 실측 가능","weights":[["d7",0.4,true],["tom_rs2",0.2,true],["crsi10",0.2,true],["fr_ibs35",0.2,true]],"dots":[1,1,1],"rc":71.7,"wf33":51.8,"p3":{"winRate":91.4,"pf":9.99,"pooledPF":2.75,"sharpe":0.53,"calmar":0.59,"mdd":-0.4,"surv":83.0,"trades":1960,"cum":0.8,"worst":-5.47},"c50":{"pf":9.99,"pooledPF":2.23,"surv":77.2,"wf33":null,"winRate":88.5},"groups":{"한국 개별주":{"winRate":89.7,"pf":null,"sharpe":0.52,"calmar":1.18,"mdd":-0.77,"surv":null,"trades":506,"wf33":57.9},"미국 개별주":{"winRate":93.7,"pf":null,"sharpe":0.52,"calmar":1.03,"mdd":-0.89,"surv":null,"trades":821,"wf33":51.7},"국내 ETF":{"winRate":80.1,"pf":null,"sharpe":0.2,"calmar":0.43,"mdd":-0.74,"surv":null,"trades":181,"wf33":66.7},"미국 ETF":{"winRate":94.8,"pf":null,"sharpe":0.7,"calmar":0.93,"mdd":-0.32,"surv":null,"trades":404,"wf33":40.7},"코인":{"winRate":83.3,"pf":null,"sharpe":-0.12,"calmar":-0.04,"mdd":-3.0,"surv":null,"trades":48,"wf33":0.0}}},{"id":"V6R3","name":"② V6-R3 규칙형 · 동시성≥3 (VIX 불필요)","short":"② V6-R3 규칙형 (동시성≥3 · VIX 불필요)","recipe":"Double7 40% · TOM+RSI(2) 20% · CRSI<10 20% · 찐공포+IBS 20% — 각각 다른 역추세 신호 ≥3 동시 점등 게이트(VIX·브레드스 불필요, 종목 지표만으로 계산) · 3단 캡 분할매수 · 0.5ATR 목표 익절 · 최대 10~20일 · 변동성 배수","runtime":true,"tag":"규칙 기반 · VIX 없이 이 종목 실측 가능","weights":[["d7_o3",0.4,true],["tom_rs2_o3",0.2,true],["crsi10_o3",0.2,true],["fr_ibs35_o3",0.2,true]],"dots":[1,1,1],"rc":72.0,"wf33":39.6,"p3":{"winRate":90.1,"pf":3.74,"pooledPF":1.73,"sharpe":0.47,"calmar":0.35,"mdd":-1.3,"surv":75.0,"trades":4126,"cum":0.9,"worst":-6.67},"c50":{"pf":2.15,"pooledPF":1.43,"surv":70.9,"wf33":null,"winRate":87.6},"groups":{"한국 개별주":{"winRate":88.9,"pf":null,"sharpe":0.37,"calmar":0.47,"mdd":-2.3,"surv":null,"trades":1312,"wf33":34.1},"미국 개별주":{"winRate":90.8,"pf":null,"sharpe":0.45,"calmar":0.89,"mdd":-2.03,"surv":null,"trades":1759,"wf33":41.7},"국내 ETF":{"winRate":88.1,"pf":null,"sharpe":0.3,"calmar":0.49,"mdd":-1.72,"surv":null,"trades":427,"wf33":30.8},"미국 ETF":{"winRate":93.7,"pf":null,"sharpe":0.64,"calmar":2.05,"mdd":-0.71,"surv":null,"trades":504,"wf33":45.5},"코인":{"winRate":86.3,"pf":null,"sharpe":0.23,"calmar":0.13,"mdd":-3.27,"surv":null,"trades":124,"wf33":50.0}}},{"id":"V6D","name":"③ V6-D 규칙형 · 브레드스 극단+동시성","short":"③ V6-D 규칙형 (브레드스 극단 & 동시성≥2)","recipe":"Double7 40% · TOM+RSI(2) 20% · CRSI<10 20% · 찐공포+IBS 20% — 각각 시장 브레드스 극단(172종목 RSI2<10 비율 252일 백분위 ≥80) & 동시성≥2 게이트 · 3단 캡 분할매수 · 0.5ATR 목표 · 최대 10~20일 · 변동성 배수 (브레드스는 172종목 횡단면이 필요해 개별 종목 실시간 계산 불가 → 172종목 연구 성적만)","runtime":false,"tag":"규칙 기반 · 172종목 횡단면 연구 성적","weights":[],"dots":[1,1,1],"rc":88.8,"wf33":41.4,"p3":{"winRate":91.7,"pf":4.59,"pooledPF":1.95,"sharpe":0.49,"calmar":0.44,"mdd":-1.25,"surv":75.4,"trades":4547,"cum":1.2,"worst":-6.67},"c50":{"pf":2.59,"pooledPF":1.56,"surv":69.6,"wf33":null,"winRate":88.7},"groups":{"한국 개별주":{"winRate":90.6,"pf":null,"sharpe":0.37,"calmar":0.79,"mdd":-2.58,"surv":null,"trades":1323,"wf33":35.0},"미국 개별주":{"winRate":92.8,"pf":null,"sharpe":0.5,"calmar":0.73,"mdd":-1.79,"surv":null,"trades":1707,"wf33":43.3},"국내 ETF":{"winRate":89.7,"pf":null,"sharpe":0.25,"calmar":0.38,"mdd":-1.46,"surv":null,"trades":495,"wf33":30.0},"미국 ETF":{"winRate":93.5,"pf":null,"sharpe":0.66,"calmar":1.05,"mdd":-0.9,"surv":null,"trades":921,"wf33":48.5},"코인":{"winRate":81.2,"pf":null,"sharpe":-0.04,"calmar":0.01,"mdd":-3.5,"surv":null,"trades":101,"wf33":50.0}}},{"id":"V6M","name":"④ V6-M ML 스태킹 만장일치≥0.87","short":"④ V6-M ML 스태킹 (7모델 만장일치 ≥0.87)","recipe":"V6-D 게이트(브레드스·동시성) 위에 7개 모델(LR·HistGB·GB·RF·ExtraTrees·LightGBM·XGBoost) 전부가 P(win)≥0.87로 동의(만장일치)한 진입만 · 모델은 P1+P2(2015~2022)만 학습 → P3(2023~2026) OOS · 분할매수 3단·0.5ATR 목표·손절 캡 유지 · P2 검증 규칙(P2 n≥2,500 중 승률 최대)이 고른 후보","runtime":false,"tag":"ML 스태킹 · 172종목 연구 성적 (P2 검증 92.0%)","weights":[],"dots":[1,1,1],"rc":92.2,"wf33":86.5,"p3":{"winRate":95.3,"pf":9.99,"pooledPF":3.48,"sharpe":0.54,"calmar":0.54,"mdd":-0.1,"surv":93.6,"trades":1075,"cum":0.5,"worst":-5.48},"c50":{"pf":9.99,"pooledPF":2.68,"surv":89.8,"wf33":null,"winRate":92.9},"groups":{"한국 개별주":{"winRate":92.9,"pf":9.99,"sharpe":0.56,"calmar":0.6,"mdd":-0.1,"surv":95.7,"trades":252,"wf33":83.3},"미국 개별주":{"winRate":96.3,"pf":9.99,"sharpe":0.51,"calmar":0.48,"mdd":-0.3,"surv":90.5,"trades":433,"wf33":84.5},"국내 ETF":{"winRate":94.6,"pf":9.99,"sharpe":0.63,"calmar":1.18,"mdd":-0.05,"surv":100.0,"trades":93,"wf33":100.0},"미국 ETF":{"winRate":96.5,"pf":9.99,"sharpe":0.73,"calmar":0.64,"mdd":0.0,"surv":93.3,"trades":282,"wf33":89.7},"코인":{"winRate":93.3,"pf":9.99,"sharpe":0.22,"calmar":0.14,"mdd":-0.4,"surv":100.0,"trades":15,"wf33":100.0}}},{"id":"V6M2","name":"⑤ V6-M2 ML 스태킹 Isotonic P≥0.90","short":"⑤ V6-M2 ML 스태킹 (Isotonic P≥0.90)","recipe":"V6-D 게이트 위에 7모델 Soft Voting + Isotonic 캘리브레이션 P(win)≥0.90 진입만 · P1+P2 학습 → P3 OOS · 분할매수 3단·0.5ATR 목표·손절 캡 유지","runtime":false,"tag":"ML 스태킹 · 172종목 연구 성적 (P2 검증 91.9%)","weights":[],"dots":[1,1,1],"rc":92.0,"wf33":89.7,"p3":{"winRate":96.5,"pf":9.99,"pooledPF":3.26,"sharpe":0.64,"calmar":0.74,"mdd":0.0,"surv":94.0,"trades":881,"cum":0.4,"worst":-5.48},"c50":{"pf":9.99,"pooledPF":2.8,"surv":91.3,"wf33":null,"winRate":94.5},"groups":{"한국 개별주":{"winRate":94.9,"pf":9.99,"sharpe":0.62,"calmar":0.75,"mdd":0.0,"surv":95.6,"trades":195,"wf33":88.6},"미국 개별주":{"winRate":95.8,"pf":9.99,"sharpe":0.62,"calmar":0.59,"mdd":-0.1,"surv":91.2,"trades":335,"wf33":88.7},"국내 ETF":{"winRate":98.8,"pf":9.99,"sharpe":0.64,"calmar":1.1,"mdd":0.0,"surv":100.0,"trades":83,"wf33":100.0},"미국 ETF":{"winRate":98.1,"pf":9.99,"sharpe":0.77,"calmar":1.04,"mdd":0.0,"surv":96.8,"trades":258,"wf33":93.1},"코인":{"winRate":90.0,"pf":5.46,"sharpe":0.32,"calmar":-0.02,"mdd":0.0,"surv":50.0,"trades":10,"wf33":0.0}}}],"V6_COMPONENTS":{"d7":{"signal":"double7","exit":"d7","hold":20,"cap":["atr",2.5],"gate":["other:2","vix2030"],"stage_w":[0.2,0.3,0.5],"drops":[["atr",1.0],["atr",2.0]],"tgt_atr":0.5},"tom_rs2":{"signal":"tom_rsi2","exit":"ma5","hold":15,"cap":["pct",0.1],"gate":["other:2","vix2030"],"stage_w":[0.2,0.3,0.5],"drops":[["atr",1.0],["atr",2.0]],"tgt_atr":0.5},"crsi10":{"signal":"crsi_ma5","exit":"ma5","hold":10,"cap":["pct",0.1],"gate":["other:2","vix2030"],"stage_w":[0.2,0.3,0.5],"drops":[["atr",1.0],["atr",2.0]],"tgt_atr":0.5},"fr_ibs35":{"signal":"fr_ibs35","exit":"high1","hold":20,"cap":["atr",2.5],"gate":["other:2","vix2030"],"stage_w":[0.2,0.3,0.5],"drops":[["atr",1.0],["atr",2.0]],"tgt_atr":0.5},"d7_o3":{"signal":"double7","exit":"d7","hold":20,"cap":["atr",2.5],"gate":["other:3"],"stage_w":[0.2,0.3,0.5],"drops":[["atr",1.0],["atr",2.0]],"tgt_atr":0.5},"tom_rs2_o3":{"signal":"tom_rsi2","exit":"ma5","hold":15,"cap":["pct",0.1],"gate":["other:3"],"stage_w":[0.2,0.3,0.5],"drops":[["atr",1.0],["atr",2.0]],"tgt_atr":0.5},"crsi10_o3":{"signal":"crsi_ma5","exit":"ma5","hold":10,"cap":["pct",0.1],"gate":["other:3"],"stage_w":[0.2,0.3,0.5],"drops":[["atr",1.0],["atr",2.0]],"tgt_atr":0.5},"fr_ibs35_o3":{"signal":"fr_ibs35","exit":"high1","hold":20,"cap":["atr",2.5],"gate":["other:3"],"stage_w":[0.2,0.3,0.5],"drops":[["atr",1.0],["atr",2.0]],"tgt_atr":0.5}},"V6_BENCH_NOTE":"v6 — ① 3단 캡 분할매수(20/30/50% · -1ATR·-2ATR 추가 · 평단 손절 캡 2.5ATR 또는 -10%) ② 0.5ATR 목표 익절+기본 청산(High-1·SMA5·Double7 7일고점) ③ 시장 브레드스·VIX 확장·종목 평균회귀 특성·신호 동시성 76피처 ④ 7모델 스태킹+Isotonic 캘리브레이션(172종목 P1+P2 학습→P3 OOS) · 승률 90%+ 구간 도달(단, 랜덤 기준선도 높아짐·PF는 계좌 기준)","DEFAULT_SYMBOL":"069500.KS","DEFAULT_WATCH":["069500.KS","005930.KS","000660.KS","229200.KS","000270.KS"]};
/* =====================================================================
   Stock Timing Pro — on-device engine (JS port of the dashboard backend)
   Runs inside the Android WebView: all market data is fetched through
   NativeBridge.fetchUrl (no CORS) and every indicator / backtest is
   computed locally. No personal data, no server.
   ===================================================================== */

const Engine = { version: '7.2.0', available: true };

const CATALOG = ED.CATALOG;
const KR_NAME = ED.KR_NAME, US_NAME = ED.US_NAME, CR_NAME = ED.CR_NAME, IDX_NAME = ED.IDX_NAME;
const EXCHANGE_KR = ED.EXCHANGE_KR;
const MARKET_SYMBOLS = ED.MARKET_SYMBOLS;
const FG_MARKETS = ED.FG_MARKETS;
const TXT_MAP = ED.TXT_MAP;
const DEFAULT_SYMBOL = ED.DEFAULT_SYMBOL;
const DEFAULT_WATCH = ED.DEFAULT_WATCH;
const V3_KR_ETF = ED.V3_KR_ETF, V3_US_ETF = ED.V3_US_ETF, US_ETF_SET = ED.US_ETF_SET;
const KR_ETF_PREFIX = ED.KR_ETF_PREFIX, NAVER_IDX_MAP = ED.NAVER_IDX_MAP, YAHOO_OK_EXCH = ED.YAHOO_OK_EXCH;
const V4_UNIVERSE_N = ED.V4_UNIVERSE_N, V4_NAMES = ED.V4_NAMES, V4_DESC = ED.V4_DESC, V4_ORDER = ED.V4_ORDER;
const V4_BENCH = ED.V4_BENCH, V4_WF = ED.V4_WF, V4_GLOB_DOTS = ED.V4_GLOB_DOTS, V4_COST = ED.V4_COST;
const V4_ENSEMBLES = ED.V4_ENSEMBLES, V4_CORR = ED.V4_CORR, V4_BENCH_NOTE = ED.V4_BENCH_NOTE;
const V4_REGIME_BEST = ED.V4_REGIME_BEST, REGIME_REC = ED.REGIME_REC;
const V5_ENSEMBLES = ED.V5_ENSEMBLES, V5_COMPONENTS = ED.V5_COMPONENTS, V5_BENCH_NOTE = ED.V5_BENCH_NOTE;
const V6_ENSEMBLES = ED.V6_ENSEMBLES, V6_COMPONENTS = ED.V6_COMPONENTS, V6_BENCH_NOTE = ED.V6_BENCH_NOTE;

/* ---------------- utilities ---------------- */
function isNum(v) { return v != null && v !== '' && isFinite(Number(v)); }
function round(x, d) { if (x == null || !isFinite(x)) return null; const p = Math.pow(10, d == null ? 0 : d); return Math.round(x * p) / p; }
function sum(arr) { let s = 0; for (let i = 0; i < arr.length; i++) s += arr[i]; return s; }
function maxOf(arr) { let m = -Infinity; for (let i = 0; i < arr.length; i++) if (arr[i] > m) m = arr[i]; return m; }
function minOf(arr) { let m = Infinity; for (let i = 0; i < arr.length; i++) if (arr[i] < m) m = arr[i]; return m; }
function clamp(x, a, b) { if (a == null) a = 0; if (b == null) b = 100; return Math.max(a, Math.min(b, x)); }

/* ---------------- fetch + cache ---------------- */
/* v7.0.2: chart data is cached in memory (bounded LRU) instead of localStorage so we no
   longer stringify/write hundreds of KB synchronously on the JS thread; only tiny search
   and CNN results persist. Network access can be asynchronous through the Android bridge. */
let _memCache = Object.create(null);
let _httpFn = null;          // synchronous HTTP hook (tests / legacy fallback)
let _asyncHttpFn = null;     // Promise-based HTTP hook (async bridge / tests)
let _pre = null;             // url -> response text filled right before a sync handler runs
let _nb = false;             // while true, httpText never blocks on the native bridge
let _missing = null;
let _cseq = 0;
let _asyncSeq = 0;
const _asyncCbs = Object.create(null);
const CACHE_MAX = 48;
const ASYNC_CONCURRENCY = 6;
function setHttp(fn) { _httpFn = fn; }
function setAsyncHttp(fn) { _asyncHttpFn = fn; }
function hasOwn(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }
function lsGet(k) { try { return global.localStorage ? global.localStorage.getItem(k) : null; } catch (e) { return null; } }
function lsSet(k, v) { try { if (global.localStorage) global.localStorage.setItem(k, v); } catch (e) { } }
function lsDel(k) { try { if (global.localStorage) global.localStorage.removeItem(k); } catch (e) { } }
function nowSec() { return Date.now() / 1000; }

function httpText(url) {
  if (_pre) {
    if (hasOwn(_pre, url)) return _pre[url];
    if (_nb) { if (_missing && _missing.indexOf(url) < 0) _missing.push(url); return null; }
  }
  if (_httpFn) return _httpFn(url);
  if (global.NativeBridge && global.NativeBridge.fetchUrl) return global.NativeBridge.fetchUrl(url);
  return null;
}

/* v7.0.3 — the async bridge can never leave a caller hanging.
   - every request has an 8s hard deadline; on failure/timeout it resolves with a JSON error
     envelope ({__nativeHttpError:{status,error}}) instead of rejecting or staying pending
   - if the native callback (evaluateJavascript → __nativeFetchDone) is lost, a 250ms poll of
     takeFetchResult(id) still picks up the finished body
   - NativeBridge missing / bridge call throws → JSON error envelope */
const FETCH_TIMEOUT_MS = 10000;   // v7.1.0: Java attempt 4s/5s + failover 2.5s/3s fits inside this budget
const FETCH_POLL_MS = 250;
const HANDLE_TIMEOUT_MS = 14000;
function netErrJson(code, extra) {
  const o = { status: 0, error: String(code || 'error') };
  if (extra) { o.detail = String(extra).slice(0, 160); }
  return JSON.stringify({ __nativeHttpError: o });
}
function timeoutJson() { return netErrJson('timeout'); }
function netErrText(e) {
  if (!e) return '';
  const code = String(e.error || '');
  if (code === 'timeout' || /timeout|timed out/i.test(code)) return 'timeout';
  if (/^HTTP\s+\d+/.test(code)) return code;
  if (code === 'offline') return 'offline';
  if (e.detail) return code + ' (' + e.detail + ')';
  return code || ('HTTP ' + (e.status || 0));
}
function asyncHttpText(url) {
  if (_asyncHttpFn) {
    return new Promise(function (resolve) {
      let done = false;
      const t = setTimeout(function () { if (!done) { done = true; resolve(timeoutJson()); } }, FETCH_TIMEOUT_MS);
      let p = null;
      try { p = _asyncHttpFn(url); } catch (e) { p = Promise.reject(e); }
      Promise.resolve(p).then(function (txt) {
        if (done) return; done = true; clearTimeout(t); resolve(txt == null ? netErrJson('empty_result') : txt);
      }, function (e) {
        if (done) return; done = true; clearTimeout(t); resolve(netErrJson('bridge_error', (e && e.message) || e));
      });
    });
  }
  const nb = global.NativeBridge;
  if (nb && nb.fetchUrlAsync) {
    return new Promise(function (resolve) {
      const id = 'f' + (++_asyncSeq);
      let done = false, pollT = 0, hardT = 0;
      function finish(txt) {
        if (done) return;
        done = true;
        if (pollT) clearTimeout(pollT);
        if (hardT) clearTimeout(hardT);
        delete _asyncCbs[id];
        resolve(txt == null ? netErrJson('empty_result') : txt);
      }
      _asyncCbs[id] = finish;
      function poll() {
        if (done) return;
        let got = null;
        try { got = nb.takeFetchResult ? nb.takeFetchResult(id) : null; } catch (e) { got = null; }
        if (got != null) { finish(got); return; }
        pollT = setTimeout(poll, FETCH_POLL_MS);
      }
      hardT = setTimeout(function () {
        if (done) return;
        try { if (nb.takeFetchResult) nb.takeFetchResult(id); } catch (e) { }
        finish(timeoutJson());
      }, FETCH_TIMEOUT_MS);
      try {
        nb.fetchUrlAsync(url, id);
      } catch (e) {
        finish(netErrJson('bridge_error', (e && e.message) || e));
        return;
      }
      pollT = setTimeout(poll, FETCH_POLL_MS);
    });
  }
  if (nb && nb.fetchUrl) return Promise.resolve(httpText(url));
  return Promise.resolve(netErrJson('bridge_missing'));
}
function finishAsyncFetch(id) {
  const cb = _asyncCbs[id];
  if (!cb) return;
  let txt = null;
  try { const nb = global.NativeBridge; if (nb && nb.takeFetchResult) txt = nb.takeFetchResult(id); } catch (e) { txt = null; }
  cb(txt);
}
if (global) global.__nativeFetchDone = finishAsyncFetch;

/* v7.0.4 — live progress for the boot screen ("0.3s · Yahoo 요청 중…").
   app.js reads Engine.getProgress() every 200ms so a real-device screenshot shows
   exactly which stage is running or where it stopped. */
let _prog = { phase: 'idle', ep: '', total: 0, done: 0, ok: 0, err: 0, lastErr: '', lastHost: '', startedAt: 0 };
function progSet(phase, ep, total) {
  _prog = { phase: phase, ep: ep || '', total: total || 0, done: 0, ok: 0, err: 0, lastErr: '', lastHost: '', startedAt: Date.now() };
}
function hostOf(url) { try { const m = /^https?:\/\/([^\/]+)/i.exec(String(url)); return m ? m[1] : ''; } catch (e) { return ''; } }
function progNote(url, txt) {
  _prog.done++;
  _prog.lastHost = hostOf(url);
  let e = '';
  if (txt == null) e = 'empty_result';
  else {
    try { const js = JSON.parse(txt); if (js && js.__nativeHttpError) e = netErrText(js.__nativeHttpError); } catch (err) { /* a non-JSON body still counts as a response */ }
  }
  if (e) { _prog.err++; _prog.lastErr = e; } else { _prog.ok++; }
}
Engine.getProgress = function () {
  return { phase: _prog.phase, ep: _prog.ep, total: _prog.total, done: _prog.done, ok: _prog.ok, err: _prog.err,
    lastErr: _prog.lastErr, lastHost: _prog.lastHost, elapsed: _prog.startedAt ? (Date.now() - _prog.startedAt) : 0 };
};

function isPersistKey(key) { return key === 'cnn_fg' || key.indexOf('nac|') === 0 || key.indexOf('ys|') === 0; }
function cacheGet(key) {
  const m = _memCache[key];
  if (m && m.ts) return m;
  if (isPersistKey(key)) {
    const raw = lsGet('stp_c:' + key);
    if (raw) { try { const o = JSON.parse(raw); if (o && o.ts) { o.q = ++_cseq; _memCache[key] = o; return o; } } catch (e) { } }
  }
  return null;
}
function cacheSet(key, val, ttl) {
  const row = { ts: nowSec(), ttl: ttl || 600, d: val, q: ++_cseq };
  _memCache[key] = row;
  if (isPersistKey(key)) {
    try { lsSet('stp_c:' + key, JSON.stringify({ ts: row.ts, ttl: row.ttl, d: val })); } catch (e) { }
    return;
  }
  const keys = Object.keys(_memCache);
  if (keys.length > CACHE_MAX) {
    keys.sort((a, b) => _memCache[a].q - _memCache[b].q);
    for (let i = 0; i < keys.length - CACHE_MAX; i++) { const k = keys[i]; if (!isPersistKey(k)) delete _memCache[k]; }
  }
}
/* v7.0.1 kept parsed chart JSON in localStorage; drop those big rows once. */
function purgeLegacyCache() {
  try {
    if (!global.localStorage || lsGet('stp_cache_v2') === '1') return;
    let idx = []; try { idx = JSON.parse(lsGet('stp_c_idx') || '[]'); } catch (e) { idx = []; }
    idx.forEach(k => { if (String(k).indexOf('chart|') === 0) lsDel('stp_c:' + k); });
    lsDel('stp_c_idx');
    lsSet('stp_cache_v2', '1');
  } catch (e) { }
}

function parseChart(res, symbol, intraday) {
  const meta = (res && res.meta) || {};
  const ts = (res && res.timestamp) || [];
  const q = (((res && res.indicators) || {}).quote || [{}])[0] || {};
  const o = q.open || [], hi = q.high || [], lo = q.low || [], c = q.close || [], v = q.volume || [];
  const tzname = meta.exchangeTimezoneName || 'UTC';
  let fmt = null;
  try { fmt = new Intl.DateTimeFormat('en-CA', { timeZone: tzname, year: 'numeric', month: '2-digit', day: '2-digit' }); } catch (e) { fmt = null; }
  const gmtoff = isFinite(Number(meta.gmtoffset)) ? Number(meta.gmtoffset) : 0;
  const dateOf = (t) => {
    if (fmt) { try { return fmt.format(new Date(t * 1000)); } catch (e) { } }
    return new Date((t + gmtoff) * 1000).toISOString().slice(0, 10);
  };
  const bars = [];
  for (let i = 0; i < ts.length; i++) {
    if (i >= c.length) break;
    const ci = c[i];
    if (ci == null) continue;
    const oi = (i < o.length && o[i] != null) ? o[i] : ci;
    const hii = (i < hi.length && hi[i] != null) ? hi[i] : Math.max(oi, ci);
    const loi = (i < lo.length && lo[i] != null) ? lo[i] : Math.min(oi, ci);
    const vi = (i < v.length && v[i] != null) ? v[i] : 0;
    if (intraday) bars.push([Math.floor(ts[i]), Number(oi), Number(hii), Number(loi), Number(ci), Math.floor(vi)]);
    else bars.push([dateOf(ts[i]), Number(oi), Number(hii), Number(loi), Number(ci), Math.floor(vi)]);
  }
  const slim = {};
  ['currency', 'symbol', 'shortName', 'longName', 'exchangeName', 'fullExchangeName', 'exchangeTimezoneName',
    'timezone', 'instrumentType', 'regularMarketPrice', 'regularMarketTime', 'fiftyTwoWeekHigh', 'fiftyTwoWeekLow',
    'regularMarketDayHigh', 'regularMarketDayLow', 'regularMarketVolume', 'hasPrePostMarketData',
    'currentTradingPeriod', 'priceHint'].forEach(k => { if (meta[k] != null) slim[k] = meta[k]; });
  return { symbol: symbol, meta: slim, bars: bars, stale: false };
}

let _lastNetErr = '';
/* =====================================================================
   v7.2.0 — 국내 전용: 네이버 금융 한국 서버 직결 (국내 6자리 코드 · ETF)
   - 일봉: fchart.stock.naver.com/sise.nhn (1300봉 ≈ 5년, ~87KB)
   - 현재가·한글 종목명: m.stock.naver.com/api/stock/{code}/basic (~4KB)
   - 실패하면 기존 Yahoo 경로로 자동 폴백 (handleAsync 2단계 재시도)
   ===================================================================== */
function isKrDomestic(symbol) { return /^\d{6}\.(KS|KQ)$/i.test(String(symbol || '')); }
function krCodeOf(symbol) { return String(symbol || '').slice(0, 6); }
function naverCountOf(rng) {
  if (rng === '2y') return 520;
  if (rng === '1y') return 260;
  if (rng === '6mo') return 130;
  if (rng === '1mo') return 25;
  return 1300;
}
function naverChartUrl(symbol, rng) {
  return 'https://fchart.stock.naver.com/sise.nhn?symbol=' + krCodeOf(symbol) + '&timeframe=day&count=' + naverCountOf(rng) + '&requestType=0';
}
function naverBasicUrl(symbol) {
  return 'https://m.stock.naver.com/api/stock/' + krCodeOf(symbol) + '/basic';
}
function naverToNum(v) { const t = String(v == null ? '' : v).replace(/[^0-9.\-]/g, ''); if (!t || t === '-' || t === '.') return null; const n = Number(t); return isFinite(n) ? n : null; }
function parseNaverChart(txt, symbol) {
  const s = String(txt || '');
  if (!s || s.indexOf('<item') < 0) return null;
  const re = /<item\s+data="(\d{8})\|([^|"]*)\|([^|"]*)\|([^|"]*)\|([^|"]*)\|([^"|]*)"/g;
  const bars = [];
  let m;
  while ((m = re.exec(s)) !== null) {
    const d = m[1], o = Number(m[2]), h = Number(m[3]), l = Number(m[4]), c = Number(m[5]), v = Number(m[6]);
    if (!isFinite(c) || c <= 0) continue;
    bars.push([d.slice(0, 4) + '-' + d.slice(4, 6) + '-' + d.slice(6, 8), isFinite(o) ? o : c, isFinite(h) ? h : c, isFinite(l) ? l : c, c, isFinite(v) ? Math.floor(v) : 0]);
  }
  if (bars.length < 30) return null;
  const isKq = /\.KQ$/i.test(symbol);
  return { symbol: symbol, vendor: 'naver', stale: false,
    meta: { currency: 'KRW', symbol: symbol, exchangeName: isKq ? 'KOE' : 'KSE', instrumentType: 'EQUITY', shortName: '', longName: '' },
    bars: bars };
}
function parseNaverBasic(txt) {
  try {
    if (!txt) return null;
    const js = JSON.parse(txt);
    if (!js || js.__nativeHttpError || !js.itemCode) return null;
    const price = naverToNum(js.closePrice);
    if (price == null) return null;
    return { code: String(js.itemCode || ''), name: String(js.stockName || ''), price: price,
      change: naverToNum(js.compareToPreviousClosePrice), changePct: naverToNum(js.fluctuationsRatio),
      marketStatus: String(js.marketStatus || ''),
      exCode: String((js.stockExchangeType && js.stockExchangeType.code) || ''),
      exName: String(js.stockExchangeName || ''),
      endType: String(js.stockEndType || 'stock'), tradedAt: String(js.localTradedAt || '') };
  } catch (e) { return null; }
}
function naverChart(symbol, rng, ttl, fresh) {
  rng = rng || '5y'; ttl = ttl == null ? 600 : ttl;
  const cnt = naverCountOf(rng), code = krCodeOf(symbol);
  const key = 'naver|' + code + '|' + cnt;
  if (!fresh) {
    const row0 = cacheGet(key);
    if (row0 && (nowSec() - row0.ts) < (row0.ttl || ttl)) return row0.d;
  }
  let data = null;
  try {
    const ctxt = httpText(naverChartUrl(symbol, rng));
    if (ctxt) {
      try { const j = JSON.parse(ctxt); if (j && j.__nativeHttpError) _lastNetErr = netErrText(j.__nativeHttpError); } catch (e) { /* fchart XML */ }
      data = parseNaverChart(ctxt, symbol);
    }
    if (data && data.bars && data.bars.length) {
      let basic = null;
      try { basic = parseNaverBasic(httpText(naverBasicUrl(symbol))); } catch (e) { basic = null; }
      if (basic) {
        const isKq = (basic.exCode === 'KQ' || basic.exName === 'KOSDAQ');
        data.symbol = code + (isKq ? '.KQ' : '.KS');
        data.meta.symbol = data.symbol;
        data.meta.exchangeName = isKq ? 'KOE' : 'KSE';
        data.meta.fullExchangeName = isKq ? '코스닥' : '코스피';
        data.meta.shortName = basic.name; data.meta.longName = basic.name;
        data.meta.instrumentType = basic.endType === 'etf' ? 'ETF' : 'EQUITY';
        const bt = Date.parse(basic.tradedAt);
        if (isFinite(bt)) data.meta.regularMarketTime = Math.floor(bt / 1000);
        /* 현재가(네이버 basic)를 같은 날 마지막 일봉에 반영 (거래 중 실시간 가격) */
        const bd = String(basic.tradedAt || '').slice(0, 10);
        const last = data.bars[data.bars.length - 1];
        if (last && bd && last[0] === bd && basic.price > 0) {
          last[4] = basic.price;
          if (basic.price > last[2]) last[2] = basic.price;
          if (basic.price < last[3]) last[3] = basic.price;
        }
        cacheSet('naverb|' + code, basic, ttl);
      }
      cacheSet(key, data, ttl);
      return data;
    }
  } catch (e) { data = null; _lastNetErr = String((e && e.message) || e); }
  const row = cacheGet(key);
  if (row && row.d) { const d = row.d; d.stale = true; return d; }
  return null;
}
function chartUrl(symbol, rng, interval, prepost) {
  return 'https://query1.finance.yahoo.com/v8/finance/chart/' + encodeURIComponent(symbol) +
    '?range=' + (rng || '5y') + '&interval=' + (interval || '1d') + '&includePrePost=' + (prepost ? 'true' : 'false');
}
function yahooChart(symbol, rng, interval, ttl, fresh, prepost, intraday) {
  rng = rng || '5y'; interval = interval || '1d'; ttl = ttl == null ? 600 : ttl;
  /* v7.2.0 국내 전용: 국내 종목(6자리 .KS/.KQ·ETF) 일봉은 네이버 금융 직결 → 실패 시 아래 Yahoo 경로로 폴백 */
  if (!prepost && !intraday && interval === '1d' && isKrDomestic(symbol)) {
    const nd = naverChart(symbol, rng, ttl, fresh);
    if (nd && nd.bars && nd.bars.length) return nd;
  }
  const key = 'chart|' + symbol + '|' + rng + '|' + interval + '|' + (prepost ? 1 : 0);
  if (!fresh) {
    const row = cacheGet(key);
    if (row && (nowSec() - row.ts) < (row.ttl || ttl)) return row.d;
  }
  let data = null;
  try {
    const url = chartUrl(symbol, rng, interval, prepost);
    const txt = httpText(url);
    if (txt) {
      const js = JSON.parse(txt);
      if (js && js.__nativeHttpError) { _lastNetErr = netErrText(js.__nativeHttpError); }
      else if (js && js.error) { _lastNetErr = String(js.error.description || js.error.code || 'yahoo_error'); }
      const res = ((js && js.chart) || {}).result || [];
      if (res.length && res[0].timestamp && res[0].timestamp.length) data = parseChart(res[0], symbol, !!intraday);
      else if (js && js.chart && js.chart.error) _lastNetErr = String(js.chart.error.description || js.chart.error.code || 'chart_error');
    }
  } catch (e) { data = null; _lastNetErr = String((e && e.message) || e); }
  if (data && data.bars && data.bars.length) { cacheSet(key, data, ttl); return data; }
  const row = cacheGet(key);
  if (row && row.d) { const d = row.d; d.stale = true; return d; }
  return null;
}

/* ---------------- indicators (same formulas as backend) ---------------- */
function sma(vals, n) {
  const out = new Array(vals.length).fill(null); let s = 0;
  for (let i = 0; i < vals.length; i++) { s += vals[i]; if (i >= n) s -= vals[i - n]; if (i >= n - 1) out[i] = s / n; }
  return out;
}
function boll(closes, n, k) {
  n = n || 20; k = k == null ? 2.0 : k;
  const mid = sma(closes, n);
  const up = new Array(closes.length).fill(null), lo = new Array(closes.length).fill(null), pctb = new Array(closes.length).fill(null);
  for (let i = n - 1; i < closes.length; i++) {
    const m = mid[i]; let ss = 0;
    for (let j = i - n + 1; j <= i; j++) { const d = closes[j] - m; ss += d * d; }
    const sd = Math.sqrt(ss / n);
    up[i] = m + k * sd; lo[i] = m - k * sd;
    if (up[i] > lo[i]) pctb[i] = (closes[i] - lo[i]) / (up[i] - lo[i]) * 100.0;
  }
  return { mid: mid, up: up, lo: lo, pctb: pctb };
}
function rsiCalc(closes, n) {
  n = n || 14;
  const out = new Array(closes.length).fill(null);
  if (closes.length < n + 1) return out;
  const gains = [], losses = [];
  for (let i = 1; i < closes.length; i++) { const d = closes[i] - closes[i - 1]; gains.push(Math.max(d, 0)); losses.push(Math.max(-d, 0)); }
  let ag = sum(gains.slice(0, n)) / n, al = sum(losses.slice(0, n)) / n;
  out[n] = al > 0 ? 100.0 - 100.0 / (1.0 + ag / al) : 100.0;
  for (let i = n + 1; i < closes.length; i++) {
    ag = (ag * (n - 1) + gains[i - 1]) / n; al = (al * (n - 1) + losses[i - 1]) / n;
    out[i] = al > 0 ? 100.0 - 100.0 / (1.0 + ag / al) : 100.0;
  }
  return out;
}
function rsiAny(vals, n) {
  const m = vals.length, out = new Array(m).fill(null);
  if (m < n + 1) return out;
  const gains = [], losses = [];
  for (let i = 1; i < m; i++) { const d = vals[i] - vals[i - 1]; gains.push(Math.max(d, 0)); losses.push(Math.max(-d, 0)); }
  let ag = sum(gains.slice(0, n)) / n, al = sum(losses.slice(0, n)) / n;
  out[n] = al > 0 ? 100.0 - 100.0 / (1.0 + ag / al) : (ag > 0 ? 100.0 : 50.0);
  for (let i = n + 1; i < m; i++) {
    ag = (ag * (n - 1) + gains[i - 1]) / n; al = (al * (n - 1) + losses[i - 1]) / n;
    out[i] = al > 0 ? 100.0 - 100.0 / (1.0 + ag / al) : (ag > 0 ? 100.0 : 50.0);
  }
  return out;
}
function pctrankVals(vals, n) {
  const m = vals.length, out = new Array(m).fill(null);
  for (let i = 0; i < m; i++) {
    if (i + 1 < n) continue;
    const cur = vals[i]; let cnt = 0;
    for (let j = i - n + 1; j <= i; j++) if (vals[j] <= cur) cnt++;
    out[i] = cnt / n * 100.0;
  }
  return out;
}
function stochK(highs, lows, closes, n, k) {
  n = n || 14; k = k || 3;
  const raw = new Array(closes.length).fill(null);
  for (let i = n - 1; i < closes.length; i++) {
    let hh = -Infinity, ll = Infinity;
    for (let j = i - n + 1; j <= i; j++) { if (highs[j] > hh) hh = highs[j]; if (lows[j] < ll) ll = lows[j]; }
    raw[i] = hh === ll ? 50.0 : (closes[i] - ll) / (hh - ll) * 100.0;
  }
  const out = new Array(closes.length).fill(null);
  for (let i = k - 1; i < closes.length; i++) {
    let s = 0, ok = true;
    for (let j = i - k + 1; j <= i; j++) { if (raw[j] == null) { ok = false; break; } s += raw[j]; }
    if (ok) out[i] = s / k;
  }
  return out;
}
function cciCalc(highs, lows, closes, n) {
  n = n || 20;
  const tp = closes.map((c, i) => (highs[i] + lows[i] + c) / 3.0);
  const out = new Array(tp.length).fill(null);
  for (let i = n - 1; i < tp.length; i++) {
    let s = 0; for (let j = i - n + 1; j <= i; j++) s += tp[j];
    const m = s / n; let md = 0;
    for (let j = i - n + 1; j <= i; j++) md += Math.abs(tp[j] - m);
    md /= n;
    out[i] = md > 0 ? (tp[i] - m) / (0.015 * md) : 0.0;
  }
  return out;
}
function atrCalc(highs, lows, closes, n) {
  n = n || 14;
  const len = closes.length, out = new Array(len).fill(null), tr = new Array(len).fill(null);
  for (let i = 0; i < len; i++) {
    if (i === 0) tr[i] = highs[i] - lows[i];
    else tr[i] = Math.max(highs[i] - lows[i], Math.abs(highs[i] - closes[i - 1]), Math.abs(lows[i] - closes[i - 1]));
  }
  if (len >= n + 1) {
    let a = sum(tr.slice(1, n + 1)) / n; out[n] = a;
    for (let i = n + 1; i < len; i++) { a = (a * (n - 1) + tr[i]) / n; out[i] = a; }
  }
  return out;
}
function emaCalc(vals, n) {
  const out = new Array(vals.length).fill(null);
  if (vals.length < n || n <= 0) return out;
  const k = 2.0 / (n + 1.0);
  let sm = sum(vals.slice(0, n)) / n; out[n - 1] = sm;
  for (let i = n; i < vals.length; i++) { sm = vals[i] * k + sm * (1.0 - k); out[i] = sm; }
  return out;
}
function adxCalc(highs, lows, closes, n) {
  n = n || 14;
  const m = closes.length;
  const adx = new Array(m).fill(null), pdi = new Array(m).fill(null), mdi = new Array(m).fill(null);
  if (m < 2 * n + 1) return { adx: adx, pdi: pdi, mdi: mdi };
  const tr = new Array(m).fill(0), pdm = new Array(m).fill(0), mdm = new Array(m).fill(0);
  for (let i = 1; i < m; i++) {
    const up = highs[i] - highs[i - 1], dn = lows[i - 1] - lows[i];
    pdm[i] = (up > dn && up > 0) ? up : 0;
    mdm[i] = (dn > up && dn > 0) ? dn : 0;
    tr[i] = Math.max(highs[i] - lows[i], Math.abs(highs[i] - closes[i - 1]), Math.abs(lows[i] - closes[i - 1]));
  }
  let sTr = sum(tr.slice(1, n + 1)), sP = sum(pdm.slice(1, n + 1)), sM = sum(mdm.slice(1, n + 1));
  const dx = new Array(m).fill(null);
  function emit(i) {
    if (sTr <= 0) return;
    const p = 100.0 * sP / sTr, q = 100.0 * sM / sTr;
    pdi[i] = p; mdi[i] = q;
    if (p + q > 0) dx[i] = 100.0 * Math.abs(p - q) / (p + q);
  }
  emit(n);
  for (let i = n + 1; i < m; i++) {
    sTr = sTr - sTr / n + tr[i]; sP = sP - sP / n + pdm[i]; sM = sM - sM / n + mdm[i];
    emit(i);
  }
  const first = 2 * n - 1;
  const vals = [];
  for (let j = n; j <= first; j++) if (dx[j] != null) vals.push(dx[j]);
  if (vals.length < n) return { adx: adx, pdi: pdi, mdi: mdi };
  let a = sum(vals) / vals.length; adx[first] = a;
  for (let i = first + 1; i < m; i++) {
    if (dx[i] != null) a = (a * (n - 1) + dx[i]) / n;
    adx[i] = a;
  }
  return { adx: adx, pdi: pdi, mdi: mdi };
}
function volGrade(vr) {
  if (vr == null) return { key: 'unknown', label: '미확인', pf: null };
  if (vr < 1.0) return { key: 'low', label: '미흡', pf: null };
  if (vr < 1.5) return { key: 'normal', label: '보통', pf: null };
  if (vr <= 3.0) return { key: 'good', label: '적정', pf: 1.38 };
  return { key: 'hot', label: '과열 주의', pf: 1.12 };
}
function wickGrade(w) {
  if (w == null) return { key: 'unknown', label: '미확인', pf: null };
  if (w < 20) return { key: 'good', label: '우수', pf: 2.17 };
  if (w < 45) return { key: 'normal', label: '보통', pf: null };
  return { key: 'warn', label: '주의', pf: 0.56 };
}

/* v7.0.2: indicator / resample results are memoised per bars array (WeakMap) so a quote and
   the backtest for the same symbol share one computeInd pass. */
const _indMemo = typeof WeakMap !== 'undefined' ? new WeakMap() : null;
const _resMemo = typeof WeakMap !== 'undefined' ? new WeakMap() : null;
function computeInd(bars) {
  if (_indMemo) { const hit = _indMemo.get(bars); if (hit) return hit; }
  const res = computeIndRaw(bars);
  if (_indMemo) { try { _indMemo.set(bars, res); } catch (e) { } }
  return res;
}
function computeIndRaw(bars) {
  const closes = bars.map(b => b[4]), highs = bars.map(b => b[2]), lows = bars.map(b => b[3]), vols = bars.map(b => b[5]);
  const ma5 = sma(closes, 5), ma10 = sma(closes, 10), ma20 = sma(closes, 20), ma60 = sma(closes, 60), ma100 = sma(closes, 100), ma200 = sma(closes, 200);
  const bb = boll(closes, 20, 2.0), bb25 = boll(closes, 20, 2.5);
  const rsi = rsiCalc(closes, 14), k = stochK(highs, lows, closes, 14, 3), cci = cciCalc(highs, lows, closes, 20);
  const atr = atrCalc(highs, lows, closes, 14), ema20 = emaCalc(closes, 20), ema200 = emaCalc(closes, 200);
  const n = closes.length;
  const kcMid = new Array(n).fill(null), kcUp = new Array(n).fill(null), kcLo = new Array(n).fill(null);
  for (let i = 0; i < n; i++) if (ema20[i] != null && atr[i] != null) { kcMid[i] = ema20[i]; kcUp[i] = ema20[i] + 2.0 * atr[i]; kcLo[i] = ema20[i] - 2.0 * atr[i]; }
  const adxO = adxCalc(highs, lows, closes, 14);
  const wick = new Array(n).fill(0), cpos = new Array(n).fill(50);
  for (let i = 0; i < n; i++) {
    const b = bars[i], rng = b[2] - b[3];
    if (rng > 0) { wick[i] = Math.max(0, (b[2] - Math.max(b[1], b[4])) / rng * 100.0); cpos[i] = (b[4] - b[3]) / rng * 100.0; }
  }
  const volAvg20 = new Array(n).fill(null);
  for (let i = 21; i < n; i++) { let s = 0; for (let j = i - 20; j < i; j++) s += vols[j]; volAvg20[i] = s / 20.0; }
  const rsi2 = rsiCalc(closes, 2), rsi3 = rsiCalc(closes, 3);
  const ibs = new Array(n).fill(0.5), streak = new Array(n).fill(0);
  for (let i = 0; i < n; i++) {
    const b = bars[i], rng = b[2] - b[3];
    ibs[i] = rng > 0 ? (b[4] - b[3]) / rng : 0.5;
    if (i > 0) {
      const d = b[4] - bars[i - 1][4];
      if (d > 0) streak[i] = streak[i - 1] > 0 ? streak[i - 1] + 1 : 1;
      else if (d < 0) streak[i] = streak[i - 1] < 0 ? streak[i - 1] - 1 : -1;
    }
  }
  const streakRsi2 = rsiAny(streak, 2);
  const roc1 = new Array(n).fill(0.0);
  for (let i = 1; i < n; i++) roc1[i] = closes[i - 1] ? (closes[i] / closes[i - 1] - 1.0) * 100.0 : 0.0;
  const pr100 = pctrankVals(roc1, 100); pr100[0] = null;
  const crsi = new Array(n).fill(null);
  for (let i = 0; i < n; i++) if (rsi3[i] != null && streakRsi2[i] != null && pr100[i] != null) crsi[i] = (rsi3[i] + streakRsi2[i] + pr100[i]) / 3.0;
  const atr21 = atrCalc(highs, lows, closes, 21), atr252 = atrCalc(highs, lows, closes, 252);
  const volMult = new Array(n).fill(null);
  for (let i = 0; i < n; i++) { const a252 = atr252[i], a21 = atr21[i]; if (a252 != null && a21 != null && a21 !== 0) volMult[i] = Math.max(0.25, Math.min(1.0, a252 / a21)); }
  const tomIn = new Array(n).fill(false), tomEnter = new Array(n).fill(false), tomExit = new Array(n).fill(false);
  const months = {}; const morder = [];
  for (let i = 0; i < n; i++) { const ym = bars[i][0].slice(0, 7); if (!months[ym]) { months[ym] = []; morder.push(ym); } months[ym].push(i); }
  morder.forEach(ym => {
    const idxs = months[ym], L = idxs.length;
    for (let j = 0; j < L; j++) { if (j >= L - 3 || j < 3) tomIn[idxs[j]] = true; }
    if (L >= 6) { tomEnter[idxs[L - 3]] = true; tomExit[idxs[2]] = true; }
  });
  return { closes: closes, highs: highs, lows: lows, vols: vols, ma5: ma5, ma10: ma10, ma20: ma20, ma60: ma60, ma100: ma100, ma200: ma200,
    bbm: bb.mid, bbu: bb.up, bbl: bb.lo, pctb: bb.pctb, bbl25: bb25.lo, rsi: rsi, k: k, cci: cci, atr: atr, vol_avg20: volAvg20,
    ema20: ema20, kc_mid: kcMid, kc_up: kcUp, kc_lo: kcLo, adx: adxO.adx, pdi: adxO.pdi, mdi: adxO.mdi, wick: wick, cpos: cpos,
    ema200: ema200, rsi2: rsi2, rsi3: rsi3, ibs: ibs, streak: streak, streak_rsi2: streakRsi2, crsi: crsi, atr21: atr21, atr252: atr252,
    volMult: volMult, tomIn: tomIn, tomEnter: tomEnter, tomExit: tomExit };
}

function isoWeekKey(dstr) {
  const p = dstr.split('-'); const d = new Date(Date.UTC(+p[0], +p[1] - 1, +p[2]));
  const dow = (d.getUTCDay() + 6) % 7; // Mon=0
  const thu = new Date(d.getTime() + (3 - dow) * 86400000);
  const isoY = thu.getUTCFullYear();
  const jan1 = new Date(Date.UTC(isoY, 0, 1));
  const week = Math.floor((thu.getTime() - jan1.getTime()) / 86400000 / 7) + 1;
  return isoY + '-' + week;
}
function resample(bars, freq) {
  if (!_resMemo) return resampleRaw(bars, freq);
  let m = _resMemo.get(bars); if (!m) { m = {}; _resMemo.set(bars, m); }
  if (!m[freq]) m[freq] = resampleRaw(bars, freq);
  return m[freq];
}
function resampleRaw(bars, freq) {
  const groups = []; let cur = [], key = null;
  for (let i = 0; i < bars.length; i++) {
    const b = bars[i];
    const k = freq === 'W' ? isoWeekKey(b[0]) : b[0].slice(0, 7);
    if (k !== key) { if (cur.length) groups.push(cur); cur = []; key = k; }
    cur.push(b);
  }
  if (cur.length) groups.push(cur);
  return groups.map(g => {
    let hi = -Infinity, lo = Infinity, v = 0;
    for (let i = 0; i < g.length; i++) { if (g[i][2] > hi) hi = g[i][2]; if (g[i][3] < lo) lo = g[i][3]; v += g[i][5]; }
    return [g[g.length - 1][0], g[0][1], hi, lo, g[g.length - 1][4], Math.floor(v)];
  });
}

function volAvgOk(ind, i) { const va = ind.vol_avg20[i]; return va != null && va > 0 && ind.vols[i] >= 1.2 * va; }
function computeSignals(bars, ind) {
  const n = bars.length, out = { reversal: [], trend: [], breakout: [], box: [] };
  const closes = ind.closes, highs = ind.highs, lows = ind.lows, vols = ind.vols;
  const ma20 = ind.ma20, ma60 = ind.ma60, ma100 = ind.ma100, pctb = ind.pctb, rsi = ind.rsi, k = ind.k, cci = ind.cci;
  let lastRev = -99, lastTrend = -99, lastBox = -99;
  for (let i = 0; i < n; i++) {
    if (i >= 20 && pctb[i] != null && rsi[i] != null && k[i] != null && cci[i] != null) {
      const relaxed = ma100[i] != null && closes[i] >= ma100[i];
      const tb = relaxed ? 12 : 2, tk = relaxed ? 22 : 15, tc = relaxed ? -100 : -130, tr = relaxed ? 36 : 28;
      if (pctb[i] <= tb && k[i] <= tk && cci[i] <= tc && rsi[i] <= tr && i - lastRev >= 3) { out.reversal.push(i); lastRev = i; }
    }
    if (i >= 100 && ma20[i] != null && ma60[i] != null && ma100[i] != null && i >= 1) {
      if (ma20[i] > ma60[i] && ma60[i] > ma100[i]) {
        const touched = lows[i] <= ma20[i] * 1.012 && closes[i] >= ma20[i];
        const prevTouched = ma20[i - 1] ? (lows[i - 1] <= ma20[i - 1] * 1.012 && closes[i - 1] >= ma20[i - 1]) : false;
        if (touched && !prevTouched && i - lastTrend >= 3) { out.trend.push(i); lastTrend = i; }
      }
    }
    if (i >= 21) {
      const priorHigh = maxOf(highs.slice(i - 20, i));
      if (closes[i] > priorHigh && vols[i] > 0 && volAvgOk(ind, i)) out.breakout.push(i);
    }
    if (i >= 60) {
      const hi60 = maxOf(highs.slice(i - 60, i)), lo60 = minOf(lows.slice(i - 60, i));
      if (hi60 > lo60) {
        const pos = (closes[i] - lo60) / (hi60 - lo60) * 100.0;
        if (pos <= 15 && closes[i] > closes[i - 1] && i - lastBox >= 3) { out.box.push(i); lastBox = i; }
      }
    }
  }
  return out;
}
function findSwingHigh(bars, lookback, wing) {
  lookback = lookback || 60; wing = wing == null ? 3 : wing;
  const n = bars.length;
  if (n < lookback + wing + 2) lookback = Math.max(10, n - wing - 2);
  const hi = bars.map(b => b[2]), close = bars[n - 1][4];
  const start = Math.max(wing, n - lookback), end = n - wing - 1;
  for (let i = end; i >= start; i--) {
    let mx = -Infinity; for (let j = Math.max(0, i - wing); j <= i + wing; j++) mx = Math.max(mx, hi[j]);
    if (hi[i] >= mx && hi[i] > close * 1.002) return hi[i];
  }
  return null;
}
function rp(x, cur) {
  if (x == null || !isFinite(x)) return null;
  if (cur === 'IDX') return round(x, 2);
  if (cur === 'TNX') return round(x, 3);
  if (cur === 'KRW') return Math.round(x);
  if (Math.abs(x) >= 1000) return round(x, 1);
  return round(x, 2);
}
function pack(series, start, end, fn) { const out = []; for (let i = start; i < end; i++) out.push(series[i] != null ? fn(series[i]) : null); return out; }

function marketOf(symbol, meta) {
  const ex = meta.exchangeName || '', it = meta.instrumentType || '';
  if (it === 'CRYPTOCURRENCY' || /-USD$/.test(symbol)) return 'CRYPTO';
  if (['KSC', 'KSE', 'KOE', 'KOSDAQ'].indexOf(ex) >= 0 || /\.KS$/.test(symbol) || /\.KQ$/.test(symbol)) return 'KR';
  return 'US';
}
function nameOf(symbol, meta) {
  if (US_NAME[symbol]) return US_NAME[symbol];
  if (CR_NAME[symbol]) return CR_NAME[symbol];
  if (IDX_NAME[symbol]) return IDX_NAME[symbol];
  if (/\.(KS|KQ)$/.test(symbol)) { const code = symbol.split('.')[0]; if (KR_NAME[code]) return KR_NAME[code]; }
  return meta.longName || meta.shortName || symbol;
}

function extendedHours(symbol, meta, prevClose, sessionClose, fresh) {
  const out = { pre: null, post: null };
  if (!meta.hasPrePostMarketData) return out;
  if (marketOf(symbol, meta) !== 'US') return out;
  const rng = yahooChart(symbol, '1d', '5m', 120, fresh, true, true);
  if (!rng || !rng.bars || !rng.bars.length) return out;
  const bars = rng.bars, cp = meta.currentTradingPeriod || {};
  const tzname = meta.exchangeTimezoneName || 'America/New_York';
  let fmt = null;
  try { fmt = new Intl.DateTimeFormat('en-GB', { timeZone: tzname, hour: '2-digit', minute: '2-digit', hour12: false }); } catch (e) { fmt = null; }
  const gmtoff = isFinite(Number(meta.gmtoffset)) ? Number(meta.gmtoffset) : 0;
  const timeOf = (t) => { if (fmt) { try { return fmt.format(new Date(t * 1000)); } catch (e) { } } return new Date((t + gmtoff) * 1000).toISOString().slice(11, 16); };
  function lastIn(win) {
    const s = win && win.start, e = win && win.end;
    if (!s || !e) return null;
    let cand = null;
    for (let i = 0; i < bars.length; i++) { const b = bars[i]; if (b[0] >= s && b[0] < e && b[4] != null) cand = b; }
    if (!cand) return null;
    return { price: cand[4], ts: cand[0], time: timeOf(cand[0]) + ' ET' };
  }
  const p = lastIn(cp.pre);
  if (p && prevClose) { p.change = p.price - prevClose; p.changePct = (p.price - prevClose) / prevClose * 100.0; }
  const q = lastIn(cp.post);
  if (q && sessionClose) { q.change = q.price - sessionClose; q.changePct = (q.price - sessionClose) / sessionClose * 100.0; }
  if (p) out.pre = { price: rp(p.price, 'USD'), change: rp(p.change, 'USD'), changePct: p.changePct != null ? round(p.changePct, 2) : null, time: p.time, ts: p.ts };
  if (q) out.post = { price: rp(q.price, 'USD'), change: rp(q.change, 'USD'), changePct: q.changePct != null ? round(q.changePct, 2) : null, time: q.time, ts: q.ts };
  return out;
}

function buildQuoteFrom(sym, d, fresh, lite) {
  const meta = d.meta || {}, barsAll = d.bars || [];
  if (barsAll.length < 30) return null;
  const cur = meta.currency || 'USD', mkt = marketOf(sym, meta);
  const indD = computeInd(barsAll), n = barsAll.length;
  const last = barsAll[n - 1], prev = barsAll[n - 2];
  const close = last[4], prevClose = prev[4];
  const change = close - prevClose, changePct = prevClose ? change / prevClose * 100.0 : null;
  const takeD = lite ? 260 : 500, takeW = lite ? 60 : 130, takeM = lite ? 36 : 80;
  const wAll = resample(barsAll, 'W'), mAll = resample(barsAll, 'M');
  const indW = wAll.length > 5 ? computeInd(wAll) : null, indM = mAll.length > 5 ? computeInd(mAll) : null;
  const sigD = computeSignals(barsAll, indD);
  const sigW = indW ? computeSignals(wAll, indW) : { reversal: [], trend: [], breakout: [], box: [] };
  const sigM = indM ? computeSignals(mAll, indM) : { reversal: [], trend: [], breakout: [], box: [] };
  const rpC = x => rp(x, cur);

  function tfPayload(bars, ind, sig, takeLast) {
    const nn = bars.length, start = Math.max(0, nn - takeLast);
    const barsOut = [];
    for (let i = start; i < nn; i++) { const b = bars[i]; barsOut.push([b[0], rp(b[1], cur), rp(b[2], cur), rp(b[3], cur), rp(b[4], cur), Math.floor(b[5])]); }
    const indOut = { ma5: pack(ind.ma5, start, nn, rpC), ma20: pack(ind.ma20, start, nn, rpC), ma60: pack(ind.ma60, start, nn, rpC),
      ma100: pack(ind.ma100, start, nn, rpC), bbu: pack(ind.bbu, start, nn, rpC), bbl: pack(ind.bbl, start, nn, rpC),
      rsi: pack(ind.rsi, start, nn, x => round(x, 1)) };
    if (!lite && ind.kc_up) { indOut.kcu = pack(ind.kc_up, start, nn, rpC); indOut.kcm = pack(ind.kc_mid, start, nn, rpC); indOut.kcl = pack(ind.kc_lo, start, nn, rpC); }
    const sigOut = {};
    Object.keys(sig).forEach(k => { sigOut[k] = sig[k].filter(i => i >= start && i < nn).map(i => i - start); });
    return { bars: barsOut, ind: indOut, sig: sigOut };
  }
  const candles = {
    d: tfPayload(barsAll, indD, sigD, takeD),
    w: indW ? tfPayload(wAll, indW, sigW, takeW) : { bars: [], ind: {}, sig: {} },
    m: indM ? tfPayload(mAll, indM, sigM, takeM) : { bars: [], ind: {}, sig: {} }
  };

  const ic = n - 1;
  const ma5 = indD.ma5[ic], ma20 = indD.ma20[ic], ma60 = indD.ma60[ic], ma100 = indD.ma100[ic], ma200 = indD.ma200[ic];
  const bbu = indD.bbu[ic], bbl = indD.bbl[ic], bbl25 = indD.bbl25[ic], pctb = indD.pctb[ic], bbm = indD.bbm[ic];
  const rsi = indD.rsi[ic], kk = indD.k[ic], cci = indD.cci[ic], atr = indD.atr[ic];
  const atrPct = (atr != null && close) ? atr / close * 100.0 : null;
  const high20 = maxOf(barsAll.slice(-20).map(b => b[2])), low20 = minOf(barsAll.slice(-20).map(b => b[3]));
  const high60 = maxOf(barsAll.slice(-60).map(b => b[2])), low60 = minOf(barsAll.slice(-60).map(b => b[3]));
  const high120 = maxOf(barsAll.slice(-120).map(b => b[2])), low120 = minOf(barsAll.slice(-120).map(b => b[3]));
  const swingHigh = findSwingHigh(barsAll, 60, 3);
  const w52High = meta.fiftyTwoWeekHigh || maxOf(barsAll.slice(-252).map(b => b[2]));
  const w52Low = meta.fiftyTwoWeekLow || minOf(barsAll.slice(-252).map(b => b[3]));
  function slope(series, back) {
    back = back || 10;
    if (series.length <= back || series[ic] == null || series[ic - back] == null) return null;
    const base = series[ic - back]; if (base === 0) return null;
    return (series[ic] / base - 1.0) * 100.0;
  }
  let vs = 0; for (let i = n - 21; i < n - 1; i++) vs += barsAll[i][5];
  const volAvg20 = vs / 20.0;
  const volRatio = volAvg20 > 0 ? last[5] / volAvg20 : null;
  let ap = 0; for (let i = n - 60; i < n; i++) ap += barsAll[i][4];
  const avgPrice60 = ap / 60.0;
  const ret = back => n <= back ? null : (close / barsAll[n - 1 - back][4] - 1.0) * 100.0;
  const above100 = ma100 != null ? close >= ma100 : null, above200 = ma200 != null ? close >= ma200 : null;

  const condMode = above100 === true ? 'relaxed' : 'strict';
  const condStrict = { pctB: 2, k: 15, cci: -130, rsi: 28 };
  const condRelaxed = { pctB: 12, k: 22, cci: -100, rsi: 36 };
  const condSell = { pctB: 96, k: 88, cci: 140, rsi: 75 };
  const active = condMode === 'relaxed' ? condRelaxed : condStrict;
  function meets(vals, thr, dirLe) {
    return ['pctB', 'k', 'cci', 'rsi'].map(key => {
      const v = vals[key], t = thr[key];
      if (v == null) return null;
      return dirLe ? v <= t : v >= t;
    });
  }
  const curVals = { pctB: pctb, k: kk, cci: cci, rsi: rsi };
  const cntT = arr => arr.filter(x => x === true).length;
  const buyMet = cntT(meets(curVals, active, true));
  const buyMetStrict = cntT(meets(curVals, condStrict, true));
  const buyMetRelaxed = cntT(meets(curVals, condRelaxed, true));
  const sellMet = cntT(meets(curVals, condSell, false));

  const levels = { firstBuy: null, secondBuy: null, target1: null, target2: null, stop: null, breakout: null, takeProfit1: null,
    support: null, secondLabel: '1차 매수 -10%', band: null, targetNote: null, rrFirst: null, rrNow: null, note: null };
  if (bbl != null && bbl25 != null) {
    let first, second, target1, target2;
    if (above100 === true) { first = bbl; levels.band = '볼린저 하단 (20, 2σ)'; }
    else { first = bbl25; levels.band = '찐공포 밴드 하단 (20, 2.5σ)'; }
    second = first * 0.90;
    if (low60 < first && low60 > second) { second = low60; levels.secondLabel = '최근 저점(60봉)'; }
    const stop = atr != null ? second - 0.5 * atr : null;
    const cands = [swingHigh, high20, high60, w52High].filter(v => v != null && v > close * 1.002);
    if (cands.length) target1 = Math.min.apply(null, cands);
    else if (atr != null) { target1 = close + atr; levels.targetNote = '신고가 구간 — ATR 기준'; }
    else target1 = null;
    const cands2 = [high20, high60, w52High, swingHigh].filter(v => v != null && target1 != null && v > target1 * 1.002);
    if (cands2.length) target2 = Math.min.apply(null, cands2);
    else if (target1 != null && atr != null) { target2 = target1 + atr; levels.targetNote = (levels.targetNote || '') + (levels.targetNote ? ' · ' : '') + '2차 목표 ATR 기준'; }
    else target2 = null;
    const rrFirst = (target1 && stop && first > stop) ? (target1 - first) / (first - stop) : null;
    const rrNow = (target1 && stop && close > stop) ? (target1 - close) / (close - stop) : null;
    Object.assign(levels, { firstBuy: rp(first, cur), secondBuy: rp(second, cur), target1: rp(target1, cur), target2: rp(target2, cur),
      stop: rp(stop, cur), breakout: rp(high20, cur), takeProfit1: rp(target1, cur), support: rp(first, cur),
      rrFirst: rrFirst != null ? round(rrFirst, 2) : null, rrNow: rrNow != null ? round(rrNow, 2) : null,
      boxTop: rp(high20, cur), boxBottom: rp(low20, cur) });
  }

  const weekly = { close: null, ma20: null, gapPct: null, slopePct: null, above: null, ma50: null, ma60: null, rsi: null };
  if (indW) {
    const wi = wAll.length - 1, wclose = wAll[wi][4], wma20 = indW.ma20[wi], wma60 = indW.ma60[wi];
    const wma50s = sma(indW.closes, 50), wma50 = wma50s[wi];
    let wslope = null;
    if (wi >= 4 && indW.ma20[wi] != null && indW.ma20[wi - 4]) wslope = (indW.ma20[wi] / indW.ma20[wi - 4] - 1.0) * 100.0;
    Object.assign(weekly, { close: rp(wclose, cur), ma20: rp(wma20, cur), gapPct: wma20 ? round((wclose / wma20 - 1.0) * 100.0, 2) : null,
      slopePct: wslope != null ? round(wslope, 2) : null, above: wma20 != null ? wclose >= wma20 : null,
      ma50: rp(wma50, cur), ma60: rp(wma60, cur), rsi: indW.rsi[wi] != null ? round(indW.rsi[wi], 1) : null, asof: wAll[wi][0] });
  }
  const ext = mkt === 'US' ? extendedHours(sym, meta, prevClose, close, fresh) : { pre: null, post: null };

  const adxV = indD.adx[ic], pdiV = indD.pdi[ic], mdiV = indD.mdi[ic];
  const ema20V = indD.ema20[ic], kcuV = indD.kc_up[ic], kcmV = indD.kc_mid[ic], kclV = indD.kc_lo[ic];
  const wickV = indD.wick[ic], cposV = indD.cpos[ic];
  const vg = volGrade(volRatio), wg = wickGrade(wickV);
  let adxState;
  if (adxV == null) adxState = { key: 'unknown', label: '미확인' };
  else if (adxV >= 23) adxState = { key: 'strong', label: '추세 강함' };
  else if (adxV < 20) adxState = { key: 'range', label: '횡보·비추세 — 안 맞는 장은 쉬기' };
  else adxState = { key: 'mid', label: '추세 보통' };

  let bkLast = null, bkHeld = 0, bkFail = 0;
  for (let i = Math.max(21, n - 20); i < n; i++) {
    const prior = maxOf(barsAll.slice(i - 20, i).map(b => b[2]));
    if (barsAll[i][2] > prior * 1.001) {
      const held = barsAll[i][4] > prior;
      if (held) bkHeld++; else bkFail++;
      let vsum = 0; for (let j = i - 20; j < i; j++) vsum += barsAll[j][5];
      const vaI = vsum / 20.0;
      bkLast = { date: barsAll[i][0], priorHigh: rp(prior, cur), high: rp(barsAll[i][2], cur), close: rp(barsAll[i][4], cur),
        held: held, wickPct: round(indD.wick[i], 1), volRatio: vaI > 0 ? round(barsAll[i][5] / vaI, 2) : null, daysAgo: n - 1 - i };
    }
  }
  const breakout = { last: bkLast, heldCount: bkHeld, failCount: bkFail, window: 20 };

  const defensive = (above100 === false) || (weekly.above === false);
  const uptrend = (above200 === true) && (weekly.above === true) && (pdiV != null && mdiV != null && pdiV > mdiV);
  const reasons = [];
  if (above200 != null) reasons.push('종가 ' + (above200 ? '≥' : '<') + ' 200일선');
  if (weekly.above != null) reasons.push('주봉 ' + (weekly.above ? '≥' : '<') + ' 20주선');
  if (above100 != null) reasons.push('종가 ' + (above100 ? '≥' : '<') + ' 100일선');
  if (pdiV != null && mdiV != null) reasons.push('+DI ' + (pdiV >= mdiV ? '≥' : '<') + ' -DI');
  let rk, rl, rc;
  if (defensive) { rk = 'down'; rl = '하락 방어'; rc = 'red'; }
  else if (uptrend) { rk = 'up'; rl = '상승 추세'; rc = 'mint'; }
  else if (adxV != null && adxV < 20) { rk = 'range'; rl = '횡보·박스권'; rc = 'gold'; }
  else { rk = 'neutral'; rl = '중립·혼조'; rc = 'blue'; }
  const regime = { key: rk, label: rl, cls: rc, reasons: reasons, adx: adxV != null ? round(adxV, 1) : null,
    adxKey: adxState.key, adxState: adxState.label, pdi: pdiV != null ? round(pdiV, 1) : null, mdi: mdiV != null ? round(mdiV, 1) : null };

  const kcPos = (kcuV != null && kclV != null && kcuV > kclV) ? (close - kclV) / (kcuV - kclV) * 100.0 : null;
  const kcBreakPct = kcuV ? (close / kcuV - 1.0) * 100.0 : null;
  const cp = meta.currentTradingPeriod || {};
  const session = {};
  ['pre', 'regular', 'post'].forEach(k2 => { const w = cp[k2] || {}; if (w.start && w.end) session[k2] = [Math.floor(w.start), Math.floor(w.end)]; });
  session.tz = meta.exchangeTimezoneName || 'UTC';

  const s60 = slope(indD.ma60, 10), s100 = slope(indD.ma100, 10), s200 = slope(indD.ma200, 20);
  const metrics = {
    ma5: rp(ma5, cur), ma20: rp(ma20, cur), ma60: rp(ma60, cur), ma100: rp(ma100, cur), ma200: rp(ma200, cur),
    bbUpper: rp(bbu, cur), bbMid: rp(bbm, cur), bbLower: rp(bbl, cur), bbLower25: rp(bbl25, cur),
    pctB: pctb != null ? round(pctb, 1) : null, rsi: rsi != null ? round(rsi, 1) : null, stochK: kk != null ? round(kk, 1) : null,
    cci: cci != null ? round(cci, 1) : null, atr: rp(atr, cur), atrPct: atrPct != null ? round(atrPct, 2) : null,
    high20: rp(high20, cur), low20: rp(low20, cur), high60: rp(high60, cur), low60: rp(low60, cur), high120: rp(high120, cur), low120: rp(low120, cur),
    swingHigh: rp(swingHigh, cur), w52High: rp(w52High, cur), w52Low: rp(w52Low, cur),
    ret5: ret(5) != null ? round(ret(5), 2) : null, ret20: ret(20) != null ? round(ret(20), 2) : null, ret60: ret(60) != null ? round(ret(60), 2) : null,
    pos20: high20 > low20 ? round((close - low20) / (high20 - low20) * 100.0, 1) : null,
    pos52w: w52High ? round(close / w52High * 100.0, 1) : null,
    ma60Slope: s60 != null ? round(s60, 2) : null, ma100Slope: s100 != null ? round(s100, 2) : null, ma200Slope: s200 != null ? round(s200, 2) : null,
    aboveSma100: above100, aboveSma200: above200, aboveSma20: ma20 != null ? close >= ma20 : null,
    sma20Above60: (ma20 != null && ma60 != null) ? ma20 >= ma60 : null, sma60Above100: (ma60 != null && ma100 != null) ? ma60 >= ma100 : null,
    avgPrice60: rp(avgPrice60, cur), avgVol20: Math.floor(volAvg20), volRatio: volRatio != null ? round(volRatio, 2) : null, condMode: condMode,
    adx: adxV != null ? round(adxV, 1) : null, pdi: pdiV != null ? round(pdiV, 1) : null, mdi: mdiV != null ? round(mdiV, 1) : null,
    adxState: adxState.label, adxKey: adxState.key, ema20: rp(ema20V, cur), keltnerUpper: rp(kcuV, cur), keltnerMid: rp(kcmV, cur), keltnerLower: rp(kclV, cur),
    kcPos: kcPos != null ? round(kcPos, 1) : null, kcBreakPct: kcBreakPct != null ? round(kcBreakPct, 2) : null,
    aboveEma20: ema20V != null ? close >= ema20V : null, kcBreak: kcuV != null ? close > kcuV : null,
    upperWickPct: wickV != null ? round(wickV, 1) : null, closePos: cposV != null ? round(cposV, 1) : null,
    volGrade: vg.key, volGradeLabel: vg.label, volGradePf: vg.pf, wickGrade: wg.key, wickGradeLabel: wg.label, wickGradePf: wg.pf,
    rsi2: indD.rsi2[ic] != null ? round(indD.rsi2[ic], 1) : null, ibs: round(indD.ibs[ic], 2),
    crsi: indD.crsi[ic] != null ? round(indD.crsi[ic], 1) : null, streak: indD.streak[ic],
    atr21: rp(indD.atr21[ic], cur), atr252: rp(indD.atr252[ic], cur),
    volMult: indD.volMult[ic] != null ? round(indD.volMult[ic], 2) : null, tomNow: !!indD.tomIn[ic]
  };
  const conditions = { mode: condMode, strict: condStrict, relaxed: condRelaxed, sell: condSell, active: active,
    buyMet: buyMet, buyMetStrict: buyMetStrict, buyMetRelaxed: buyMetRelaxed, sellMet: sellMet,
    values: { pctB: metrics.pctB, k: metrics.stochK, cci: metrics.cci, rsi: metrics.rsi } };
  const display = { name: nameOf(sym, meta), ticker: sym,
    exchange: EXCHANGE_KR[meta.exchangeName || ''] || meta.fullExchangeName || meta.exchangeName || '',
    currency: cur, market: mkt, instrumentType: meta.instrumentType || '', longName: meta.longName || meta.shortName || sym };
  const quote = { price: rp(close, cur), prevClose: rp(prevClose, cur), change: rp(change, cur), changePct: changePct != null ? round(changePct, 2) : null,
    open: rp(last[1], cur), high: rp(last[2], cur), low: rp(last[3], cur), volume: Math.floor(last[5]), avgVol20: Math.floor(volAvg20),
    volRatio: metrics.volRatio, w52High: rp(w52High, cur), w52Low: rp(w52Low, cur) };
  const vid = (d.vendor === 'naver') ? 'naver' : 'yahoo';
  return { ok: true, symbol: sym, ticker: sym, name: display.name, exchange: display.exchange, currency: cur, market: mkt, display: display,
    vendor: vid, asof: last[0], asofTime: Math.floor(meta.regularMarketTime || 0),
    source: (vid === 'naver' ? '네이버 금융 직결 (국내 한국 서버)' : 'Yahoo Finance Chart API'), stale: !!d.stale, lite: !!lite,
    quote: quote, session: session, ext: ext, candles: candles, metrics: metrics, levels: levels, weekly: weekly, conditions: conditions,
    regime: regime, breakout: breakout,
    sigCount: { d: { reversal: candles.d.sig.reversal.length, trend: candles.d.sig.trend.length, breakout: candles.d.sig.breakout.length, box: candles.d.sig.box.length },
      w: { reversal: candles.w.sig.reversal ? candles.w.sig.reversal.length : 0, trend: candles.w.sig.trend ? candles.w.sig.trend.length : 0, breakout: candles.w.sig.breakout ? candles.w.sig.breakout.length : 0, box: candles.w.sig.box ? candles.w.sig.box.length : 0 },
      m: { reversal: candles.m.sig.reversal ? candles.m.sig.reversal.length : 0, trend: candles.m.sig.trend ? candles.m.sig.trend.length : 0, breakout: candles.m.sig.breakout ? candles.m.sig.breakout.length : 0, box: candles.m.sig.box ? candles.m.sig.box.length : 0 } } };
}

/* ---------------- market ---------------- */
function mdSnap(d, cur) {
  if (!d || !d.bars || d.bars.length < 2) return null;
  const b = d.bars, last = b[b.length - 1], prev = b[b.length - 2];
  const ch = last[4] - prev[4], chp = prev[4] ? ch / prev[4] * 100.0 : null;
  return { value: rp(last[4], cur), prev: rp(prev[4], cur), change: rp(ch, cur), changePct: chp != null ? round(chp, 2) : null,
    asof: last[0], stale: !!d.stale, _raw: last[4], _prev: prev[4] };
}
function indexMetrics(d, name, sym, cur) {
  if (!d || !d.bars || d.bars.length < 30) return null;
  const bars = d.bars, ind = computeInd(bars), ic = bars.length - 1, closes = ind.closes;
  const sma20 = ind.ma20[ic], sma200 = ind.ma200[ic];
  let streak = 0;
  for (let i = ic; i >= 0; i--) { if (ind.ma20[i] != null && closes[i] > ind.ma20[i]) streak++; else break; }
  const va = ind.vol_avg20[ic]; const vr = (va && va > 0) ? bars[ic][5] / va : null;
  const snap = mdSnap(d, cur);
  return { symbol: sym, name: name, close: snap.value, change: snap.change, changePct: snap.changePct,
    sma20: rp(sma20, cur), sma200: rp(sma200, cur), above200: sma200 != null ? closes[ic] >= sma200 : null,
    above20: sma20 != null ? closes[ic] >= sma20 : null, streakAbove20: streak, volRatio: vr != null ? round(vr, 2) : null,
    asof: snap.asof, stale: snap.stale, _close: closes[ic], _sma20: sma20, _sma200: sma200 };
}

function buildMarket(fresh) {
  const res = {};
  MARKET_SYMBOLS.forEach(s => { res[s] = yahooChart(s, '2y', '1d', 150, !!fresh); });
  const snap = (s, cur) => { const m = mdSnap(res[s], cur || 'USD'); if (!m) return null; return { value: m.value, prev: m.prev, change: m.change, changePct: m.changePct, asof: m.asof, stale: m.stale }; };
  const indices = [];
  [['^KS11', '코스피', 'KR'], ['^KQ11', '코스닥', 'KR'], ['^IXIC', '나스닥 종합', 'US'], ['^GSPC', 'S&P 500', 'US']].forEach(x => {
    const m = snap(x[0], 'IDX'); if (m) indices.push(Object.assign({ symbol: x[0], name: x[1], market: x[2] }, m));
  });
  const vix = snap('^VIX'), dxy = snap('DX-Y.NYB'), tnx = snap('^TNX', 'TNX'), vxn = snap('^VXN'), krw = snap('KRW=X', 'IDX'), btcS = snap('BTC-USD'), djiS = snap('^DJI', 'IDX');
  const qqqS = indexMetrics(res['QQQ'], 'QQQ', 'QQQ', 'USD');
  const vixHist = res['^VIX'] ? res['^VIX'].bars.slice(-10).map(b => round(b[4], 2)) : [];
  let btc = null;
  try {
    const btcLong = yahooChart('BTC-USD', '5y', '1d', 300, !!fresh);
    if (btcLong && btcLong.bars.length > 60) {
      const wb = resample(btcLong.bars, 'W'), wc = wb.map(b => b[4]);
      const wma20s = sma(wc, 20), wma50s = sma(wc, 50), wma200s = sma(wc, 200);
      const wma20 = wma20s[wma20s.length - 1], wma50 = wma50s[wma50s.length - 1], wma200 = wma200s[wma200s.length - 1];
      let slopeW = null;
      if (wc.length >= 5 && wma20s[wma20s.length - 5]) slopeW = (wma20s[wma20s.length - 1] / wma20s[wma20s.length - 5] - 1.0) * 100.0;
      const lastW = wc[wc.length - 1];
      const checks = [wma20 ? lastW >= wma20 : null, wma50 ? lastW >= wma50 : null, (wma20 && wma50) ? wma20 >= wma50 : null, slopeW != null ? slopeW > 0 : null];
      btc = { value: btcS ? btcS.value : rp(lastW, 'USD'), changePct: btcS ? btcS.changePct : null,
        krw: krw ? Math.round((btcS ? btcS.value : lastW) * krw.value) : null, krwRate: krw ? krw.value : null,
        w200: rp(wma200, 'USD'), w20: rp(wma20, 'USD'), w50: rp(wma50, 'USD'), aboveW200: wma200 ? lastW >= wma200 : null,
        gapW200Pct: wma200 ? round((lastW / wma200 - 1) * 100, 1) : null, wkTrendMet: checks.filter(c => c === true).length, wkTrend: checks,
        asof: btcS ? btcS.asof : wb[wb.length - 1][0],
        w52High: rp(res['BTC-USD'] ? res['BTC-USD'].meta.fiftyTwoWeekHigh : null, 'USD'),
        w52Low: rp(res['BTC-USD'] ? res['BTC-USD'].meta.fiftyTwoWeekLow : null, 'USD') };
    }
  } catch (e) { btc = null; }
  const ref = {};
  [['KOSPI', '^KS11', '코스피', 'IDX'], ['SPX', '^GSPC', 'S&P 500', 'IDX']].forEach(x => {
    const m = indexMetrics(res[x[1]], x[2], x[1], x[3]);
    if (m) { delete m._close; delete m._sma20; delete m._sma200; ref[x[0]] = m; }
  });
  if (qqqS) {
    delete qqqS._close; delete qqqS._sma20; delete qqqS._sma200;
    const a20 = qqqS.above20; let s2060 = null;
    if (res['QQQ']) { const indq = computeInd(res['QQQ'].bars); const iq = indq.closes.length - 1; s2060 = (indq.ma20[iq] != null && indq.ma60[iq] != null) ? indq.ma20[iq] >= indq.ma60[iq] : null; }
    qqqS.state = (a20 && s2060) ? '강세' : ((a20 === false && s2060 === false) ? '약세' : '혼조');
  }
  let asof = null;
  ['^GSPC', '^KS11'].forEach(s => { if (!asof && res[s]) asof = res[s].bars[res[s].bars.length - 1][0]; });
  return { asof: asof, source: 'Yahoo Finance Chart API', indices: indices,
    macro: { vix: vix, dxy: dxy, us10y: tnx, vxn: vxn, krw: krw, btc: btc, dji: djiS }, vixHistory: vixHist, qqq: qqqS, refIndices: ref };
}

/* ---------------- fear & greed (6 axes) ---------------- */
function pctRankHist(series, lookback) {
  lookback = lookback || 252;
  const vals = series.slice(-lookback - 1, -1).filter(x => x != null);
  const cur = series[series.length - 1];
  if (cur == null || !vals.length) return null;
  let cnt = 0; vals.forEach(v => { if (v < cur) cnt++; });
  return cnt / vals.length * 100.0;
}
function fgLabel(v) {
  if (v == null) return '미확인';
  if (v <= 24) return '극단 공포';
  if (v <= 44) return '공포';
  if (v <= 55) return '중립';
  if (v <= 75) return '탐욕';
  return '극단 탐욕';
}
function fgAxesAt(closes, highs, ma20, ma200, rsi, vol20, vxnMap, dates, i, kind) {
  const axes = {};
  const mom = (i >= 20 && closes[i - 20]) ? (closes[i] / closes[i - 20] - 1.0) * 100.0 : null;
  axes.momentum = mom != null ? clamp(50 + mom * 4.0) : null;
  const v20 = vol20[i];
  if (v20 != null) {
    const vals = vol20.slice(Math.max(0, i - 252), i).filter(x => x != null);
    let volScore;
    if (vals.length) { let cnt = 0; vals.forEach(x => { if (x > v20) cnt++; }); volScore = cnt / vals.length * 100.0; }
    else volScore = clamp(100 - (v20 - 8) * 4.5);
    if (kind === 'vxn' && vxnMap) {
      const vx = vxnMap[dates[i]];
      if (vx != null) {
        const vseries = (vxnMap._series || []).filter(v => v != null);
        if (vseries.length) { let cnt2 = 0; vseries.forEach(x => { if (x > vx) cnt2++; }); volScore = (volScore + cnt2 / vseries.length * 100.0) / 2.0; }
      }
    }
    axes.volatility = clamp(volScore);
  } else axes.volatility = null;
  const r = rsi[i];
  axes.rsi = r != null ? clamp((r - 30) / 40.0 * 100.0) : null;
  if (i >= 20) {
    const hh = maxOf(highs.slice(Math.max(0, i - 251), i + 1));
    axes.high52 = hh > 0 ? clamp((closes[i] / hh - 0.70) / 0.30 * 100.0) : null;
  } else axes.high52 = null;
  if (ma20[i] != null && i >= 5 && ma20[i - 5]) {
    const s1 = (closes[i] / ma20[i] - 1.0) * 100.0, s2 = (ma20[i] / ma20[i - 5] - 1.0) * 100.0;
    axes.short = clamp(50 + s1 * 6 + s2 * 4);
  } else axes.short = null;
  if (ma200[i] != null && i >= 20 && ma200[i - 20]) {
    const l1 = (closes[i] / ma200[i] - 1.0) * 100.0, l2 = (ma200[i] / ma200[i - 20] - 1.0) * 100.0;
    axes.long = clamp(50 + l1 * 4 + l2 * 2);
  } else axes.long = null;
  const vals = Object.keys(axes).map(k => axes[k]).filter(v => v != null);
  const total = vals.length ? sum(vals) / vals.length : null;
  return { axes: axes, total: total };
}
function fgForMarket(key, cfg, fresh, vxnBars) {
  const d = yahooChart(cfg.symbol, '5y', '1d', 300, !!fresh);
  if (!d || d.bars.length < 260) return null;
  const bars = d.bars, closes = bars.map(b => b[4]), highs = bars.map(b => b[2]), dates = bars.map(b => b[0]);
  const n = bars.length, ind = computeInd(bars);
  const ma20 = ind.ma20, ma200 = ind.ma200, rsi = ind.rsi;
  const vol20 = new Array(n).fill(null);
  const rets = [null]; for (let i = 1; i < n; i++) rets.push(closes[i - 1] ? closes[i] / closes[i - 1] - 1.0 : 0.0);
  for (let i = 20; i < n; i++) {
    const w = rets.slice(i - 19, i + 1); const m = sum(w) / w.length;
    let ss = 0; w.forEach(x => { const dd = x - m; ss += dd * dd; });
    vol20[i] = Math.sqrt(ss / w.length) * Math.sqrt(252) * 100.0;
  }
  let vxnMap = null;
  if (cfg.kind === 'vxn' && vxnBars) {
    const vd = {}; vxnBars.forEach(b => { vd[b[0]] = b[4]; });
    const lastDates = dates.slice(-260), seriesVals = lastDates.map(x => vd[x] == null ? null : vd[x]);
    vd._series = seriesVals.filter(v => v != null);
    vxnMap = vd;
  }
  const totalAt = i => fgAxesAt(closes, highs, ma20, ma200, rsi, vol20, vxnMap, dates, i, cfg.kind);
  const now = totalAt(n - 1);
  if (now.total == null) return null;
  const valAt = i => { if (i < 0) return null; i = Math.max(0, i); const t = totalAt(i).total; return t != null ? round(t, 1) : null; };
  const hist = [];
  for (let i = Math.max(0, n - 30); i < n; i++) { const t = totalAt(i).total; if (t != null) hist.push({ d: dates[i], v: round(t, 1) }); }
  const compare = {
    prev: { v: valAt(n - 2), d: dates[Math.max(0, n - 2)] }, week: { v: valAt(n - 6), d: dates[Math.max(0, n - 6)] },
    month: { v: valAt(n - 22), d: dates[Math.max(0, n - 22)] }, year: { v: valAt(n - 253), d: dates[Math.max(0, n - 253)] }
  };
  Object.keys(compare).forEach(k2 => { compare[k2].label = fgLabel(compare[k2].v); });
  const names = [['momentum', '지수 모멘텀'], ['volatility', '하락 변동성'], ['rsi', 'RSI'], ['high52', '52주 고점 대비'], ['short', '단기 추세'], ['long', '장기 추세']];
  const axesOut = names.map(x => ({ key: x[0], name: x[1], score: now.axes[x[0]] != null ? round(now.axes[x[0]], 1) : null }));
  const src = { index: cfg.name + '(' + cfg.symbol + ') 일봉', crypto: '비트코인(BTC-USD) 일봉', vxn: '나스닥 종합(^IXIC) 일봉 + Cboe VXN' }[cfg.kind];
  return { key: key, name: cfg.name, symbol: cfg.symbol, value: round(now.total, 1), label: fgLabel(now.total), axes: axesOut, history: hist,
    compare: compare, asof: dates[n - 1], source: src + ' 6축 산출 · 임의 보정 없음' };
}
function cnnFg() {
  const row = cacheGet('cnn_fg');
  if (row && (nowSec() - row.ts) < 600) return row.d;
  try {
    const txt = httpText('https://production.dataviz.cnn.io/index/fearandgreed/graphdata');
    if (txt) {
      const js = JSON.parse(txt); const fg = js.fear_and_greed || {};
      const rating = String(fg.rating || '').toLowerCase();
      const out = { score: round(Number(fg.score || 0), 1), rating: rating, label: TXT_MAP[rating] || rating,
        date: String(fg.timestamp || '').slice(0, 10), prevClose: fg.previous_close != null ? round(Number(fg.previous_close), 1) : null };
      cacheSet('cnn_fg', out, 600);
      return out;
    }
  } catch (e) { }
  if (row) return row.d;
  return null;
}
function buildFeargreed(fresh, only) {
  const out = { asof: null, markets: {}, cnn: cnnFg() };
  const keys = only ? [only] : Object.keys(FG_MARKETS);
  let vxnBars = null;
  if (keys.indexOf('NASDAQ') >= 0) { const vd = yahooChart('^VXN', '2y', '1d', 300, !!fresh); if (vd) vxnBars = vd.bars; }
  keys.forEach(k => {
    if (!FG_MARKETS[k]) return;
    let m = null;
    try { m = fgForMarket(k, FG_MARKETS[k], fresh, vxnBars); } catch (e) { m = null; }
    if (m) { out.markets[k] = m; if (!out.asof || m.asof > out.asof) out.asof = m.asof; }
  });
  return out;
}

/* ---------------- search ---------------- */
function candidates(raw) {
  const q = String(raw || '').trim();
  if (!q) return [DEFAULT_SYMBOL];
  const up = q.toUpperCase().replace(/ /g, '');
  for (let i = 0; i < CATALOG.length; i++) { const c = CATALOG[i]; if (c.symbol.toUpperCase() === up || c.name.toUpperCase().replace(/ /g, '') === up) return [c.symbol]; }
  if (/^\d{6}$/.test(q)) return [q + '.KS', q + '.KQ'];
  if (/^\d{6}\.(KS|KQ)$/.test(up)) return [up];
  if (['^KS11', '^KQ11', '^IXIC', '^GSPC', '^DJI', '^VIX', '^VXN', '^TNX', 'DX-Y.NYB', 'KRW=X'].indexOf(up) >= 0) return [up];
  if (/[가-힣]/.test(q) || !/^[A-Z0-9.\-=^]{1,12}$/.test(up)) {
    try {
      const res = searchAll(q);
      if (res && res.length) {
        const exacts = res.filter(r => r.name.toUpperCase().replace(/ /g, '') === up.replace(/ /g, ''));
        return (exacts.length ? exacts : res).slice(0, 3).map(r => r.symbol);
      }
    } catch (e) { }
  }
  const hits = [];
  for (let i = 0; i < CATALOG.length; i++) { const c = CATALOG[i]; const cn = c.name.toUpperCase().replace(/ /g, ''); if (cn.indexOf(up) >= 0 || (cn.length >= 2 && up.indexOf(cn) >= 0)) hits.push(c.symbol); }
  if (hits.length) return hits.slice(0, 3);
  if (['BTC', 'ETH', 'SOL', 'XRP', 'DOGE'].indexOf(up) >= 0) return [up + '-USD'];
  if (/^[A-Z0-9.\-=]{1,12}$/.test(up)) return [up, up + '.KS', up + '.KQ'];
  return [];
}
function isKrEtfName(name) { const n = String(name || '').toUpperCase(); return KR_ETF_PREFIX.some(p => n.indexOf(p) === 0); }
function catalogResult(c) {
  const mk = c.market, nm = c.name;
  const isEtf = (mk === 'KR' && isKrEtfName(nm)) || (mk === 'US' && US_ETF_SET.indexOf(c.symbol.toUpperCase()) >= 0);
  const badge = isEtf ? 'ETF' : mk;
  let ex = '';
  if (mk === 'KR') ex = /\.KQ$/.test(c.symbol) ? '코스닥' : '코스피';
  else if (mk === 'US') ex = '미국'; else if (mk === 'CRYPTO') ex = '암호화폐'; else if (mk === 'INDEX') ex = '지수';
  return { symbol: c.symbol, name: nm, market: mk, ticker: c.symbol, exchange: ex, badge: badge,
    quoteType: badge === 'ETF' ? 'ETF' : (mk === 'CRYPTO' ? 'CRYPTOCURRENCY' : (mk === 'INDEX' ? 'INDEX' : 'EQUITY')) };
}
function naverAc(q) {
  const key = 'nac|' + q.trim().toLowerCase();
  const row = cacheGet(key);
  if (row && (nowSec() - row.ts) < 21600) return row.d;
  let items = [];
  try {
    const txt = httpText('https://ac.stock.naver.com/ac?q=' + encodeURIComponent(q) + '&target=' + encodeURIComponent('stock,index,etf'));
    if (txt) { const js = JSON.parse(txt); items = (js && js.items) || []; }
  } catch (e) { items = []; }
  if (items.length) cacheSet(key, items, 21600);
  else if (row) return row.d;
  return items;
}
function naverToResult(it) {
  const code = String(it.code || '').trim(), name = String(it.name || '').trim();
  if (!code || !name) return null;
  const cat = String(it.category || '').toLowerCase(), tcode = it.typeCode || '', nat = it.nationCode || '', url = it.url || '';
  if (cat === 'index') {
    let sym = null;
    if (tcode === 'INDEX') sym = NAVER_IDX_MAP[code];
    else if (tcode === 'WORLD_INDEX') sym = '^' + code;
    if (!sym) return null;
    return { symbol: sym, name: name, market: 'INDEX', ticker: sym, exchange: '지수', badge: 'INDEX', quoteType: 'INDEX' };
  }
  if (nat === 'KOR') {
    const sfx = tcode === 'KOSDAQ' ? '.KQ' : '.KS', sym = code + sfx;
    const isEtf = url.indexOf('/etf/') >= 0 || isKrEtfName(name);
    return { symbol: sym, name: name, market: 'KR', ticker: sym, exchange: it.typeName || (sfx === '.KQ' ? '코스닥' : '코스피'), badge: isEtf ? 'ETF' : 'KR', quoteType: isEtf ? 'ETF' : 'EQUITY' };
  }
  if (nat === 'USA') {
    const sym = code.replace(/\./g, '-'), isEtf = url.indexOf('/etf/') >= 0;
    return { symbol: sym, name: name, market: 'US', ticker: sym, exchange: it.typeName || tcode || '미국', badge: isEtf ? 'ETF' : 'US', quoteType: isEtf ? 'ETF' : 'EQUITY' };
  }
  return null;
}
function yahooSearch(q) {
  const key = 'ys|' + q.trim().toLowerCase();
  const row = cacheGet(key);
  if (row && (nowSec() - row.ts) < 21600) return row.d;
  const out = [];
  try {
    const txt = httpText('https://query2.finance.yahoo.com/v1/finance/search?q=' + encodeURIComponent(q) + '&quotesCount=10&newsCount=0');
    if (txt) {
      const js = JSON.parse(txt) || {};
      (js.quotes || []).forEach(qt => {
        const sym = String(qt.symbol || '').trim(), typ = String(qt.quoteType || '').toUpperCase(), ex = String(qt.exchange || '').toUpperCase();
        if (!sym || ['EQUITY', 'ETF', 'INDEX', 'CRYPTOCURRENCY'].indexOf(typ) < 0) return;
        if ((typ === 'EQUITY' || typ === 'ETF') && YAHOO_OK_EXCH.indexOf(ex) < 0) return;
        let mk;
        if (ex === 'KSC' || ex === 'KSE') mk = 'KR';
        else if (typ === 'CRYPTOCURRENCY' || /-USD$/.test(sym)) mk = 'CRYPTO';
        else if (typ === 'INDEX') mk = 'INDEX';
        else mk = 'US';
        const badge = typ === 'ETF' ? 'ETF' : mk;
        out.push({ symbol: sym, name: qt.longname || qt.shortname || sym, market: mk, ticker: sym, exchange: qt.exchDisp || ex, badge: badge, quoteType: typ });
      });
      if (out.length) cacheSet(key, out, 21600);
    }
  } catch (e) { }
  if (!out.length && row) return row.d;
  return out;
}
function searchAll(q) {
  q = String(q || '').trim(); if (!q) return [];
  const qq = q.toLowerCase().replace(/ /g, ''), out = [], seen = {};
  function add(item) { if (!item) return; const s = String(item.symbol || '').toUpperCase(); if (!s || seen[s]) return; seen[s] = 1; out.push(item); }
  const exact = [], part = [];
  CATALOG.forEach(c => {
    const nm = c.name.toLowerCase().replace(/ /g, ''), sy = c.symbol.toLowerCase();
    if (nm === qq || sy === qq || sy.split('.')[0] === qq) exact.push(c);
    else if (nm.indexOf(qq) >= 0 || sy.indexOf(qq) >= 0) part.push(c);
  });
  exact.sort((a, b) => (a.name.toLowerCase().replace(/ /g, '') === qq ? 0 : 1) - (b.name.toLowerCase().replace(/ /g, '') === qq ? 0 : 1));
  exact.slice(0, 8).forEach(c => add(catalogResult(c)));
  try { naverAc(q).forEach(it => { if (out.length < 14) add(naverToResult(it)); }); } catch (e) { }
  if (out.length < 10 && (/[A-Za-z0-9]/.test(q) || exact.length === 0)) {
    try { yahooSearch(q).forEach(r => { if (out.length < 14) add(r); }); } catch (e) { }
  }
  part.slice(0, 6).forEach(c => add(catalogResult(c)));
  return out.slice(0, 12);
}

/* ---------------- backtest engine (v4 / v5 / v6 — ported 1:1) ---------------- */
function v4params(key, market) {
  if (key === 'fear_reversal' || key === 'fr_ibs35') return { stop_atr: market === 'CRYPTO' ? 2.0 : 2.5 };
  if (key === 'keltner_breakout') return { mult: 2.0 };
  if (key === 'rsi_meanrev') return { rsi: 25 };
  if (key === 'adx_trend') return { adx_min: 23 };
  if (key === 'dual_rsi' || key === 'dual_ibs35') return { rsi_up: 30, rsi_down: 25 };
  if (key === 'donchian') return { entry: 20, exit: 20 };
  if (key === 'tom_rsi2') return { max_hold: 10 };
  return {};
}
function v4regimeSeries(ind) {
  const closes = ind.closes, ma200 = ind.ma200, adx = ind.adx, out = new Array(closes.length).fill('na');
  for (let i = 0; i < closes.length; i++) {
    if (ma200[i] == null) continue;
    if (closes[i] < ma200[i]) out[i] = 'down';
    else if (adx[i] != null && adx[i] < 20) out[i] = 'range';
    else if (i >= 20 && ma200[i - 20] != null && ma200[i] > ma200[i - 20]) out[i] = 'up';
    else out[i] = 'range';
  }
  return out;
}
function v4signals(ind, key, p) {
  p = p || {};
  const closes = ind.closes, highs = ind.highs, lows = ind.lows;
  const ma5 = ind.ma5, ma10 = ind.ma10, ma20 = ind.ma20, ma100 = ind.ma100, ma200 = ind.ma200, ema20 = ind.ema20;
  const bbu = ind.bbu, pctb = ind.pctb, rsi = ind.rsi, kk = ind.k, cci = ind.cci, atr = ind.atr;
  const adx = ind.adx, pdi = ind.pdi, mdi = ind.mdi;
  const rsi2 = ind.rsi2, crsi = ind.crsi, ibs = ind.ibs;

  if (key === 'fear_reversal' || key === 'fr_ibs35') {
    const satr = p.stop_atr != null ? p.stop_atr : 2.0;
    const entry = i => {
      if (i < 20 || pctb[i] == null || kk[i] == null || cci[i] == null || rsi[i] == null) return false;
      const relaxed = ma100[i] != null && closes[i] >= ma100[i];
      const tb = relaxed ? 12 : 2, tk = relaxed ? 22 : 15, tc = relaxed ? -100 : -130, tr = relaxed ? 36 : 28;
      const ok = pctb[i] <= tb && kk[i] <= tk && cci[i] <= tc && rsi[i] <= tr;
      return ok && (key !== 'fr_ibs35' || ibs[i] <= 0.35);
    };
    const exitf = i => {
      if (rsi[i] != null && rsi[i] >= 65) return true;
      if (bbu[i] != null && closes[i] >= bbu[i]) return true;
      if (i >= 20 && closes[i] >= maxOf(highs.slice(i - 20, i))) return true;
      return false;
    };
    const stopf = i => atr[i] ? closes[i] - satr * atr[i] : null;
    return { entry: entry, exit: exitf, stop: stopf, target: null, maxHold: null };
  }
  if (key === 'keltner_breakout') {
    const mult = p.mult != null ? p.mult : 2.0;
    return {
      entry: i => (i < 20 || ema20[i] == null || atr[i] == null) ? false : closes[i] > ema20[i] + mult * atr[i],
      exit: i => ema20[i] != null && closes[i] < ema20[i], stop: null, target: null, maxHold: null
    };
  }
  if (key === 'rsi_meanrev') {
    const rsiIn = p.rsi != null ? p.rsi : 25;
    return { entry: i => rsi[i] != null && rsi[i] <= rsiIn, exit: i => rsi[i] != null && rsi[i] >= 65,
      stop: i => closes[i] * 0.92, target: i => closes[i] * 1.12, maxHold: null };
  }
  if (key === 'adx_trend') {
    const adxMin = p.adx_min != null ? p.adx_min : 23;
    return {
      entry: i => {
        if (i < 21 || ma20[i] == null || ma20[i - 1] == null) return false;
        if (!(closes[i] > ma20[i] && ma20[i] > ma20[i - 1])) return false;
        if (adx[i] == null || adx[i] < adxMin) return false;
        if (pdi[i] == null || mdi[i] == null || pdi[i] <= mdi[i]) return false;
        return true;
      },
      exit: i => ma20[i] != null && closes[i] < ma20[i], stop: null, target: null, maxHold: null
    };
  }
  if (key === 'dual_rsi' || key === 'dual_ibs35') {
    const r1 = p.rsi_up != null ? p.rsi_up : 30, r2 = p.rsi_down != null ? p.rsi_down : 25;
    return {
      entry: i => {
        if (i < 20 || rsi[i] == null || ma200[i] == null) return false;
        const ok = closes[i] >= ma200[i] ? rsi[i] <= r1 : rsi[i] <= r2;
        return ok && (key !== 'dual_ibs35' || ibs[i] <= 0.35);
      },
      exit: i => rsi[i] != null && rsi[i] >= 65, stop: i => closes[i] * 0.92, target: i => closes[i] * 1.12, maxHold: null
    };
  }
  if (key === 'donchian') {
    const en = p.entry != null ? p.entry : 20, xn = p.exit != null ? p.exit : 20;
    return { entry: i => i >= en && closes[i] > maxOf(highs.slice(i - en, i)), exit: i => i >= xn && closes[i] < minOf(lows.slice(i - xn, i)), stop: null, target: null, maxHold: null };
  }
  if (key === 'tom_rsi2') {
    const tom = ind.tomIn || new Array(closes.length).fill(false);
    return {
      entry: i => i >= 200 && ma200[i] != null && rsi2[i] != null && closes[i] > ma200[i] && rsi2[i] < 5 && tom[i],
      exit: i => ma5[i] != null && closes[i] > ma5[i], stop: null, target: null, maxHold: p.max_hold != null ? p.max_hold : 10
    };
  }
  if (key === 'double7') {
    return {
      entry: i => { if (i < 7 || ma200[i] == null || closes[i] > ma200[i]) return false; return closes[i] <= minOf(closes.slice(i - 6, i + 1)); },
      exit: i => i >= 7 && closes[i] >= maxOf(closes.slice(i - 6, i + 1)), stop: null, target: null, maxHold: null
    };
  }
  if (key === 'rs2_nots') {
    return { entry: i => i >= 200 && ma200[i] != null && rsi2[i] != null && closes[i] > ma200[i] && rsi2[i] < 5, exit: i => ma5[i] != null && closes[i] > ma5[i], stop: null, target: null, maxHold: null };
  }
  if (key === 'crsi_ma5') {
    return { entry: i => i >= 200 && ma200[i] != null && crsi[i] != null && closes[i] > ma200[i] && crsi[i] < 10, exit: i => ma5[i] != null && closes[i] > ma5[i], stop: null, target: null, maxHold: 10 };
  }
  if (key === 'mr10_ma10') {
    return { entry: i => i >= 200 && ma10[i] != null && ma200[i] != null && closes[i] > ma200[i] && closes[i] < ma10[i] * 0.95, exit: i => ma5[i] != null && closes[i] > ma5[i], stop: null, target: null, maxHold: 10 };
  }
  if (key === 'dev10_ma5') {
    return { entry: i => ma10[i] != null && closes[i] <= ma10[i] * 0.97, exit: i => ma5[i] != null && closes[i] > ma5[i], stop: null, target: null, maxHold: 20 };
  }
  return { entry: () => false, exit: null, stop: null, target: null, maxHold: null };
}

function v4summ(tr) {
  const tn = tr.length;
  if (!tn) return { trades: 0, winRate: null, pf: null, avgRet: null };
  const rets = tr.map(t => t.r), wins = rets.filter(r => r > 0), losses = rets.filter(r => r <= 0);
  const gp = sum(wins), gl = Math.abs(sum(losses));
  const pf = gl > 1e-12 ? gp / gl : (gp > 0 ? 9.99 : null);
  return { trades: tn, winRate: round(wins.length / tn * 100.0, 1), pf: pf != null ? round(pf, 2) : null, avgRet: round(sum(rets) / tn * 100.0, 2) };
}

function v4metrics(eq, rets, expDays, ppy) {
  const m = eq.length, tn = rets.length;
  const wins = rets.filter(r => r > 0), losses = rets.filter(r => r <= 0);
  const winRate = tn ? wins.length / tn : null;
  const gp = sum(wins), gl = Math.abs(sum(losses));
  const pfInf = !!(tn && gl <= 1e-12 && gp > 0);
  const pf = gl > 1e-12 ? gp / gl : (gp > 0 ? 999.0 : null);
  const avgRet = tn ? sum(rets) / tn : null;
  let peak = eq.length ? eq[0] : 1.0, mdd = 0.0;
  for (let i = 0; i < eq.length; i++) { if (eq[i] > peak) peak = eq[i]; const dd = eq[i] / peak - 1.0; if (dd < mdd) mdd = dd; }
  const dr = [];
  for (let i = 1; i < m; i++) if (eq[i - 1] > 0) dr.push(eq[i] / eq[i - 1] - 1.0);
  let sharpe = null;
  if (dr.length > 2) {
    const mu = sum(dr) / dr.length; let ss = 0; dr.forEach(x => { const d = x - mu; ss += d * d; });
    const sd = Math.sqrt(ss / dr.length);
    if (sd > 1e-12) sharpe = mu / sd * Math.sqrt(ppy);
  }
  const eqf = eq.length ? eq[eq.length - 1] : 1.0;
  const years = m ? m / ppy : 0;
  const cagr = (years > 0 && eqf > 0) ? Math.pow(eqf, 1.0 / years) - 1.0 : null;
  const calmar = (cagr != null && mdd < -1e-9) ? cagr / Math.abs(mdd) : null;
  let maxCL = 0, curCL = 0;
  rets.forEach(r => { if (r <= 0) { curCL++; if (curCL > maxCL) maxCL = curCL; } else curCL = 0; });
  const exposure = m ? expDays / m : null;
  let halfKelly = null, kelly = null;
  if (tn >= 1 && wins.length && losses.length) {
    const avgW = sum(wins) / wins.length, avgL = Math.abs(sum(losses) / losses.length);
    if (avgL > 1e-12 && avgW > 0) { const b = avgW / avgL; kelly = winRate - (1.0 - winRate) / b; halfKelly = Math.max(0.0, kelly / 2.0) * 100.0; }
  } else if (tn >= 1 && wins.length && !losses.length) { kelly = 1.0; halfKelly = 100.0; }
  else if (tn >= 1 && !wins.length) { kelly = -1.0; halfKelly = 0.0; }
  return { trades: tn, winRate: winRate != null ? round(winRate * 100.0, 1) : null,
    pf: pf != null ? (pfInf ? 9.99 : round(pf, 2)) : null, pfInf: pfInf,
    cumRet: round((eqf - 1.0) * 100.0, 1), cagr: cagr != null ? round(cagr * 100.0, 1) : null, mdd: round(mdd * 100.0, 1),
    avgRet: avgRet != null ? round(avgRet * 100.0, 2) : null, sharpe: sharpe != null ? round(sharpe, 2) : null,
    calmar: calmar != null ? round(calmar, 2) : null, maxCL: maxCL, exposure: exposure != null ? round(exposure * 100.0, 1) : null,
    halfKelly: halfKelly != null ? round(Math.min(15.0, halfKelly), 1) : null,
    halfKellyRaw: halfKelly != null ? round(halfKelly, 1) : null, kelly: kelly != null ? round(kelly * 100.0, 1) : null };
}

function v4simulate(bars, ind, key, params, s, e, costRt, ppy, sizeArr) {
  const closes = ind.closes, highs = ind.highs, lows = ind.lows;
  const cBuy = costRt / 2.0, cSell = costRt / 2.0;
  const m = e - s;
  if (m < 3) return null;
  const reg = v4regimeSeries(ind);
  let eq = 1.0, pos = false, entryPx = 0.0, entryI = 0, stopPx = null, targetPx = null, size = 1.0, maxHold = null;
  const trades = [], equity = new Array(m).fill(1.0);
  let exposureDays = 0;
  let sigO = null;
  if (key === 'buy_hold') {
    eq = (closes[e - 1] * (1.0 - cSell)) / (closes[s] * (1.0 + cBuy));
    trades.push({ ei: s, xi: e - 1, r: eq - 1.0, open: true, reg: reg[s], entry_date: bars[s][0], exit_date: bars[e - 1][0] });
    for (let i = s; i < e; i++) equity[i - s] = closes[i] / closes[s];
    equity[m - 1] = eq; exposureDays = m;
  } else {
    sigO = v4signals(ind, key, params);
    const entryFn = sigO.entry, exitFn = sigO.exit, stopFn = sigO.stop, targetFn = sigO.target;
    maxHold = sigO.maxHold;
    for (let i = s; i < e; i++) {
      if (pos) {
        exposureDays++;
        let pxExit = null;
        const op = bars[i][1];
        if (stopPx != null && lows[i] <= stopPx) pxExit = op < stopPx ? op : stopPx;
        if (pxExit == null && targetPx != null && highs[i] >= targetPx) pxExit = op > targetPx ? op : targetPx;
        if (pxExit == null && exitFn && exitFn(i)) pxExit = closes[i];
        if (pxExit == null && maxHold != null && (i - entryI) >= maxHold) pxExit = closes[i];
        if (pxExit != null) {
          const rNet = (pxExit * (1.0 - cSell)) / (entryPx * (1.0 + cBuy)) - 1.0;
          const r = size * rNet;
          trades.push({ ei: entryI, xi: i, r: r, open: false, reg: reg[entryI], entry_date: bars[entryI][0], exit_date: bars[i][0] });
          eq *= (1.0 + r); pos = false;
        }
        equity[i - s] = pos ? eq * (1.0 + size * (closes[i] / (entryPx * (1.0 + cBuy)) - 1.0)) : eq;
      } else equity[i - s] = eq;
      if (!pos && i + 1 < e && entryFn(i)) {
        entryPx = closes[i]; entryI = i; pos = true;
        stopPx = stopFn ? stopFn(i) : null; targetPx = targetFn ? targetFn(i) : null;
        size = 1.0;
        if (sizeArr && sizeArr[i] != null) size = sizeArr[i];
      }
    }
    if (pos) {
      const rNet = (closes[e - 1] * (1.0 - cSell)) / (entryPx * (1.0 + cBuy)) - 1.0;
      const r = size * rNet;
      trades.push({ ei: entryI, xi: e - 1, r: r, open: true, reg: reg[entryI], entry_date: bars[entryI][0], exit_date: bars[e - 1][0] });
      eq *= (1.0 + r); equity[m - 1] = eq;
    }
  }
  const rets = trades.map(t => t.r);
  const out = v4metrics(equity, rets, exposureDays, ppy);
  out.byRegime = {};
  ['up', 'down', 'range'].forEach(rg => { out.byRegime[rg] = v4summ(trades.filter(t => t.reg === rg)); });
  out.lastTrade = trades.length ? { entry: trades[trades.length - 1].entry_date, exit: trades[trades.length - 1].exit_date, ret: round(trades[trades.length - 1].r * 100.0, 2), open: trades[trades.length - 1].open } : null;
  let sig;
  if (key === 'buy_hold') sig = '보유';
  else if (pos) sig = (sigO.exit && sigO.exit(e - 1)) ? '청산' : '보유';
  else if (sigO.entry(e - 1)) sig = '진입';
  else sig = '관망';
  out.signal = sig;
  out._eq = equity; out._tr = trades;
  return out;
}

function runEnsembleGeneric(simFn, bars, ind, weights, s, e, costRt, ppy, market) {
  const m = e - s;
  if (m < 3) return null;
  const port = new Array(m).fill(0.0), rets = [], active = new Array(m).fill(false), compSig = [];
  weights.forEach(wt => {
    const cid = wt[0], w = wt[1], vt = wt[2];
    const sz = vt ? ind.volMult : null;
    const r = simFn(bars, ind, cid, s, e, costRt, ppy, sz, market);
    if (!r) return;
    const eqc = r._eq; let prev = 1.0;
    for (let k = 0; k < m; k++) {
      const v = prev > 0 ? eqc[k] / prev - 1.0 : 0.0;
      prev = eqc[k];
      if (v !== 0.0) active[k] = true;
      port[k] += w * v;
    }
    r._tr.forEach(t => rets.push(t.r * w));
    compSig.push(r.signal);
  });
  const eqp = []; let v = 1.0;
  for (let k = 0; k < m; k++) { v *= (1.0 + port[k]); eqp.push(v); }
  const days = active.filter(x => x).length;
  const out = v4metrics(eqp, rets, days, ppy);
  out.signal = compSig.indexOf('보유') >= 0 ? '보유' : (compSig.indexOf('진입') >= 0 ? '진입' : '관망');
  return out;
}
function v4runEnsemble(bars, ind, weights, s, e, costRt, ppy, market) {
  return runEnsembleGeneric((b, ii, cid, s2, e2, c, p, sz, mk) => v4simulate(b, ii, cid, v4params(cid, mk), s2, e2, c, p, sz), bars, ind, weights, s, e, costRt, ppy, market || 'US');
}

/* ---- v5 ---- */
function v5SignalsEntExt(ind, key, market) {
  const closes = ind.closes, highs = ind.highs, n = closes.length;
  let ent = new Array(n).fill(false), ext = new Array(n).fill(false);
  if (key === 'tom_rsi2' || key === 'crsi_ma5' || key === 'fr_ibs35') {
    let s;
    if (key === 'tom_rsi2') s = v4signals(ind, 'tom_rsi2', { max_hold: 10 });
    else if (key === 'crsi_ma5') s = v4signals(ind, 'crsi_ma5', {});
    else s = v4signals(ind, 'fr_ibs35', { stop_atr: market === 'CRYPTO' ? 2.0 : 2.5 });
    for (let i = 0; i < n; i++) ent[i] = !!s.entry(i);
    if (key === 'fr_ibs35') { for (let i = 0; i < n; i++) ext[i] = i >= 1 && closes[i] > highs[i - 1]; }
    else if (s.exit) { for (let i = 0; i < n; i++) ext[i] = !!s.exit(i); }
  }
  return { ent: ent, ext: ext };
}
function v5scaleinSimulate(bars, ind, comp, s, e, costRt, ppy, sizeArr, market) {
  const m = e - s;
  if (m < 3) return null;
  const closes = ind.closes, highs = ind.highs, lows = ind.lows, atr = ind.atr;
  const opens = bars.map(b => b[1]), reg = v4regimeSeries(ind);
  const se = v5SignalsEntExt(ind, comp.signal, market);
  const ent = se.ent, ext = se.ext;
  const c = costRt / 2.0;
  const dkind = comp.drop[0], dval = comp.drop[1], ckind = comp.cap[0], cval = comp.cap[1], hold = comp.hold;
  let eq = 1.0, pos = false, added = false, u1 = 0.0, u2 = 0.0, invested = 0.0, siz = 1.0, atrEntry = 0.0;
  let triggerPx = null, stopPx = null, entryI = 0;
  const equity = new Array(m).fill(1.0), trades = []; let expDays = 0;
  for (let i = s; i < e; i++) {
    if (pos) {
      expDays++;
      let pxExit = null; const op = opens[i];
      if (stopPx != null && lows[i] <= stopPx) pxExit = op < stopPx ? op : stopPx;
      if (pxExit == null && ext[i]) pxExit = closes[i];
      if (pxExit == null && (i - entryI) >= hold) pxExit = closes[i];
      if (pxExit != null) {
        const units = u1 + u2, proceeds = units * pxExit * (1.0 - c), factor = (1.0 - invested) + proceeds;
        trades.push({ ei: entryI, xi: i, r: factor - 1.0, added: added, open: false, reg: reg[entryI], entry_date: bars[entryI][0], exit_date: bars[i][0] });
        eq *= factor; pos = false; equity[i - s] = eq;
      } else {
        if (!added && closes[i] <= triggerPx) {
          u2 = 0.5 * siz / (closes[i] * (1.0 + c)); invested = 1.0 * siz; added = true;
          const avgPx = siz / (u1 + u2);
          stopPx = ckind === 'pct' ? avgPx * (1.0 - cval) : avgPx - cval * atrEntry;
        }
        equity[i - s] = eq * ((1.0 - invested) + (u1 + u2) * closes[i]);
      }
    } else equity[i - s] = eq;
    if (!pos && i + 1 < e && ent[i]) {
      const P0 = closes[i]; entryI = i; pos = true; added = false; u2 = 0.0;
      atrEntry = atr[i] != null ? atr[i] : closes[i] * 0.02;
      siz = 1.0; if (sizeArr && sizeArr[i] != null) siz = sizeArr[i];
      u1 = 0.5 * siz / (P0 * (1.0 + c)); invested = 0.5 * siz;
      triggerPx = dkind === 'pct' ? P0 * (1.0 - dval) : P0 - dval * atrEntry;
      stopPx = ckind === 'pct' ? P0 * (1.0 - cval) : P0 - cval * atrEntry;
    }
  }
  if (pos) {
    const i = e - 1, units = u1 + u2, proceeds = units * closes[i] * (1.0 - c), factor = (1.0 - invested) + proceeds;
    trades.push({ ei: entryI, xi: i, r: factor - 1.0, added: added, open: true, reg: reg[entryI], entry_date: bars[entryI][0], exit_date: bars[i][0] });
    eq *= factor; equity[m - 1] = eq;
  }
  const rets = trades.map(t => t.r);
  const out = v4metrics(equity, rets, expDays, ppy);
  out.byRegime = {}; ['up', 'down', 'range'].forEach(rg => { out.byRegime[rg] = v4summ(trades.filter(t => t.reg === rg)); });
  out.lastTrade = trades.length ? { entry: trades[trades.length - 1].entry_date, exit: trades[trades.length - 1].exit_date, ret: round(trades[trades.length - 1].r * 100.0, 2), open: trades[trades.length - 1].open } : null;
  let sig;
  if (pos) sig = (ext[e - 1] || (e - 1 - entryI) >= hold) ? '청산' : '보유';
  else if (ent[e - 1]) sig = '진입'; else sig = '관망';
  out.signal = sig; out._eq = equity; out._tr = trades;
  return out;
}
function v5runEnsemble(bars, ind, weights, s, e, costRt, ppy, market) {
  return runEnsembleGeneric((b, ii, cid, s2, e2, c, p, sz, mk) => {
    const comp = V5_COMPONENTS[cid]; if (!comp) return null;
    return v5scaleinSimulate(b, ii, comp, s2, e2, c, p, sz, mk);
  }, bars, ind, weights, s, e, costRt, ppy, market || 'US');
}

/* ---- v6 ---- */
const V6_OWN = { 'double7': ['sigD7'], 'tom_rs2': ['sigTom', 'sigRs2'], 'crsi10': ['sigCrsi'], 'fr_ibs35': ['sigFrIbs'], 'mr10': ['sigMr10'], 'rs2_5': ['sigRs2'], 'dev10': ['sigDev10'], 'bb_pctb05': [], 'double7_o3': ['sigD7'], 'tom_rs2_o3': ['sigTom', 'sigRs2'], 'crsi10_o3': ['sigCrsi'], 'fr_ibs35_o3': ['sigFrIbs'] };
let _v6VixCache = { ts: 0, dates: null, vals: null };

function v6confArrays(ind) {
  const closes = ind.closes, n = closes.length, ma10 = ind.ma10, ma200 = ind.ma200, rsi2 = ind.rsi2, crsi = ind.crsi, ibs = ind.ibs;
  const pctb = ind.pctb, kk = ind.k, cci = ind.cci, rsi14 = ind.rsi, ma100 = ind.ma100;
  const tom = ind.tomIn || new Array(n).fill(false);
  const sigTom = [], sigCrsi = [], sigRs2 = [], sigD7 = [], sigFrIbs = [], sigMr10 = [], sigDev10 = [];
  for (let i = 0; i < n; i++) {
    sigTom.push(!!tom[i]);
    sigCrsi.push(crsi[i] != null && crsi[i] < 10.0);
    sigRs2.push(rsi2[i] != null && rsi2[i] < 5.0);
    let d7 = false;
    if (i >= 7 && ma200[i] != null && closes[i] > ma200[i] && closes[i] <= minOf(closes.slice(i - 6, i + 1))) d7 = true;
    sigD7.push(d7);
    let fr = false;
    if (i >= 20 && pctb[i] != null && kk[i] != null && cci[i] != null && rsi14[i] != null) {
      const relaxed = ma100[i] != null && closes[i] >= ma100[i];
      const tb = relaxed ? 12 : 2, tk = relaxed ? 22 : 15, tc = relaxed ? -100 : -130, tr = relaxed ? 36 : 28;
      if (pctb[i] <= tb && kk[i] <= tk && cci[i] <= tc && rsi14[i] <= tr && ibs[i] <= 0.35) fr = true;
    }
    sigFrIbs.push(fr);
    sigMr10.push(ma10[i] != null && ma200[i] != null && closes[i] > ma200[i] && closes[i] < ma10[i] * 0.95);
    sigDev10.push(ma10[i] != null && closes[i] <= ma10[i] * 0.97);
  }
  const conf = [];
  for (let i = 0; i < n; i++) conf.push((sigTom[i] ? 1 : 0) + (sigCrsi[i] ? 1 : 0) + (sigRs2[i] ? 1 : 0) + (sigD7[i] ? 1 : 0) + (sigFrIbs[i] ? 1 : 0) + (sigMr10[i] ? 1 : 0) + (sigDev10[i] ? 1 : 0));
  return { sigTom: sigTom, sigCrsi: sigCrsi, sigRs2: sigRs2, sigD7: sigD7, sigFrIbs: sigFrIbs, sigMr10: sigMr10, sigDev10: sigDev10, conf: conf };
}
function v6vixOnInd(bars, ind) {
  const now = nowSec();
  if (_v6VixCache.dates == null || (now - _v6VixCache.ts) > 600) {
    let dates = [], vals = [];
    try { const d = yahooChart('^VIX', '5y', '1d', 600); if (d && d.bars) d.bars.forEach(b => { dates.push(b[0]); vals.push(b[4]); }); } catch (e) { dates = []; vals = []; }
    _v6VixCache = { ts: now, dates: dates, vals: vals };
  }
  const dates = _v6VixCache.dates, vals = _v6VixCache.vals, n = ind.closes.length, out = new Array(n).fill(null);
  if (!dates || !dates.length) return out;
  for (let i = 0; i < n; i++) {
    const d = bars[i][0];
    // bisect_right(dates, d) - 1
    let lo = 0, hi = dates.length;
    while (lo < hi) { const mid = (lo + hi) >> 1; if (dates[mid] <= d) lo = mid + 1; else hi = mid; }
    const j = lo - 1;
    if (j >= 0) out[i] = vals[j];
  }
  return out;
}
function v6signalsEntExt(bars, ind, comp, market) {
  const closes = ind.closes, highs = ind.highs, n = closes.length, key = comp.signal;
  let ent = new Array(n).fill(false), ext = new Array(n).fill(false);
  if (key === 'double7') {
    const ma200 = ind.ma200;
    for (let i = 7; i < n; i++) {
      if (ma200[i] != null && closes[i] > ma200[i] && closes[i] <= minOf(closes.slice(i - 6, i + 1))) ent[i] = true;
      if (closes[i] >= maxOf(closes.slice(i - 6, i + 1))) ext[i] = true;
    }
  } else if (key === 'tom_rsi2' || key === 'crsi_ma5' || key === 'fr_ibs35') {
    const se = v5SignalsEntExt(ind, key, market);
    ent = se.ent; ext = se.ext;
  }
  const gates = comp.gate || [];
  if (gates.length) {
    if (!ind._v6conf) ind._v6conf = v6confArrays(ind);
    const cp = ind._v6conf, own = V6_OWN[comp.signal] || [];
    const oth = [];
    for (let i = 0; i < n; i++) { let o = cp.conf[i]; for (let k = 0; k < own.length; k++) if (cp[own[k]][i]) o -= 1; oth.push(o); }
    let vix = null;
    gates.forEach(g => {
      let m;
      if (g.indexOf('other:') === 0) { const k = parseInt(g.split(':')[1], 10); m = oth.map(x => x >= k); }
      else if (g === 'vix2030') { if (vix == null) { if (!ind._v6vix) ind._v6vix = v6vixOnInd(bars, ind); vix = ind._v6vix; } m = vix.map(v => v != null && v >= 20.0 && v < 30.0); }
      else m = new Array(n).fill(true);
      for (let i = 0; i < n; i++) ent[i] = !!(ent[i] && m[i]);
    });
  }
  return { ent: ent, ext: ext };
}
function v6scaleinSimulate(bars, ind, comp, s, e, costRt, ppy, sizeArr, market) {
  const m = e - s;
  if (m < 3) return null;
  const closes = ind.closes, highs = ind.highs, lows = ind.lows, atr = ind.atr;
  const opens = bars.map(b => b[1]), reg = v4regimeSeries(ind);
  const se = v6signalsEntExt(bars, ind, comp, market);
  const ent = se.ent, ext = se.ext;
  const c = costRt / 2.0, ckind = comp.cap[0], cval = comp.cap[1], hold = comp.hold, drops = comp.drops, stageW = comp.stage_w, tgtAtr = comp.tgt_atr;
  const k = stageW.length;
  let eq = 1.0, pos = false, entryI = 0, P0 = 0.0, units = [], invested = 0.0, filled = 0, triggers = [], stopPx = null, tgtPx = null, avgPx = 0.0, atrEntry = 0.0, siz = 1.0;
  const equity = new Array(m).fill(1.0), trades = []; let expDays = 0;
  const capStop = px => ckind === 'pct' ? px * (1.0 - cval) : px - cval * atrEntry;
  const sumU = () => sum(units);
  function refresh() {
    const tu = sumU();
    avgPx = tu > 0 ? invested / tu : P0;
    stopPx = capStop(avgPx);
    tgtPx = tgtAtr ? avgPx + tgtAtr * atrEntry : null;
  }
  for (let i = s; i < e; i++) {
    if (pos) {
      expDays++;
      let pxExit = null; const op = opens[i];
      if (stopPx != null && lows[i] <= stopPx) pxExit = op < stopPx ? op : stopPx;
      if (pxExit == null && tgtPx != null && highs[i] >= tgtPx) pxExit = op > tgtPx ? op : tgtPx;
      if (pxExit == null && ext[i]) pxExit = closes[i];
      if (pxExit == null && (i - entryI) >= hold) pxExit = closes[i];
      if (pxExit != null) {
        const proceeds = sumU() * pxExit * (1.0 - c), factor = (1.0 - invested) + proceeds;
        trades.push({ ei: entryI, xi: i, r: factor - 1.0, added: filled, open: false, reg: reg[entryI], entry_date: bars[entryI][0], exit_date: bars[i][0] });
        eq *= factor; pos = false; equity[i - s] = eq;
      } else {
        while (filled < k - 1 && closes[i] <= triggers[filled]) {
          const w = stageW[filled + 1];
          units.push(w * siz / (closes[i] * (1.0 + c)));
          invested = Math.min(1.0, invested + w * siz);
          filled++; refresh();
        }
        equity[i - s] = eq * ((1.0 - invested) + sumU() * closes[i]);
      }
    } else equity[i - s] = eq;
    if (!pos && i + 1 < e && ent[i]) {
      P0 = closes[i]; entryI = i; pos = true; filled = 0;
      atrEntry = atr[i] != null ? atr[i] : closes[i] * 0.02;
      siz = 1.0; if (sizeArr && sizeArr[i] != null) siz = sizeArr[i];
      units = [stageW[0] * siz / (P0 * (1.0 + c))]; invested = stageW[0] * siz;
      triggers = drops.map(d => d[0] === 'pct' ? P0 * (1.0 - d[1]) : P0 - d[1] * atrEntry);
      refresh();
    }
  }
  if (pos) {
    const i = e - 1, proceeds = sumU() * closes[i] * (1.0 - c), factor = (1.0 - invested) + proceeds;
    trades.push({ ei: entryI, xi: i, r: factor - 1.0, added: filled, open: true, reg: reg[entryI], entry_date: bars[entryI][0], exit_date: bars[i][0] });
    eq *= factor; equity[m - 1] = eq;
  }
  const rets = trades.map(t => t.r);
  const out = v4metrics(equity, rets, expDays, ppy);
  out.byRegime = {}; ['up', 'down', 'range'].forEach(rg => { out.byRegime[rg] = v4summ(trades.filter(t => t.reg === rg)); });
  out.lastTrade = trades.length ? { entry: trades[trades.length - 1].entry_date, exit: trades[trades.length - 1].exit_date, ret: round(trades[trades.length - 1].r * 100.0, 2), open: trades[trades.length - 1].open } : null;
  let sig;
  if (pos) sig = (ext[e - 1] || (e - 1 - entryI) >= hold) ? '청산' : '보유';
  else if (ent[e - 1]) sig = '진입'; else sig = '관망';
  out.signal = sig; out._eq = equity; out._tr = trades;
  return out;
}
function v6runEnsemble(bars, ind, weights, s, e, costRt, ppy, market) {
  return runEnsembleGeneric((b, ii, cid, s2, e2, c, p, sz, mk) => {
    const comp = V6_COMPONENTS[cid]; if (!comp) return null;
    return v6scaleinSimulate(b, ii, comp, s2, e2, c, p, sz, mk);
  }, bars, ind, weights, s, e, costRt, ppy, market || 'US');
}

function dateToDays(dstr) { const p = dstr.split('-'); return Date.UTC(+p[0], +p[1] - 1, +p[2]) / 86400000; }

function runBacktest(bars, market) {
  market = market || 'US';
  const n = bars.length;
  if (n < 80) return null;
  const ind = computeInd(bars), dates = bars.map(b => b[0]);
  const kr = market === 'KR';
  const costRt = kr ? 0.0030 : 0.0010;
  const ppy = market === 'CRYPTO' ? 365 : 252;
  const lastDays = dateToDays(dates[n - 1]);
  // oos_from = last_date - (365*3+1) days
  const oosFromDays = lastDays - (365 * 3 + 1);
  let oosS = 0;
  while (oosS < n && dateToDays(dates[oosS]) < oosFromDays) oosS++;
  if (n - oosS < 30) oosS = Math.max(0, n - 60);

  const strategies = [];
  V4_ORDER.forEach(key => {
    const params = v4params(key, market);
    const full = v4simulate(bars, ind, key, params, 0, n, costRt, ppy);
    const oosR = v4simulate(bars, ind, key, params, oosS, n, costRt, ppy);
    const item = { key: key, name: V4_NAMES[key], desc: V4_DESC[key] };
    ['trades', 'winRate', 'pf', 'pfInf', 'cumRet', 'cagr', 'mdd', 'avgRet', 'sharpe', 'calmar', 'maxCL', 'exposure', 'halfKelly', 'halfKellyRaw', 'signal', 'lastTrade', 'byRegime']
      .forEach(k2 => { item[k2] = full[k2]; });
    item.expectancy = full.avgRet;
    const cst = V4_COST[key] || {};
    item.wf = V4_GLOB_DOTS[key] || [0, 0, 0];
    item.c50PF = cst.c50PF; item.c50Surv = cst.c50Surv; item.wf33 = cst.wf33; item.etf = !!cst.etf;
    const oos = {};
    ['trades', 'winRate', 'pf', 'pfInf', 'cumRet', 'cagr', 'mdd', 'avgRet', 'sharpe', 'calmar', 'maxCL', 'exposure', 'halfKelly', 'halfKellyRaw']
      .forEach(k2 => { oos[k2] = oosR ? oosR[k2] : null; });
    oos.from = dates[oosS]; oos.to = dates[n - 1];
    item.oos = oos;
    strategies.push(item);
  });
  const ensembles = [];
  V4_ENSEMBLES.forEach(E => {
    const full = v4runEnsemble(bars, ind, E.weights, 0, n, costRt, ppy, market);
    const oosR = v4runEnsemble(bars, ind, E.weights, oosS, n, costRt, ppy, market);
    const item = { id: E.id, name: E.name, short: E.short, trades: full.trades, winRate: full.winRate, pf: full.pf, pfInf: full.pfInf,
      cumRet: full.cumRet, mdd: full.mdd, avgRet: full.avgRet, sharpe: full.sharpe, calmar: full.calmar, maxCL: full.maxCL, exposure: full.exposure, signal: full.signal, oos: {} };
    ['trades', 'winRate', 'pf', 'pfInf', 'cumRet', 'cagr', 'mdd', 'avgRet', 'sharpe', 'calmar', 'maxCL', 'exposure'].forEach(k2 => { item.oos[k2] = oosR ? oosR[k2] : null; });
    ensembles.push(item);
  });
  V5_ENSEMBLES.forEach(E => {
    if (!E.runtime) return;
    const full = v5runEnsemble(bars, ind, E.weights, 0, n, costRt, ppy, market);
    const oosR = v5runEnsemble(bars, ind, E.weights, oosS, n, costRt, ppy, market);
    if (!full) return;
    const item = { id: E.id, name: E.name, short: E.short, trades: full.trades, winRate: full.winRate, pf: full.pf, pfInf: full.pfInf,
      cumRet: full.cumRet, mdd: full.mdd, avgRet: full.avgRet, sharpe: full.sharpe, calmar: full.calmar, maxCL: full.maxCL, exposure: full.exposure, signal: full.signal, oos: {} };
    ['trades', 'winRate', 'pf', 'pfInf', 'cumRet', 'cagr', 'mdd', 'avgRet', 'sharpe', 'calmar', 'maxCL', 'exposure'].forEach(k2 => { item.oos[k2] = oosR ? oosR[k2] : null; });
    ensembles.push(item);
  });
  V6_ENSEMBLES.forEach(E => {
    if (!E.runtime) return;
    const full = v6runEnsemble(bars, ind, E.weights, 0, n, costRt, ppy, market);
    const oosR = v6runEnsemble(bars, ind, E.weights, oosS, n, costRt, ppy, market);
    if (!full) return;
    const item = { id: E.id, name: E.name, short: E.short, trades: full.trades, winRate: full.winRate, pf: full.pf, pfInf: full.pfInf,
      cumRet: full.cumRet, mdd: full.mdd, avgRet: full.avgRet, sharpe: full.sharpe, calmar: full.calmar, maxCL: full.maxCL, exposure: full.exposure, signal: full.signal, oos: {} };
    ['trades', 'winRate', 'pf', 'pfInf', 'cumRet', 'cagr', 'mdd', 'avgRet', 'sharpe', 'calmar', 'maxCL', 'exposure'].forEach(k2 => { item.oos[k2] = oosR ? oosR[k2] : null; });
    ensembles.push(item);
  });
  return { period: { from: dates[0], to: dates[n - 1], bars: n }, oosPeriod: { from: dates[oosS], to: dates[n - 1], bars: n - oosS },
    costPct: round(costRt * 100.0, 2),
    costNote: kr ? 'KR 왕복 0.30% 근사(수수료 0.075%×2 + 거래세 0.15%)' : '미국·코인 왕복 0.10% 근사(수수료·슬리피지 0.05%×2)',
    strategies: strategies, ensembles: ensembles };
}

function v4groupOf(symbol, meta, mkt) {
  const nm = nameOf(symbol, meta) || '';
  if (mkt === 'CRYPTO') return '코인';
  if (mkt === 'KR') return (isKrEtfName(nm) || V3_KR_ETF.indexOf(symbol) >= 0) ? '국내 ETF' : '한국 개별주';
  return (V3_US_ETF.indexOf(symbol.toUpperCase()) >= 0 || US_ETF_SET.indexOf(symbol.toUpperCase()) >= 0) ? '미국 ETF' : '미국 개별주';
}
function v4benchPayload(group) {
  const conv = block => { const out = {}; Object.keys(block.s).forEach(k => { const v = block.s[k]; out[k] = { surv: v[0], pos: v[1], medPF: v[2], medSharpe: v[3], medCalmar: v[4], medMDD: v[5], winRate: v[6], trades: v[7] }; }); return out; };
  const g = V4_BENCH[group] || V4_BENCH['전체'];
  const ensOut = V4_ENSEMBLES.map(E => ({ id: E.id, short: E.short, recipe: E.recipe, dots: E.dots, rc: E.rc, wf33: E.wf33, p3: E.p3, c50: E.c50, grp: E.groups[group] || E.groups['전체'] }));
  return { group: group, n: g.n, allN: V4_UNIVERSE_N, strategies: conv(g), wf: V4_WF[group] || V4_WF['전체'], ens: ensOut, corr: V4_CORR, note: V4_BENCH_NOTE };
}
function v6benchPayload(group) {
  const base = v4benchPayload(group);
  const ensOut = V6_ENSEMBLES.map(E => ({ id: E.id, short: E.short, recipe: E.recipe, dots: E.dots, rc: E.rc, wf33: E.wf33, p3: E.p3, c50: E.c50,
    grp: E.groups[group] || E.groups['전체'] || {}, tag: E.tag, runtime: !!E.runtime }));
  base.ens = ensOut; base.note = V6_BENCH_NOTE;
  return base;
}
function regimeFromBars(bars) {
  const ind = computeInd(bars), n = bars.length, ic = n - 1;
  const close = ind.closes[ic], ma100 = ind.ma100[ic], ma200 = ind.ma200[ic];
  const w = resample(bars, 'W'); let wAbove = null;
  if (w.length >= 20) { const wma20 = sma(w.map(b => b[4]), 20); const last = wma20[wma20.length - 1]; if (last != null) wAbove = w[w.length - 1][4] >= last; }
  const above100 = ma100 != null ? close >= ma100 : null, above200 = ma200 != null ? close >= ma200 : null;
  const adxV = ind.adx[ic], pdiV = ind.pdi[ic], mdiV = ind.mdi[ic];
  let adxState;
  if (adxV == null) adxState = { key: 'unknown', label: '미확인' };
  else if (adxV >= 23) adxState = { key: 'strong', label: '추세 강함' };
  else if (adxV < 20) adxState = { key: 'range', label: '횡보·비추세 — 안 맞는 장은 쉬기' };
  else adxState = { key: 'mid', label: '추세 보통' };
  const defensive = above100 === false || wAbove === false;
  const uptrend = above200 === true && wAbove === true && pdiV != null && mdiV != null && pdiV > mdiV;
  let rk, rl, rc;
  if (defensive) { rk = 'down'; rl = '하락 방어'; rc = 'red'; }
  else if (uptrend) { rk = 'up'; rl = '상승 추세'; rc = 'mint'; }
  else if (adxV != null && adxV < 20) { rk = 'range'; rl = '횡보·박스권'; rc = 'gold'; }
  else { rk = 'neutral'; rl = '중립·혼조'; rc = 'blue'; }
  return { key: rk, label: rl, cls: rc, adx: adxV != null ? round(adxV, 1) : null, adxKey: adxState.key, adxState: adxState.label,
    pdi: pdiV != null ? round(pdiV, 1) : null, mdi: mdiV != null ? round(mdiV, 1) : null };
}

/* ---------------- endpoint handlers (same shapes as Flask API) ---------------- */
let _marketCache = null;
function quoteWithMarket(symIn, fresh) {
  const cands = candidates(symIn);
  if (!cands.length) return { status: 404, json: { ok: false, error: '종목을 찾을 수 없습니다: ' + symIn, symbol: symIn } };
  let lastErr = 'no data';
  for (let i = 0; i < cands.length; i++) {
    const cand = cands[i];
    const d = yahooChart(cand, '5y', '1d', 600, !!fresh);
    if (!d || !d.bars || !d.bars.length) { lastErr = 'no data'; continue; }
    const p = buildQuoteFrom((d.symbol || cand), d, !!fresh, false);
    if (p) { p.requested = symIn; return { status: 200, json: p }; }
  }
  return { status: 404, json: { ok: false, error: '종목을 찾을 수 없습니다: ' + symIn + (_lastNetErr ? ' (' + _lastNetErr + ')' : ''), symbol: symIn, detail: _lastNetErr || lastErr } };
}
function apiLoad(params) {
  const fresh = params.fresh === '1';
  let q = null, err = null;
  try {
    const cands = candidates(DEFAULT_SYMBOL);
    _lastNetErr = '';
    const d = yahooChart(cands[0], '5y', '1d', 600, fresh);
    if (d && d.bars && d.bars.length) { const p = buildQuoteFrom((d.symbol || cands[0]), d, fresh, true); if (p) { p.requested = DEFAULT_SYMBOL; q = p; } }
    if (!q) err = _lastNetErr || 'quote_unavailable';
  } catch (e) { err = String((e && e.message) || e); }
  /* v7.0.2: the 6-axis fear&greed scan (6 more network charts) is opt-in: the page asks for it
     lazily after the first screen, so home is not held back by it. */
  let fg = null;
  if (params.fg === '1') {
    try { fg = buildFeargreed(false, null); } catch (e) { fg = { asof: null, markets: {}, cnn: null }; }
  }
  const compactCatalog = CATALOG.map(c => [c.symbol, c.name, c.market]);
  return { status: 200, json: { ok: true, default_symbol: DEFAULT_SYMBOL, watchlist: DEFAULT_WATCH, catalog: compactCatalog, quote: q,
    feargreed: fg, error: err, generatedAsOf: q ? q.asof : null } };
}
function apiBacktest(symIn, params) {
  const fresh = params.fresh === '1';
  const cands = candidates(symIn);
  if (!cands.length) return { status: 404, json: { ok: false, error: '종목을 찾을 수 없습니다: ' + symIn } };
  for (let i = 0; i < cands.length; i++) {
    const cand = cands[i];
    const d = yahooChart(cand, '5y', '1d', 600, fresh);
    if (!d || !d.bars || d.bars.length < 80) continue;
    const csym = d.symbol || cand;
    const meta = d.meta || {}, mkt = marketOf(csym, meta);
    const bt = runBacktest(d.bars, mkt);
    if (!bt) continue;
    const reg = regimeFromBars(d.bars);
    const rec = REGIME_REC[reg.key] || REGIME_REC['neutral'];
    const grp = v4groupOf(csym, meta, mkt);
    return { status: 200, json: Object.assign({ ok: true, symbol: csym, name: nameOf(csym, meta), currency: meta.currency || 'USD', market: mkt,
      asof: bt.period.to, regime: reg, recommended: rec, regimeBest: V4_REGIME_BEST[reg.key] || V4_REGIME_BEST['neutral'],
      assetGroup: grp, benchmark: v6benchPayload(grp), universeN: V4_UNIVERSE_N }, bt) };
  }
  return { status: 404, json: { ok: false, error: '백테스트 데이터를 찾을 수 없습니다: ' + symIn + (_lastNetErr ? ' (' + _lastNetErr + ')' : '') } };
}
function apiMarket(params) {
  try { const m = buildMarket(params.fresh === '1'); _marketCache = m; return { status: 200, json: { ok: true, market: m } }; }
  catch (e) { return { status: 502, json: { ok: false, error: '시장 데이터 조회 실패 — 미확인' } }; }
}
/* v7.2.0 — 국내 전용 매크로 스위칭 신호등: KODEX 200(069500) 200일선(네이버 직결)이 주 신호, 미국 S&P500(SPY)은 보조, VIX는 참고. */
function apiMacro(params) {
  const fresh = params && params.fresh === '1';
  let vix = null, spy = null, kodex = null, err = '';
  try {
    const dk = yahooChart('069500.KS', '2y', '1d', 300, fresh);          // 국내 ETF → 네이버 금융 직결
    if (dk && dk.bars && dk.bars.length >= 60) {
      const b = dk.bars, n = b.length, last = b[n - 1], prev = b[n - 2];
      let sma200 = null;
      if (n >= 200) { let s = 0; for (let i = n - 200; i < n; i++) s += b[i][4]; sma200 = s / 200; }
      kodex = { code: '069500', name: 'KODEX 200', value: round(last[4], 0), prev: prev ? round(prev[4], 0) : null,
        changePct: prev && prev[4] ? round((last[4] / prev[4] - 1) * 100, 2) : null,
        sma200: sma200 != null ? round(sma200, 0) : null,
        above200: sma200 != null ? last[4] >= sma200 : null,
        gapPct: sma200 ? round((last[4] / sma200 - 1) * 100, 2) : null, asof: last[0], vendor: dk.vendor || 'naver' };
    }
  } catch (e) { err = String((e && e.message) || e); }
  try {
    const dv = yahooChart('^VIX', '2y', '1d', 600, fresh);
    if (dv && dv.bars && dv.bars.length) {
      const b = dv.bars, last = b[b.length - 1], prev = b.length > 1 ? b[b.length - 2] : null;
      vix = { value: round(last[4], 2), prev: prev ? round(prev[4], 2) : null,
        changePct: prev && prev[4] ? round((last[4] / prev[4] - 1) * 100, 2) : null, asof: last[0] };
    }
  } catch (e) { if (!err) err = String((e && e.message) || e); }
  try {
    const ds = yahooChart('SPY', '5y', '1d', 600, fresh);
    if (ds && ds.bars && ds.bars.length >= 60) {
      const b = ds.bars, n = b.length, last = b[n - 1];
      let sma200 = null;
      if (n >= 200) { let s = 0; for (let i = n - 200; i < n; i++) s += b[i][4]; sma200 = s / 200; }
      spy = { value: round(last[4], 2), sma200: sma200 != null ? round(sma200, 2) : null,
        above200: sma200 != null ? last[4] >= sma200 : null,
        gapPct: sma200 ? round((last[4] / sma200 - 1) * 100, 2) : null, asof: last[0] };
    }
  } catch (e) { if (!err) err = String((e && e.message) || e); }
  if (!kodex && !vix && !spy) {
    return { status: 502, json: { ok: false, error: err || _lastNetErr || 'macro_unavailable' } };
  }
  const investOk = (kodex && kodex.above200 != null) ? (kodex.above200 === true) : null;
  return { status: 200, json: { ok: true, macro: {
    asof: (kodex && kodex.asof) || (spy && spy.asof) || (vix && vix.asof) || null,
    kodex: kodex, spy: spy, vix: vix,
    investOk: investOk, riskOn: investOk,
    rule: 'KODEX 200 > 200일선(1년 평균) → 투자 OK · 아래 → 방어 구간',
    defense: 'CD금리·금·달러 1/3',
    defenseBasket: ['KODEX CD금리액티브(459580)', 'ACE KRX금현물(411060)', 'KODEX 미국달러선물(261240)'],
    source: '네이버 금융(KODEX 200) + Yahoo(SPY·VIX)' } } };
}
/* v7.1.0 — "오늘 신호 뜬 종목" 공개 신호 피드 (GitHub raw JSON, 1~5KB, 개인정보 0) */
const SIGNALS_URL = 'https://raw.githubusercontent.com/witheunji1021-ops/-/main/signals/latest.json';
function apiSignals(params) {
  let txt = null;
  try { txt = httpText(SIGNALS_URL); } catch (e) { txt = null; }
  if (txt) {
    try {
      const js = JSON.parse(txt);
      if (js && js.signals && js.signals.length !== undefined) return { status: 200, json: { ok: true, signals: js, source: SIGNALS_URL } };
      if (js && js.__nativeHttpError) return { status: 502, json: { ok: false, error: netErrText(js.__nativeHttpError) } };
    } catch (e) { }
  }
  return { status: 502, json: { ok: false, error: _lastNetErr || 'signals_unavailable' } };
}
function apiFeargreed(params) {
  const only = params.market ? String(params.market).toUpperCase() : null;
  if (only && !FG_MARKETS[only]) return { status: 400, json: { ok: false, error: '지원하지 않는 시장: ' + only } };
  try { return { status: 200, json: { ok: true, feargreed: buildFeargreed(params.fresh === '1', only) } }; }
  catch (e) { return { status: 502, json: { ok: false, error: '공포탐욕 지수 계산 실패 — 미확인' } }; }
}
function apiSearch(params) {
  const q = String(params.q || '').trim();
  if (!q) return { status: 200, json: { ok: true, q: q, results: [] } };
  let res = []; try { res = searchAll(q); } catch (e) { res = []; }
  return { status: 200, json: { ok: true, q: q, results: res.slice(0, 12) } };
}

/* =====================================================================
   v7.0.2 — asynchronous request path
   The synchronous handlers above stay unchanged. handleAsync() first fetches every URL the
   handler is going to need *concurrently* through the non-blocking bridge, then runs the
   sync handler with those responses pre-loaded (_pre), so the JS thread never waits on HTTP.
   ===================================================================== */
const CNN_FG_URL = 'https://production.dataviz.cnn.io/index/fearandgreed/graphdata';
function fgUrls(only) {
  const urls = [CNN_FG_URL];
  const keys = only ? [String(only).toUpperCase()] : Object.keys(FG_MARKETS);
  keys.forEach(k => { if (FG_MARKETS[k]) urls.push(chartUrl(FG_MARKETS[k].symbol, '5y', '1d', false)); });
  if (!only || String(only).toUpperCase() === 'NASDAQ') urls.push(chartUrl('^VXN', '2y', '1d', false));
  return urls;
}
function marketUrls() {
  const urls = MARKET_SYMBOLS.map(s => chartUrl(s, '2y', '1d', false));
  urls.push(chartUrl('BTC-USD', '5y', '1d', false));
  return urls;
}
function isUsTickerCandidate(sym) {
  return !!sym && sym.charAt(0) !== '^' && !/\.(KS|KQ)$/.test(sym) && !/-USD$/.test(sym) && /^[A-Za-z.\-]+$/.test(sym);
}
function krOrYahoo5y(sym) {
  /* v7.2.0: 국내 종목은 네이버 금융 직결 URL(일봉 + 현재가/종목명) — 해외는 기존 Yahoo */
  return isKrDomestic(sym) ? [naverChartUrl(sym, '5y'), naverBasicUrl(sym)] : [chartUrl(sym, '5y', '1d', false)];
}
function quoteUrls(symIn) {
  const cands = candidates(symIn);
  let urls = [];
  cands.forEach(c => { krOrYahoo5y(c).forEach(u => urls.push(u)); });
  const first = cands[0] || DEFAULT_SYMBOL;
  if (isUsTickerCandidate(first)) urls.push(chartUrl(first, '1d', '5m', true));   // extendedHours (US pre/post)
  return urls.filter((u, i, a) => a.indexOf(u) === i);
}
function backtestUrls(symIn) {
  const cands = candidates(symIn);
  let urls = [];
  cands.forEach(c => { krOrYahoo5y(c).forEach(u => urls.push(u)); });
  urls.push(chartUrl('^VIX', '5y', '1d', false));                                  // v6vixOnInd
  return urls.filter((u, i, a) => a.indexOf(u) === i);
}
function macroUrls() {
  /* v7.2.0 국내 신호등: KODEX 200(네이버 직결) + SPY·VIX 보조(Yahoo) */
  return [naverChartUrl('069500.KS', '2y'), naverBasicUrl('069500.KS'), chartUrl('^VIX', '2y', '1d', false), chartUrl('SPY', '5y', '1d', false)];
}
function searchUrls(q) {
  return ['https://ac.stock.naver.com/ac?q=' + encodeURIComponent(q) + '&target=' + encodeURIComponent('stock,index,etf'),
    'https://query2.finance.yahoo.com/v1/finance/search?q=' + encodeURIComponent(q) + '&quotesCount=10&newsCount=0'];
}
function planUrls(ep, params) {
  if (ep === 'load') {
    const urls = krOrYahoo5y(candidates(DEFAULT_SYMBOL)[0]);
    if (params.fg === '1') fgUrls(null).forEach(u => urls.push(u));
    return urls;
  }
  if (ep === 'quote') return quoteUrls(params.symbol || DEFAULT_SYMBOL);
  if (ep === 'backtest') return backtestUrls(params.symbol || DEFAULT_SYMBOL);
  if (ep === 'market') return marketUrls();
  if (ep === 'macro') return macroUrls();
  if (ep === 'signals') return [SIGNALS_URL];
  if (ep === 'feargreed') return fgUrls(params.market || null);
  if (ep === 'search') return params.q ? searchUrls(params.q) : [];
  return [];
}
function runLimited(urls, limit, fn) {
  const out = new Array(urls.length);
  let next = 0;
  function worker() {
    if (next >= urls.length) return Promise.resolve();
    const i = next++;
    return fn(urls[i]).then(t => { out[i] = t; return worker(); }, () => { out[i] = null; return worker(); });
  }
  const workers = [];
  for (let k = 0; k < Math.min(limit, urls.length); k++) workers.push(worker());
  return Promise.all(workers).then(() => out);
}
function parseQuery(path) {
  const qi = path.indexOf('?');
  const p = qi >= 0 ? path.slice(0, qi) : path;
  const params = {};
  if (qi >= 0) path.slice(qi + 1).split('&').forEach(kv => { const a = kv.split('='); if (a[0]) params[decodeURIComponent(a[0])] = decodeURIComponent((a[1] || '').replace(/\+/g, ' ')); });
  return { ep: p.replace(/^\/+/, '').replace(/^api\//, ''), params: params };
}
/* true when the URL's response is already in the memory cache (skipped by handleAsync prefetch) */
function chartCacheKeyOfUrl(url) {
  const n1 = /fchart\.stock\.naver\.com\/sise\.nhn\?symbol=(\d{6})&timeframe=day&count=(\d+)/.exec(url);
  if (n1) return 'naver|' + n1[1] + '|' + n1[2];
  const n2 = /m\.stock\.naver\.com\/api\/stock\/(\d{6})\/basic/.exec(url);
  if (n2) return 'naverb|' + n2[1];
  const m = /\/v8\/finance\/chart\/([^?]+)\?(.*)$/.exec(url);
  if (!m) return null;
  const qp = {};
  m[2].split('&').forEach(kv => { const a = kv.split('='); qp[a[0]] = a[1]; });
  return 'chart|' + decodeURIComponent(m[1]) + '|' + (qp.range || '5y') + '|' + (qp.interval || '1d') + '|' + (qp.includePrePost === 'true' ? 1 : 0);
}
function isUrlFresh(url, fresh) {
  if (fresh) return false;
  if (url === CNN_FG_URL) { const r = cacheGet('cnn_fg'); return !!(r && (nowSec() - r.ts) < (r.ttl || 600)); }
  const k = chartCacheKeyOfUrl(url);
  if (!k) return false;
  const row = cacheGet(k);
  return !!(row && row.d && (nowSec() - row.ts) < (row.ttl || 600));
}
Engine.hasAsyncBridge = function () {
  return !!_asyncHttpFn || !!(global.NativeBridge && global.NativeBridge.fetchUrlAsync);
};
Engine.handleAsync = function (path) {
  if (!Engine.hasAsyncBridge()) return Promise.resolve(Engine.handle(path));
  const q = parseQuery(path);
  const fresh = q.params.fresh === '1';
  let urls = [];
  try { urls = planUrls(q.ep, q.params).filter((u, i, a) => a.indexOf(u) === i && !isUrlFresh(u, fresh)); } catch (e) { urls = []; }
  progSet(urls.length ? 'requesting' : 'computing', q.ep, urls.length);
  function runWithPre(pre, pth) {
    _pre = pre; _nb = true; _missing = [];
    let r;
    try { r = Engine.handle(pth); }
    catch (e) { r = { status: 500, json: { ok: false, error: String((e && e.message) || e) } }; }
    finally { _pre = null; _nb = false; }
    const miss = (_missing || []).slice();
    Engine._lastMissing = miss;
    return { r: r, miss: miss };
  }
  const work = runLimited(urls, ASYNC_CONCURRENCY, u => asyncHttpText(u).then(t => { progNote(u, t); return t; })).then(texts => {
    const pre = Object.create(null);
    for (let i = 0; i < urls.length; i++) if (texts[i] != null) pre[urls[i]] = texts[i];
    if (_prog.phase === 'requesting') _prog.phase = 'computing';
    const first = runWithPre(pre, path);
    /* v7.2.0: 네이버 금융 직결이 비었거나 실패해 기록된 폴백 URL(Yahoo 등)을 한 번 더 받아 재시도한다. */
    if (!first.miss.length) {
      if (_prog.phase === 'computing') _prog.phase = 'done';
      return first.r;
    }
    if (_prog.phase === 'computing') _prog.phase = 'requesting';
    return runLimited(first.miss, ASYNC_CONCURRENCY, u => asyncHttpText(u).then(t => { progNote(u, t); return t; })).then(texts2 => {
      for (let i = 0; i < first.miss.length; i++) if (texts2[i] != null) pre[first.miss[i]] = texts2[i];
      if (_prog.phase === 'requesting') _prog.phase = 'computing';
      const second = runWithPre(pre, path);
      if (_prog.phase === 'computing') _prog.phase = 'done';
      return second.r;
    });
  }).catch(e => {
    if (_prog.phase !== 'timeout') _prog.phase = 'done';
    return { status: 500, json: { ok: false, error: 'engine_error: ' + String((e && e.message) || e) } };
  });
  /* v7.0.3: 12s ceiling for the whole endpoint — always resolves with an error object, never hangs */
  return new Promise(function (resolve) {
    let settled = false;
    const t = setTimeout(function () {
      if (settled) return;
      settled = true;
      if (_prog.phase !== 'done' && _prog.ep === q.ep) _prog.phase = 'timeout';
      resolve({ status: 0, json: { ok: false, error: 'timeout', timeout: true, endpoint: q.ep } });
    }, HANDLE_TIMEOUT_MS);
    work.then(function (r) {
      if (settled) return;
      settled = true; clearTimeout(t); resolve(r);
    }, function (e) {
      if (settled) return;
      settled = true; clearTimeout(t);
      resolve({ status: 500, json: { ok: false, error: String((e && e.message) || e) } });
    });
  });
};
Engine.warmup = function () { purgeLegacyCache(); };

Engine.handle = function (path) {
  const qi = path.indexOf('?');
  const p = qi >= 0 ? path.slice(0, qi) : path;
  const params = {};
  if (qi >= 0) path.slice(qi + 1).split('&').forEach(kv => { const a = kv.split('='); if (a[0]) params[decodeURIComponent(a[0])] = decodeURIComponent((a[1] || '').replace(/\+/g, ' ')); });
  const ep = p.replace(/^\/+/, '').replace(/^api\//, '');
  try {
    if (ep === 'health') return { status: 200, json: { ok: true, service: 'stock-timing-dashboard-android', time: Math.floor(Date.now() / 1000) } };
    if (ep === 'load') return apiLoad(params);
    if (ep === 'quote') { const r = quoteWithMarket(params.symbol || DEFAULT_SYMBOL, params.fresh === '1'); return r; }
    if (ep === 'search') return apiSearch(params);
    if (ep === 'backtest') return apiBacktest(params.symbol || DEFAULT_SYMBOL, params);
    if (ep === 'market') return apiMarket(params);
    if (ep === 'macro') return apiMacro(params);
    if (ep === 'signals') return apiSignals(params);
    if (ep === 'feargreed') return apiFeargreed(params);
    return { status: 404, json: { ok: false, error: 'unknown endpoint: ' + ep } };
  } catch (e) {
    return { status: 500, json: { ok: false, error: String((e && e.message) || e) } };
  }
};
Engine.core = { computeInd: computeInd, computeSignals: computeSignals, runBacktest: runBacktest, buildQuoteFrom: buildQuoteFrom,
  buildMarket: buildMarket, buildFeargreed: buildFeargreed, searchAll: searchAll, candidates: candidates, yahooChart: yahooChart,
  resample: resample, parseChart: parseChart, fgForMarket: fgForMarket, fgAxesAt: fgAxesAt, FG_MARKETS: FG_MARKETS, chartUrl: chartUrl };
/* v7.1.0: app.js reads the built-in catalog synchronously so search/catalogName work at 0.00s without api/load. */
Engine.catalog = CATALOG;
Engine.apiMacro = apiMacro;
Engine.SIGNALS_URL = SIGNALS_URL;
Engine.setHttp = setHttp;
Engine.setAsyncHttp = setAsyncHttp;
Engine.getLastNetError = function () { return _lastNetErr; };
Engine.netErrText = netErrText;
Engine.FETCH_TIMEOUT_MS = FETCH_TIMEOUT_MS;
Engine.HANDLE_TIMEOUT_MS = HANDLE_TIMEOUT_MS;
Engine.clearCache = function () { _memCache = Object.create(null); };

global.StockEngine = Engine;
})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this));
