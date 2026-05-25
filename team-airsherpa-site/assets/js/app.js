(function () {
  const root = document.documentElement;
  const buttons = document.querySelectorAll('[data-set-lang]');

  function setLang(lang) {
    root.setAttribute('data-lang', lang);
    root.setAttribute('lang', lang === 'en' ? 'en' : 'ja');
    buttons.forEach(btn => btn.classList.toggle('active', btn.dataset.setLang === lang));
  }

  buttons.forEach(btn => btn.addEventListener('click', function () { setLang(this.dataset.setLang); }));
  setLang('ja');

  const esc = (s = '') => String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

  const safeUrl = (s = '') => String(s || '').trim();
  const fetchJson = (path) => fetch(path, { cache: 'no-store' }).then(r => {
    if (!r.ok) throw new Error(path + ' ' + r.status);
    return r.json();
  });

  function updateHero(data) {
    if (!data) return;
    const q = (sel) => document.querySelector(sel);
    if (q('.subject-bar .lang-ja')) q('.subject-bar .lang-ja').textContent = data.subject_ja || '';
    if (q('.subject-bar .lang-en')) q('.subject-bar .lang-en').textContent = data.subject_en || '';
    if (q('.hero h1 .lang-ja')) q('.hero h1 .lang-ja').textContent = data.catchcopy_ja || '';
    if (q('.hero h1 .lang-en')) q('.hero h1 .lang-en').textContent = data.catchcopy_en || '';
    if (q('.hero-caption')) q('.hero-caption').textContent = data.caption || '';
    if (q('.hero-lead .lang-ja')) q('.hero-lead .lang-ja').textContent = data.lead_ja || '';
    if (q('.hero-lead .lang-en')) q('.hero-lead .lang-en').textContent = data.lead_en || '';
    if (q('.hero-text .lang-ja')) q('.hero-text .lang-ja').textContent = data.text_ja || '';
    if (q('.hero-text .lang-en')) q('.hero-text .lang-en').textContent = data.text_en || '';
    if (q('.summary-card-head strong .lang-ja')) q('.summary-card-head strong .lang-ja').textContent = data.summary_card_title_ja || '';
    if (q('.summary-card-head strong .lang-en')) q('.summary-card-head strong .lang-en').textContent = data.summary_card_title_en || '';
    const bodyJa = q('.summary-card-body > .lang-ja');
    const bodyEn = q('.summary-card-body > .lang-en');
    if (bodyJa) bodyJa.textContent = data.summary_card_body_ja || '';
    if (bodyEn) bodyEn.textContent = data.summary_card_body_en || '';
    const ul = q('.summary-card-body ul');
    if (ul && Array.isArray(data.summary_bullets)) {
      ul.innerHTML = data.summary_bullets.map(item =>
        `<li><span class="lang-ja">${esc(item.ja || '')}</span><span class="lang-en">${esc(item.en || '')}</span></li>`
      ).join('');
    }
  }

  function updateOverview(data) {
    if (!data) return;
    const section = document.querySelector('#about');
    if (!section) return;
    const titleJa = section.querySelector('.section-title h2 .lang-ja');
    const titleEn = section.querySelector('.section-title h2 .lang-en');
    const subtitle = section.querySelector('.section-title p');
    const copyJa = section.querySelector('.section-copy .lang-ja');
    const copyEn = section.querySelector('.section-copy .lang-en');
    if (titleJa) titleJa.textContent = data.title_ja || '';
    if (titleEn) titleEn.textContent = data.title_en || '';
    if (subtitle) subtitle.textContent = data.subtitle || '';
    if (copyJa) copyJa.textContent = data.copy_ja || '';
    if (copyEn) copyEn.textContent = data.copy_en || '';
    const cards = section.querySelectorAll('.cards .card');
    (data.cards || []).slice(0, cards.length).forEach((item, i) => {
      const card = cards[i];
      const num = card.querySelector('.card-num');
      const cja = card.querySelector('h3 .lang-ja');
      const cen = card.querySelector('h3 .lang-en');
      const bja = card.querySelector('p .lang-ja');
      const ben = card.querySelector('p .lang-en');
      if (num) num.textContent = item.num || '';
      if (cja) cja.textContent = item.title_ja || '';
      if (cen) cen.textContent = item.title_en || '';
      if (bja) bja.textContent = item.body_ja || '';
      if (ben) ben.textContent = item.body_en || '';
    });
  }

  function renderKeywords(data) {
    const items = (data && data.keywords) || [];
    const container = document.querySelector('.keyword-callouts');
    if (!container) return;
    items.sort((a, b) => (a.order || 0) - (b.order || 0));
    container.innerHTML = items.map(item => {
      const pos = Number(item.position || item.order || 1);
      const sideClass = item.side === 'right' ? ' right-side' : '';
      return `<div class="keyword-callout${sideClass} kc-pos-${pos}">
        <span class="kc-id">${esc(item.kw_id || '')}</span>
        <span class="kc-ja">${esc(item.ja || '')}</span>
        <span class="kc-en">${esc(item.en || '')}</span>
      </div>`;
    }).join('');
  }

  function renderMembers(data) {
    const items = (data && data.members) || [];
    const container = document.querySelector('#members .cards');
    if (!container) return;
    items.sort((a, b) => (a.order || 0) - (b.order || 0));
    container.innerHTML = items.map(item => `
      <article class="member-box">
        <div class="role-badge"><span class="lang-ja">${esc(item.role_ja || '')}</span><span class="lang-en">${esc(item.role_en || '')}</span></div>
        <div class="member-name">${esc(item.name_ja || '')}<span class="member-en">${esc(item.name_en || '')}</span></div>
        <p><span class="lang-ja">${esc(item.bio_ja || '')}</span><span class="lang-en">${esc(item.bio_en || '')}</span></p>
        <div class="source-note">${item.source_url ? `${item.source_label_ja ? `<span class="lang-ja">${esc(item.source_label_ja)}</span>` : ''}${item.source_label_en ? `<span class="lang-en">${esc(item.source_label_en)}</span>` : ''}<a href="${esc(safeUrl(item.source_url))}" target="_blank" rel="noopener noreferrer">${esc(item.source_text || item.source_url || '')}</a>` : `${item.source_label_ja ? `<span class="lang-ja">${esc(item.source_label_ja)}</span>` : ''}${item.source_label_en ? `<span class="lang-en">${esc(item.source_label_en)}</span>` : ''}`}</div>
      </article>
    `).join('');
  }

  function formatDate(dateStr) {
    if (!dateStr) return '';
    return String(dateStr).replace(/-/g, '.');
  }

  function renderNews(data) {
    const items = (data && data.news) || [];
    const container = document.querySelector('#news .news-list');
    if (!container) return;
    items.sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
    container.innerHTML = items.map(item => `
      <article class="news-item">
        <a href="${esc(safeUrl(item.link || '#'))}" target="_blank" rel="noopener noreferrer">
          <div class="news-date">${esc(formatDate(item.date || ''))}</div>
          <div class="news-body">
            <h3><span class="lang-ja">${esc(item.title_ja || '')}</span><span class="lang-en">${esc(item.title_en || '')}</span></h3>
            <p><span class="lang-ja">${esc(item.body_ja || '')}</span><span class="lang-en">${esc(item.body_en || '')}</span></p>
          </div>
        </a>
      </article>
    `).join('');
  }

  function renderPartners(data) {
    const items = (data && data.partners) || [];
    const container = document.querySelector('#partners .partner-scroll');
    if (!container) return;
    items.sort((a, b) => (a.order || 0) - (b.order || 0));
    container.innerHTML = items.map(item => `
      <a class="partner-card" href="${esc(safeUrl(item.website_url || '#'))}" target="_blank" rel="noopener noreferrer">
        <div class="partner-visual"><img src="${esc(safeUrl(item.logo_url || ''))}" alt="${esc((item.name || '') + ' ロゴ')}"></div>
        <div class="partner-card-body"><h3>${esc(item.name || '')}</h3><p>${esc(item.website_url || '')}</p></div>
      </a>
    `).join('');
  }

  Promise.allSettled([
    fetchJson('/content/hero.json').then(updateHero),
    fetchJson('/content/overview.json').then(updateOverview),
    fetchJson('/content/keywords.json').then(renderKeywords),
    fetchJson('/content/members.json').then(renderMembers),
    fetchJson('/content/news.json').then(renderNews),
    fetchJson('/content/partners.json').then(renderPartners),
  ]).then(results => {
    const failures = results.filter(r => r.status === 'rejected');
    if (failures.length) console.warn('Some CMS content failed to load; fallback HTML remains visible.', failures);
  });
})();
