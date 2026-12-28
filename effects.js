// Canvas 기반 화려한 파티클/축하 애니메이션(남아 10종 · 여아 10종) & Web Audio API 효과음 엔진

const CELEBRATION_THEMES = {
  boy: [
    {
      id: 'boy-1',
      name: '체커기 그랑프리 골인!',
      icon: '🏁🏎️',
      badge: '🏁 GRAND PRIX CHAMPION',
      fx: 'cannon',
      stageAnim: 'stage-dash',
      palette: ['#ef4444', '#facc15', '#ffffff', '#1e293b', '#38bdf8']
    },
    {
      id: 'boy-2',
      name: '터보 니트로 부스터 폭발!',
      icon: '🔥🚀',
      badge: '🔥 TURBO NITRO MAX',
      fx: 'fountain',
      stageAnim: 'stage-bounce',
      palette: ['#f97316', '#ef4444', '#fde047', '#fb923c', '#ffffff']
    },
    {
      id: 'boy-3',
      name: '황금 트로피 & 별빛 샤워!',
      icon: '🏆⭐',
      badge: '🏆 GOLDEN TROPHY',
      fx: 'goldRain',
      stageAnim: 'stage-spin',
      palette: ['#facc15', '#f59e0b', '#fef08a', '#fb923c', '#ffffff']
    },
    {
      id: 'boy-4',
      name: '슈퍼 히어로 사이렌 쇼!',
      icon: '🚨🚓',
      badge: '🚨 HERO SIREN SHOW',
      fx: 'neonRings',
      stageAnim: 'stage-pulse',
      palette: ['#3b82f6', '#ef4444', '#facc15', '#38bdf8', '#ffffff']
    },
    {
      id: 'boy-5',
      name: '스타디움 초대형 불꽃축제!',
      icon: '🎆🏟️',
      badge: '🎆 STADIUM FIREWORKS',
      fx: 'fireworks',
      stageAnim: 'stage-bounce',
      palette: ['#38bdf8', '#22c55e', '#facc15', '#f97316', '#ef4444']
    },
    {
      id: 'boy-6',
      name: '몬스터트럭 빅점프 스매시!',
      icon: '🚙💥',
      badge: '💥 MONSTER BIG JUMP',
      fx: 'megaBurst',
      stageAnim: 'stage-dash',
      palette: ['#22c55e', '#facc15', '#f97316', '#38bdf8', '#a855f7']
    },
    {
      id: 'boy-7',
      name: '포클레인 황금 보물 발굴!',
      icon: '🚜💎',
      badge: '💎 TREASURE FOUND',
      fx: 'fountain',
      stageAnim: 'stage-spin',
      palette: ['#facc15', '#38bdf8', '#4ade80', '#f59e0b', '#ffffff']
    },
    {
      id: 'boy-8',
      name: '무지개 고속도로 질주!',
      icon: '🌈🚗',
      badge: '🌈 RAINBOW HIGHWAY',
      fx: 'rainbowArc',
      stageAnim: 'stage-dash',
      palette: ['#ef4444', '#f97316', '#facc15', '#22c55e', '#3b82f6', '#8b5cf6']
    },
    {
      id: 'boy-9',
      name: '우주 은하수 드리프트!',
      icon: '🌌🛸',
      badge: '🌌 GALAXY DRIFT',
      fx: 'spiral',
      stageAnim: 'stage-spin',
      palette: ['#38bdf8', '#818cf8', '#c084fc', '#fde047', '#ffffff']
    },
    {
      id: 'boy-10',
      name: '챔피언 카 퍼레이드!',
      icon: '👑🚒',
      badge: '👑 CHAMPION PARADE',
      fx: 'cannon',
      stageAnim: 'stage-pulse',
      palette: ['#ef4444', '#3b82f6', '#facc15', '#22c55e', '#f97316']
    }
  ],

  girl: [
    {
      id: 'girl-1',
      name: '하츄핑 사랑의 하트 마법!',
      icon: '💖🎀',
      badge: '💖 HEART MAGIC CATCH',
      fx: 'megaBurst',
      stageAnim: 'stage-pulse',
      palette: ['#f472b6', '#ec4899', '#fb7185', '#fbcfe8', '#fde047']
    },
    {
      id: 'girl-2',
      name: '프린세스 티아라 황금 축복!',
      icon: '👑✨',
      badge: '👑 PRINCESS TIARA',
      fx: 'goldRain',
      stageAnim: 'stage-float',
      palette: ['#facc15', '#f472b6', '#fef08a', '#c084fc', '#ffffff']
    },
    {
      id: 'girl-3',
      name: '요정 날개 나비 춤사위!',
      icon: '🦋🌸',
      badge: '🦋 FAIRY WING DANCE',
      fx: 'petalBreeze',
      stageAnim: 'stage-float',
      palette: ['#f472b6', '#c084fc', '#38bdf8', '#fbcfe8', '#fde047']
    },
    {
      id: 'girl-4',
      name: '무지개 리본 카니발!',
      icon: '🎀🌈',
      badge: '🎀 RIBBON CARNIVAL',
      fx: 'rainbowArc',
      stageAnim: 'stage-bounce',
      palette: ['#f472b6', '#fb923c', '#fde047', '#4ade80', '#38bdf8', '#c084fc']
    },
    {
      id: 'girl-5',
      name: '마법봉 별빛 스파클!',
      icon: '🪄🌟',
      badge: '🪄 STARLIGHT SPELL',
      fx: 'spiral',
      stageAnim: 'stage-spin',
      palette: ['#c084fc', '#f472b6', '#fde047', '#38bdf8', '#ffffff']
    },
    {
      id: 'girl-6',
      name: '달콤 솜사탕·마카롱 샤워!',
      icon: '🍬🧁',
      badge: '🍬 SWEET CANDY PARTY',
      fx: 'bubbleFloat',
      stageAnim: 'stage-bounce',
      palette: ['#f9a8d4', '#fbcfe8', '#a5f3fc', '#fef08a', '#ddd6fe']
    },
    {
      id: 'girl-7',
      name: '분홍 벚꽃잎 핑 꽃보라!',
      icon: '🌸💖',
      badge: '🌸 BLOSSOM BREEZE',
      fx: 'petalBreeze',
      stageAnim: 'stage-float',
      palette: ['#f472b6', '#fbcfe8', '#fb7185', '#ffffff', '#fde047']
    },
    {
      id: 'girl-8',
      name: '오로라 꿈의 성 불꽃축제!',
      icon: '🏰🎆',
      badge: '🏰 DREAM CASTLE',
      fx: 'fireworks',
      stageAnim: 'stage-pulse',
      palette: ['#ec4899', '#a855f7', '#38bdf8', '#fde047', '#4ade80']
    },
    {
      id: 'girl-9',
      name: '라라핑 반짝 음악회!',
      icon: '🎵💜',
      badge: '🎵 MELODY CONCERT',
      fx: 'neonRings',
      stageAnim: 'stage-bounce',
      palette: ['#a855f7', '#f472b6', '#38bdf8', '#fde047', '#ffffff']
    },
    {
      id: 'girl-10',
      name: '로열핑 보석 분수 쇼!',
      icon: '💎👑',
      badge: '💎 ROYAL GEM FOUNTAIN',
      fx: 'fountain',
      stageAnim: 'stage-spin',
      palette: ['#ec4899', '#c084fc', '#facc15', '#38bdf8', '#ffffff']
    }
  ]
};

class SoundEngine {
  constructor() {
    this.enabled = true;
    this.ctx = null;
  }

  ensureContext() {
    if (!this.enabled) return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return this.ctx;
  }

  playTone(freq, startTime, duration, type = 'sine', volume = 0.16) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);

    gain.gain.setValueAtTime(0.001, startTime);
    gain.gain.exponentialRampToValueAtTime(volume, startTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  }

  playWhoosh() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(280, now);
    osc.frequency.exponentialRampToValueAtTime(880, now + 0.25);

    gain.gain.setValueAtTime(0.01, now);
    gain.gain.exponentialRampToValueAtTime(0.14, now + 0.1);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.3);
  }

  playStickerPop() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, idx) => {
      this.playTone(freq, now + idx * 0.055, 0.32, 'triangle', 0.18);
    });
    this.playTone(1567.98, now + 0.22, 0.4, 'sine', 0.12);
  }

  // 성별에 따라 느낌이 다른 축하 팡파레
  playFanfare(gender = 'boy') {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    if (gender === 'girl') {
      // 반짝이는 마법 요정 팡파레
      const melody = [
        { f: 659.25, t: 0.0, d: 0.14 },
        { f: 783.99, t: 0.12, d: 0.14 },
        { f: 1046.5, t: 0.24, d: 0.16 },
        { f: 1318.5, t: 0.4, d: 0.26 },
        { f: 1174.66, t: 0.66, d: 0.14 },
        { f: 1567.98, t: 0.82, d: 0.7 }
      ];
      melody.forEach((n) => {
        this.playTone(n.f, now + n.t, n.d, 'sine', 0.18);
        this.playTone(n.f * 0.5, now + n.t, n.d, 'triangle', 0.1);
      });
      [1567.98, 2093.0, 2637.0].forEach((f, i) => {
        this.playTone(f, now + 0.88 + i * 0.06, 0.55, 'sine', 0.08);
      });
    } else {
      // 힘찬 챔피언 그랑프리 팡파레
      const melody = [
        { f: 523.25, t: 0.0, d: 0.15 },
        { f: 659.25, t: 0.14, d: 0.15 },
        { f: 783.99, t: 0.28, d: 0.15 },
        { f: 1046.5, t: 0.44, d: 0.32 },
        { f: 783.99, t: 0.72, d: 0.14 },
        { f: 1046.5, t: 0.88, d: 0.75 }
      ];
      melody.forEach((n) => {
        this.playTone(n.f, now + n.t, n.d, 'triangle', 0.22);
        this.playTone(n.f * 0.5, now + n.t, n.d, 'sine', 0.12);
      });
      [1318.5, 1567.98, 2093.0].forEach((f, i) => {
        this.playTone(f, now + 0.92 + i * 0.06, 0.6, 'sine', 0.1);
      });
    }
  }
}

class EffectsEngine {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.particles = [];
    this.rafId = null;
    this.loopTimer = null;
    this.resize();
    window.addEventListener('resize', () => this.resize());
  }

  resize() {
    const dpr = window.devicePixelRatio || 1;
    this.width = window.innerWidth || document.documentElement.clientWidth || 1024;
    this.height = window.innerHeight || document.documentElement.clientHeight || 768;
    this.canvas.width = this.width * dpr;
    this.canvas.height = this.height * dpr;
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  // 축하 모달이 열려 있는 동안 애니메이션이 멈추지 않고 계속 이어지도록 루프 실행
  startCelebrationLoop(gender, theme) {
    this.stopCelebrationLoop();
    this.launchCelebration(gender, theme);
    this.loopTimer = setInterval(() => {
      this.launchCelebration(gender, theme);
    }, 2400);
  }

  stopCelebrationLoop() {
    if (this.loopTimer) {
      clearInterval(this.loopTimer);
      this.loopTimer = null;
    }
  }

  startLoop() {
    if (this.rafId) return;
    const tick = () => {
      this.updateAndDraw();
      if (this.particles.length > 0) {
        this.rafId = requestAnimationFrame(tick);
      } else {
        this.rafId = null;
      }
    };
    this.rafId = requestAnimationFrame(tick);
  }

  pickShape(gender, idx) {
    const shapes =
      gender === 'girl'
        ? ['heart', 'star', 'heart', 'diamond', 'confetti']
        : ['star', 'circle', 'diamond', 'confetti'];
    return shapes[idx % shapes.length];
  }

  burstSticker(x, y, gender = 'boy') {
    const palette =
      gender === 'boy'
        ? ['#38bdf8', '#4ade80', '#facc15', '#fb923c', '#818cf8', '#ffffff']
        : ['#f472b6', '#c084fc', '#fde047', '#fb7185', '#38bdf8', '#ffffff'];

    this.particles.push({
      type: 'ring',
      x,
      y,
      radius: 10,
      maxRadius: 115,
      color: palette[0],
      alpha: 0.95,
      life: 0,
      maxLife: 28
    });

    for (let i = 0; i < 48; i++) {
      const angle = (Math.PI * 2 * i) / 48 + (Math.random() - 0.5) * 0.25;
      const speed = 3 + Math.random() * 9.5;
      this.particles.push({
        type: this.pickShape(gender, i),
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.5,
        gravity: 0.18,
        drag: 0.96,
        size: 5 + Math.random() * 8,
        color: palette[Math.floor(Math.random() * palette.length)],
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.28,
        alpha: 1,
        life: 0,
        maxLife: 42 + Math.random() * 26
      });
    }
    this.startLoop();
  }

  // 테마별 10가지 서로 다른 축하 애니메이션 실행!
  launchCelebration(gender = 'boy', theme = null) {
    const fallbackPalette =
      gender === 'boy'
        ? ['#38bdf8', '#22c55e', '#facc15', '#f97316', '#ef4444']
        : ['#f472b6', '#a855f7', '#facc15', '#fb7185', '#38bdf8'];
    const palette = theme?.palette || fallbackPalette;
    const fx = theme?.fx || 'fireworks';

    switch (fx) {
      case 'cannon':
        this.fxCannon(gender, palette);
        break;
      case 'fountain':
        this.fxFountain(gender, palette);
        break;
      case 'goldRain':
        this.fxGoldRain(gender, palette);
        break;
      case 'neonRings':
        this.fxNeonRings(gender, palette);
        break;
      case 'megaBurst':
        this.fxMegaBurst(gender, palette);
        break;
      case 'rainbowArc':
        this.fxRainbowArc(gender, palette);
        break;
      case 'spiral':
        this.fxSpiral(gender, palette);
        break;
      case 'petalBreeze':
        this.fxPetalBreeze(gender, palette);
        break;
      case 'bubbleFloat':
        this.fxBubbleFloat(gender, palette);
        break;
      case 'fireworks':
      default:
        this.fxFireworks(gender, palette);
        break;
    }
    this.startLoop();
  }

  // 1) 다중 불꽃놀이 + 컨페티
  fxFireworks(gender, palette) {
    for (let i = 0; i < 90; i++) {
      this.particles.push({
        type: this.pickShape(gender, i),
        x: Math.random() * this.width,
        y: -20 - Math.random() * 220,
        vx: (Math.random() - 0.5) * 3.5,
        vy: 2.5 + Math.random() * 4.5,
        gravity: 0.06,
        drag: 0.99,
        size: 7 + Math.random() * 7,
        color: palette[Math.floor(Math.random() * palette.length)],
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.22,
        life: 0,
        maxLife: 130 + Math.random() * 60
      });
    }
    const spots = [
      { x: this.width * 0.2, y: this.height * 0.26, delay: 0 },
      { x: this.width * 0.8, y: this.height * 0.24, delay: 200 },
      { x: this.width * 0.5, y: this.height * 0.18, delay: 420 },
      { x: this.width * 0.28, y: this.height * 0.48, delay: 680 },
      { x: this.width * 0.74, y: this.height * 0.45, delay: 920 },
      { x: this.width * 0.5, y: this.height * 0.36, delay: 1180 }
    ];
    spots.forEach((s) => setTimeout(() => this.spawnFirework(s.x, s.y, palette, gender), s.delay));
  }

  // 2) 좌우 양방향 컨페티 대포
  fxCannon(gender, palette) {
    const fire = (fromLeft, delay) => {
      setTimeout(() => {
        const originX = fromLeft ? 20 : this.width - 20;
        const originY = this.height * 0.78;
        for (let i = 0; i < 65; i++) {
          const baseAngle = fromLeft ? -Math.PI * 0.28 : -Math.PI * 0.72;
          const angle = baseAngle + (Math.random() - 0.5) * 0.55;
          const speed = 11 + Math.random() * 11;
          this.particles.push({
            type: this.pickShape(gender, i),
            x: originX,
            y: originY,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            gravity: 0.26,
            drag: 0.975,
            size: 7 + Math.random() * 7,
            color: palette[Math.floor(Math.random() * palette.length)],
            rotation: Math.random() * Math.PI * 2,
            vRot: (Math.random() - 0.5) * 0.3,
            life: 0,
            maxLife: 100 + Math.random() * 50
          });
        }
        this.startLoop();
      }, delay);
    };
    fire(true, 0);
    fire(false, 120);
    fire(true, 550);
    fire(false, 670);
  }

  // 3) 아래에서 하늘로 솟구치는 분수 쇼
  fxFountain(gender, palette) {
    for (let wave = 0; wave < 4; wave++) {
      setTimeout(() => {
        const cx = this.width * (0.3 + wave * 0.13);
        for (let i = 0; i < 45; i++) {
          const angle = -Math.PI / 2 + (Math.random() - 0.5) * 0.65;
          const speed = 10 + Math.random() * 11;
          this.particles.push({
            type: this.pickShape(gender, i),
            x: cx + (Math.random() - 0.5) * 40,
            y: this.height + 10,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            gravity: 0.24,
            drag: 0.985,
            size: 6 + Math.random() * 8,
            color: palette[Math.floor(Math.random() * palette.length)],
            rotation: Math.random() * Math.PI * 2,
            vRot: (Math.random() - 0.5) * 0.25,
            life: 0,
            maxLife: 110 + Math.random() * 45
          });
        }
        this.startLoop();
      }, wave * 240);
    }
  }

  // 4) 황금 별 & 보석 폭포 샤워
  fxGoldRain(gender, palette) {
    for (let i = 0; i < 150; i++) {
      this.particles.push({
        type: i % 2 === 0 ? 'star' : gender === 'girl' ? 'heart' : 'diamond',
        x: Math.random() * this.width,
        y: -30 - Math.random() * 420,
        vx: (Math.random() - 0.5) * 1.6,
        vy: 3.5 + Math.random() * 5,
        gravity: 0.05,
        drag: 0.995,
        size: 6 + Math.random() * 9,
        color: palette[Math.floor(Math.random() * palette.length)],
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.16,
        life: 0,
        maxLife: 140 + Math.random() * 70
      });
    }
  }

  // 5) 연속 네온 파동 링 + 스파클
  fxNeonRings(gender, palette) {
    for (let k = 0; k < 7; k++) {
      setTimeout(() => {
        const cx = this.width * (0.2 + Math.random() * 0.6);
        const cy = this.height * (0.2 + Math.random() * 0.5);
        const color = palette[k % palette.length];
        this.particles.push({
          type: 'ring',
          x: cx,
          y: cy,
          radius: 12,
          maxRadius: 210,
          color,
          life: 0,
          maxLife: 42
        });
        for (let i = 0; i < 28; i++) {
          const a = (Math.PI * 2 * i) / 28;
          const sp = 4 + Math.random() * 6;
          this.particles.push({
            type: this.pickShape(gender, i),
            x: cx,
            y: cy,
            vx: Math.cos(a) * sp,
            vy: Math.sin(a) * sp,
            gravity: 0.08,
            drag: 0.96,
            size: 6 + Math.random() * 6,
            color: palette[Math.floor(Math.random() * palette.length)],
            rotation: 0,
            vRot: 0.2,
            life: 0,
            maxLife: 60 + Math.random() * 25
          });
        }
        this.startLoop();
      }, k * 190);
    }
  }

  // 6) 중앙 초대형 메가 버스트
  fxMegaBurst(gender, palette) {
    const cx = this.width / 2;
    const cy = this.height * 0.42;
    for (let r = 0; r < 3; r++) {
      setTimeout(() => {
        this.particles.push({
          type: 'ring',
          x: cx,
          y: cy,
          radius: 15,
          maxRadius: 280 + r * 60,
          color: palette[r % palette.length],
          life: 0,
          maxLife: 40
        });
        for (let i = 0; i < 60; i++) {
          const a = Math.random() * Math.PI * 2;
          const sp = 4 + Math.random() * 14;
          this.particles.push({
            type: gender === 'girl' ? (i % 2 === 0 ? 'heart' : 'star') : this.pickShape(gender, i),
            x: cx,
            y: cy,
            vx: Math.cos(a) * sp,
            vy: Math.sin(a) * sp - 2,
            gravity: 0.16,
            drag: 0.96,
            size: 6 + Math.random() * 10,
            color: palette[Math.floor(Math.random() * palette.length)],
            rotation: Math.random() * Math.PI * 2,
            vRot: (Math.random() - 0.5) * 0.28,
            life: 0,
            maxLife: 75 + Math.random() * 40
          });
        }
        this.startLoop();
      }, r * 260);
    }
  }

  // 7) 무지개 아치 스트림
  fxRainbowArc(gender, palette) {
    for (let i = 0; i < 140; i++) {
      const band = i % palette.length;
      const fromLeft = i % 2 === 0;
      const startX = fromLeft ? -10 : this.width + 10;
      const startY = this.height * (0.45 + band * 0.05);
      const speedX = (fromLeft ? 1 : -1) * (7 + Math.random() * 8);
      this.particles.push({
        type: this.pickShape(gender, i),
        x: startX,
        y: startY,
        vx: speedX,
        vy: -5 - Math.random() * 6,
        gravity: 0.16,
        drag: 0.99,
        size: 7 + Math.random() * 7,
        color: palette[band],
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.25,
        life: 0,
        maxLife: 110 + Math.random() * 50
      });
    }
  }

  // 8) 소용돌이 은하/마법진 스파이럴
  fxSpiral(gender, palette) {
    const cx = this.width / 2;
    const cy = this.height * 0.45;
    for (let i = 0; i < 120; i++) {
      setTimeout(() => {
        const angle = i * 0.32;
        const sp = 3 + (i % 15) * 0.65;
        this.particles.push({
          type: i % 3 === 0 ? 'star' : gender === 'girl' ? 'heart' : 'diamond',
          x: cx,
          y: cy,
          vx: Math.cos(angle) * sp,
          vy: Math.sin(angle) * sp,
          gravity: 0.03,
          drag: 0.985,
          size: 6 + Math.random() * 7,
          color: palette[i % palette.length],
          rotation: angle,
          vRot: 0.18,
          life: 0,
          maxLife: 90 + Math.random() * 35
        });
        this.startLoop();
      }, i * 10);
    }
  }

  // 9) 바람에 흩날리는 꽃잎/나비/하트 보라
  fxPetalBreeze(gender, palette) {
    for (let i = 0; i < 140; i++) {
      this.particles.push({
        type: i % 2 === 0 ? 'heart' : 'star',
        x: -40 - Math.random() * 260,
        y: Math.random() * this.height * 0.8,
        vx: 4.5 + Math.random() * 5.5,
        vy: -1.5 + Math.random() * 3.5,
        gravity: 0.03,
        drag: 0.995,
        size: 7 + Math.random() * 8,
        color: palette[Math.floor(Math.random() * palette.length)],
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.18,
        life: 0,
        maxLife: 140 + Math.random() * 70
      });
    }
  }

  // 10) 몽글몽글 위로 떠오르는 마법 방울/하트
  fxBubbleFloat(gender, palette) {
    for (let i = 0; i < 120; i++) {
      this.particles.push({
        type: i % 3 === 0 ? 'heart' : 'circle',
        x: Math.random() * this.width,
        y: this.height + 20 + Math.random() * 240,
        vx: (Math.random() - 0.5) * 2.5,
        vy: -(3.5 + Math.random() * 5.5),
        gravity: -0.02,
        drag: 0.992,
        size: 8 + Math.random() * 11,
        color: palette[Math.floor(Math.random() * palette.length)],
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.12,
        life: 0,
        maxLife: 130 + Math.random() * 60
      });
    }
  }

  spawnFirework(x, y, palette, gender = 'boy') {
    const mainColor = palette[Math.floor(Math.random() * palette.length)];
    this.particles.push({
      type: 'ring',
      x,
      y,
      radius: 8,
      maxRadius: 140,
      color: mainColor,
      life: 0,
      maxLife: 32
    });

    const count = 52;
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.15;
      const speed = 2.5 + Math.random() * 8.5;
      this.particles.push({
        type: i % 3 === 0 ? (gender === 'girl' ? 'heart' : 'star') : 'circle',
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        gravity: 0.12,
        drag: 0.96,
        size: 3.5 + Math.random() * 5.5,
        color: i % 2 === 0 ? mainColor : palette[Math.floor(Math.random() * palette.length)],
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.2,
        life: 0,
        maxLife: 55 + Math.random() * 35
      });
    }
    this.startLoop();
  }

  drawStar(ctx, size) {
    ctx.beginPath();
    for (let i = 0; i < 5; i++) {
      const outer = (i * 2 * Math.PI) / 5 - Math.PI / 2;
      const inner = outer + Math.PI / 5;
      ctx.lineTo(Math.cos(outer) * size, Math.sin(outer) * size);
      ctx.lineTo(Math.cos(inner) * (size * 0.45), Math.sin(inner) * (size * 0.45));
    }
    ctx.closePath();
    ctx.fill();
  }

  drawHeart(ctx, size) {
    const s = size * 0.65;
    ctx.beginPath();
    ctx.moveTo(0, s * 0.9);
    ctx.bezierCurveTo(-s * 1.4, -s * 0.1, -s * 0.9, -s * 1.3, 0, -s * 0.4);
    ctx.bezierCurveTo(s * 0.9, -s * 1.3, s * 1.4, -s * 0.1, 0, s * 0.9);
    ctx.closePath();
    ctx.fill();
  }

  updateAndDraw() {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.width, this.height);

    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life += 1;
      if (p.life >= p.maxLife) {
        this.particles.splice(i, 1);
        continue;
      }

      const progress = p.life / p.maxLife;

      if (p.type === 'ring') {
        p.radius += (p.maxRadius - p.radius) * 0.18;
        ctx.save();
        ctx.globalAlpha = (1 - progress) * 0.85;
        ctx.strokeStyle = p.color;
        ctx.lineWidth = Math.max(1, 6 * (1 - progress));
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
        continue;
      }

      p.vx *= p.drag;
      p.vy *= p.drag;
      p.vy += p.gravity;
      p.x += p.vx;
      p.y += p.vy;
      p.rotation += p.vRot;

      const fade = progress > 0.7 ? (1 - progress) / 0.3 : 1;

      ctx.save();
      ctx.globalAlpha = Math.max(0, fade);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.fillStyle = p.color;

      if (p.type === 'star') {
        this.drawStar(ctx, p.size);
      } else if (p.type === 'heart') {
        this.drawHeart(ctx, p.size);
      } else if (p.type === 'diamond') {
        ctx.beginPath();
        ctx.moveTo(0, -p.size);
        ctx.lineTo(p.size * 0.65, 0);
        ctx.lineTo(0, p.size);
        ctx.lineTo(-p.size * 0.65, 0);
        ctx.closePath();
        ctx.fill();
      } else if (p.type === 'confetti') {
        ctx.fillRect(-p.size * 0.6, -p.size * 0.35, p.size * 1.2, p.size * 0.7);
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, p.size * 0.55, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    }
  }
}
