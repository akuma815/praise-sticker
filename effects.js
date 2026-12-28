// Canvas 기반 화려한 파티클/폭죽 엔진 & Web Audio API 효과음/팡파레 엔진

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

  // 스티커 날아갈 때 슈웅~ 소리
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

  // 스티커 챡! 붙을 때 경쾌한 반짝임 차임벨
  playStickerPop() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    // 팝 사운드 + 반짝 화음 (C5 - E5 - G5 - C6)
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, idx) => {
      this.playTone(freq, now + idx * 0.055, 0.32, 'triangle', 0.18);
    });
    // 높은 반짝임 추가
    this.playTone(1567.98, now + 0.22, 0.4, 'sine', 0.12);
  }

  // 일주일 달성 팡파레!
  playFanfare() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const melody = [
      { f: 523.25, t: 0.0, d: 0.15 },  // 도
      { f: 659.25, t: 0.14, d: 0.15 }, // 미
      { f: 783.99, t: 0.28, d: 0.15 }, // 솔
      { f: 1046.5, t: 0.44, d: 0.32 }, // 높은 도
      { f: 783.99, t: 0.72, d: 0.14 }, // 솔
      { f: 1046.5, t: 0.88, d: 0.75 }  // 높은 도!
    ];
    melody.forEach((n) => {
      this.playTone(n.f, now + n.t, n.d, 'triangle', 0.22);
      this.playTone(n.f * 0.5, now + n.t, n.d, 'sine', 0.12);
    });
    // 마지막 화음 반짝이
    [1318.5, 1567.98, 2093.0].forEach((f, i) => {
      this.playTone(f, now + 0.92 + i * 0.06, 0.6, 'sine', 0.1);
    });
  }
}

class EffectsEngine {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.particles = [];
    this.rafId = null;
    this.resize();
    window.addEventListener('resize', () => this.resize());
  }

  resize() {
    const dpr = window.devicePixelRatio || 1;
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.canvas.width = this.width * dpr;
    this.canvas.height = this.height * dpr;
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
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

  // 스티커가 슬롯에 붙을 때 화려한 별빛/스파클 폭발
  burstSticker(x, y, gender = 'boy') {
    const palette =
      gender === 'boy'
        ? ['#38bdf8', '#4ade80', '#facc15', '#fb923c', '#818cf8', '#ffffff']
        : ['#f472b6', '#c084fc', '#fde047', '#fb7185', '#38bdf8', '#ffffff'];

    // 1) 충격파 링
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

    // 2) 별 & 스파클 파티클 48개 (여아 티니핑 테마는 하트 파티클 포함!)
    const shapes =
      gender === 'girl'
        ? ['heart', 'star', 'heart', 'diamond', 'confetti']
        : ['star', 'circle', 'diamond', 'confetti'];
    for (let i = 0; i < 48; i++) {
      const angle = (Math.PI * 2 * i) / 48 + (Math.random() - 0.5) * 0.25;
      const speed = 3 + Math.random() * 9.5;
      this.particles.push({
        type: shapes[i % shapes.length],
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

  // 일주일 달성 초대형 불꽃놀이 + 꽃가루 샤워
  launchCelebration(gender = 'boy') {
    const palette =
      gender === 'boy'
        ? ['#38bdf8', '#22c55e', '#facc15', '#f97316', '#6366f1', '#ec4899']
        : ['#f472b6', '#a855f7', '#facc15', '#fb7185', '#38bdf8', '#4ade80'];

    // 상단에서 쏟아지는 꽃가루 컨페티 (여아 테마는 하트 샤워 포함)
    for (let i = 0; i < 110; i++) {
      const pType =
        gender === 'girl'
          ? i % 3 === 0
            ? 'heart'
            : i % 3 === 1
              ? 'star'
              : 'confetti'
          : i % 3 === 0
            ? 'star'
            : 'confetti';
      this.particles.push({
        type: pType,
        x: Math.random() * this.width,
        y: -20 - Math.random() * 240,
        vx: (Math.random() - 0.5) * 4,
        vy: 2.5 + Math.random() * 4.5,
        gravity: 0.06,
        drag: 0.99,
        size: 7 + Math.random() * 8,
        color: palette[Math.floor(Math.random() * palette.length)],
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.22,
        alpha: 1,
        life: 0,
        maxLife: 130 + Math.random() * 70
      });
    }

    // 여러 위치에서 시간차 불꽃놀이 터뜨리기
    const fireworkSpots = [
      { x: this.width * 0.22, y: this.height * 0.28, delay: 0 },
      { x: this.width * 0.78, y: this.height * 0.26, delay: 220 },
      { x: this.width * 0.5, y: this.height * 0.2, delay: 460 },
      { x: this.width * 0.3, y: this.height * 0.45, delay: 760 },
      { x: this.width * 0.72, y: this.height * 0.42, delay: 1020 }
    ];

    fireworkSpots.forEach((spot) => {
      setTimeout(() => {
        this.spawnFirework(spot.x, spot.y, palette);
      }, spot.delay);
    });

    this.startLoop();
  }

  spawnFirework(x, y, palette) {
    const mainColor = palette[Math.floor(Math.random() * palette.length)];
    this.particles.push({
      type: 'ring',
      x,
      y,
      radius: 8,
      maxRadius: 140,
      color: mainColor,
      alpha: 0.9,
      life: 0,
      maxLife: 32
    });

    const count = 56;
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.15;
      const speed = 2.5 + Math.random() * 8.5;
      this.particles.push({
        type: i % 4 === 0 ? 'star' : 'circle',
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
        alpha: 1,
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
