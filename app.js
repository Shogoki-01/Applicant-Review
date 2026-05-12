/* ============================================================
   Anastasis Candidate Portfolio — interactivity
============================================================ */

(function () {
  'use strict';

  const grid = document.getElementById('grid');
  const modal = document.getElementById('modal');
  const modalBody = document.getElementById('modal-body');
  const shortlistList = document.getElementById('shortlist-list');
  const shortlistCount = document.getElementById('shortlist-count');
  const sortSelect = document.getElementById('sort');

  let activeFilter = 'all';
  let activeSort = 'fit';
  let shortlisted = loadShortlist();

  /* ---------- helpers ---------- */
  function avatarStyle(c) {
    return `background: linear-gradient(135deg, ${c.avatarGradient[0]} 0%, ${c.avatarGradient[1]} 100%);`;
  }

  function loadShortlist() {
    try {
      const raw = localStorage.getItem('anastasis_shortlist');
      return raw ? JSON.parse(raw) : [];
    } catch (e) { return []; }
  }
  function saveShortlist() {
    try { localStorage.setItem('anastasis_shortlist', JSON.stringify(shortlisted)); } catch (e) {}
  }

  function toast(msg) {
    let el = document.querySelector('.toast');
    if (!el) {
      el = document.createElement('div');
      el.className = 'toast';
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('is-visible');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.remove('is-visible'), 2200);
  }

  /* ---------- rendering: cards ---------- */
  function cardHTML(c, i) {
    const isShortlisted = shortlisted.includes(c.id);
    const toolsToShow = c.tools.slice(0, 5);
    const moreTools = c.tools.length - toolsToShow.length;

    return `
      <article class="cand" data-id="${c.id}" style="animation-delay: ${i * 60}ms;">
        <div class="cand__chrome">
          <div class="cand__chrome-left">
            <span class="op-dot op-dot--live"></span>
            <span>operator / available</span>
          </div>
          <span>${c.code}</span>
        </div>
        <div class="cand__body">
          <div class="cand__head">
            <div class="cand__avatar" style="${avatarStyle(c)}">${c.initials}</div>
            <div>
              <div class="cand__name">${c.name}</div>
              <div class="cand__role">${c.role}</div>
            </div>
            <div class="cand__score">
              <div class="cand__score-num">${c.fit}</div>
              <div class="cand__score-lbl">fit score</div>
            </div>
          </div>

          <p class="cand__headline">${c.headline}</p>

          <ul class="cand__meta">
            <li><span>Location</span><b>${c.location}</b></li>
            <li><span>Timezone</span><b>${c.timezone}</b></li>
            <li><span>Experience</span><b>${c.experienceYears}+ years</b></li>
            <li><span>Languages</span><b>${c.languages.split('·')[0].trim()}+</b></li>
          </ul>

          <div class="cand__tools">
            ${toolsToShow.map(t => `<span class="tool-pill">${t}</span>`).join('')}
            ${moreTools > 0 ? `<span class="tool-pill tool-pill--more">+${moreTools} more</span>` : ''}
          </div>

          <div class="cand__flag">${c.flag}</div>

          <div class="cand__foot">
            <a class="cand__view" data-action="view" data-id="${c.id}">
              View full profile
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10m-4-4 4 4-4 4" stroke="currentColor" stroke-width="1.4"/>
              </svg>
            </a>
            <button class="shortlist-btn ${isShortlisted ? 'is-shortlisted' : ''}"
                    data-action="shortlist" data-id="${c.id}"
                    aria-label="${isShortlisted ? 'Remove from shortlist' : 'Add to shortlist'}">
              <span class="star">${isShortlisted ? '★' : '☆'}</span>
              ${isShortlisted ? 'Shortlisted' : 'Shortlist'}
            </button>
          </div>
        </div>
      </article>
    `;
  }

  function renderGrid() {
    let list = CANDIDATES.filter(c => activeFilter === 'all' || c.tracks.includes(activeFilter));

    if (activeSort === 'fit') list.sort((a, b) => b.fit - a.fit);
    else if (activeSort === 'experience') list.sort((a, b) => b.experienceYears - a.experienceYears);
    else if (activeSort === 'name') list.sort((a, b) => a.name.localeCompare(b.name));

    grid.innerHTML = list.map((c, i) => cardHTML(c, i)).join('');
  }

  /* ---------- modal: full profile ---------- */
  function profileHTML(c) {
    const expHTML = c.experience.map(e => `
      <div class="exp-item">
        <div class="exp-item__period">${e.period}</div>
        <div>
          <h4 class="exp-item__role">${e.role}</h4>
          <div class="exp-item__company">${e.company}</div>
          <ul class="exp-item__bullets">
            ${e.bullets.map(b => `<li>${b}</li>`).join('')}
          </ul>
        </div>
      </div>
    `).join('');

    const isShortlisted = shortlisted.includes(c.id);

    return `
      <header class="profile__header">
        <div class="profile__avatar" style="${avatarStyle(c)}">${c.initials}</div>
        <div>
          <div class="profile__code">${c.code} · ${c.tracks.map(t => t.toUpperCase()).join(' · ')}</div>
          <h2 class="profile__name">${c.name}</h2>
          <p class="profile__role">${c.role}</p>
        </div>
        <div class="profile__fit">
          <div class="profile__fit-num">${c.fit}</div>
          <div class="profile__fit-lbl">fit score</div>
        </div>
      </header>

      <p class="profile__pitch">${c.pitch}</p>

      <div class="profile__grid">
        <div class="profile__col">
          <h4>Profile</h4>
          <div class="profile__meta-row"><span>Location</span><span>${c.location}</span></div>
          <div class="profile__meta-row"><span>Timezone</span><span>${c.timezone}</span></div>
          <div class="profile__meta-row"><span>Experience</span><span>${c.experienceYears}+ years</span></div>
          <div class="profile__meta-row"><span>Languages</span><span>${c.languages}</span></div>
          <div class="profile__meta-row"><span>Education</span><span>${c.education}</span></div>
        </div>
        <div class="profile__col">
          <h4>Why we surfaced them</h4>
          <ul class="profile__strengths">
            ${c.strengths.map(s => `<li>${s}</li>`).join('')}
          </ul>
        </div>
      </div>

      <div class="profile__section">
        <h3>Tool fluency</h3>
        <div class="profile__tools">
          ${c.tools.map(t => `<span class="tool-pill">${t}</span>`).join('')}
        </div>
      </div>

      <div class="profile__section">
        <h3>Recent experience</h3>
        <div class="experience">${expHTML}</div>
      </div>

      <div class="profile__actions">
        <div class="profile__contact">
          <span>Contact channels are released after engagement letter is signed.</span>
        </div>
        <button class="shortlist-btn ${isShortlisted ? 'is-shortlisted' : ''}"
                data-action="shortlist" data-id="${c.id}">
          <span class="star">${isShortlisted ? '★' : '☆'}</span>
          ${isShortlisted ? 'Shortlisted' : 'Add to shortlist'}
        </button>
      </div>
    `;
  }

  function openModal(id) {
    const c = CANDIDATES.find(x => x.id === id);
    if (!c) return;
    modalBody.innerHTML = profileHTML(c);
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function closeModal() {
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  /* ---------- shortlist panel ---------- */
  function renderShortlist() {
    shortlistCount.textContent = `${shortlisted.length} / ${CANDIDATES.length}`;

    if (shortlisted.length === 0) {
      shortlistList.innerHTML = `<li class="decision__empty">No candidates shortlisted yet. Tap the star icon on a card to add.</li>`;
      return;
    }

    const items = shortlisted.map(id => {
      const c = CANDIDATES.find(x => x.id === id);
      if (!c) return '';
      return `
        <li class="decision__item">
          <div class="decision__item-avatar" style="${avatarStyle(c)}">${c.initials}</div>
          <div>
            <div class="decision__item-name">${c.name}</div>
            <div class="decision__item-role">${c.role}</div>
          </div>
          <div class="decision__item-fit">FIT ${c.fit}</div>
          <button class="decision__item-remove" data-action="shortlist" data-id="${c.id}" aria-label="Remove">×</button>
        </li>
      `;
    }).join('');
    shortlistList.innerHTML = items;
  }

  function toggleShortlist(id) {
    const c = CANDIDATES.find(x => x.id === id);
    const idx = shortlisted.indexOf(id);
    if (idx === -1) {
      shortlisted.push(id);
      toast(`${c.name.split(' ')[0]} added to shortlist`);
    } else {
      shortlisted.splice(idx, 1);
      toast(`${c.name.split(' ')[0]} removed from shortlist`);
    }
    saveShortlist();
    renderGrid();
    renderShortlist();
    // re-render modal if open
    if (modal.getAttribute('aria-hidden') === 'false') {
      const openId = modalBody.querySelector('[data-id]')?.dataset.id;
      if (openId) openModal(openId);
    }
  }

  /* ---------- event delegation ---------- */
  document.addEventListener('click', (e) => {
    // close modal
    if (e.target.matches('[data-close]')) {
      closeModal();
      return;
    }
    // shortlist button
    const shortlistBtn = e.target.closest('[data-action="shortlist"]');
    if (shortlistBtn) {
      e.stopPropagation();
      toggleShortlist(shortlistBtn.dataset.id);
      return;
    }
    // view profile (anywhere on card)
    const card = e.target.closest('.cand');
    if (card) {
      openModal(card.dataset.id);
      return;
    }
  });

  // filter chips
  document.querySelectorAll('.chip').forEach(chip => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.chip').forEach(c => c.classList.remove('chip--active'));
      chip.classList.add('chip--active');
      activeFilter = chip.dataset.filter;
      renderGrid();
    });
  });

  // sort select
  sortSelect.addEventListener('change', (e) => {
    activeSort = e.target.value;
    renderGrid();
  });

  // clear shortlist
  document.getElementById('clear-shortlist').addEventListener('click', () => {
    if (shortlisted.length === 0) return;
    if (!confirm('Clear your shortlist?')) return;
    shortlisted = [];
    saveShortlist();
    renderGrid();
    renderShortlist();
    toast('Shortlist cleared');
  });

  // send shortlist
  document.getElementById('send-shortlist').addEventListener('click', () => {
    if (shortlisted.length === 0) {
      toast('Shortlist a candidate first');
      return;
    }
    const names = shortlisted.map(id => {
      const c = CANDIDATES.find(x => x.id === id);
      return `- ${c.name} (${c.code}) — ${c.role}`;
    }).join('\n');
    const subject = encodeURIComponent('Shortlist — Anastasis candidate portfolio');
    const body = encodeURIComponent(
      `Hi Didier,\n\nI'd like to interview the following candidates:\n\n${names}\n\nPlease schedule the next round.\n\nThanks,`
    );
    window.location.href = `mailto:didiero@anapro.co?subject=${subject}&body=${body}`;
  });

  // keyboard: ESC closes modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.getAttribute('aria-hidden') === 'false') closeModal();
  });

  /* ---------- init ---------- */
  renderGrid();
  renderShortlist();
})();
