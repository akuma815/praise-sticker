// 반짝반짝 칭찬 스티커 앱 메인 로직

const STORAGE_KEY = 'praise_sticker_app_v1';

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
      completedWeeks: [] // { completedAt, gift }
    },
    {
      id: 'child-2',
      name: '서연',
      gender: 'girl',
      gift: '티니핑 하츄핑 하우스',
      stickers: [],
      completedWeeks: []
    }
  ]
};

class PraiseApp {
  constructor() {
    this.state = this.loadState();
    this.isAnimating = false;
    this.sound = new SoundEngine();
    this.sound.enabled = this.state.soundEnabled;
    this.fx = new EffectsEngine(document.getElementById('fx-canvas'));

    this.cacheDom();
    this.bindEvents();
    this.renderQuickNotes();
    this.render();
  }

  cacheDom() {
    this.el = {
      body: document.body,
      brandIcon: document.getElementById('brand-icon'),
      soundToggle: document.getElementById('sound-toggle'),
      parentModeToggle: document.getElementById('parent-mode-toggle'),
      childTabs: document.getElementById('child-tabs'),
      addChildBtn: document.getElementById('add-child-btn'),
      childAvatar: document.getElementById('child-avatar'),
      childName: document.getElementById('child-name'),
      childGenderBadge: document.getElementById('child-gender-badge'),
      childTrophyCount: document.getElementById('child-trophy-count'),
      childGift: document.getElementById('child-gift'),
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

      // 축하 모달
      celebrationModal: document.getElementById('celebration-modal'),
      celebrationTitle: document.getElementById('celebration-title'),
      celebrationDesc: document.getElementById('celebration-desc'),
      celebrationGift: document.getElementById('celebration-gift'),
      replayFireworksBtn: document.getElementById('replay-fireworks-btn'),
      claimRewardBtn: document.getElementById('claim-reward-btn')
    };
  }

  loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_STATE);
      const parsed = JSON.parse(raw);
      if (!parsed.children || parsed.children.length === 0) {
        return structuredClone(DEFAULT_STATE);
      }
      return parsed;
    } catch {
      return structuredClone(DEFAULT_STATE);
    }
  }

  saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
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

  hasStampedToday(child) {
    const today = this.getTodayStr();
    return child.stickers.some((s) => s.date === today);
  }

  canStamp(child) {
    if (this.isAnimating) return false;
    if (child.stickers.length >= 7) return false;
    if (!this.state.parentMode && this.hasStampedToday(child)) return false;
    return true;
  }

  bindEvents() {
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
      child.stickers.pop();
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

    // 축하 모달 버튼
    this.el.replayFireworksBtn.addEventListener('click', () => {
      const child = this.getActiveChild();
      this.sound.playFanfare();
      this.fx.launchCelebration(child.gender);
    });

    this.el.claimRewardBtn.addEventListener('click', () => {
      this.claimWeeklyReward();
    });
  }

  renderQuickNotes() {
    this.el.quickNotes.innerHTML = '';
    QUICK_PRAISE_NOTES.forEach((note) => {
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
      if (placed) {
        const stickerDef = stickerSet.find((s) => s.id === placed.stickerId) || stickerSet[i];
        circleContent = `
          <div class="sticker-visual" title="${this.escapeHtml(stickerDef.name)}">
            ${stickerDef.svg}
          </div>
        `;
      } else {
        const icon = isDay7 ? '🎁' : isNext ? '✨' : '☆';
        circleContent = `<span class="slot-placeholder">${icon}</span>`;
      }

      const dateText = placed ? this.formatShortDate(placed.date) : isDay7 ? '선물의 날!' : '';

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
    const stampedToday = this.hasStampedToday(child);

    if (count >= 7) {
      this.el.stampBtn.disabled = false;
      this.el.stampBtnIcon.textContent = '🎁';
      this.el.stampBtnText.textContent = '축하 선물 상자 열기!';
      this.el.todayHint.textContent = '일주일 스티커를 모두 모았어요! 버튼을 눌러 축하 선물을 받아보세요.';
      return;
    }

    if (!this.state.parentMode && stampedToday) {
      this.el.stampBtn.disabled = true;
      this.el.stampBtnIcon.textContent = '✅';
      this.el.stampBtnText.textContent = '오늘의 칭찬 스티커 완료!';
      this.el.todayHint.textContent =
        '오늘 스티커를 이미 붙였어요! 내일 또 만나요 😊 (바로 테스트하려면 오른쪽 위 "제한 해제"를 켜세요)';
      return;
    }

    this.el.stampBtn.disabled = false;
    this.el.stampBtnIcon.textContent = child.gender === 'boy' ? '🏎️' : '💖';
    if (child.gender === 'girl') {
      this.el.stampBtnText.textContent =
        count === 6 ? '마지막 프린세스 하츄핑 캐치! 👑' : `캐치! ${count + 1}일차 티니핑 스티커 붙이기!`;
    } else {
      this.el.stampBtnText.textContent =
        count === 6 ? '마지막 황금 슈퍼카 골인! 🏁' : `부릉부릉! ${count + 1}일차 자동차 스티커 붙이기!`;
    }
    this.el.todayHint.textContent = this.state.parentMode
      ? '제한 해제 모드예요! 원하는 만큼 바로 붙여볼 수 있어요.'
      : '하루에 한 번, 오늘의 멋진 칭찬 스티커를 붙여주세요.';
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

  // 화려한 스티커 날아가기 & 착지 애니메이션
  async handleStampSticker() {
    const child = this.getActiveChild();
    if (!this.canStamp(child)) return;

    const dayIndex = child.stickers.length;
    const stickerSet = STICKER_SETS[child.gender] || STICKER_SETS.boy;
    const stickerDef = stickerSet[dayIndex];
    const note = this.el.praiseNoteInput.value.trim();

    this.isAnimating = true;
    this.el.stampBtn.disabled = true;

    const targetSlot = this.el.stickerBoard.querySelector(`.sticker-slot[data-index="${dayIndex}"]`);
    const targetCircle = targetSlot ? targetSlot.querySelector('.slot-circle') : null;

    if (targetCircle) {
      await this.animateFlyingSticker(stickerDef, targetCircle, child.gender);
    }

    // 데이터 저장
    child.stickers.push({
      dayIndex,
      stickerId: stickerDef.id,
      date: this.getTodayStr(),
      note: note || `${stickerDef.name} 칭찬 스티커!`
    });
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

  openCelebrationModal(child) {
    this.el.celebrationTitle.textContent = `${child.name} 최고예요!`;
    this.el.celebrationDesc.textContent =
      child.gender === 'girl'
        ? `${child.name} 어린이가 일주일 동안 반짝반짝 티니핑 7마리를 모두 캐치했어요! 🎀`
        : `${child.name} 어린이가 일주일 동안 멋진 자동차 7대를 모두 모아 골인했어요! 🏁`;
    this.el.celebrationGift.textContent = child.gift;
    this.el.celebrationModal.classList.remove('hidden');

    this.sound.playFanfare();
    this.fx.launchCelebration(child.gender);
  }

  claimWeeklyReward() {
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
