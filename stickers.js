// 남아(동글동글 자동차 100종) & 여아(티니핑 100종) 프로시저럴 SVG 스티커 생성기

const CAR_MODELS = [
  { key: 'racing', label: '레이싱카' },
  { key: 'police', label: '경찰차' },
  { key: 'fire', label: '소방차' },
  { key: 'excavator', label: '포클레인' },
  { key: 'dump', label: '덤프트럭' },
  { key: 'bus', label: '스쿨버스' },
  { key: 'monster', label: '몬스터트럭' },
  { key: 'ambulance', label: '구급차' },
  { key: 'bulldozer', label: '불도저' },
  { key: 'rocketcar', label: '로켓카' }
];

const CAR_THEMES = [
  { key: 'flame', prefix: '불꽃', bg: '#fee2e2', ring: '#f87171', main: '#ef4444', dark: '#b91c1c', accent: '#fde047', sub: '#fb923c', deco: 'speed' },
  { key: 'sky', prefix: '하늘', bg: '#dbeafe', ring: '#60a5fa', main: '#3b82f6', dark: '#1d4ed8', accent: '#fef08a', sub: '#38bdf8', deco: 'star' },
  { key: 'sunny', prefix: '햇살', bg: '#fef9c3', ring: '#facc15', main: '#facc15', dark: '#ca8a04', accent: '#f97316', sub: '#fde047', deco: 'crown' },
  { key: 'mint', prefix: '민트', bg: '#dcfce7', ring: '#4ade80', main: '#22c55e', dark: '#15803d', accent: '#fef08a', sub: '#34d399', deco: 'bolt' },
  { key: 'galaxy', prefix: '우주', bg: '#ede9fe', ring: '#a78bfa', main: '#8b5cf6', dark: '#6d28d9', accent: '#38bdf8', sub: '#c084fc', deco: 'planet' },
  { key: 'orange', prefix: '번개', bg: '#ffedd5', ring: '#fb923c', main: '#f97316', dark: '#c2410c', accent: '#fef08a', sub: '#fdba74', deco: 'bolt' },
  { key: 'aqua', prefix: '바다', bg: '#cffafe', ring: '#22d3ee', main: '#06b6d4', dark: '#0e7490', accent: '#fde047', sub: '#67e8f9', deco: 'bubble' },
  { key: 'berry', prefix: '터보', bg: '#fce7f3', ring: '#f472b6', main: '#ec4899', dark: '#be185d', accent: '#fef08a', sub: '#f9a8d4', deco: 'heart' },
  { key: 'cyber', prefix: '실버', bg: '#f1f5f9', ring: '#94a3b8', main: '#64748b', dark: '#334155', accent: '#38bdf8', sub: '#cbd5e1', deco: 'star' },
  { key: 'gold', prefix: '황금', bg: '#fef3c7', ring: '#f59e0b', main: '#f59e0b', dark: '#b45309', accent: '#fef08a', sub: '#fbbf24', deco: 'crown' }
];

function renderCarDeco(deco, accent, dark) {
  switch (deco) {
    case 'crown':
      return `<path d="M46 34 C45 27 48 20 51 21 L55 27 L60 17 L65 27 L69 21 C72 20 75 27 74 34 Z" fill="#facc15" stroke="#b45309" stroke-width="2" stroke-linejoin="round"/>`;
    case 'speed':
      return `<line x1="15" y1="43" x2="29" y2="43" stroke="#fb923c" stroke-width="4" stroke-linecap="round"/>
              <line x1="12" y1="51" x2="24" y2="51" stroke="#facc15" stroke-width="4" stroke-linecap="round"/>`;
    case 'bolt':
      return `<polygon points="94,20 86,31 92,31 89,40 99,28 93,28" fill="#facc15" stroke="#d97706" stroke-width="1.2"/>`;
    case 'planet':
      return `<circle cx="92" cy="28" r="6" fill="#38bdf8"/>
              <ellipse cx="92" cy="28" rx="11" ry="3.2" transform="rotate(-20 92 28)" fill="none" stroke="#fde047" stroke-width="2.2"/>`;
    case 'bubble':
      return `<circle cx="26" cy="30" r="5" fill="#ffffff" opacity="0.8"/>
              <circle cx="92" cy="28" r="6" fill="#ffffff" opacity="0.8"/>
              <circle cx="84" cy="20" r="3" fill="${accent}"/>`;
    case 'heart':
      return `<path d="M92 34 C86 29 85 24 88 22 C90 21 92 23 92 24 C92 23 94 21 96 22 C99 24 98 29 92 34 Z" fill="#f43f5e"/>`;
    default:
      return `<path d="M92 20 L94 25 L99.5 25.5 L95.5 29 L96.5 34.5 L92 31.5 L87.5 34.5 L88.5 29 L84.5 25.5 L90 25 Z" fill="#facc15"/>
              <circle cx="26" cy="28" r="3.5" fill="${dark}" opacity="0.35"/>`;
  }
}

function buildCarSvg(id, modelKey, theme) {
  const gradId = `cg-${id}`;
  const { bg, ring, main, dark, accent, sub, deco } = theme;
  const decoSvg = renderCarDeco(deco, accent, dark);

  let bodySvg = '';
  const wheelsStd = `
    <circle cx="38" cy="82" r="12" fill="#1e293b"/>
    <circle cx="38" cy="82" r="5.5" fill="#f1f5f9"/>
    <circle cx="38" cy="82" r="2.4" fill="${main}"/>
    <circle cx="82" cy="82" r="12" fill="#1e293b"/>
    <circle cx="82" cy="82" r="5.5" fill="#f1f5f9"/>
    <circle cx="82" cy="82" r="2.4" fill="${main}"/>`;

  switch (modelKey) {
    case 'racing':
      bodySvg = `
        <path d="M22 59 Q22 46 31 47 Q35 48 33 58 Z" fill="${dark}"/>
        <path d="M21 76 C18 60 28 54 40 53 C46 37 74 37 82 53 C95 54 102 62 99 76 C98 81 93 83 87 83 L33 83 C26 83 22 80 21 76 Z" fill="url(#${gradId})" stroke="${dark}" stroke-width="3" stroke-linejoin="round"/>
        <path d="M46 53 C50 42 70 42 76 53 C76 55 74 56 71 56 L50 56 C47 56 45 55 46 53 Z" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>
        <circle cx="56" cy="50" r="2.5" fill="#1e293b"/><circle cx="66" cy="50" r="2.5" fill="#1e293b"/>
        <circle cx="55.2" cy="49.2" r="0.9" fill="#fff"/><circle cx="65.2" cy="49.2" r="0.9" fill="#fff"/>
        <rect x="24" y="65" width="72" height="6.5" rx="3.2" fill="${accent}"/>
        <circle cx="93" cy="64" r="4" fill="#fef08a"/>
        ${wheelsStd}`;
      break;

    case 'police':
      bodySvg = `
        <path d="M51 40 C51 32 60 32 60 40 Z" fill="#ef4444"/>
        <path d="M60 40 C60 32 69 32 69 40 Z" fill="#3b82f6"/>
        <path d="M22 76 C20 60 28 55 38 54 C44 38 76 38 82 54 C93 55 100 61 98 76 C97 81 92 83 86 83 L34 83 C27 83 23 80 22 76 Z" fill="#ffffff" stroke="${dark}" stroke-width="3" stroke-linejoin="round"/>
        <path d="M23 66 L97 66 C98 74 96 81 86 82 L34 82 C25 81 22 74 23 66 Z" fill="url(#${gradId})"/>
        <path d="M44 54 C48 43 72 43 76 54 C76 56 74 57 71 57 L49 57 C46 57 44 56 44 54 Z" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>
        <circle cx="55" cy="51" r="2.5" fill="#1e293b"/><circle cx="65" cy="51" r="2.5" fill="#1e293b"/>
        <circle cx="54.2" cy="50.2" r="0.9" fill="#fff"/><circle cx="64.2" cy="50.2" r="0.9" fill="#fff"/>
        <path d="M60 67 L62 71 L66.5 71.5 L63 74.5 L64 79 L60 76.5 L56 79 L57 74.5 L53.5 71.5 L58 71 Z" fill="${accent}"/>
        ${wheelsStd}`;
      break;

    case 'fire':
      bodySvg = `
        <path d="M72 42 C72 33 84 33 84 42 Z" fill="${accent}" stroke="${dark}" stroke-width="2"/>
        <g transform="rotate(-11 46 41)">
          <rect x="22" y="34" width="50" height="10" rx="5" fill="#f1f5f9" stroke="#64748b" stroke-width="2.2"/>
          <line x1="33" y1="35" x2="33" y2="43" stroke="#64748b" stroke-width="2"/>
          <line x1="45" y1="35" x2="45" y2="43" stroke="#64748b" stroke-width="2"/>
          <line x1="57" y1="35" x2="57" y2="43" stroke="#64748b" stroke-width="2"/>
        </g>
        <path d="M22 56 C22 47 28 45 36 45 L66 45 C68 41 72 40 78 40 C88 40 97 48 98 62 L98 74 C98 80 93 83 87 83 L32 83 C25 83 22 79 22 73 Z" fill="url(#${gradId})" stroke="${dark}" stroke-width="3" stroke-linejoin="round"/>
        <path d="M72 46 L84 46 C90 46 93 52 93 58 L72 58 C70 58 69 56 69 54 L69 49 C69 47 70 46 72 46 Z" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>
        <circle cx="81" cy="52" r="2.4" fill="#1e293b"/><circle cx="80.2" cy="51.2" r="0.9" fill="#fff"/>
        <rect x="26" y="64" width="68" height="6" rx="3" fill="#ffffff"/>
        <rect x="30" y="51" width="32" height="9" rx="4.5" fill="${accent}" opacity="0.85"/>
        ${wheelsStd}`;
      break;

    case 'excavator':
      bodySvg = `
        <path d="M58 58 Q70 28 84 36 Q92 40 94 52" fill="none" stroke="${dark}" stroke-width="10" stroke-linecap="round"/>
        <path d="M58 58 Q70 28 84 36 Q92 40 94 52" fill="none" stroke="${accent}" stroke-width="4" stroke-linecap="round"/>
        <path d="M88 49 C99 49 104 59 98 67 C92 71 84 66 85 57 C85 52 86 49 88 49 Z" fill="#475569" stroke="#1e293b" stroke-width="2.5"/>
        <rect x="24" y="40" width="40" height="33" rx="14" fill="url(#${gradId})" stroke="${dark}" stroke-width="3"/>
        <rect x="33" y="46" width="24" height="16" rx="7" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>
        <circle cx="46" cy="54" r="2.5" fill="#1e293b"/><circle cx="45.2" cy="53.2" r="0.9" fill="#fff"/>
        <rect x="21" y="65" width="48" height="11" rx="5.5" fill="${sub}" stroke="${dark}" stroke-width="2.5"/>
        <rect x="19" y="74" width="54" height="18" rx="9" fill="#1e293b"/>
        <circle cx="30" cy="83" r="5" fill="#cbd5e1"/><circle cx="46" cy="83" r="5" fill="#cbd5e1"/><circle cx="62" cy="83" r="5" fill="#cbd5e1"/>`;
      break;

    case 'dump':
      bodySvg = `
        <path d="M19 48 C19 43 23 41 28 41 L61 41 C66 41 68 45 67 50 L64 68 C63 72 60 74 56 74 L28 74 C23 74 21 71 20 67 Z" fill="url(#${gradId})" stroke="${dark}" stroke-width="3" stroke-linejoin="round"/>
        <rect x="31" y="47" width="6" height="21" rx="3" fill="${accent}" opacity="0.8"/>
        <rect x="46" y="47" width="6" height="21" rx="3" fill="${accent}" opacity="0.8"/>
        <path d="M68 50 C68 45 72 43 78 43 L85 43 C93 43 99 51 99 63 L99 73 C99 78 95 81 90 81 L68 81 Z" fill="${sub}" stroke="${dark}" stroke-width="3" stroke-linejoin="round"/>
        <path d="M74 49 L84 49 C89 49 93 54 93 60 L74 60 C72 60 71 58 71 56 L71 52 C71 50 72 49 74 49 Z" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>
        <circle cx="83" cy="54.5" r="2.4" fill="#1e293b"/><circle cx="82.2" cy="53.7" r="0.9" fill="#fff"/>
        <rect x="21" y="72" width="78" height="9" rx="4.5" fill="#475569"/>
        ${wheelsStd}`;
      break;

    case 'bus':
      bodySvg = `
        <rect x="19" y="40" width="82" height="43" rx="18" fill="url(#${gradId})" stroke="${dark}" stroke-width="3"/>
        <rect x="28" y="48" width="16" height="15" rx="6" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>
        <rect x="49" y="48" width="16" height="15" rx="6" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>
        <rect x="70" y="48" width="22" height="15" rx="7" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>
        <circle cx="81" cy="55.5" r="2.5" fill="#1e293b"/><circle cx="80.2" cy="54.7" r="0.9" fill="#fff"/>
        <rect x="24" y="68" width="72" height="5" rx="2.5" fill="${accent}"/>
        <circle cx="95" cy="70" r="4" fill="#ffffff" stroke="${dark}" stroke-width="1.5"/>
        ${wheelsStd}`;
      break;

    case 'monster':
      bodySvg = `
        <path d="M24 66 C23 52 32 46 42 46 C48 34 72 34 78 46 C89 46 97 52 96 66 C95 71 91 73 85 73 L35 73 C28 73 25 71 24 66 Z" fill="url(#${gradId})" stroke="${dark}" stroke-width="3" stroke-linejoin="round"/>
        <path d="M46 47 C50 38 70 38 74 47 C74 49 72 50 69 50 L51 50 C48 50 46 49 46 47 Z" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>
        <circle cx="56" cy="44.5" r="2.4" fill="#1e293b"/><circle cx="65" cy="44.5" r="2.4" fill="#1e293b"/>
        <circle cx="55.2" cy="43.7" r="0.9" fill="#fff"/><circle cx="64.2" cy="43.7" r="0.9" fill="#fff"/>
        <rect x="30" y="57" width="60" height="6" rx="3" fill="${accent}"/>
        <!-- 초대형 통통 바퀴 -->
        <circle cx="36" cy="79" r="16" fill="#1e293b"/>
        <circle cx="36" cy="79" r="8" fill="${accent}"/>
        <circle cx="36" cy="79" r="3.5" fill="${dark}"/>
        <circle cx="84" cy="79" r="16" fill="#1e293b"/>
        <circle cx="84" cy="79" r="8" fill="${accent}"/>
        <circle cx="84" cy="79" r="3.5" fill="${dark}"/>`;
      break;

    case 'ambulance':
      bodySvg = `
        <path d="M54 42 C54 33 66 33 66 42 Z" fill="#ef4444" stroke="#b91c1c" stroke-width="2"/>
        <path d="M21 56 C21 44 28 41 38 41 L72 41 C84 41 96 49 98 64 L98 74 C98 80 93 83 87 83 L32 83 C25 83 21 79 21 73 Z" fill="#ffffff" stroke="${dark}" stroke-width="3" stroke-linejoin="round"/>
        <path d="M72 46 L84 46 C90 46 93 52 93 59 L72 59 C70 59 69 57 69 55 L69 49 C69 47 70 46 72 46 Z" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>
        <circle cx="81" cy="52.5" r="2.4" fill="#1e293b"/><circle cx="80.2" cy="51.7" r="0.9" fill="#fff"/>
        <rect x="24" y="68" width="72" height="6" rx="3" fill="url(#${gradId})"/>
        <!-- 동글 구급 십자 -->
        <rect x="43" y="47" width="6" height="18" rx="3" fill="#ef4444"/>
        <rect x="37" y="53" width="18" height="6" rx="3" fill="#ef4444"/>
        ${wheelsStd}`;
      break;

    case 'bulldozer':
      bodySvg = `
        <!-- 앞쪽 둥근 삽날 -->
        <path d="M84 52 C96 52 102 64 98 78 C96 82 91 83 86 81 L86 58 Z" fill="#64748b" stroke="#1e293b" stroke-width="2.5" stroke-linejoin="round"/>
        <line x1="72" y1="68" x2="88" y2="68" stroke="#475569" stroke-width="6" stroke-linecap="round"/>
        <!-- 동글 본체 -->
        <rect x="26" y="41" width="38" height="30" rx="13" fill="url(#${gradId})" stroke="${dark}" stroke-width="3"/>
        <rect x="35" y="47" width="22" height="15" rx="6" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>
        <circle cx="47" cy="54.5" r="2.4" fill="#1e293b"/><circle cx="46.2" cy="53.7" r="0.9" fill="#fff"/>
        <rect x="22" y="61" width="56" height="15" rx="7" fill="${sub}" stroke="${dark}" stroke-width="2.5"/>
        <!-- 무한궤도 -->
        <rect x="20" y="74" width="58" height="18" rx="9" fill="#1e293b"/>
        <circle cx="31" cy="83" r="5" fill="${accent}"/><circle cx="49" cy="83" r="5" fill="${accent}"/><circle cx="67" cy="83" r="5" fill="${accent}"/>`;
      break;

    case 'rocketcar':
    default:
      bodySvg = `
        <!-- 로켓 불꽃 -->
        <path d="M24 62 Q8 68 24 74 Q18 68 24 62 Z" fill="#f97316"/>
        <path d="M24 65 Q14 68 24 71 Z" fill="#fef08a"/>
        <!-- 로켓 날개 -->
        <path d="M26 58 Q30 42 42 48 L36 58 Z" fill="${accent}" stroke="${dark}" stroke-width="2"/>
        <!-- 유선형 우주카 -->
        <path d="M24 74 C22 57 34 50 56 50 C78 50 98 58 100 72 C100 79 94 82 86 82 L34 82 C27 82 24 79 24 74 Z" fill="url(#${gradId})" stroke="${dark}" stroke-width="3"/>
        <!-- 돔 창문 -->
        <path d="M46 54 C50 40 72 40 78 54 Z" fill="#bae6fd" stroke="#0284c7" stroke-width="2.5"/>
        <circle cx="57" cy="49" r="2.5" fill="#1e293b"/><circle cx="67" cy="49" r="2.5" fill="#1e293b"/>
        <circle cx="56.2" cy="48.2" r="0.9" fill="#fff"/><circle cx="66.2" cy="48.2" r="0.9" fill="#fff"/>
        <rect x="34" y="64" width="54" height="6" rx="3" fill="${accent}"/>
        ${wheelsStd}`;
      break;
  }

  return `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${sub}"/>
        <stop offset="55%" stop-color="${main}"/>
        <stop offset="100%" stop-color="${dark}"/>
      </linearGradient>
    </defs>
    <circle cx="60" cy="60" r="54" fill="${bg}" stroke="${ring}" stroke-width="4"/>
    ${decoSvg}
    ${bodySvg}
  </svg>`;
}

// ======================================================
// 여아: 티니핑 100종 생성기 (10 헤어/실루엣 x 10 테마/머리장식)
// ======================================================

const TEENIEPING_NAMES = [
  '하츄핑', '바로핑', '아자핑', '차차핑', '라라핑', '해핑', '샤샤핑', '포실핑', '말랑핑', '달콤핑',
  '반짝핑', '별빛핑', '무지개핑', '나비핑', '보석핑', '요정핑', '천사핑', '사탕핑', '리본핑', '행복핑',
  '방긋핑', '상큼핑', '초롱핑', '몽글핑', '솜사탕핑', '딸기핑', '복숭아핑', '체리핑', '레몬핑', '민트핑',
  '라벤더핑', '바닐라핑', '푸딩핑', '마카롱핑', '쿠키핑', '케이크핑', '젤리핑', '도넛핑', '꿀벌핑', '꽃잎핑',
  '장미핑', '튤립핑', '데이지핑', '클로버핑', '햇살핑', '구름핑', '달빛핑', '오로라핑', '은하핑', '유성핑',
  '티아라핑', '프린세스핑', '로열핑', '매직핑', '하트핑', '러블리핑', '큐티핑', '스위트핑', '드림핑', '미소핑',
  '노래핑', '멜로디핑', '리듬핑', '댄스핑', '발레핑', '바이올린핑', '하프핑', '종소리핑', '반디핑', '이슬핑',
  '진주핑', '루비핑', '사파이어핑', '에메랄드핑', '다이아핑', '크리스탈핑', '실키핑', '벨벳핑', '레이스핑', '프릴핑',
  '코랄핑', '피치핑', '베리핑', '멜론핑', '망고핑', '블루베리핑', '포도핑', '자두핑', '사과핑', '오렌지핑',
  '소원핑', '기적핑', '행운핑', '용기핑', '지혜핑', '우정핑', '사랑핑', '희망핑', '축복핑', '스타핑'
];

const PING_PALETTES = [
  { bg: '#fce7f3', ring: '#f472b6', hair: '#f472b6', hairDark: '#db2777', eye: '#be185d', ribbon: '#ec4899', gem: '#fde047' },
  { bg: '#e0f2fe', ring: '#38bdf8', hair: '#38bdf8', hairDark: '#0284c7', eye: '#0369a1', ribbon: '#0ea5e9', gem: '#fef08a' },
  { bg: '#ffedd5', ring: '#fb923c', hair: '#fb923c', hairDark: '#ea580c', eye: '#c2410c', ribbon: '#facc15', gem: '#f97316' },
  { bg: '#dcfce7', ring: '#4ade80', hair: '#4ade80', hairDark: '#16a34a', eye: '#15803d', ribbon: '#f472b6', gem: '#fef08a' },
  { bg: '#f3e8ff', ring: '#a855f7', hair: '#c084fc', hairDark: '#7e22ce', eye: '#6b21a8', ribbon: '#ec4899', gem: '#fde047' },
  { bg: '#fef9c3', ring: '#facc15', hair: '#fde047', hairDark: '#ca8a04', eye: '#a16207', ribbon: '#f472b6', gem: '#38bdf8' },
  { bg: '#ffe4e6', ring: '#fb7185', hair: '#fb7185', hairDark: '#e11d48', eye: '#9f1239', ribbon: '#facc15', gem: '#ffffff' },
  { bg: '#ccfbf1', ring: '#2dd4bf', hair: '#2dd4bf', hairDark: '#0f766e', eye: '#115e59', ribbon: '#f472b6', gem: '#fef08a' },
  { bg: '#e0e7ff', ring: '#818cf8', hair: '#818cf8', hairDark: '#4338ca', eye: '#3730a3', ribbon: '#f472b6', gem: '#fde047' },
  { bg: '#fef3c7', ring: '#f59e0b', hair: '#ec4899', hairDark: '#be185d', eye: '#9d174d', ribbon: '#f59e0b', gem: '#fef08a' }
];

const PING_ACCESSORIES = ['heart', 'crown', 'star', 'flower', 'note', 'ribbon', 'butterfly', 'gem', 'moon', 'clover'];
const PING_HAIRS = ['twin', 'wave', 'bun', 'curly', 'long', 'fluffy', 'bob', 'wings', 'pony', 'royal'];

function renderPingHairBack(hairStyle, hair, hairDark) {
  switch (hairStyle) {
    case 'twin':
      return `<circle cx="26" cy="54" r="15" fill="${hair}" stroke="${hairDark}" stroke-width="2.4"/>
              <circle cx="94" cy="54" r="15" fill="${hair}" stroke="${hairDark}" stroke-width="2.4"/>
              <circle cx="24" cy="69" r="9.5" fill="${hair}" stroke="${hairDark}" stroke-width="2"/>
              <circle cx="96" cy="69" r="9.5" fill="${hair}" stroke="${hairDark}" stroke-width="2"/>`;
    case 'bun':
      return `<circle cx="32" cy="36" r="13" fill="${hair}" stroke="${hairDark}" stroke-width="2.4"/>
              <circle cx="88" cy="36" r="13" fill="${hair}" stroke="${hairDark}" stroke-width="2.4"/>`;
    case 'curly':
      return `<circle cx="28" cy="50" r="12" fill="${hair}" stroke="${hairDark}" stroke-width="2.2"/>
              <circle cx="92" cy="50" r="12" fill="${hair}" stroke="${hairDark}" stroke-width="2.2"/>
              <circle cx="28" cy="66" r="11" fill="${hair}" stroke="${hairDark}" stroke-width="2.2"/>
              <circle cx="92" cy="66" r="11" fill="${hair}" stroke="${hairDark}" stroke-width="2.2"/>`;
    case 'long':
      return `<rect x="28" y="42" width="64" height="46" rx="22" fill="${hair}" stroke="${hairDark}" stroke-width="2.5"/>`;
    case 'fluffy':
      return `<circle cx="28" cy="58" r="16" fill="${hair}" stroke="${hairDark}" stroke-width="2.4"/>
              <circle cx="92" cy="58" r="16" fill="${hair}" stroke="${hairDark}" stroke-width="2.4"/>`;
    case 'wings':
      return `<path d="M30 62 Q10 42 18 68 Q12 84 36 78 Z" fill="#ffffff" stroke="${hair}" stroke-width="2.4"/>
              <path d="M90 62 Q110 42 102 68 Q108 84 84 78 Z" fill="#ffffff" stroke="${hair}" stroke-width="2.4"/>
              <circle cx="30" cy="56" r="13" fill="${hair}" stroke="${hairDark}" stroke-width="2.4"/>
              <circle cx="90" cy="56" r="13" fill="${hair}" stroke="${hairDark}" stroke-width="2.4"/>`;
    case 'pony':
      return `<path d="M23 52 Q28 30 44 40 L34 68 Z" fill="${hair}" stroke="${hairDark}" stroke-width="2.4"/>
              <path d="M97 52 Q92 30 76 40 L86 68 Z" fill="${hair}" stroke="${hairDark}" stroke-width="2.4"/>`;
    case 'royal':
      return `<path d="M26 60 Q12 46 20 72 Q16 86 38 78 Z" fill="#fef08a" opacity="0.85" stroke="#f59e0b" stroke-width="2"/>
              <path d="M94 60 Q108 46 100 72 Q104 86 82 78 Z" fill="#fef08a" opacity="0.85" stroke="#f59e0b" stroke-width="2"/>
              <circle cx="28" cy="56" r="14" fill="${hair}" stroke="${hairDark}" stroke-width="2.4"/>
              <circle cx="92" cy="56" r="14" fill="${hair}" stroke="${hairDark}" stroke-width="2.4"/>`;
    case 'bob':
      return `<ellipse cx="60" cy="64" rx="34" ry="26" fill="${hair}" stroke="${hairDark}" stroke-width="2.5"/>`;
    case 'wave':
    default:
      return `<circle cx="30" cy="58" r="14" fill="${hair}" stroke="${hairDark}" stroke-width="2.4"/>
              <circle cx="90" cy="58" r="14" fill="${hair}" stroke="${hairDark}" stroke-width="2.4"/>`;
  }
}

function renderPingAccessory(acc, ribbon, gem) {
  switch (acc) {
    case 'heart':
      return `<path d="M60 34 C53 26 45 27 48 35 C50 40 60 44 60 44 C60 44 70 40 72 35 C75 27 67 26 60 34 Z" fill="${gem}" stroke="#d97706" stroke-width="1.8"/>`;
    case 'crown':
      return `<path d="M43 36 L47 20 L54 28 L60 15 L66 28 L73 20 L77 36 Z" fill="#fde047" stroke="#d97706" stroke-width="2" stroke-linejoin="round"/>
              <circle cx="60" cy="29" r="3.2" fill="${ribbon}"/>`;
    case 'star':
      return `<path d="M60 16 L63.5 24 L72 24.5 L65.5 30 L67.5 38 L60 33.5 L52.5 38 L54.5 30 L48 24.5 L56.5 24 Z" fill="#fde047" stroke="#eab308" stroke-width="1.8"/>`;
    case 'flower':
      return `<circle cx="60" cy="22" r="5" fill="${ribbon}"/><circle cx="53" cy="26" r="5" fill="${ribbon}"/><circle cx="67" cy="26" r="5" fill="${ribbon}"/>
              <circle cx="56" cy="32" r="4.8" fill="${ribbon}"/><circle cx="64" cy="32" r="4.8" fill="${ribbon}"/><circle cx="60" cy="27" r="4.2" fill="${gem}"/>`;
    case 'note':
      return `<circle cx="55" cy="31" r="4.5" fill="${ribbon}"/>
              <path d="M59 31 L59 18 L70 20 L70 28" fill="none" stroke="${ribbon}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
              <circle cx="66" cy="28" r="4.2" fill="${ribbon}"/>`;
    case 'ribbon':
      return `<path d="M60 28 L44 20 L46 34 Z" fill="${ribbon}" stroke="#ffffff" stroke-width="1.5"/>
              <path d="M60 28 L76 20 L74 34 Z" fill="${ribbon}" stroke="#ffffff" stroke-width="1.5"/>
              <circle cx="60" cy="28" r="4.8" fill="${gem}"/>`;
    case 'butterfly':
      return `<ellipse cx="52" cy="26" rx="8" ry="6" transform="rotate(-20 52 26)" fill="${ribbon}"/>
              <ellipse cx="68" cy="26" rx="8" ry="6" transform="rotate(20 68 26)" fill="${ribbon}"/>
              <rect x="58" y="22" width="4" height="12" rx="2" fill="${gem}"/>`;
    case 'gem':
      return `<polygon points="60,16 70,27 60,38 50,27" fill="${gem}" stroke="${ribbon}" stroke-width="2.2" stroke-linejoin="round"/>`;
    case 'moon':
      return `<path d="M65 18 A11 11 0 1 0 65 36 A8 8 0 1 1 65 18 Z" fill="#fde047" stroke="#d97706" stroke-width="1.6"/>`;
    case 'clover':
    default:
      return `<circle cx="55" cy="24" r="5" fill="#4ade80"/><circle cx="65" cy="24" r="5" fill="#4ade80"/>
              <circle cx="55" cy="32" r="5" fill="#4ade80"/><circle cx="65" cy="32" r="5" fill="#4ade80"/>
              <circle cx="60" cy="28" r="3.5" fill="${gem}"/>`;
  }
}

function renderPingEyes(exprIndex, eyeColor) {
  const mode = exprIndex % 4;
  if (mode === 1) {
    // 윙크!
    return `<ellipse cx="50" cy="65" rx="5.2" ry="6.8" fill="${eyeColor}"/>
            <circle cx="48.5" cy="62.5" r="2.3" fill="#ffffff"/>
            <path d="M64 65 Q70 59 76 65" stroke="${eyeColor}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  }
  if (mode === 2) {
    // 방긋 웃는 눈
    return `<path d="M44 65 Q50 58 56 65" stroke="${eyeColor}" stroke-width="3" fill="none" stroke-linecap="round"/>
            <path d="M64 65 Q70 58 76 65" stroke="${eyeColor}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  }
  // 큰 반짝이 눈 (기본 & 하이라이트)
  return `<ellipse cx="50" cy="65" rx="5.4" ry="7" fill="${eyeColor}"/>
          <ellipse cx="70" cy="65" rx="5.4" ry="7" fill="${eyeColor}"/>
          <circle cx="48.5" cy="62.5" r="2.4" fill="#ffffff"/>
          <circle cx="68.5" cy="62.5" r="2.4" fill="#ffffff"/>
          <circle cx="51.5" cy="68" r="1.2" fill="#fef08a"/>
          <circle cx="71.5" cy="68" r="1.2" fill="#fef08a"/>`;
}

function buildTeeniepingSvg(id, idx, hairStyle, acc, palette) {
  const gradId = `pg-${id}`;
  const { bg, ring, hair, hairDark, eye, ribbon, gem } = palette;
  const hairBack = renderPingHairBack(hairStyle, hair, hairDark);
  const accSvg = renderPingAccessory(acc, ribbon, gem);
  const eyesSvg = renderPingEyes(idx, eye);

  return `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="${gradId}" cx="50%" cy="40%" r="58%">
        <stop offset="0%" stop-color="#ffffff"/>
        <stop offset="100%" stop-color="${bg}"/>
      </radialGradient>
    </defs>
    <circle cx="60" cy="60" r="54" fill="url(#${gradId})" stroke="${ring}" stroke-width="4"/>
    ${hairBack}
    <!-- 머리 본체 -->
    <circle cx="60" cy="54" r="27" fill="${hair}" stroke="${hairDark}" stroke-width="2.4"/>
    ${accSvg}
    <!-- 동글동글 얼굴 -->
    <ellipse cx="60" cy="65" rx="23" ry="21" fill="#fff6f2" stroke="${hair}" stroke-width="2"/>
    <!-- 하트 앞머리 -->
    <path d="M37 56 Q49 45 60 54 Q71 45 83 56 Q78 40 60 40 Q42 40 37 56 Z" fill="${hair}"/>
    ${eyesSvg}
    <!-- 볼터치 & 미소 -->
    <ellipse cx="42" cy="72" rx="4.4" ry="2.5" fill="#fb7185" opacity="0.6"/>
    <ellipse cx="78" cy="72" rx="4.4" ry="2.5" fill="#fb7185" opacity="0.6"/>
    <path d="M55 75 Q60 80 65 75" stroke="${hairDark}" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <!-- 목 리본 -->
    <path d="M60 88 L48 95 L50 85 Z" fill="${ribbon}"/>
    <path d="M60 88 L72 95 L70 85 Z" fill="${ribbon}"/>
    <circle cx="60" cy="88" r="3.8" fill="${gem}"/>
    <!-- 반짝 하트 -->
    <path d="M93 24 C90 20 87 21 88 25 C89 28 93 30 93 30 C93 30 97 28 98 25 C99 21 96 20 93 24 Z" fill="${ribbon}" opacity="0.85"/>
  </svg>`;
}

function generateBoyStickers() {
  const list = [];
  let idx = 0;
  for (let m = 0; m < CAR_MODELS.length; m++) {
    for (let t = 0; t < CAR_THEMES.length; t++) {
      const model = CAR_MODELS[m];
      const theme = CAR_THEMES[t];
      const id = `car-${idx + 1}`;
      list.push({
        id,
        name: `${theme.prefix} ${model.label}`,
        color: theme.main,
        svg: buildCarSvg(id, model.key, theme)
      });
      idx++;
    }
  }
  return list;
}

function generateGirlStickers() {
  const list = [];
  for (let i = 0; i < 100; i++) {
    const hairStyle = PING_HAIRS[i % PING_HAIRS.length];
    const palette = PING_PALETTES[Math.floor(i / 10) % PING_PALETTES.length];
    const acc = PING_ACCESSORIES[(i + Math.floor(i / 10)) % PING_ACCESSORIES.length];
    const id = `ping-${i + 1}`;
    list.push({
      id,
      name: TEENIEPING_NAMES[i],
      color: palette.ring,
      svg: buildTeeniepingSvg(id, i, hairStyle, acc, palette)
    });
  }
  return list;
}

const STICKER_SETS = {
  boy: generateBoyStickers(),   // 100종 자동차 스티커
  girl: generateGirlStickers()  // 100종 티니핑 스티커
};

const QUICK_PRAISE_NOTES = {
  boy: [
    '동생과 싸우지 않았어요! 🤝',
    '가방 정리를 바로 했어요! 🎒',
    '엄마에게 바른 말을 사용했어요! 💬',
    '밥을 골고루 잘 먹었어요! 🍚',
    '장난감을 스스로 정리했어요! 🧸',
    '인사를 예쁘게 잘 했어요! 🙇',
    '양치질을 깨끗이 했어요! 🪥',
    '일찍 잠자리에 들었어요! 🌙'
  ],
  girl: [
    '오빠와 싸우지 않았어요! 🤝',
    '젓가락질을 잘했어요! 🥢',
    '가방 정리를 바로 했어요! 🎒',
    '엄마에게 바른 말을 사용했어요! 💬',
    '밥을 골고루 잘 먹었어요! 🍚',
    '장난감을 스스로 정리했어요! 🧸',
    '인사를 예쁘게 잘 했어요! 🙇',
    '양치질을 깨끗이 했어요! 🪥',
    '일찍 잠자리에 들었어요! 🌙'
  ]
};
