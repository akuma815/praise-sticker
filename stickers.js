// 남아용 / 여아용 7종 커스텀 SVG 스티커 및 칭찬 문구 프리셋

const STICKER_SETS = {
  boy: [
    {
      id: 'racing-car',
      name: '슈퍼 레이싱카',
      color: '#ef4444',
      svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <circle cx="60" cy="60" r="54" fill="#fee2e2" stroke="#f87171" stroke-width="4"/>
        <!-- 동글 속도선 -->
        <line x1="16" y1="45" x2="30" y2="45" stroke="#fb923c" stroke-width="4" stroke-linecap="round"/>
        <line x1="13" y1="53" x2="25" y2="53" stroke="#facc15" stroke-width="4" stroke-linecap="round"/>
        <!-- 동글 리어 스포일러 -->
        <path d="M22 59 Q22 46 31 47 Q35 48 33 58 Z" fill="#dc2626" stroke="#b91c1c" stroke-width="2" stroke-linejoin="round"/>
        <!-- 통통한 차체 -->
        <path d="M22 76 C19 60 28 54 40 53 C46 37 74 37 82 53 C95 54 102 62 99 76 C98 81 93 83 87 83 L33 83 C26 83 23 80 22 76 Z" fill="#ef4444" stroke="#b91c1c" stroke-width="3" stroke-linejoin="round"/>
        <!-- 둥근 창문 -->
        <path d="M46 53 C50 42 70 42 76 53 C76 55 74 56 72 56 L50 56 C47 56 45 55 46 53 Z" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>
        <!-- 귀여운 눈 & 반짝이 -->
        <circle cx="56" cy="50" r="2.6" fill="#1e293b"/>
        <circle cx="66" cy="50" r="2.6" fill="#1e293b"/>
        <circle cx="55.2" cy="49.2" r="1" fill="#ffffff"/>
        <circle cx="65.2" cy="49.2" r="1" fill="#ffffff"/>
        <!-- 둥근 레이싱 줄 -->
        <rect x="24" y="65" width="72" height="7" rx="3.5" fill="#fde047"/>
        <!-- 동글 헤드라이트 & 미소 -->
        <ellipse cx="93" cy="64" rx="4.5" ry="5" fill="#fef08a" stroke="#f59e0b" stroke-width="1.5"/>
        <path d="M84 74 Q89 77 94 73" stroke="#991b1b" stroke-width="2.2" fill="none" stroke-linecap="round"/>
        <!-- 통통 바퀴 -->
        <circle cx="38" cy="82" r="12.5" fill="#1e293b"/>
        <circle cx="38" cy="82" r="6" fill="#f1f5f9"/>
        <circle cx="38" cy="82" r="2.5" fill="#ef4444"/>
        <circle cx="82" cy="82" r="12.5" fill="#1e293b"/>
        <circle cx="82" cy="82" r="6" fill="#f1f5f9"/>
        <circle cx="82" cy="82" r="2.5" fill="#ef4444"/>
      </svg>`
    },
    {
      id: 'police-car',
      name: '출동 경찰차',
      color: '#2563eb',
      svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <circle cx="60" cy="60" r="54" fill="#dbeafe" stroke="#60a5fa" stroke-width="4"/>
        <!-- 경광등 반짝임 -->
        <line x1="60" y1="22" x2="60" y2="28" stroke="#facc15" stroke-width="3.5" stroke-linecap="round"/>
        <line x1="47" y1="26" x2="51" y2="30" stroke="#ef4444" stroke-width="3.5" stroke-linecap="round"/>
        <line x1="73" y1="26" x2="69" y2="30" stroke="#3b82f6" stroke-width="3.5" stroke-linecap="round"/>
        <!-- 동글 경광등 -->
        <path d="M51 40 C51 32 60 32 60 40 Z" fill="#ef4444"/>
        <path d="M60 40 C60 32 69 32 69 40 Z" fill="#3b82f6"/>
        <!-- 통통한 차체 -->
        <path d="M22 76 C20 60 28 55 38 54 C44 38 76 38 82 54 C93 55 100 61 98 76 C97 81 92 83 86 83 L34 83 C27 83 23 80 22 76 Z" fill="#ffffff" stroke="#1e40af" stroke-width="3" stroke-linejoin="round"/>
        <!-- 하단 파란 띠 -->
        <path d="M23 66 L97 66 C98 74 96 81 86 82 L34 82 C25 81 22 74 23 66 Z" fill="#3b82f6"/>
        <!-- 둥근 창문 & 귀여운 눈 -->
        <path d="M44 54 C48 43 72 43 76 54 C76 56 74 57 71 57 L49 57 C46 57 44 56 44 54 Z" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>
        <circle cx="55" cy="51" r="2.6" fill="#1e293b"/>
        <circle cx="65" cy="51" r="2.6" fill="#1e293b"/>
        <circle cx="54.2" cy="50.2" r="1" fill="#ffffff"/>
        <circle cx="64.2" cy="50.2" r="1" fill="#ffffff"/>
        <!-- 별 배지 -->
        <path d="M60 67 L62 71 L66.5 71.5 L63 74.5 L64 79 L60 76.5 L56 79 L57 74.5 L53.5 71.5 L58 71 Z" fill="#fde047"/>
        <!-- 통통 바퀴 -->
        <circle cx="38" cy="82" r="12.5" fill="#1e293b"/>
        <circle cx="38" cy="82" r="6" fill="#e2e8f0"/>
        <circle cx="38" cy="82" r="2.5" fill="#2563eb"/>
        <circle cx="82" cy="82" r="12.5" fill="#1e293b"/>
        <circle cx="82" cy="82" r="6" fill="#e2e8f0"/>
        <circle cx="82" cy="82" r="2.5" fill="#2563eb"/>
      </svg>`
    },
    {
      id: 'fire-truck',
      name: '삐뽀삐뽀 소방차',
      color: '#dc2626',
      svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <circle cx="60" cy="60" r="54" fill="#fee2e2" stroke="#f87171" stroke-width="4"/>
        <!-- 동글 경광등 -->
        <path d="M72 42 C72 33 84 33 84 42 Z" fill="#facc15" stroke="#dc2626" stroke-width="2"/>
        <!-- 둥근 사다리 -->
        <g transform="rotate(-12 46 41)">
          <rect x="22" y="34" width="50" height="10" rx="5" fill="#f1f5f9" stroke="#64748b" stroke-width="2.2"/>
          <line x1="33" y1="35" x2="33" y2="43" stroke="#64748b" stroke-width="2.2" stroke-linecap="round"/>
          <line x1="43" y1="35" x2="43" y2="43" stroke="#64748b" stroke-width="2.2" stroke-linecap="round"/>
          <line x1="53" y1="35" x2="53" y2="43" stroke="#64748b" stroke-width="2.2" stroke-linecap="round"/>
          <line x1="63" y1="35" x2="63" y2="43" stroke="#64748b" stroke-width="2.2" stroke-linecap="round"/>
        </g>
        <!-- 동글동글 소방차 본체 -->
        <path d="M22 56 C22 47 28 45 36 45 L66 45 C68 41 72 40 78 40 C88 40 97 48 98 62 L98 74 C98 80 93 83 87 83 L32 83 C25 83 22 79 22 73 Z" fill="#ef4444" stroke="#b91c1c" stroke-width="3" stroke-linejoin="round"/>
        <!-- 둥근 운전석 창문 & 눈 -->
        <path d="M72 46 L84 46 C90 46 93 52 93 58 L72 58 C70 58 69 56 69 54 L69 49 C69 47 70 46 72 46 Z" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>
        <circle cx="81" cy="52" r="2.5" fill="#1e293b"/>
        <circle cx="80.2" cy="51.2" r="1" fill="#ffffff"/>
        <!-- 흰색 둥근 줄 & 장비함 -->
        <rect x="26" y="64" width="68" height="6" rx="3" fill="#ffffff"/>
        <rect x="30" y="51" width="32" height="9" rx="4.5" fill="#fecaca"/>
        <!-- 통통 바퀴 -->
        <circle cx="38" cy="82" r="12.5" fill="#1e293b"/>
        <circle cx="38" cy="82" r="6" fill="#fde047"/>
        <circle cx="38" cy="82" r="2.5" fill="#ef4444"/>
        <circle cx="82" cy="82" r="12.5" fill="#1e293b"/>
        <circle cx="82" cy="82" r="6" fill="#fde047"/>
        <circle cx="82" cy="82" r="2.5" fill="#ef4444"/>
      </svg>`
    },
    {
      id: 'excavator',
      name: '힘센 포클레인',
      color: '#eab308',
      svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <circle cx="60" cy="60" r="54" fill="#fef9c3" stroke="#facc15" stroke-width="4"/>
        <!-- 부드러운 곡선 포클레인 팔 -->
        <path d="M58 58 Q70 28 84 36 Q92 40 94 52" fill="none" stroke="#f59e0b" stroke-width="10" stroke-linecap="round"/>
        <circle cx="75" cy="35" r="4" fill="#fef08a"/>
        <!-- 동글 버킷(삽) -->
        <path d="M88 49 C99 49 104 59 98 67 C92 71 84 66 85 57 C85 52 86 49 88 49 Z" fill="#475569" stroke="#1e293b" stroke-width="2.5"/>
        <!-- 동글동글 운전실 -->
        <rect x="24" y="40" width="40" height="33" rx="14" fill="#facc15" stroke="#ca8a04" stroke-width="3"/>
        <!-- 둥근 창문 & 귀여운 눈 -->
        <rect x="33" y="46" width="24" height="16" rx="7" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>
        <circle cx="46" cy="54" r="2.5" fill="#1e293b"/>
        <circle cx="45.2" cy="53.2" r="1" fill="#ffffff"/>
        <!-- 하부 몸통 -->
        <rect x="21" y="65" width="48" height="11" rx="5.5" fill="#eab308" stroke="#a16207" stroke-width="2.5"/>
        <!-- 통통 무한궤도 -->
        <rect x="19" y="74" width="54" height="18" rx="9" fill="#1e293b"/>
        <circle cx="30" cy="83" r="5" fill="#cbd5e1"/>
        <circle cx="46" cy="83" r="5" fill="#cbd5e1"/>
        <circle cx="62" cy="83" r="5" fill="#cbd5e1"/>
      </svg>`
    },
    {
      id: 'dump-truck',
      name: '부릉 덤프트럭',
      color: '#f97316',
      svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <circle cx="60" cy="60" r="54" fill="#ffedd5" stroke="#fb923c" stroke-width="4"/>
        <!-- 둥근 적재함(짐칸) -->
        <path d="M19 48 C19 43 23 41 28 41 L61 41 C66 41 68 45 67 50 L64 68 C63 72 60 74 56 74 L28 74 C23 74 21 71 20 67 Z" fill="#fb923c" stroke="#c2410c" stroke-width="3" stroke-linejoin="round"/>
        <rect x="31" y="47" width="6" height="21" rx="3" fill="#fed7aa"/>
        <rect x="46" y="47" width="6" height="21" rx="3" fill="#fed7aa"/>
        <!-- 동글 운전석 -->
        <path d="M68 50 C68 45 72 43 78 43 L85 43 C93 43 99 51 99 63 L99 73 C99 78 95 81 90 81 L68 81 Z" fill="#facc15" stroke="#ca8a04" stroke-width="3" stroke-linejoin="round"/>
        <!-- 둥근 창문 & 눈 -->
        <path d="M74 49 L84 49 C89 49 93 54 93 60 L74 60 C72 60 71 58 71 56 L71 52 C71 50 72 49 74 49 Z" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>
        <circle cx="83" cy="54.5" r="2.5" fill="#1e293b"/>
        <circle cx="82.2" cy="53.7" r="1" fill="#ffffff"/>
        <!-- 하단 범퍼 -->
        <rect x="21" y="72" width="78" height="9" rx="4.5" fill="#475569"/>
        <!-- 통통 바퀴 -->
        <circle cx="38" cy="82" r="12.5" fill="#1e293b"/>
        <circle cx="38" cy="82" r="6" fill="#fde047"/>
        <circle cx="38" cy="82" r="2.5" fill="#f97316"/>
        <circle cx="82" cy="82" r="12.5" fill="#1e293b"/>
        <circle cx="82" cy="82" r="6" fill="#fde047"/>
        <circle cx="82" cy="82" r="2.5" fill="#f97316"/>
      </svg>`
    },
    {
      id: 'school-bus',
      name: '노란 스쿨버스',
      color: '#f59e0b',
      svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <circle cx="60" cy="60" r="54" fill="#fef3c7" stroke="#fbbf24" stroke-width="4"/>
        <!-- 동글동글 통통한 버스 본체 -->
        <rect x="19" y="40" width="82" height="43" rx="18" fill="#facc15" stroke="#d97706" stroke-width="3"/>
        <!-- 둥근 창문 3개 -->
        <rect x="28" y="48" width="16" height="15" rx="6" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>
        <rect x="49" y="48" width="16" height="15" rx="6" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>
        <rect x="70" y="48" width="22" height="15" rx="7" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>
        <!-- 앞 창문 귀여운 눈 -->
        <circle cx="81" cy="55.5" r="2.6" fill="#1e293b"/>
        <circle cx="80.2" cy="54.7" r="1" fill="#ffffff"/>
        <!-- 둥근 주황 띠 -->
        <rect x="24" y="68" width="72" height="5" rx="2.5" fill="#f97316"/>
        <!-- 헤드라이트 & 볼터치 -->
        <circle cx="95" cy="70" r="4" fill="#ffffff" stroke="#d97706" stroke-width="1.5"/>
        <!-- 통통 바퀴 -->
        <circle cx="38" cy="83" r="12" fill="#1e293b"/>
        <circle cx="38" cy="83" r="5.5" fill="#f1f5f9"/>
        <circle cx="38" cy="83" r="2.4" fill="#f59e0b"/>
        <circle cx="82" cy="83" r="12" fill="#1e293b"/>
        <circle cx="82" cy="83" r="5.5" fill="#f1f5f9"/>
        <circle cx="82" cy="83" r="2.4" fill="#f59e0b"/>
        <!-- 지붕 반짝 별 -->
        <path d="M60 20 L62.5 26 L69 26.5 L64 30.5 L65.5 37 L60 33.5 L54.5 37 L56 30.5 L51 26.5 L57.5 26 Z" fill="#f97316"/>
      </svg>`
    },
    {
      id: 'golden-supercar',
      name: '황금 챔피언 슈퍼카',
      color: '#f59e0b',
      svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="goldCar" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#fef08a"/>
            <stop offset="50%" stop-color="#facc15"/>
            <stop offset="100%" stop-color="#f59e0b"/>
          </linearGradient>
        </defs>
        <circle cx="60" cy="60" r="54" fill="#fef3c7" stroke="#f59e0b" stroke-width="4.5"/>
        <!-- 동글 챔피언 왕관 -->
        <path d="M44 37 C43 30 46 22 49 23 L54 30 L60 19 L66 30 L71 23 C74 22 77 30 76 37 Z" fill="#facc15" stroke="#b45309" stroke-width="2.2" stroke-linejoin="round"/>
        <circle cx="60" cy="18" r="2.8" fill="#ef4444"/>
        <!-- 통통한 황금 슈퍼카 -->
        <path d="M20 77 C17 61 27 55 39 54 C46 39 74 39 83 54 C96 55 103 63 100 77 C99 82 94 84 87 84 L33 84 C25 84 21 81 20 77 Z" fill="url(#goldCar)" stroke="#b45309" stroke-width="3" stroke-linejoin="round"/>
        <!-- 둥근 창문 & 반짝 눈 -->
        <path d="M45 54 C50 44 70 44 76 54 C76 56 74 57 71 57 L49 57 C46 57 44 56 45 54 Z" fill="#7dd3fc" stroke="#0284c7" stroke-width="2"/>
        <circle cx="55" cy="51" r="2.6" fill="#1e293b"/>
        <circle cx="66" cy="51" r="2.6" fill="#1e293b"/>
        <circle cx="54.2" cy="50.2" r="1" fill="#ffffff"/>
        <circle cx="65.2" cy="50.2" r="1" fill="#ffffff"/>
        <!-- 중앙 별 엠블럼 -->
        <path d="M60 62 L62 66.5 L67 67 L63.5 70 L64.5 75 L60 72.5 L55.5 75 L56.5 70 L53 67 L58 66.5 Z" fill="#ffffff"/>
        <!-- 통통 바퀴 -->
        <circle cx="38" cy="83" r="12.5" fill="#1e293b"/>
        <circle cx="38" cy="83" r="6" fill="#fde047"/>
        <circle cx="38" cy="83" r="2.5" fill="#b45309"/>
        <circle cx="82" cy="83" r="12.5" fill="#1e293b"/>
        <circle cx="82" cy="83" r="6" fill="#fde047"/>
        <circle cx="82" cy="83" r="2.5" fill="#b45309"/>
        <!-- 반짝 별 -->
        <path d="M24 30 L26 35 L31 35.5 L27 39 L28 44 L24 41 L20 44 L21 39 L17 35.5 L22 35 Z" fill="#f59e0b"/>
        <path d="M95 32 L97 36 L101 36.5 L98 39 L99 43 L95 40.5 L91 43 L92 39 L89 36.5 L93 36 Z" fill="#f59e0b"/>
      </svg>`
    }
  ],

  girl: [
    {
      id: 'hachuping',
      name: '하츄핑',
      color: '#f472b6',
      svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="hachuBg" cx="50%" cy="40%" r="55%">
            <stop offset="0%" stop-color="#fff1f2"/>
            <stop offset="100%" stop-color="#fbcfe8"/>
          </radialGradient>
        </defs>
        <circle cx="60" cy="60" r="54" fill="url(#hachuBg)" stroke="#f472b6" stroke-width="4"/>
        <!-- 핑크 하트 트윈테일 -->
        <circle cx="26" cy="54" r="15" fill="#f472b6" stroke="#db2777" stroke-width="2.5"/>
        <circle cx="94" cy="54" r="15" fill="#f472b6" stroke="#db2777" stroke-width="2.5"/>
        <circle cx="24" cy="68" r="10" fill="#f9a8d4" stroke="#db2777" stroke-width="2"/>
        <circle cx="96" cy="68" r="10" fill="#f9a8d4" stroke="#db2777" stroke-width="2"/>
        <!-- 머리 윗부분 & 앞머리 -->
        <circle cx="60" cy="54" r="28" fill="#f472b6" stroke="#db2777" stroke-width="2.5"/>
        <!-- 하트 머리장식 -->
        <path d="M60 32 C54 25 46 26 48 33 C50 38 60 42 60 42 C60 42 70 38 72 33 C74 26 66 25 60 32 Z" fill="#fef08a" stroke="#eab308" stroke-width="2"/>
        <!-- 얼굴 -->
        <ellipse cx="60" cy="64" rx="24" ry="22" fill="#fff5f0" stroke="#f472b6" stroke-width="2"/>
        <!-- 앞머리 하트 곡선 -->
        <path d="M36 56 Q48 44 60 54 Q72 44 84 56 Q78 40 60 40 Q42 40 36 56 Z" fill="#f472b6"/>
        <!-- 큰 반짝이 눈 -->
        <ellipse cx="50" cy="65" rx="5.5" ry="7" fill="#be185d"/>
        <ellipse cx="70" cy="65" rx="5.5" ry="7" fill="#be185d"/>
        <circle cx="48.5" cy="62.5" r="2.4" fill="#ffffff"/>
        <circle cx="68.5" cy="62.5" r="2.4" fill="#ffffff"/>
        <circle cx="51.5" cy="68" r="1.2" fill="#fbcfe8"/>
        <circle cx="71.5" cy="68" r="1.2" fill="#fbcfe8"/>
        <!-- 볼터치 & 미소 -->
        <ellipse cx="42" cy="72" rx="4.5" ry="2.6" fill="#fb7185" opacity="0.65"/>
        <ellipse cx="78" cy="72" rx="4.5" ry="2.6" fill="#fb7185" opacity="0.65"/>
        <path d="M55 75 Q60 80 65 75" stroke="#db2777" stroke-width="2.6" fill="none" stroke-linecap="round"/>
        <!-- 목 리본 -->
        <path d="M60 88 L48 94 L50 84 Z" fill="#ec4899"/>
        <path d="M60 88 L72 94 L70 84 Z" fill="#ec4899"/>
        <circle cx="60" cy="88" r="4" fill="#fde047"/>
        <!-- 반짝 하트 -->
        <path d="M92 24 C89 20 86 21 87 25 C88 28 92 30 92 30 C92 30 96 28 97 25 C98 21 95 20 92 24 Z" fill="#ec4899"/>
      </svg>`
    },
    {
      id: 'baroping',
      name: '바로핑',
      color: '#38bdf8',
      svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <circle cx="60" cy="60" r="54" fill="#e0f2fe" stroke="#38bdf8" stroke-width="4"/>
        <!-- 하늘색 웨이브 헤어 -->
        <circle cx="30" cy="58" r="14" fill="#38bdf8" stroke="#0284c7" stroke-width="2.5"/>
        <circle cx="90" cy="58" r="14" fill="#38bdf8" stroke="#0284c7" stroke-width="2.5"/>
        <circle cx="60" cy="54" r="28" fill="#38bdf8" stroke="#0284c7" stroke-width="2.5"/>
        <!-- 작은 리본 왕관 -->
        <polygon points="46,32 52,20 60,28 68,20 74,32" fill="#fef08a" stroke="#eab308" stroke-width="2" stroke-linejoin="round"/>
        <!-- 얼굴 -->
        <ellipse cx="60" cy="65" rx="23" ry="21" fill="#fff7ed" stroke="#38bdf8" stroke-width="2"/>
        <path d="M37 56 Q52 46 60 53 Q68 46 83 56 Q78 40 60 40 Q42 40 37 56 Z" fill="#38bdf8"/>
        <!-- 눈 -->
        <ellipse cx="50" cy="65" rx="5.2" ry="6.8" fill="#0369a1"/>
        <ellipse cx="70" cy="65" rx="5.2" ry="6.8" fill="#0369a1"/>
        <circle cx="48.5" cy="62.5" r="2.3" fill="#ffffff"/>
        <circle cx="68.5" cy="62.5" r="2.3" fill="#ffffff"/>
        <!-- 볼터치 & 미소 -->
        <ellipse cx="42" cy="72" rx="4" ry="2.4" fill="#f472b6" opacity="0.55"/>
        <ellipse cx="78" cy="72" rx="4" ry="2.4" fill="#f472b6" opacity="0.55"/>
        <path d="M55 75 Q60 79 65 75" stroke="#0284c7" stroke-width="2.5" fill="none" stroke-linecap="round"/>
        <!-- 목 리본 -->
        <path d="M60 88 L49 95 L51 85 Z" fill="#0ea5e9"/>
        <path d="M60 88 L71 95 L69 85 Z" fill="#0ea5e9"/>
        <circle cx="60" cy="88" r="3.8" fill="#fef08a"/>
        <!-- 별 장식 -->
        <path d="M28 28 L30 33 L35 33.5 L31 37 L32 42 L28 39 L24 42 L25 37 L21 33.5 L26 33 Z" fill="#facc15"/>
      </svg>`
    },
    {
      id: 'azaping',
      name: '아자핑',
      color: '#fb923c',
      svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <circle cx="60" cy="60" r="54" fill="#ffedd5" stroke="#fb923c" stroke-width="4"/>
        <!-- 발랄한 오렌지 헤어 -->
        <path d="M24 52 Q28 32 44 40 L34 66 Z" fill="#fb923c" stroke="#ea580c" stroke-width="2.5"/>
        <path d="M96 52 Q92 32 76 40 L86 66 Z" fill="#fb923c" stroke="#ea580c" stroke-width="2.5"/>
        <circle cx="60" cy="54" r="28" fill="#fb923c" stroke="#ea580c" stroke-width="2.5"/>
        <!-- 별 머리장식 -->
        <path d="M60 16 L63.5 24 L72 24.5 L65.5 30 L67.5 38 L60 33.5 L52.5 38 L54.5 30 L48 24.5 L56.5 24 Z" fill="#fde047" stroke="#eab308" stroke-width="2"/>
        <!-- 얼굴 -->
        <ellipse cx="60" cy="65" rx="23" ry="21" fill="#fff7ed" stroke="#fb923c" stroke-width="2"/>
        <path d="M37 56 Q50 45 60 54 Q70 45 83 56 Q78 40 60 40 Q42 40 37 56 Z" fill="#fb923c"/>
        <!-- 반짝 눈 -->
        <ellipse cx="50" cy="65" rx="5.2" ry="6.8" fill="#c2410c"/>
        <ellipse cx="70" cy="65" rx="5.2" ry="6.8" fill="#c2410c"/>
        <circle cx="48.5" cy="62.5" r="2.4" fill="#ffffff"/>
        <circle cx="68.5" cy="62.5" r="2.4" fill="#ffffff"/>
        <!-- 활짝 웃는 입 -->
        <ellipse cx="42" cy="72" rx="4.2" ry="2.5" fill="#fb7185" opacity="0.6"/>
        <ellipse cx="78" cy="72" rx="4.2" ry="2.5" fill="#fb7185" opacity="0.6"/>
        <path d="M54 74 Q60 82 66 74 Z" fill="#f43f5e"/>
        <!-- 목 리본 -->
        <path d="M60 88 L49 95 L51 85 Z" fill="#facc15"/>
        <path d="M60 88 L71 95 L69 85 Z" fill="#facc15"/>
        <circle cx="60" cy="88" r="3.8" fill="#f97316"/>
      </svg>`
    },
    {
      id: 'chachaping',
      name: '차차핑',
      color: '#4ade80',
      svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <circle cx="60" cy="60" r="54" fill="#dcfce7" stroke="#4ade80" stroke-width="4"/>
        <!-- 상큼 민트/연두 헤어 -->
        <circle cx="29" cy="60" r="14" fill="#4ade80" stroke="#16a34a" stroke-width="2.5"/>
        <circle cx="91" cy="60" r="14" fill="#4ade80" stroke="#16a34a" stroke-width="2.5"/>
        <circle cx="60" cy="54" r="28" fill="#4ade80" stroke="#16a34a" stroke-width="2.5"/>
        <!-- 꽃 머리장식 -->
        <circle cx="60" cy="24" r="5.5" fill="#f472b6"/>
        <circle cx="53" cy="28" r="5.5" fill="#f472b6"/>
        <circle cx="67" cy="28" r="5.5" fill="#f472b6"/>
        <circle cx="56" cy="34" r="5" fill="#f472b6"/>
        <circle cx="64" cy="34" r="5" fill="#f472b6"/>
        <circle cx="60" cy="29" r="4.5" fill="#fef08a"/>
        <!-- 얼굴 -->
        <ellipse cx="60" cy="66" rx="23" ry="21" fill="#fff7ed" stroke="#4ade80" stroke-width="2"/>
        <path d="M37 57 Q49 46 60 54 Q71 46 83 57 Q78 41 60 41 Q42 41 37 57 Z" fill="#4ade80"/>
        <!-- 눈 -->
        <ellipse cx="50" cy="66" rx="5.2" ry="6.6" fill="#15803d"/>
        <ellipse cx="70" cy="66" rx="5.2" ry="6.6" fill="#15803d"/>
        <circle cx="48.5" cy="63.5" r="2.3" fill="#ffffff"/>
        <circle cx="68.5" cy="63.5" r="2.3" fill="#ffffff"/>
        <!-- 볼터치 & 미소 -->
        <ellipse cx="42" cy="73" rx="4.2" ry="2.4" fill="#fb7185" opacity="0.55"/>
        <ellipse cx="78" cy="73" rx="4.2" ry="2.4" fill="#fb7185" opacity="0.55"/>
        <path d="M55 76 Q60 80 65 76" stroke="#16a34a" stroke-width="2.5" fill="none" stroke-linecap="round"/>
        <!-- 목 리본 -->
        <path d="M60 89 L49 95 L51 86 Z" fill="#f472b6"/>
        <path d="M60 89 L71 95 L69 86 Z" fill="#f472b6"/>
        <circle cx="60" cy="89" r="3.8" fill="#fef08a"/>
      </svg>`
    },
    {
      id: 'lalaping',
      name: '라라핑',
      color: '#a855f7',
      svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <circle cx="60" cy="60" r="54" fill="#f3e8ff" stroke="#a855f7" stroke-width="4"/>
        <!-- 보라색 퐁실 트윈테일 -->
        <circle cx="27" cy="52" r="15" fill="#c084fc" stroke="#7e22ce" stroke-width="2.5"/>
        <circle cx="93" cy="52" r="15" fill="#c084fc" stroke="#7e22ce" stroke-width="2.5"/>
        <circle cx="60" cy="54" r="28" fill="#c084fc" stroke="#7e22ce" stroke-width="2.5"/>
        <!-- 음표 머리장식 -->
        <circle cx="56" cy="30" r="5" fill="#f472b6"/>
        <path d="M60 30 L60 17 L71 19 L71 27" fill="none" stroke="#db2777" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="67" cy="27" r="4.5" fill="#f472b6"/>
        <!-- 얼굴 -->
        <ellipse cx="60" cy="65" rx="23" ry="21" fill="#fff5f5" stroke="#a855f7" stroke-width="2"/>
        <path d="M37 56 Q49 45 60 54 Q71 45 83 56 Q78 40 60 40 Q42 40 37 56 Z" fill="#c084fc"/>
        <!-- 눈 (윙크!) -->
        <ellipse cx="50" cy="65" rx="5.2" ry="6.8" fill="#6b21a8"/>
        <circle cx="48.5" cy="62.5" r="2.3" fill="#ffffff"/>
        <path d="M64 65 Q70 59 76 65" stroke="#6b21a8" stroke-width="3" fill="none" stroke-linecap="round"/>
        <!-- 볼터치 & 미소 -->
        <ellipse cx="42" cy="72" rx="4.2" ry="2.5" fill="#f472b6" opacity="0.6"/>
        <ellipse cx="78" cy="72" rx="4.2" ry="2.5" fill="#f472b6" opacity="0.6"/>
        <path d="M55 75 Q60 80 65 75" stroke="#9333ea" stroke-width="2.5" fill="none" stroke-linecap="round"/>
        <!-- 목 리본 -->
        <path d="M60 88 L49 95 L51 85 Z" fill="#ec4899"/>
        <path d="M60 88 L71 95 L69 85 Z" fill="#ec4899"/>
        <circle cx="60" cy="88" r="3.8" fill="#fde047"/>
      </svg>`
    },
    {
      id: 'happing',
      name: '해핑',
      color: '#facc15',
      svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <circle cx="60" cy="60" r="54" fill="#fef9c3" stroke="#facc15" stroke-width="4"/>
        <!-- 화사한 노랑 트윈테일 -->
        <circle cx="26" cy="54" r="14" fill="#fde047" stroke="#ca8a04" stroke-width="2.5"/>
        <circle cx="94" cy="54" r="14" fill="#fde047" stroke="#ca8a04" stroke-width="2.5"/>
        <circle cx="60" cy="54" r="28" fill="#fde047" stroke="#ca8a04" stroke-width="2.5"/>
        <!-- 무지개 리본 -->
        <path d="M60 28 L44 20 L46 34 Z" fill="#f472b6" stroke="#db2777" stroke-width="2"/>
        <path d="M60 28 L76 20 L74 34 Z" fill="#38bdf8" stroke="#0284c7" stroke-width="2"/>
        <circle cx="60" cy="28" r="5" fill="#ffffff" stroke="#eab308" stroke-width="2"/>
        <!-- 얼굴 -->
        <ellipse cx="60" cy="65" rx="23" ry="21" fill="#fff7ed" stroke="#eab308" stroke-width="2"/>
        <path d="M37 56 Q49 45 60 54 Q71 45 83 56 Q78 40 60 40 Q42 40 37 56 Z" fill="#fde047"/>
        <!-- 눈 -->
        <ellipse cx="50" cy="65" rx="5.2" ry="6.8" fill="#a16207"/>
        <ellipse cx="70" cy="65" rx="5.2" ry="6.8" fill="#a16207"/>
        <circle cx="48.5" cy="62.5" r="2.4" fill="#ffffff"/>
        <circle cx="68.5" cy="62.5" r="2.4" fill="#ffffff"/>
        <!-- 볼터치 & 환한 미소 -->
        <ellipse cx="42" cy="72" rx="4.5" ry="2.6" fill="#fb7185" opacity="0.6"/>
        <ellipse cx="78" cy="72" rx="4.5" ry="2.6" fill="#fb7185" opacity="0.6"/>
        <path d="M54 74 Q60 81 66 74" stroke="#ca8a04" stroke-width="2.6" fill="none" stroke-linecap="round"/>
        <!-- 목 리본 -->
        <path d="M60 88 L49 95 L51 85 Z" fill="#f472b6"/>
        <path d="M60 88 L71 95 L69 85 Z" fill="#f472b6"/>
        <circle cx="60" cy="88" r="3.8" fill="#38bdf8"/>
      </svg>`
    },
    {
      id: 'princess-hachuping',
      name: '프린세스 하츄핑',
      color: '#ec4899',
      svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="royalGold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#fef08a"/>
            <stop offset="50%" stop-color="#facc15"/>
            <stop offset="100%" stop-color="#f59e0b"/>
          </linearGradient>
          <radialGradient id="royalPink" cx="50%" cy="45%" r="55%">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="65%" stop-color="#fbcfe8"/>
            <stop offset="100%" stop-color="#f472b6"/>
          </radialGradient>
        </defs>
        <circle cx="60" cy="60" r="54" fill="url(#royalPink)" stroke="#ec4899" stroke-width="4.5"/>
        <!-- 요정 날개 -->
        <path d="M30 62 Q10 42 18 68 Q12 84 36 78 Z" fill="#ffffff" stroke="#f9a8d4" stroke-width="2.5"/>
        <path d="M90 62 Q110 42 102 68 Q108 84 84 78 Z" fill="#ffffff" stroke="#f9a8d4" stroke-width="2.5"/>
        <!-- 로열 트윈테일 -->
        <circle cx="28" cy="56" r="14" fill="#ec4899" stroke="#be185d" stroke-width="2.5"/>
        <circle cx="92" cy="56" r="14" fill="#ec4899" stroke="#be185d" stroke-width="2.5"/>
        <circle cx="60" cy="58" r="26" fill="#ec4899" stroke="#be185d" stroke-width="2.5"/>
        <!-- 프린세스 티아라 왕관 -->
        <path d="M40 36 L44 19 L53 28 L60 14 L67 28 L76 19 L80 36 Z" fill="url(#royalGold)" stroke="#d97706" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M60 32 C57 29 55 26 57.5 24.5 C59 23.5 60 25 60 25.5 C60 25 61 23.5 62.5 24.5 C65 26 63 29 60 32 Z" fill="#ec4899"/>
        <!-- 얼굴 -->
        <ellipse cx="60" cy="68" rx="22" ry="20" fill="#fff5f5" stroke="#ec4899" stroke-width="2"/>
        <path d="M38 60 Q49 49 60 57 Q71 49 82 60 Q77 45 60 45 Q43 45 38 60 Z" fill="#ec4899"/>
        <!-- 보석처럼 반짝이는 눈 -->
        <ellipse cx="51" cy="68" rx="5.2" ry="6.8" fill="#be185d"/>
        <ellipse cx="69" cy="68" rx="5.2" ry="6.8" fill="#be185d"/>
        <circle cx="49.5" cy="65.5" r="2.4" fill="#ffffff"/>
        <circle cx="67.5" cy="65.5" r="2.4" fill="#ffffff"/>
        <circle cx="52" cy="71" r="1.2" fill="#fef08a"/>
        <circle cx="70" cy="71" r="1.2" fill="#fef08a"/>
        <!-- 볼터치 & 미소 -->
        <ellipse cx="43" cy="75" rx="4.2" ry="2.4" fill="#fb7185" opacity="0.7"/>
        <ellipse cx="77" cy="75" rx="4.2" ry="2.4" fill="#fb7185" opacity="0.7"/>
        <path d="M55 78 Q60 83 65 78" stroke="#db2777" stroke-width="2.6" fill="none" stroke-linecap="round"/>
        <!-- 하트 보석 브로치 -->
        <path d="M60 99 C53 93 51 87 55 84 C58 82 60 85 60 86 C60 85 62 82 65 84 C69 87 67 93 60 99 Z" fill="#f43f5e" stroke="#fef08a" stroke-width="2"/>
      </svg>`
    }
  ]
};

const QUICK_PRAISE_NOTES = [
  '밥을 골고루 잘 먹었어요! 🍚',
  '장난감을 스스로 정리했어요! 🧸',
  '인사를 예쁘게 잘 했어요! 🙇',
  '양치질을 깨끗이 했어요! 🪥',
  '사이좋게 양보했어요! 🤝',
  '일찍 잠자리에 들었어요! 🌙'
];
