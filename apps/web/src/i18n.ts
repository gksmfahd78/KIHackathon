import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

export const supportedLanguages = [
  { value: 'ko', label: '한국어' },
  { value: 'en', label: 'English' },
  { value: 'zh', label: '中文' },
  { value: 'ja', label: '日本語' },
] as const;

const resources = {
  ko: { translation: {
    common: { back: '뒤로', notifications: '알림', loading: '불러오는 중...', traveler: '여행자', trips: '여행', points: '포인트', coupons: '쿠폰', payments: '결제', logout: '로그아웃', select: '선택' },
    nav: { label: '주요 메뉴', home: '홈', trips: '여행', wallet: '결제', profile: '프로필' },
    welcome: { eyebrow: '한국에 오신 것을 환영합니다', headline: '한국 여행을 더 간편하게.', description: '교통, 결제, 수하물과 리워드를 내 언어로 한곳에서 확인하세요.', smartArrival: '스마트 입국', ready: '도착할 때 바로 준비', guest: '게스트로 계속하기', creating: '세션 생성 중...', passport: 'Passport ID 연결 준비 중', google: 'Google 연결 준비 중', partnerTitle: '파트너 연결이 필요합니다', oauthTitle: 'OAuth 클라이언트가 설정되지 않았습니다', error: '서비스에 연결하지 못했습니다. 다시 시도해 주세요.', language: '언어' },
    traveler: { title: '어떤 여행자인가요?', subtitle: '선택에 따라 필요한 정보를 맞춰 드립니다. 나중에 변경할 수 있어요.', saveError: '여행자 유형을 저장하지 못했습니다.', saving: '저장 중...', continue: '계속', domestic: '국내 여행객', domesticDesc: '한국 안에서 여행해요', outbound: '해외 출국 내국인', outboundDesc: '한국에서 해외로 떠나요', inbound: '한국 방문 여행객', inboundDesc: '한국을 방문한 외국인 여행객이에요', resident: '국내 체류 외국인', residentDesc: '한국에서 장기 체류 중이에요' },
    setup: { title: '여행을 만들어 볼까요?', subtitle: '몇 가지 정보만 입력하면 여행 대시보드를 준비해 드립니다.', destination: '목적지', city: '도시', country: '국가', cityPlaceholder: '예: 서울', countryPlaceholder: '예: 대한민국', dates: '여행 일정', arrive: '도착', depart: '출발', purpose: '여행 목적', tourism: '관광', business: '출장', family: '가족 방문', travelers: '여행 인원', groupSize: '인원수', remove: '인원 줄이기', add: '인원 추가하기', invalid: '목적지와 올바른 여행 날짜를 입력해 주세요.', createError: '여행을 만들지 못했습니다. 날짜를 확인하고 다시 시도해 주세요.', creating: '생성 중...', create: '여행 만들기' },
    home: { welcome: '다시 만나 반가워요', currentTrip: '현재 여행', noTrip: '아직 여행이 없습니다', createFirst: '첫 여행 만들기', exitEta: '공항 출구 예상 시간', check: '확인', scenarioEstimate: '이동 시나리오 기준 예상값', smartPass: 'SmartPass', readiness: '준비 상태 확인', readyCount: '{{ready}}/{{total}} 준비 완료', airportRoute: '공항 이동 경로', toDestination: '{{destination}}까지', createTripFirst: '먼저 여행을 만들어 주세요', myFlight: '내 항공편', airlineRequired: '항공사 연결 필요', payments: '결제', paymentGuide: '한국 결제 안내', help: '다국어 도움 카드', helpDesc: '도움이 필요할 때 보여 주세요', today: '오늘의 여정', viewAll: '전체 보기', noItinerary: '등록된 일정이 없습니다.', travelers: '{{count}}명' },
    trips: { title: '내 여행', subtitle: '예약과 계획을 하나의 타임라인에서 확인하세요.', loading: '여행을 불러오는 중...', error: '여행을 불러오지 못했습니다.', travelers: '{{count}}명', create: '여행 만들기' },
    profile: { title: '프로필', loading: '프로필 불러오는 중...', payments: '결제', logout: '로그아웃', domestic: '국내 여행객', outbound: '해외 출국 내국인', inbound: '한국 방문 여행객', resident: '국내 체류 외국인' },
    flight: { title: '내 항공편', subtitle: '항공 일정과 탑승 정보', empty: '연결된 항공편이 없습니다', emptyDesc: '항공사 또는 예약 제공자가 연결되면 항공편 정보가 표시됩니다.' },
    route: { title: '지금 가장 좋은 경로', subtitle: '인천공항 T2에서 {{destination}}까지', noTrip: '경로를 비교하려면 여행을 만들어 주세요', loading: '경로 비교 중...', error: '경로를 불러오지 못했습니다.', destinationRequired: '목적지가 필요합니다', map: '경로 지도', airport: '인천공항 T2', startBy: '{{mode}}으로 출발', transfersFare: '환승 {{transfers}}회 · ₩{{fare}}', minutes: '{{count}}분', started: '길 안내를 시작했습니다', start: '길 안내 시작', train: '열차', bus: '버스', taxi: '택시' },
    exit: { title: '공항 출구 예상 시간', subtitle: '{{airport}} {{terminal}} · {{flight}}편', genericSubtitle: '공항 출구까지 예상 시간', airport: '공항', terminal: '터미널', flight: '항공편 번호', placeholder: '예: KE082', estimate: '예상 시간 확인', calculating: '예상 시간 계산 중...', unavailable: '현재 예상 시간을 확인할 수 없습니다.', another: '다른 항공편 확인', minutesLabel: '출구까지 예상', alertSet: '알림을 설정했습니다', notify: '출구 10분 전 알림 받기', immigration: '입국 심사', baggage: '수하물 찾기', customs: '세관 및 출구', belt: '수하물 벨트 {{number}}', stageMinutes: '약 {{count}}분' },
    smart: { title: 'SmartPass', subtitle: '신원을 한 번 연결하고 필요한 곳에서 간편하게 사용하세요.', loading: '준비 상태 확인 중...', error: 'SmartPass 상태를 불러오지 못했습니다.', status: '상태', readyCount: '{{ready}}/{{total}} 준비 완료', completed: '완료', action: '조치 필요', link: '연결', confirm: '확인', finish: '설정 완료', passport: '여권 확인', face: '얼굴 확인', airline: '제휴 항공사 연결' },
    wallet: { title: '결제', subtitle: '여행지에서 필요한 결제 정보를 확인하세요.', loading: '결제 안내 불러오는 중...', error: '결제 안내를 불러올 수 없습니다.', foreignCards: '해외 카드: {{status}}', acceptance: { COMMON: '대부분 사용 가능', LIMITED: '일부 사용 가능', RARE: '사용이 어려움' }, transit: '{{country}} · {{name}} 교통카드', tips: '알아두면 좋아요', smallCash: '소규모 매장은 현금이 필요할 수 있습니다.', cardsAccepted: '카드를 대부분 사용할 수 있습니다.', cashTopup: '{{name}} 충전에는 현금을 권장합니다.', cardTopup: '{{name}}를 카드로 충전할 수 있습니다.', noCards: '저장된 카드 없음', providerRequired: '결제 제공자가 연결되면 토큰화된 카드를 안전하게 저장할 수 있습니다.' },
    integration: { public: '공공 데이터', partnership: '파트너 연결 필요', contract: '제공자 계약 필요', mock: '시나리오 예상값', unconfirmed: '연동 미확정' },
    status: { DRAFT: '작성 중', UPCOMING: '예정', ACTIVE: '여행 중', COMPLETED: '완료', CANCELLED: '취소' },
  } },
  en: { translation: {
    common: { back: 'Go back', notifications: 'Notifications', loading: 'Loading...', traveler: 'Traveler', trips: 'Trips', points: 'Points', coupons: 'Coupons', payments: 'Payments', logout: 'Log out', select: 'Select' },
    nav: { label: 'Primary navigation', home: 'Home', trips: 'Trips', wallet: 'Payments', profile: 'Profile' },
    welcome: { eyebrow: 'WELCOME TO KOREA', headline: 'Your trip to Korea, simplified.', description: 'Transit, payments, luggage and rewards, all in one place and in your language.', smartArrival: 'Smart arrival', ready: 'Ready when you land', guest: 'Continue as Guest', creating: 'Creating session...', passport: 'Passport ID unavailable', google: 'Google unavailable', partnerTitle: 'Partner connection required', oauthTitle: 'OAuth client is not configured', error: 'Could not reach the service. Please try again.', language: 'Language' },
    traveler: { title: "Tell us who's traveling", subtitle: 'This tailors what you see. You can change it later.', saveError: 'Traveler type could not be saved.', saving: 'Saving...', continue: 'Continue', domestic: 'Domestic Traveler', domesticDesc: 'Traveling within Korea', outbound: 'Outbound Korean', outboundDesc: 'Korean citizen heading abroad', inbound: 'Visiting Korea', inboundDesc: 'Foreign tourist visiting Korea', resident: 'Foreign Resident', residentDesc: 'Living in Korea long-term' },
    setup: { title: "Let's plan your trip", subtitle: "A few details and we'll set up your dashboard.", destination: 'Destination', city: 'City', country: 'Country', cityPlaceholder: 'e.g. Seoul', countryPlaceholder: 'e.g. South Korea', dates: 'Dates', arrive: 'Arrive', depart: 'Depart', purpose: 'Purpose', tourism: 'Tourism', business: 'Business', family: 'Family visit', travelers: 'Travelers', groupSize: 'Group size', remove: 'Remove traveler', add: 'Add traveler', invalid: 'Enter a destination and valid travel dates.', createError: 'The trip could not be created. Check the dates and try again.', creating: 'Creating...', create: 'Create trip' },
    home: { welcome: 'Welcome back', currentTrip: 'Current trip', noTrip: 'No trip yet', createFirst: 'Create your first trip', exitEta: 'Airport exit ETA', check: 'Check', scenarioEstimate: 'Scenario estimate from the mobility adapter', smartPass: 'SmartPass', readiness: 'Check readiness', readyCount: '{{ready}} of {{total}} ready', airportRoute: 'Airport route', toDestination: 'To {{destination}}', createTripFirst: 'Create a trip first', myFlight: 'My flight', airlineRequired: 'Airline connection required', payments: 'Payments', paymentGuide: 'Korea payment guide', help: 'Multilingual help card', helpDesc: 'Show this to ask for help', today: "Today's journey", viewAll: 'View all', noItinerary: 'No itinerary items have been added.', travelers: '{{count}} travelers' },
    trips: { title: 'My trips', subtitle: 'Everything booked and planned in one timeline.', loading: 'Loading trips...', error: 'Trips could not be loaded.', travelers: '{{count}} travelers', create: 'Create a trip' },
    profile: { title: 'Profile', loading: 'Loading profile...', payments: 'Payments', logout: 'Log out', domestic: 'Domestic traveler', outbound: 'Outbound Korean', inbound: 'Visitor to Korea', resident: 'Foreign resident' },
    flight: { title: 'My Flight', subtitle: 'Airline itinerary and boarding information', empty: 'No connected flight', emptyDesc: 'Flight details will appear after an airline or reservation provider is connected.' },
    route: { title: 'Best route now', subtitle: 'Incheon T2 to {{destination}}', noTrip: 'Create a trip to compare routes', loading: 'Comparing routes...', error: 'Routes could not be loaded.', destinationRequired: 'A destination is required', map: 'Route overview map', airport: 'Incheon Airport T2', startBy: 'Start by {{mode}}', transfersFare: '{{transfers}} transfers · ₩{{fare}}', minutes: '{{count}} min', started: 'Navigation started', start: 'Start navigation', train: 'train', bus: 'bus', taxi: 'taxi' },
    exit: { title: 'Exit ETA', subtitle: '{{airport}} {{terminal}} · Flight {{flight}}', genericSubtitle: 'Airport exit estimate', airport: 'Airport', terminal: 'Terminal', flight: 'Flight number', placeholder: 'e.g. KE082', estimate: 'Estimate exit', calculating: 'Calculating estimate...', unavailable: 'The estimate is currently unavailable.', another: 'Check another flight', minutesLabel: 'minutes to exit', alertSet: 'Alert is set', notify: 'Notify me 10 min before exit', immigration: 'Immigration', baggage: 'Baggage claim', customs: 'Customs to exit', belt: 'Belt {{number}}', stageMinutes: '~{{count}} min' },
    smart: { title: 'SmartPass', subtitle: 'Link your identity once, then use it everywhere.', loading: 'Checking readiness...', error: 'SmartPass status could not be loaded.', status: 'Status', readyCount: '{{ready}} of {{total}} ready', completed: 'Completed', action: 'Action required', link: 'Link', confirm: 'Confirm', finish: 'Finish setup', passport: 'Passport verified', face: 'Facial confirmation', airline: 'Partner airline link' },
    wallet: { title: 'Payments', subtitle: 'Payment guidance for your destination.', loading: 'Loading payment guidance...', error: 'Payment guidance is unavailable.', foreignCards: 'Foreign cards: {{status}}', acceptance: { COMMON: 'commonly accepted', LIMITED: 'limited acceptance', RARE: 'rarely accepted' }, transit: '{{country}} · {{name}} transit card', tips: 'Good to know', smallCash: 'Small vendors may require cash.', cardsAccepted: 'Cards are broadly accepted.', cashTopup: 'Cash top-up is recommended for {{name}}.', cardTopup: '{{name}} supports card top-up.', noCards: 'No saved cards', providerRequired: 'A payment provider must be connected before cards can be tokenized and stored.' },
    integration: { public: 'Public data source', partnership: 'Partner connection required', contract: 'Provider contract required', mock: 'Scenario estimate', unconfirmed: 'Integration not confirmed' },
    status: { DRAFT: 'Draft', UPCOMING: 'Upcoming', ACTIVE: 'Active', COMPLETED: 'Completed', CANCELLED: 'Cancelled' },
  } },
  zh: { translation: {
    common: { back: '返回', notifications: '通知', loading: '加载中...', traveler: '旅行者', trips: '行程', points: '积分', coupons: '优惠券', payments: '支付', logout: '退出登录', select: '选择' },
    nav: { label: '主导航', home: '首页', trips: '行程', wallet: '支付', profile: '我的' },
    welcome: { eyebrow: '欢迎来到韩国', headline: '让韩国之旅更简单。', description: '交通、支付、行李和奖励，用您的语言集中管理。', smartArrival: '智慧入境', ready: '落地即可使用', guest: '以访客身份继续', creating: '正在创建会话...', passport: 'Passport ID 暂不可用', google: 'Google 暂不可用', partnerTitle: '需要合作伙伴连接', oauthTitle: '尚未配置 OAuth 客户端', error: '无法连接服务，请重试。', language: '语言' },
    traveler: { title: '请选择旅行者类型', subtitle: '我们会据此调整内容，之后也可以更改。', saveError: '无法保存旅行者类型。', saving: '保存中...', continue: '继续', domestic: '韩国国内游客', domesticDesc: '在韩国境内旅行', outbound: '韩国出境游客', outboundDesc: '从韩国前往海外', inbound: '访韩游客', inboundDesc: '到韩国旅行的外国游客', resident: '在韩外国居民', residentDesc: '长期居住在韩国' },
    setup: { title: '开始规划行程', subtitle: '填写少量信息即可创建旅行面板。', destination: '目的地', city: '城市', country: '国家', cityPlaceholder: '例如：首尔', countryPlaceholder: '例如：韩国', dates: '日期', arrive: '到达', depart: '离开', purpose: '目的', tourism: '观光', business: '商务', family: '探亲', travelers: '旅行人数', groupSize: '人数', remove: '减少一人', add: '增加一人', invalid: '请输入目的地和有效日期。', createError: '无法创建行程，请检查日期后重试。', creating: '创建中...', create: '创建行程' },
    home: { welcome: '欢迎回来', currentTrip: '当前行程', noTrip: '还没有行程', createFirst: '创建第一个行程', exitEta: '机场出口预计时间', check: '查看', scenarioEstimate: '基于交通场景的估算', smartPass: 'SmartPass', readiness: '查看准备状态', readyCount: '已完成 {{ready}}/{{total}}', airportRoute: '机场路线', toDestination: '前往{{destination}}', createTripFirst: '请先创建行程', myFlight: '我的航班', airlineRequired: '需要连接航空公司', payments: '支付', paymentGuide: '韩国支付指南', help: '多语言求助卡', helpDesc: '需要帮助时出示', today: '今日行程', viewAll: '查看全部', noItinerary: '尚未添加日程。', travelers: '{{count}}人' },
    trips: { title: '我的行程', subtitle: '在时间轴中查看所有预订和计划。', loading: '正在加载行程...', error: '无法加载行程。', travelers: '{{count}}人', create: '创建行程' },
    profile: { title: '个人资料', loading: '正在加载资料...', payments: '支付', logout: '退出登录', domestic: '韩国国内游客', outbound: '韩国出境游客', inbound: '访韩游客', resident: '在韩外国居民' },
    flight: { title: '我的航班', subtitle: '航班行程与登机信息', empty: '没有已连接的航班', emptyDesc: '连接航空公司或预订平台后将显示航班信息。' },
    route: { title: '当前最佳路线', subtitle: '仁川机场 T2 至{{destination}}', noTrip: '创建行程后可比较路线', loading: '正在比较路线...', error: '无法加载路线。', destinationRequired: '需要目的地', map: '路线地图', airport: '仁川机场 T2', startBy: '乘坐{{mode}}出发', transfersFare: '换乘 {{transfers}} 次 · ₩{{fare}}', minutes: '{{count}}分钟', started: '导航已开始', start: '开始导航', train: '列车', bus: '巴士', taxi: '出租车' },
    exit: { title: '机场出口预计时间', subtitle: '{{airport}} {{terminal}} · {{flight}}航班', genericSubtitle: '预计到达机场出口的时间', airport: '机场', terminal: '航站楼', flight: '航班号', placeholder: '例如：KE082', estimate: '查看预计时间', calculating: '正在计算...', unavailable: '当前无法提供预计时间。', another: '查询其他航班', minutesLabel: '预计到出口', alertSet: '已设置提醒', notify: '出口前10分钟提醒', immigration: '入境审查', baggage: '领取行李', customs: '海关及出口', belt: '{{number}}号行李转盘', stageMinutes: '约 {{count}} 分钟' },
    smart: { title: 'SmartPass', subtitle: '一次连接身份，即可在需要的地方便捷使用。', loading: '正在检查准备状态...', error: '无法加载 SmartPass 状态。', status: '状态', readyCount: '已完成 {{ready}}/{{total}}', completed: '已完成', action: '需要操作', link: '连接', confirm: '确认', finish: '完成设置', passport: '护照验证', face: '人脸确认', airline: '合作航空公司连接' },
    wallet: { title: '支付', subtitle: '查看目的地的支付信息。', loading: '正在加载支付指南...', error: '无法加载支付指南。', foreignCards: '海外卡：{{status}}', acceptance: { COMMON: '普遍接受', LIMITED: '部分接受', RARE: '很少接受' }, transit: '{{country}} · {{name}}交通卡', tips: '实用提示', smallCash: '小型商户可能需要现金。', cardsAccepted: '大多数场所接受银行卡。', cashTopup: '建议使用现金充值{{name}}。', cardTopup: '{{name}}支持银行卡充值。', noCards: '没有已保存的银行卡', providerRequired: '连接支付服务商后才能安全保存令牌化银行卡。' },
    integration: { public: '公共数据', partnership: '需要合作伙伴连接', contract: '需要服务商合同', mock: '场景估算', unconfirmed: '尚未确认集成' },
    status: { DRAFT: '草稿', UPCOMING: '即将开始', ACTIVE: '进行中', COMPLETED: '已完成', CANCELLED: '已取消' },
  } },
  ja: { translation: {
    common: { back: '戻る', notifications: '通知', loading: '読み込み中...', traveler: '旅行者', trips: '旅行', points: 'ポイント', coupons: 'クーポン', payments: '決済', logout: 'ログアウト', select: '選択' },
    nav: { label: 'メインナビゲーション', home: 'ホーム', trips: '旅行', wallet: '決済', profile: 'プロフィール' },
    welcome: { eyebrow: '韓国へようこそ', headline: '韓国旅行を、もっとシンプルに。', description: '交通、決済、手荷物、リワードを、あなたの言語でひとつに。', smartArrival: 'スマート入国', ready: '到着時からすぐに利用', guest: 'ゲストとして続ける', creating: 'セッション作成中...', passport: 'Passport ID は準備中', google: 'Google は準備中', partnerTitle: 'パートナー接続が必要です', oauthTitle: 'OAuth クライアントが未設定です', error: 'サービスに接続できません。もう一度お試しください。', language: '言語' },
    traveler: { title: '旅行者タイプを選択', subtitle: '表示内容を最適化します。後から変更できます。', saveError: '旅行者タイプを保存できませんでした。', saving: '保存中...', continue: '続ける', domestic: '韓国国内旅行者', domesticDesc: '韓国内を旅行します', outbound: '韓国からの海外旅行者', outboundDesc: '韓国から海外へ出発します', inbound: '韓国訪問旅行者', inboundDesc: '韓国を訪れる外国人旅行者です', resident: '在韓外国人', residentDesc: '韓国に長期滞在しています' },
    setup: { title: '旅行を計画しましょう', subtitle: 'いくつか入力するだけでダッシュボードを準備します。', destination: '目的地', city: '都市', country: '国', cityPlaceholder: '例：ソウル', countryPlaceholder: '例：韓国', dates: '日程', arrive: '到着', depart: '出発', purpose: '目的', tourism: '観光', business: '出張', family: '家族訪問', travelers: '旅行人数', groupSize: '人数', remove: '人数を減らす', add: '人数を増やす', invalid: '目的地と正しい日程を入力してください。', createError: '旅行を作成できませんでした。日付を確認して再試行してください。', creating: '作成中...', create: '旅行を作成' },
    home: { welcome: 'おかえりなさい', currentTrip: '現在の旅行', noTrip: '旅行はまだありません', createFirst: '最初の旅行を作成', exitEta: '空港出口までの予想時間', check: '確認', scenarioEstimate: '移動シナリオによる予測', smartPass: 'SmartPass', readiness: '準備状況を確認', readyCount: '{{ready}}/{{total}} 準備完了', airportRoute: '空港ルート', toDestination: '{{destination}}まで', createTripFirst: '先に旅行を作成してください', myFlight: 'マイフライト', airlineRequired: '航空会社との接続が必要', payments: '決済', paymentGuide: '韓国の決済ガイド', help: '多言語ヘルプカード', helpDesc: '助けが必要なときに見せてください', today: '今日の旅程', viewAll: 'すべて表示', noItinerary: '旅程はまだ登録されていません。', travelers: '{{count}}名' },
    trips: { title: 'マイトリップ', subtitle: '予約と予定をひとつのタイムラインで確認できます。', loading: '旅行を読み込み中...', error: '旅行を読み込めませんでした。', travelers: '{{count}}名', create: '旅行を作成' },
    profile: { title: 'プロフィール', loading: 'プロフィール読み込み中...', payments: '決済', logout: 'ログアウト', domestic: '韓国国内旅行者', outbound: '韓国からの海外旅行者', inbound: '韓国訪問旅行者', resident: '在韓外国人' },
    flight: { title: 'マイフライト', subtitle: 'フライト日程と搭乗情報', empty: '接続済みのフライトがありません', emptyDesc: '航空会社または予約サービスを接続するとフライト情報が表示されます。' },
    route: { title: '現在の最適ルート', subtitle: '仁川空港 T2 から{{destination}}まで', noTrip: 'ルート比較には旅行を作成してください', loading: 'ルートを比較中...', error: 'ルートを読み込めませんでした。', destinationRequired: '目的地が必要です', map: 'ルートマップ', airport: '仁川空港 T2', startBy: '{{mode}}で出発', transfersFare: '乗換 {{transfers}}回 · ₩{{fare}}', minutes: '{{count}}分', started: 'ナビを開始しました', start: 'ナビを開始', train: '列車', bus: 'バス', taxi: 'タクシー' },
    exit: { title: '空港出口予想時間', subtitle: '{{airport}} {{terminal}} · {{flight}}便', genericSubtitle: '空港出口までの予想時間', airport: '空港', terminal: 'ターミナル', flight: '便名', placeholder: '例：KE082', estimate: '予想時間を確認', calculating: '計算中...', unavailable: '現在、予想時間を確認できません。', another: '別の便を確認', minutesLabel: '出口までの予想', alertSet: '通知を設定しました', notify: '出口10分前に通知', immigration: '入国審査', baggage: '手荷物受取', customs: '税関・出口', belt: '手荷物レーン{{number}}', stageMinutes: '約{{count}}分' },
    smart: { title: 'SmartPass', subtitle: '一度本人確認を連携すれば、必要な場所で簡単に使えます。', loading: '準備状況を確認中...', error: 'SmartPass の状態を読み込めませんでした。', status: '状態', readyCount: '{{ready}}/{{total}} 準備完了', completed: '完了', action: '対応が必要', link: '連携', confirm: '確認', finish: '設定完了', passport: 'パスポート確認', face: '顔認証', airline: '提携航空会社連携' },
    wallet: { title: '決済', subtitle: '旅行先で必要な決済情報を確認できます。', loading: '決済ガイド読み込み中...', error: '決済ガイドを読み込めません。', foreignCards: '海外カード：{{status}}', acceptance: { COMMON: '多くの場所で利用可能', LIMITED: '一部で利用可能', RARE: 'ほぼ利用不可' }, transit: '{{country}} · {{name}}交通カード', tips: '知っておくと便利', smallCash: '小規模店舗では現金が必要な場合があります。', cardsAccepted: '多くの店舗でカードを利用できます。', cashTopup: '{{name}}のチャージには現金がおすすめです。', cardTopup: '{{name}}はカードでチャージできます。', noCards: '保存済みカードなし', providerRequired: '決済サービス接続後にトークン化されたカードを安全に保存できます。' },
    integration: { public: '公開データ', partnership: 'パートナー接続が必要', contract: '事業者契約が必要', mock: 'シナリオ予測', unconfirmed: '連携未確認' },
    status: { DRAFT: '下書き', UPCOMING: '予定', ACTIVE: '旅行中', COMPLETED: '完了', CANCELLED: 'キャンセル' },
  } },
} as const;

const storedLanguage = window.localStorage.getItem('wayo-language');
const initialLanguage = supportedLanguages.some(({ value }) => value === storedLanguage) ? storedLanguage! : 'ko';

void i18n.use(initReactI18next).init({
  resources,
  lng: initialLanguage,
  fallbackLng: 'ko',
  interpolation: { escapeValue: false },
});

i18n.on('languageChanged', (language) => {
  window.localStorage.setItem('wayo-language', language);
  document.documentElement.lang = language;
});
document.documentElement.lang = initialLanguage;

export function languageLocale(language = i18n.resolvedLanguage) {
  return ({ ko: 'ko-KR', en: 'en-US', zh: 'zh-CN', ja: 'ja-JP' } as const)[language as 'ko' | 'en' | 'zh' | 'ja'] ?? 'ko-KR';
}

export default i18n;
