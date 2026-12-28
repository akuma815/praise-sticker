// 반짝반짝 칭찬 스티커 앱 메인 로직

const STORAGE_KEY = 'praise_sticker_app_v1';
const FAMILY_CODE_KEY = 'praise_sticker_family_code_v1';
const FIREBASE_DB_URL = 'https://cheermychild-default-rtdb.asia-southeast1.firebasedatabase.app';
const DEFAULT_FAMILY_CODE = 'my-family';
const DAILY_MAX_STICKERS = 1;

const DEFAULT_STATE = {
  selectedChildId: 'child-1',
  soundEnabled: true,
  parentMode: false,
  children: [
    {
      id: 'child-1',
      name: '민준',
      gender: 'boy',
      gift: '멋진 자동차 장난감 세트',
      stickers: [], // { dayIndex, stickerId, date, note }
      collectedIds: [], // 지금까지 모아본 스티커 ID 목록 (도감용)
      dailyCounts: {}, // { 'YYYY-MM-DD': count } 하루 최대 5장 제한 추적
      completedWeeks: [] // { completedAt, gift }
    },
    {
      id: 'child-2',
      name: '서연',
      gender: 'girl',
      gift: '티니핑 하츄핑 하우스',
      stickers: [],
      collectedIds: [],
      dailyCounts: {},
      completedWeeks: []
    }
  ]
};

class PraiseApp {
  constructor() {
    this.state = this.loadState();
    this.familyCode = this.loadFamilyCode();
    this.isAnimating = false;
    this.lastCelebrationId = null;
    this.syncTimer = null;
    this.sound = new SoundEngine();
    this.sound.enabled = this.state.soundEnabled;
    this.fx = new EffectsEngine(document.getElementById('fx-canvas'));

    this.cacheDom();
    this.bindEvents();
    this.render();
    this.initCloudSync();
  }

  cacheDom() {
    this.el = {
      body: document.body,
      brandIcon: document.getElementById('brand-icon'),
      syncStatusBtn: document.getElementById('sync-status-btn'),
      syncLabel: document.getElementById('sync-label'),
      soundToggle: document.getElementById('sound-toggle'),
      parentModeToggle: document.getElementById('parent-mode-toggle'),
      childTabs: document.getElementById('child-tabs'),
      addChildBtn: document.getElementById('add-child-btn'),
      childAvatar: document.getElementById('child-avatar'),
      childName: document.getElementById('child-name'),
      childGenderBadge: document.getElementById('child-gender-badge'),
      childTrophyCount: document.getElementById('child-trophy-count'),
      childGift: document.getElementById('child-gift'),
      openDexBtn: document.getElementById('open-dex-btn'),
      dexProgressBadge: document.getElementById('dex-progress-badge'),
      editChildBtn: document.getElementById('edit-child-btn'),
      undoStickerBtn: document.getElementById('undo-sticker-btn'),
      progressStatus: document.getElementById('progress-status'),
      progressFraction: document.getElementById('progress-fraction'),
      progressFill: document.getElementById('progress-fill'),
      stickerBoard: document.getElementById('sticker-board'),
      praiseNoteInput: document.getElementById('praise-note-input'),
      quickNotes: document.getElementById('quick-notes'),
      stampBtn: document.getElementById('stamp-btn'),
      stampBtnIcon: document.getElementById('stamp-btn-icon'),
      stampBtnText: document.getElementById('stamp-btn-text'),
      todayHint: document.getElementById('today-hint'),
      weeklyLogList: document.getElementById('weekly-log-list'),
      completedHistoryList: document.getElementById('completed-history-list'),
      resetHistoryBtn: document.getElementById('reset-history-btn'),
      flyingLayer: document.getElementById('flying-layer'),

      // 아이 추가/수정 모달
      childModal: document.getElementById('child-modal'),
      childModalTitle: document.getElementById('child-modal-title'),
      closeChildModal: document.getElementById('close-child-modal'),
      cancelChildModal: document.getElementById('cancel-child-modal'),
      childForm: document.getElementById('child-form'),
      formChildId: document.getElementById('form-child-id'),
      formChildName: document.getElementById('form-child-name'),
      formChildGift: document.getElementById('form-child-gift'),
      deleteChildBtn: document.getElementById('delete-child-btn'),

      // 도감 모달
      dexModal: document.getElementById('dex-modal'),
      dexModalTitle: document.getElementById('dex-modal-title'),
      dexModalSubtitle: document.getElementById('dex-modal-subtitle'),
      resetDexBtn: document.getElementById('reset-dex-btn'),
      closeDexModal: document.getElementById('close-dex-modal'),
      dexGrid: document.getElementById('dex-grid'),

      // 동기화 모달
      syncModal: document.getElementById('sync-modal'),
      closeSyncModal: document.getElementById('close-sync-modal'),
      cancelSyncModal: document.getElementById('cancel-sync-modal'),
      syncForm: document.getElementById('sync-form'),
      formFamilyCode: document.getElementById('form-family-code'),
      syncMetaInfo: document.getElementById('sync-meta-info'),
      forcePullBtn: document.getElementById('force-pull-btn'),

      // 축하 모달
      celebrationModal: document.getElementById('celebration-modal'),
      celebrationScene: document.getElementById('celebration-scene'),
      sceneActor: document.getElementById('scene-actor'),
      sceneSparkles: document.getElementById('scene-sparkles'),
      celebrationBadge: document.getElementById('celebration-badge'),
      celebrationShowName: document.getElementById('celebration-show-name'),
      celebrationTitle: document.getElementById('celebration-title'),
      celebrationDesc: document.getElementById('celebration-desc'),
      celebrationGift: document.getElementById('celebration-gift'),
      replayFireworksBtn: document.getElementById('replay-fireworks-btn'),
      claimRewardBtn: document.getElementById('claim-reward-btn')
    };
  }

  normalizeState(parsed) {
    if (!parsed || !Array.isArray(parsed.children) || parsed.children.length === 0) {
      return structuredClone(DEFAULT_STATE);
    }
    parsed.children.forEach((c) => {
      if (!Array.isArray(c.stickers)) c.stickers = [];
      if (!Array.isArray(c.completedWeeks)) c.completedWeeks = [];
      if (!Array.isArray(c.collectedIds)) {
        c.collectedIds = c.stickers.map((s) => s.stickerId);
      }
      if (!c.dailyCounts || typeof c.dailyCounts !== 'object') {
        c.dailyCounts = {};
        c.stickers.forEach((s) => {
          if (s.date) c.dailyCounts[s.date] = (c.dailyCounts[s.date] || 0) + 1;
        });
      }
    });
    return parsed;
  }

  loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_STATE);
      return this.normalizeState(JSON.parse(raw));
    } catch {
      return structuredClone(DEFAULT_STATE);
    }
  }

  sanitizeFamilyCode(code) {
    const cleaned = String(code || '')
      .trim()
      .replace(/[.#$\[\]\/\\]/g, '-');
    return cleaned || DEFAULT_FAMILY_CODE;
  }

  loadFamilyCode() {
    try {
      const saved = localStorage.getItem(FAMILY_CODE_KEY);
      return this.sanitizeFamilyCode(saved || DEFAULT_FAMILY_CODE);
    } catch {
      return DEFAULT_FAMILY_CODE;
    }
  }

  getCloudEndpoint() {
    return `${FIREBASE_DB_URL}/families/${encodeURIComponent(this.familyCode)}.json`;
  }

  setSyncUi(status, text) {
    this.el.syncStatusBtn.classList.remove('is-synced', 'is-syncing', 'is-error');
    if (status) this.el.syncStatusBtn.classList.add(status);
    this.el.syncLabel.textContent = text;
    if (this.el.syncMetaInfo) {
      this.el.syncMetaInfo.textContent = `가족 코드: ${this.familyCode} · ${text}`;
    }
  }

  async initCloudSync() {
    await this.pullFromCloud(true);
    // 다른 기기에서 변경했을 때 화면으로 돌아오면 자동 갱신
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') {
        this.pullFromCloud(false);
      }
    });
  }

  async pullFromCloud(uploadIfEmpty = false) {
    this.setSyncUi('is-syncing', '동기화 중...');
    try {
      const res = await fetch(this.getCloudEndpoint(), { cache: 'no-store' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const cloudData = await res.json();

      if (cloudData && Array.isArray(cloudData.children) && cloudData.children.length > 0) {
        const cloudUpdated = Number(cloudData.updatedAt || 0);
        const localUpdated = Number(this.state.updatedAt || 0);
        if (cloudUpdated >= localUpdated || !localUpdated) {
          this.state = this.normalizeState(cloudData);
          this.sound.enabled = this.state.soundEnabled !== false;
          localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
          this.render();
        }
      } else if (uploadIfEmpty) {
        await this.pushToCloud();
      }
      this.setSyncUi('is-synced', '클라우드 동기화됨');
    } catch (err) {
      console.warn('Cloud sync pull failed:', err);
      this.setSyncUi('is-error', '오프라인(로컬 저장)');
    }
  }

  async pushToCloud() {
    this.setSyncUi('is-syncing', '저장 중...');
    try {
      const res = await fetch(this.getCloudEndpoint(), {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(this.state)
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      this.setSyncUi('is-synced', '클라우드 동기화됨');
    } catch (err) {
      console.warn('Cloud sync push failed:', err);
      this.setSyncUi('is-error', '저장 실패(로컬 유지)');
    }
  }

  saveState() {
    this.state.updatedAt = Date.now();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
    if (this.syncTimer) clearTimeout(this.syncTimer);
    this.syncTimer = setTimeout(() => {
      this.pushToCloud();
    }, 250);
  }

  getTodayStr() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  formatShortDate(dateStr) {
    if (!dateStr) return '';
    const [, m, d] = dateStr.split('-');
    return `${Number(m)}/${Number(d)}`;
  }

  getActiveChild() {
    let child = this.state.children.find((c) => c.id === this.state.selectedChildId);
    if (!child) {
      child = this.state.children[0];
      this.state.selectedChildId = child.id;
    }
    return child;
  }

  getTodayStampCount(child) {
    const today = this.getTodayStr();
    const recorded = (child.dailyCounts && child.dailyCounts[today]) || 0;
    const onBoard = child.stickers.filter((s) => s.date === today).length;
    return Math.max(recorded, onBoard);
  }

  canStamp(child) {
    if (this.isAnimating) return false;
    if (child.stickers.length >= 7) return false;
    if (!this.state.parentMode && this.getTodayStampCount(child) >= DAILY_MAX_STICKERS) return false;
    return true;
  }

  bindEvents() {
    // 클라우드 동기화 모달
    this.el.syncStatusBtn.addEventListener('click', () => {
      this.el.formFamilyCode.value = this.familyCode;
      this.el.syncMetaInfo.textContent = `현재 가족 코드: ${this.familyCode} · ${this.el.syncLabel.textContent}`;
      this.el.syncModal.classList.remove('hidden');
    });
    this.el.closeSyncModal.addEventListener('click', () => this.el.syncModal.classList.add('hidden'));
    this.el.cancelSyncModal.addEventListener('click', () => this.el.syncModal.classList.add('hidden'));
    this.el.syncModal.addEventListener('click', (e) => {
      if (e.target === this.el.syncModal) this.el.syncModal.classList.add('hidden');
    });
    this.el.forcePullBtn.addEventListener('click', async () => {
      this.state.updatedAt = 0; // 클라우드 데이터로 강제 덮어쓰기 허용
      await this.pullFromCloud(false);
    });
    this.el.syncForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const nextCode = this.sanitizeFamilyCode(this.el.formFamilyCode.value);
      this.familyCode = nextCode;
      localStorage.setItem(FAMILY_CODE_KEY, nextCode);
      this.el.syncModal.classList.add('hidden');
      this.state.updatedAt = 0;
      await this.pullFromCloud(true);
    });

    // 소리 토글
    this.el.soundToggle.addEventListener('click', () => {
      this.state.soundEnabled = !this.state.soundEnabled;
      this.sound.enabled = this.state.soundEnabled;
      this.saveState();
      this.renderHeaderControls();
    });

    // 부모님 모드 (하루 1회 제한 해제)
    this.el.parentModeToggle.addEventListener('change', (e) => {
      this.state.parentMode = e.target.checked;
      this.saveState();
      this.renderActionState();
      this.renderBoard();
    });

    // 스티커 붙이기 버튼
    this.el.stampBtn.addEventListener('click', () => {
      const child = this.getActiveChild();
      if (child.stickers.length >= 7) {
        this.openCelebrationModal(child);
        return;
      }
      this.handleStampSticker();
    });

    // 마지막 스티커 되돌리기
    this.el.undoStickerBtn.addEventListener('click', () => {
      const child = this.getActiveChild();
      if (child.stickers.length === 0 || this.isAnimating) return;
      const removed = child.stickers.pop();
      if (removed && removed.date && child.dailyCounts && child.dailyCounts[removed.date] > 0) {
        child.dailyCounts[removed.date] -= 1;
      }
      this.saveState();
      this.render();
    });

    // 달성 기록 초기화
    this.el.resetHistoryBtn.addEventListener('click', () => {
      const child = this.getActiveChild();
      if (child.completedWeeks.length === 0 || this.isAnimating) return;
      if (!confirm(`"${child.name}"의 선물 받은 달성 기록(${child.completedWeeks.length}회)을 초기화할까요?`)) {
        return;
      }
      child.completedWeeks = [];
      this.saveState();
      this.render();
    });

    // 아이 추가 / 수정 모달
    this.el.addChildBtn.addEventListener('click', () => this.openChildModal(null));
    this.el.editChildBtn.addEventListener('click', () => this.openChildModal(this.getActiveChild()));
    this.el.openDexBtn.addEventListener('click', () => this.openDexModal());
    this.el.resetDexBtn.addEventListener('click', () => this.resetActiveChildDex());
    this.el.closeDexModal.addEventListener('click', () => this.el.dexModal.classList.add('hidden'));
    this.el.dexModal.addEventListener('click', (e) => {
      if (e.target === this.el.dexModal) this.el.dexModal.classList.add('hidden');
    });
    this.el.closeChildModal.addEventListener('click', () => this.closeChildModal());
    this.el.cancelChildModal.addEventListener('click', () => this.closeChildModal());
    this.el.childModal.addEventListener('click', (e) => {
      if (e.target === this.el.childModal) this.closeChildModal();
    });

    this.el.childForm.addEventListener('submit', (e) => {
      e.preventDefault();
      this.saveChildForm();
    });

    this.el.deleteChildBtn.addEventListener('click', () => {
      this.deleteActiveChild();
    });

    // 축하 모달 버튼 (다른 랜덤 축하 애니메이션 실행!)
    this.el.replayFireworksBtn.addEventListener('click', () => {
      const child = this.getActiveChild();
      this.playRandomCelebrationShow(child);
    });

    this.el.claimRewardBtn.addEventListener('click', () => {
      this.claimWeeklyReward();
    });
  }

  renderQuickNotes(gender = 'boy') {
    const notes = QUICK_PRAISE_NOTES[gender] || QUICK_PRAISE_NOTES.boy;
    this.el.quickNotes.innerHTML = '';
    notes.forEach((note) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quick-note-chip';
      btn.textContent = note;
      btn.addEventListener('click', () => {
        this.el.praiseNoteInput.value = note;
      });
      this.el.quickNotes.appendChild(btn);
    });
  }

  render() {
    const child = this.getActiveChild();
    this.applyTheme(child.gender);
    this.renderHeaderControls();
    this.renderTabs();
    this.renderChildBanner(child);
    this.renderProgress(child);
    this.renderBoard();
    this.renderQuickNotes(child.gender);
    this.renderActionState();
    this.renderHistory(child);
  }

  applyTheme(gender) {
    this.el.body.classList.toggle('theme-boy', gender === 'boy');
    this.el.body.classList.toggle('theme-girl', gender === 'girl');
    this.el.brandIcon.textContent = gender === 'boy' ? '🏎️' : '💖';
  }

  renderHeaderControls() {
    const on = this.state.soundEnabled;
    this.el.soundToggle.setAttribute('aria-pressed', String(on));
    this.el.soundToggle.querySelector('.pill-icon').textContent = on ? '🔊' : '🔇';
    this.el.soundToggle.querySelector('.pill-label').textContent = on ? '소리 켜짐' : '소리 꺼짐';
    this.el.parentModeToggle.checked = this.state.parentMode;
  }

  renderTabs() {
    this.el.childTabs.innerHTML = '';
    this.state.children.forEach((child) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `child-tab ${child.id === this.state.selectedChildId ? 'active' : ''}`;
      const emoji = child.gender === 'boy' ? '🚗' : '💖';
      btn.innerHTML = `
        <span>${emoji}</span>
        <span>${this.escapeHtml(child.name)}</span>
        <span class="child-tab-count">${child.stickers.length}/7</span>
      `;
      btn.addEventListener('click', () => {
        if (this.isAnimating) return;
        this.state.selectedChildId = child.id;
        this.saveState();
        this.render();
      });
      this.el.childTabs.appendChild(btn);
    });
  }

  renderChildBanner(child) {
    this.el.childAvatar.textContent = child.gender === 'boy' ? '🏎️' : '🎀';
    this.el.childName.textContent = child.name;
    this.el.childGenderBadge.textContent = child.gender === 'boy' ? '남자아이 · 자동차' : '여자아이 · 티니핑';
    this.el.childTrophyCount.textContent = `🏆 ${child.completedWeeks.length}회 달성`;
    this.el.childGift.textContent = child.gift;
    this.el.undoStickerBtn.disabled = child.stickers.length === 0;

    const stickerSet = STICKER_SETS[child.gender] || STICKER_SETS.boy;
    const validIds = new Set(stickerSet.map((s) => s.id));
    const collectedCount = (child.collectedIds || []).filter((id) => validIds.has(id)).length;
    this.el.dexProgressBadge.textContent = `${collectedCount}/${stickerSet.length}`;
  }

  renderProgress(child) {
    const count = child.stickers.length;
    const remain = Math.max(0, 7 - count);
    const pct = Math.round((count / 7) * 100);

    if (remain === 0) {
      this.el.progressStatus.innerHTML = `🎉 와아! 일주일 칭찬 <strong>7개 모두 완성!</strong> 선물을 받으세요!`;
    } else {
      this.el.progressStatus.innerHTML = `일주일 선물까지 <strong>${remain}개</strong> 남았어요!`;
    }
    this.el.progressFraction.textContent = `${count} / 7`;
    this.el.progressFill.style.width = `${pct}%`;
  }

  renderBoard(justStampedIndex = -1) {
    const child = this.getActiveChild();
    const stickerSet = STICKER_SETS[child.gender] || STICKER_SETS.boy;
    const nextIndex = child.stickers.length;
    const stampAllowed = this.canStamp(child);

    this.el.stickerBoard.innerHTML = '';

    for (let i = 0; i < 7; i++) {
      const placed = child.stickers[i];
      const isDay7 = i === 6;
      const isNext = i === nextIndex && stampAllowed;

      const slot = document.createElement('div');
      slot.className = 'sticker-slot';
      slot.setAttribute('role', 'listitem');
      slot.dataset.index = String(i);

      if (isDay7) slot.classList.add('is-day7');
      if (placed) slot.classList.add('is-filled');
      if (isNext) slot.classList.add('is-next');
      if (i === justStampedIndex) slot.classList.add('just-stamped');

      const dayLabel = isDay7 ? '7일차 🎁' : `${i + 1}일차`;

      let circleContent = '';
      let dateText = isDay7 ? '선물의 날!' : '';
      if (placed) {
        const stickerDef = stickerSet.find((s) => s.id === placed.stickerId) || stickerSet[i % stickerSet.length];
        circleContent = `
          <div class="sticker-visual" title="${this.escapeHtml(stickerDef.name)}">
            ${stickerDef.svg}
          </div>
        `;
        dateText = `<span class="slot-sticker-name">${this.escapeHtml(stickerDef.name)}</span>${this.formatShortDate(placed.date)}`;
      } else {
        const icon = isDay7 ? '🎁' : isNext ? '✨' : '☆';
        circleContent = `<span class="slot-placeholder">${icon}</span>`;
      }

      slot.innerHTML = `
        <span class="slot-day-badge">${dayLabel}</span>
        <div class="slot-circle">${circleContent}</div>
        <span class="slot-date">${dateText}</span>
      `;

      if (isNext) {
        slot.title = '클릭해서 오늘의 칭찬 스티커 붙이기!';
        slot.addEventListener('click', () => this.handleStampSticker());
      }

      this.el.stickerBoard.appendChild(slot);
    }
  }

  renderActionState() {
    const child = this.getActiveChild();
    const count = child.stickers.length;
    const todayCount = this.getTodayStampCount(child);
    const remainToday = Math.max(0, DAILY_MAX_STICKERS - todayCount);

    if (count >= 7) {
      this.el.stampBtn.disabled = false;
      this.el.stampBtnIcon.textContent = '🎁';
      this.el.stampBtnText.textContent = '축하 선물 상자 열기!';
      this.el.todayHint.textContent = '일주일 스티커를 모두 모았어요! 버튼을 눌러 축하 선물을 받아보세요.';
      return;
    }

    if (!this.state.parentMode && remainToday === 0) {
      this.el.stampBtn.disabled = true;
      this.el.stampBtnIcon.textContent = '✅';
      this.el.stampBtnText.textContent = '오늘의 칭찬 스티커 완료!';
      this.el.todayHint.textContent =
        '오늘의 칭찬 스티커를 이미 붙였어요! 내일 또 만나요 😊 (더 붙이려면 오른쪽 위 "제한 해제"를 켜세요)';
      return;
    }

    this.el.stampBtn.disabled = false;
    this.el.stampBtnIcon.textContent = child.gender === 'boy' ? '🏎️' : '💖';
    if (child.gender === 'girl') {
      this.el.stampBtnText.textContent =
        count === 6 ? '마지막 프린세스 티니핑 캐치! 👑' : `캐치! ${count + 1}일차 티니핑 스티커 붙이기!`;
    } else {
      this.el.stampBtnText.textContent =
        count === 6 ? '마지막 7일차 자동차 골인! 🏁' : `부릉부릉! ${count + 1}일차 자동차 스티커 붙이기!`;
    }
    this.el.todayHint.textContent = this.state.parentMode
      ? '제한 해제 모드예요! 하루 제한 없이 바로 붙여볼 수 있어요.'
      : '하루에 1장, 오늘의 멋진 칭찬 스티커를 붙여주세요!';
  }

  renderHistory(child) {
    // 이번 주 칭찬 일기
    if (child.stickers.length === 0) {
      this.el.weeklyLogList.innerHTML =
        '<li class="empty-log">아직 붙인 스티커가 없어요. 첫 번째 칭찬을 시작해보세요!</li>';
    } else {
      const stickerSet = STICKER_SETS[child.gender] || STICKER_SETS.boy;
      this.el.weeklyLogList.innerHTML = [...child.stickers]
        .reverse()
        .map((s) => {
          const def = stickerSet.find((item) => item.id === s.stickerId) || stickerSet[s.dayIndex];
          const noteText = s.note ? this.escapeHtml(s.note) : `${def.name} 스티커 획득!`;
          return `
            <li class="log-item">
              <div class="log-item-left">
                <span class="log-day-pill">${s.dayIndex + 1}일차</span>
                <span>${noteText}</span>
              </div>
              <span class="log-date">${this.formatShortDate(s.date)}</span>
            </li>
          `;
        })
        .join('');
    }

    // 선물 받은 기록
    this.el.resetHistoryBtn.disabled = child.completedWeeks.length === 0;
    if (child.completedWeeks.length === 0) {
      this.el.completedHistoryList.innerHTML =
        '<li class="empty-log">7일 스티커를 모두 모으면 여기에 트로피가 쌓여요!</li>';
    } else {
      this.el.completedHistoryList.innerHTML = [...child.completedWeeks]
        .reverse()
        .map(
          (w, idx) => `
          <li class="log-item">
            <div class="log-item-left">
              <span class="log-day-pill">🏆 ${child.completedWeeks.length - idx}회차</span>
              <span>🎁 ${this.escapeHtml(w.gift)}</span>
            </div>
            <span class="log-date">${this.formatShortDate(w.completedAt)}</span>
          </li>
        `
        )
        .join('');
    }
  }

  // 100종 중 랜덤 스티커 추첨 (이번 주 중복 방지 + 아직 못 모은 스티커 우선!)
  pickRandomSticker(child) {
    const stickerSet = STICKER_SETS[child.gender] || STICKER_SETS.boy;
    const currentWeekIds = new Set(child.stickers.map((s) => s.stickerId));
    const collectedSet = new Set(child.collectedIds || []);

    // 1순위: 이번 주에 안 나왔고, 도감에도 아직 없는 완전히 새로운 스티커
    let pool = stickerSet.filter((s) => !currentWeekIds.has(s.id) && !collectedSet.has(s.id));
    // 2순위: 도감 100종을 다 모았다면 이번 주에 안 나온 스티커 중 랜덤
    if (pool.length === 0) {
      pool = stickerSet.filter((s) => !currentWeekIds.has(s.id));
    }
    if (pool.length === 0) pool = stickerSet;

    return pool[Math.floor(Math.random() * pool.length)];
  }

  openDexModal() {
    const child = this.getActiveChild();
    const stickerSet = STICKER_SETS[child.gender] || STICKER_SETS.boy;
    const collectedSet = new Set(child.collectedIds || []);
    const collectedCount = stickerSet.filter((s) => collectedSet.has(s.id)).length;
    const themeLabel = child.gender === 'boy' ? '자동차' : '티니핑';

    this.el.dexModalTitle.textContent = `📖 ${child.name}의 ${themeLabel} 도감`;
    this.el.dexModalSubtitle.textContent = `총 ${stickerSet.length}종 중 ${collectedCount}종을 모았어요!`;
    this.el.resetDexBtn.disabled = collectedCount === 0;

    this.el.dexGrid.innerHTML = stickerSet
      .map((s, idx) => {
        const unlocked = collectedSet.has(s.id);
        return `
          <div class="dex-item ${unlocked ? '' : 'is-locked'}">
            <div class="dex-item-icon">${unlocked ? s.svg : '?'}</div>
            <span class="dex-item-name">${unlocked ? this.escapeHtml(s.name) : '???'}</span>
            <span class="dex-item-num">No.${String(idx + 1).padStart(3, '0')}</span>
          </div>
        `;
      })
      .join('');

    this.el.dexModal.classList.remove('hidden');
  }

  resetActiveChildDex() {
    const child = this.getActiveChild();
    const stickerSet = STICKER_SETS[child.gender] || STICKER_SETS.boy;
    const validIds = new Set(stickerSet.map((s) => s.id));
    const collectedCount = (child.collectedIds || []).filter((id) => validIds.has(id)).length;
    if (collectedCount === 0) return;

    if (!confirm(`"${child.name}"의 스티커 도감 기록(${collectedCount}종)을 초기화할까요?`)) {
      return;
    }
    child.collectedIds = [];
    this.saveState();
    this.renderChildBanner(child);
    this.openDexModal();
  }

  // 화려한 스티커 날아가기 & 착지 애니메이션
  async handleStampSticker() {
    const child = this.getActiveChild();
    if (!this.canStamp(child)) return;

    const dayIndex = child.stickers.length;
    const stickerDef = this.pickRandomSticker(child);
    const note = this.el.praiseNoteInput.value.trim();

    this.isAnimating = true;
    this.el.stampBtn.disabled = true;

    const targetSlot = this.el.stickerBoard.querySelector(`.sticker-slot[data-index="${dayIndex}"]`);
    const targetCircle = targetSlot ? targetSlot.querySelector('.slot-circle') : null;

    if (targetCircle) {
      await this.animateFlyingSticker(stickerDef, targetCircle, child.gender);
    }

    // 데이터 저장
    const today = this.getTodayStr();
    child.stickers.push({
      dayIndex,
      stickerId: stickerDef.id,
      date: today,
      note: note || `${stickerDef.name} 스티커 획득!`
    });
    if (!child.dailyCounts || typeof child.dailyCounts !== 'object') child.dailyCounts = {};
    child.dailyCounts[today] = (child.dailyCounts[today] || 0) + 1;

    if (!Array.isArray(child.collectedIds)) child.collectedIds = [];
    if (!child.collectedIds.includes(stickerDef.id)) {
      child.collectedIds.push(stickerDef.id);
    }
    this.el.praiseNoteInput.value = '';
    this.saveState();

    // 보드 갱신 + 착지 바운스 & 파티클 폭발
    this.renderTabs();
    this.renderChildBanner(child);
    this.renderProgress(child);
    this.renderBoard(dayIndex);
    this.renderHistory(child);

    const landedSlot = this.el.stickerBoard.querySelector(`.sticker-slot[data-index="${dayIndex}"] .slot-circle`);
    if (landedSlot) {
      const rect = landedSlot.getBoundingClientRect();
      this.sound.playStickerPop();
      this.fx.burstSticker(rect.left + rect.width / 2, rect.top + rect.height / 2, child.gender);
    }

    this.isAnimating = false;
    this.renderActionState();

    // 7개 모두 모았으면 축하 애니메이션!
    if (child.stickers.length === 7) {
      setTimeout(() => {
        this.openCelebrationModal(child);
      }, 650);
    }
  }

  animateFlyingSticker(stickerDef, targetEl, gender) {
    return new Promise((resolve) => {
      const btnRect = this.el.stampBtn.getBoundingClientRect();
      const targetRect = targetEl.getBoundingClientRect();

      const startX = btnRect.left + btnRect.width / 2;
      const startY = btnRect.top + btnRect.height / 2;
      const midX = window.innerWidth / 2;
      const midY = Math.max(130, Math.min(window.innerHeight * 0.36, startY - 120));
      const endX = targetRect.left + targetRect.width / 2;
      const endY = targetRect.top + targetRect.height / 2;

      const el = document.createElement('div');
      el.className = 'flying-sticker';
      el.innerHTML = `<div class="sticker-visual" style="width:100%;height:100%;">${stickerDef.svg}</div>`;
      el.style.left = `${startX}px`;
      el.style.top = `${startY}px`;
      this.el.flyingLayer.appendChild(el);

      this.sound.playWhoosh();

      const anim = el.animate(
        [
          {
            left: `${startX}px`,
            top: `${startY}px`,
            transform: 'translate(-50%, -50%) scale(0.35) rotate(-35deg)',
            opacity: 0.9
          },
          {
            left: `${midX}px`,
            top: `${midY}px`,
            transform: 'translate(-50%, -50%) scale(1.65) rotate(16deg)',
            opacity: 1,
            offset: 0.45
          },
          {
            left: `${midX}px`,
            top: `${midY - 12}px`,
            transform: 'translate(-50%, -50%) scale(1.55) rotate(-8deg)',
            opacity: 1,
            offset: 0.62
          },
          {
            left: `${endX}px`,
            top: `${endY}px`,
            transform: 'translate(-50%, -50%) scale(0.82) rotate(0deg)',
            opacity: 1
          }
        ],
        {
          duration: 760,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          fill: 'forwards'
        }
      );

      // 중간 정점에서 살짝 반짝이 뿌리기
      setTimeout(() => {
        this.fx.burstSticker(midX, midY, gender);
      }, 280);

      anim.onfinish = () => {
        el.remove();
        resolve();
      };
    });
  }

  playRandomCelebrationShow(child) {
    const list = CELEBRATION_THEMES[child.gender] || CELEBRATION_THEMES.boy;
    const candidates = list.filter((t) => t.id !== this.lastCelebrationId);
    const chosen = candidates[Math.floor(Math.random() * candidates.length)] || list[0];
    this.lastCelebrationId = chosen.id;

    this.el.celebrationScene.classList.toggle('scene-girl', child.gender === 'girl');
    this.el.sceneActor.textContent = chosen.icon;
    // 애니메이션 클래스를 리셋해서 즉시 다시 시작되도록 강제 리플로우
    this.el.sceneActor.className = 'scene-actor';
    void this.el.sceneActor.offsetWidth;
    this.el.sceneActor.classList.add(chosen.stageAnim);

    this.el.sceneSparkles.textContent =
      child.gender === 'girl' ? '💖 ✨ 🎀 ⭐ 🌸' : '🏁 ⭐ 🔥 💥 🏆';
    this.el.celebrationBadge.textContent = chosen.badge;
    this.el.celebrationShowName.textContent = chosen.name;

    this.sound.playFanfare(child.gender);
    this.fx.startCelebrationLoop(child.gender, chosen);
  }

  openCelebrationModal(child) {
    this.el.celebrationTitle.textContent = `${child.name} 최고예요!`;
    this.el.celebrationDesc.textContent =
      child.gender === 'girl'
        ? `${child.name} 어린이가 일주일 동안 반짝반짝 티니핑 7마리를 모두 캐치했어요! 🎀`
        : `${child.name} 어린이가 일주일 동안 멋진 자동차 7대를 모두 모아 골인했어요! 🏁`;
    this.el.celebrationGift.textContent = child.gift;
    this.el.celebrationModal.classList.remove('hidden');

    this.playRandomCelebrationShow(child);
  }

  claimWeeklyReward() {
    this.fx.stopCelebrationLoop();
    const child = this.getActiveChild();
    child.completedWeeks.push({
      completedAt: this.getTodayStr(),
      gift: child.gift
    });
    child.stickers = [];
    this.saveState();

    this.el.celebrationModal.classList.add('hidden');
    this.render();
  }

  // 아이 추가 / 수정 모달 관리
  openChildModal(child) {
    const isEdit = Boolean(child);
    this.el.childModalTitle.textContent = isEdit ? '아이 정보 수정하기' : '새 아이 추가하기';
    this.el.formChildId.value = isEdit ? child.id : '';
    this.el.formChildName.value = isEdit ? child.name : '';
    this.el.formChildGift.value = isEdit ? child.gift : '';

    const genderVal = isEdit ? child.gender : 'boy';
    const radio = this.el.childForm.querySelector(`input[name="gender"][value="${genderVal}"]`);
    if (radio) radio.checked = true;

    const canDelete = isEdit && this.state.children.length > 1;
    this.el.deleteChildBtn.classList.toggle('hidden', !canDelete);

    this.el.childModal.classList.remove('hidden');
    setTimeout(() => this.el.formChildName.focus(), 50);
  }

  closeChildModal() {
    this.el.childModal.classList.add('hidden');
  }

  saveChildForm() {
    const id = this.el.formChildId.value;
    const name = this.el.formChildName.value.trim();
    const gift = this.el.formChildGift.value.trim();
    const gender = this.el.childForm.querySelector('input[name="gender"]:checked')?.value || 'boy';

    if (!name || !gift) return;

    if (id) {
      const target = this.state.children.find((c) => c.id === id);
      if (target) {
        const genderChanged = target.gender !== gender;
        target.name = name;
        target.gender = gender;
        target.gift = gift;
        // 성별이 바뀌면 기존 스티커 ID도 새 성별 세트의 같은 일차 스티커로 매핑
        if (genderChanged) {
          const newSet = STICKER_SETS[gender];
          target.stickers.forEach((s, idx) => {
            s.stickerId = newSet[idx % newSet.length].id;
          });
        }
      }
    } else {
      const newChild = {
        id: `child-${Date.now()}`,
        name,
        gender,
        gift,
        stickers: [],
        collectedIds: [],
        dailyCounts: {},
        completedWeeks: []
      };
      this.state.children.push(newChild);
      this.state.selectedChildId = newChild.id;
    }

    this.saveState();
    this.closeChildModal();
    this.render();
  }

  deleteActiveChild() {
    if (this.state.children.length <= 1) return;
    const id = this.el.formChildId.value;
    const target = this.state.children.find((c) => c.id === id);
    if (!target) return;

    if (!confirm(`"${target.name}" 프로필과 스티커 기록을 삭제할까요?`)) return;

    this.state.children = this.state.children.filter((c) => c.id !== id);
    this.state.selectedChildId = this.state.children[0].id;
    this.saveState();
    this.closeChildModal();
    this.render();
  }

  escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new PraiseApp();
});
