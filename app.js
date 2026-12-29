/* =========================================================
   Scientific Computing Notion-Style App Engine
   ========================================================= */
(function () {
  const appEl = document.getElementById('app');
  const breadcrumbEl = document.getElementById('breadcrumb');
  const sidebarEl = document.getElementById('sidebar');
  const sidebarBackdrop = document.getElementById('sidebar-backdrop');
  const sidebarContent = document.getElementById('sidebar-content');
  const peekDrawer = document.getElementById('peek-drawer');
  const peekBackdrop = document.getElementById('peek-backdrop');
  const peekBody = document.getElementById('peek-body');
  const peekBreadcrumb = document.getElementById('peek-breadcrumb');
  const searchModal = document.getElementById('search-modal');
  const searchInput = document.getElementById('search-input');
  const searchResults = document.getElementById('search-results');

  let currentPeekList = [];
  let currentPeekIndex = -1;
  let currentSubbabRef = null;

  /* ---------- Helpers ---------- */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function skillPillClass(skill) {
    const s = (skill || '').toLowerCase();
    if (s.includes('super easy') || s.includes('dasar')) return 'pill-green';
    if (s.includes('easy') || s.includes('mudah')) return 'pill-blue';
    if (s.includes('medium') || s.includes('menengah')) return 'pill-orange';
    if (s.includes('hard') || s.includes('lanjut')) return 'pill-pink';
    return 'pill-gray';
  }

  const SCOPE_COLORS = ['pill-blue', 'pill-purple', 'pill-brown', 'pill-green', 'pill-yellow', 'pill-pink', 'pill-gray'];
  function scopePillClass(scope) {
    let hash = 0;
    for (let i = 0; i < scope.length; i++) hash = (hash * 31 + scope.charCodeAt(i)) | 0;
    return SCOPE_COLORS[Math.abs(hash) % SCOPE_COLORS.length];
  }

  function renderMath(container) {
    if (typeof window.renderMathInElement === 'function') {
      window.renderMathInElement(container, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false },
          { left: '\\[', right: '\\]', display: true },
          { left: '\\(', right: '\\)', display: false }
        ],
        throwOnError: false,
        strict: false
      });
    }
  }

  function getChapters() {
    return (window.CHAPTERS || []).slice().sort((a, b) => a.number - b.number);
  }

  function findChapter(num) {
    return getChapters().find(c => String(c.number) === String(num));
  }

  function findSubbab(chapNum, subId) {
    const chap = findChapter(chapNum);
    if (!chap) return null;
    const sub = chap.subbabs.find(s => s.id === subId);
    return sub ? { chap, sub } : null;
  }

  function getAllSubbabsFlat() {
    const list = [];
    for (const c of getChapters()) {
      for (const s of c.subbabs) {
        list.push({ chap: c, sub: s });
      }
    }
    return list;
  }

  function renderCodeBlock(title, code) {
    const id = 'code-' + Math.random().toString(36).slice(2, 9);
    return `
      <div class="code-block">
        <div class="code-header">
          <span>${escapeHtml(title || 'Python (NumPy / SciPy)')}</span>
          <button class="code-copy-btn" data-copy-target="${id}">Salin kode</button>
        </div>
        <pre><code id="${id}">${escapeHtml(code.trim())}</code></pre>
      </div>
    `;
  }

  function attachCopyHandlers(root) {
    root.querySelectorAll('.code-copy-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const el = document.getElementById(btn.dataset.copyTarget);
        if (!el) return;
        navigator.clipboard.writeText(el.textContent).then(() => {
          const prev = btn.textContent;
          btn.textContent = 'Tersalin ✓';
          setTimeout(() => (btn.textContent = prev), 1400);
        });
      });
    });
  }

  /* ---------- Theme ---------- */
  function initTheme() {
    const saved = localStorage.getItem('sc-theme') || 'light';
    setTheme(saved);
    document.getElementById('btn-theme').addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      setTheme(next);
    });
  }

  function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('sc-theme', theme);
    document.getElementById('icon-sun').style.display = theme === 'dark' ? 'block' : 'none';
    document.getElementById('icon-moon').style.display = theme === 'dark' ? 'none' : 'block';
  }

  /* ---------- Sidebar ---------- */
  function renderSidebar(activeChap, activeSub) {
    const chapters = getChapters();
    let html = `<a class="sidebar-bab-title" href="#home">📚 Semua Bab</a>`;
    for (const c of chapters) {
      html += `<a class="sidebar-bab-title" href="#bab/${c.number}">Bab ${c.number} : ${escapeHtml(c.title)}</a>`;
      for (const s of c.subbabs) {
        const isActive = String(activeChap) === String(c.number) && activeSub === s.id;
        html += `<a class="sidebar-sub-link ${isActive ? 'active' : ''}" href="#bab/${c.number}/${s.id}">${escapeHtml(s.code)} ${escapeHtml(s.title)}</a>`;
      }
    }
    sidebarContent.innerHTML = html;
    sidebarContent.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', closeSidebar);
    });
  }

  function openSidebar() {
    sidebarEl.classList.add('open');
    sidebarBackdrop.hidden = false;
  }
  function closeSidebar() {
    sidebarEl.classList.remove('open');
    sidebarBackdrop.hidden = true;
  }

  /* ---------- Side Peek (Contoh Soal) ---------- */
  function openPeek(list, index, chap, sub) {
    currentPeekList = list;
    currentPeekIndex = index;
    currentSubbabRef = { chap, sub };
    renderPeekContent();
    peekDrawer.classList.add('open');
    peekBackdrop.hidden = false;
  }

  function closePeek() {
    peekDrawer.classList.remove('open');
    peekBackdrop.hidden = true;
  }

  function renderPeekContent() {
    const ex = currentPeekList[currentPeekIndex];
    if (!ex) return;
    const { chap, sub } = currentSubbabRef;
    peekBreadcrumb.textContent = `${sub.code} ${sub.title} / ${ex.no}`;
    document.getElementById('btn-peek-prev').disabled = currentPeekIndex <= 0;
    document.getElementById('btn-peek-next').disabled = currentPeekIndex >= currentPeekList.length - 1;

    const scopesHtml = (ex.scope || []).map(sc => `<span class="pill ${scopePillClass(sc)}">${escapeHtml(sc)}</span>`).join('');
    const sourceBadge = ex.source ? `<span class="pill pill-purple">${escapeHtml(ex.source)}</span>` : '';

    peekBody.innerHTML = `
      <h1 class="page-title" style="font-size:28px;">${escapeHtml(ex.no)}${ex.title ? ' — ' + escapeHtml(ex.title) : ''}</h1>
      <table class="prop-table">
        <tr><td>Bab / Subbab</td><td>Bab ${chap.number} • ${escapeHtml(sub.code)} ${escapeHtml(sub.title)}</td></tr>
        <tr><td>Scope</td><td>${scopesHtml}</td></tr>
        <tr><td>Skill</td><td><span class="pill ${skillPillClass(ex.skill)}">${escapeHtml(ex.skill || 'Medium')}</span></td></tr>
        <tr><td>Sumber</td><td>${sourceBadge || '<span class="pill pill-gray">Teks</span>'}</td></tr>
      </table>
      <hr class="divider" />
      <p><strong>Soal:</strong></p>
      <div class="callout callout-gray"><div class="callout-body">${ex.problem}</div></div>
      <div class="pembahasan-label">Pembahasan (Step-by-Step)</div>
      <div class="peek-solution">${ex.solution}</div>
      ${ex.python ? `<div class="pembahasan-label">Verifikasi dengan Python</div>${renderCodeBlock('Python Verification', ex.python)}` : ''}
    `;
    renderMath(peekBody);
    attachCopyHandlers(peekBody);
    peekBody.scrollTop = 0;
  }

  /* ---------- Views ---------- */
  function renderHome() {
    const chapters = getChapters();
    const totalSubbabs = chapters.reduce((s, c) => s + c.subbabs.length, 0);
    const totalExamples = chapters.reduce((s, c) => s + c.subbabs.reduce((a, b) => a + (b.examples ? b.examples.length : 0), 0), 0);
    const totalExercises = chapters.reduce((s, c) => s + c.subbabs.reduce((a, b) => a + (b.exercises ? b.exercises.length : 0), 0), 0);

    breadcrumbEl.innerHTML = `<span class="crumb-current">Semua Bab</span>`;
    renderSidebar(null, null);

    let listHtml = chapters.map(c => {
      const exCount = c.subbabs.reduce((a, b) => a + (b.examples ? b.examples.length : 0), 0);
      const latCount = c.subbabs.reduce((a, b) => a + (b.exercises ? b.exercises.length : 0), 0);
      return `
        <li>
          <a class="chapter-link" href="#bab/${c.number}">Bab ${c.number} : ${escapeHtml(c.title)}</a>
          <span class="chapter-meta">(${c.subbabs.length} subbab · ${exCount} contoh · ${latCount} latihan)</span>
        </li>
      `;
    }).join('');

    appEl.innerHTML = `
      <h1 class="page-title">Semua Bab</h1>
      <div class="quote-block muted">
        <strong>MATH6183 – Scientific Computing</strong> · Catatan lengkap materi, penurunan rumus tahap demi tahap, contoh soal + pembahasan, kode Python, dan latihan soal.
      </div>
      <ul class="chapter-list">${listHtml}</ul>
      <div class="callout callout-green">
        <div class="callout-icon">📘</div>
        <div class="callout-body">
          <strong>Ringkasan Isi Panduan:</strong><br/>
          <em>${chapters.length} Bab Lengkap · ${totalSubbabs} Subbab · ${totalExamples} Contoh Soal + Pembahasan · ${totalExercises} Latihan Soal (Slide + Tambahan)</em><br/>
          Gunakan tombol <strong>Cari (Ctrl+K)</strong> di pojok kanan atas untuk langsung melompat ke rumus, metode, atau contoh soal mana saja.
        </div>
      </div>
    `;
    renderMath(appEl);
  }

  function renderChapterIndex(chapNum) {
    const chap = findChapter(chapNum);
    if (!chap) { renderHome(); return; }

    const exCount = chap.subbabs.reduce((a, b) => a + (b.examples ? b.examples.length : 0), 0);
    const latCount = chap.subbabs.reduce((a, b) => a + (b.exercises ? b.exercises.length : 0), 0);

    breadcrumbEl.innerHTML = `
      <a href="#home">Semua Bab</a>
      <span class="crumb-sep">/</span>
      <span class="crumb-current">Bab ${chap.number} : ${escapeHtml(chap.title)}</span>
    `;
    renderSidebar(chap.number, null);

    const subHtml = chap.subbabs.map(s => `
      <a class="subbab-item" href="#bab/${chap.number}/${s.id}">
        <span class="subbab-doc-icon">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M4 2h5.5L13 5.5V14H4V2Z" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/><path d="M9.5 2v3.5H13" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg>
        </span>
        <span class="subbab-item-title">${escapeHtml(s.code)} ${escapeHtml(s.title)}</span>
        <span class="subbab-item-desc">${(s.examples || []).length} contoh · ${(s.exercises || []).length} latihan</span>
      </a>
    `).join('');

    appEl.innerHTML = `
      <h1 class="page-title">Bab ${chap.number} : ${escapeHtml(chap.title)}</h1>
      <a class="backlink" href="#home">kembali ke Halaman Semua Bab</a>
      <div class="callout callout-gray">
        <div class="callout-icon">⏳</div>
        <div class="callout-body">
          <em>${chap.subbabs.length} Subbab · ${exCount} Contoh Soal + Pembahasan · ${latCount} Latihan Soal</em>
          ${chap.summary ? `<div style="margin-top:6px;">${chap.summary}</div>` : ''}
        </div>
      </div>
      <div class="subbab-list">${subHtml}</div>
    `;
    renderMath(appEl);
  }

  function renderSubbab(chapNum, subId) {
    const found = findSubbab(chapNum, subId);
    if (!found) { renderChapterIndex(chapNum); return; }
    const { chap, sub } = found;

    breadcrumbEl.innerHTML = `
      <a href="#home">Semua Bab</a>
      <span class="crumb-sep">/</span>
      <a href="#bab/${chap.number}">Bab ${chap.number} : ${escapeHtml(chap.title)}</a>
      <span class="crumb-sep">/</span>
      <span class="crumb-current">${escapeHtml(sub.code)} ${escapeHtml(sub.title)}</span>
    `;
    renderSidebar(chap.number, sub.id);

    // Concept Map
    const mapHtml = (sub.conceptMap && sub.conceptMap.length) ? `
      <details class="notion-toggle map-toggle">
        <summary>📌 Buka Peta Materi</summary>
        <div class="toggle-body">
          <div class="concept-map">
            ${sub.conceptMap.map((n, idx) => `<span class="map-node">${escapeHtml(n)}</span>${idx < sub.conceptMap.length - 1 ? '<span class="map-arrow">→</span>' : ''}`).join('')}
          </div>
        </div>
      </details>
    ` : '';

    // Concept & Formula Toggles
    const sectionsHtml = (sub.sections || []).map((sec, i) => `
      <details class="notion-toggle concept-toggle" ${i === 0 ? 'open' : ''}>
        <summary>${escapeHtml(sec.title)}</summary>
        <div class="toggle-body">
          ${sec.content}
          ${sec.python ? renderCodeBlock(sec.pythonTitle || 'Implementasi Python', sec.python) : ''}
        </div>
      </details>
    `).join('');

    // Inline Database for Contoh Soal
    const examples = sub.examples || [];
    const allScopes = Array.from(new Set(examples.flatMap(e => e.scope || [])));
    const allSkills = Array.from(new Set(examples.map(e => e.skill || 'Medium')));

    const dbSectionHtml = examples.length ? `
      <h2 class="section-heading">Contoh Soal</h2>
      <div class="db-toolbar">
        <div class="db-filters">
          <select id="filter-scope" class="db-select" aria-label="Filter Scope">
            <option value="">Semua Scope</option>
            ${allScopes.map(sc => `<option value="${escapeHtml(sc)}">${escapeHtml(sc)}</option>`).join('')}
          </select>
          <select id="filter-skill" class="db-select" aria-label="Filter Skill">
            <option value="">Semua Skill</option>
            ${allSkills.map(sk => `<option value="${escapeHtml(sk)}">${escapeHtml(sk)}</option>`).join('')}
          </select>
        </div>
        <input id="filter-query" class="db-search" type="text" placeholder="Cari contoh soal..." />
      </div>
      <div class="table-wrap">
        <table class="db-table">
          <thead>
            <tr>
              <th style="width:28%;">No</th>
              <th style="width:38%;">Scope</th>
              <th style="width:18%;">Skill</th>
              <th style="width:16%;">Sumber</th>
            </tr>
          </thead>
          <tbody id="examples-tbody"></tbody>
        </table>
      </div>
    ` : '';

    // Latihan Soal (Exercises)
    const exercises = sub.exercises || [];
    const exercisesHtml = exercises.length ? `
      <h2 class="section-heading">Latihan Soal</h2>
      <p style="font-size:14px;color:var(--text-muted);margin-top:0;">Coba kerjakan terlebih dahulu di kertas, lalu buka toggle <strong>Lihat Pembahasan</strong> untuk memeriksa langkah pengerjaan Anda.</p>
      ${exercises.map((ex, idx) => `
        <div class="exercise-card">
          <div class="exercise-header">
            <span class="exercise-title">${escapeHtml(ex.title || 'Latihan ' + (idx + 1))}</span>
            <div>
              ${ex.source ? `<span class="pill pill-purple">${escapeHtml(ex.source)}</span>` : ''}
              <span class="pill ${skillPillClass(ex.skill)}">${escapeHtml(ex.skill || 'Medium')}</span>
            </div>
          </div>
          <div class="exercise-problem">${ex.problem}</div>
          <details class="notion-toggle exercise-solution-toggle">
            <summary>Lihat Pembahasan Lengkap (Step-by-Step)</summary>
            <div class="toggle-body">
              ${ex.solution}
              ${ex.python ? renderCodeBlock('Verifikasi Python', ex.python) : ''}
            </div>
          </details>
        </div>
      `).join('')}
    ` : '';

    // Prev / Next Subbab
    const flat = getAllSubbabsFlat();
    const curIdx = flat.findIndex(item => item.chap.number === chap.number && item.sub.id === sub.id);
    const prevItem = curIdx > 0 ? flat[curIdx - 1] : null;
    const nextItem = curIdx >= 0 && curIdx < flat.length - 1 ? flat[curIdx + 1] : null;

    const footerNavHtml = `
      <div class="page-nav-footer">
        ${prevItem ? `
          <a class="nav-card" href="#bab/${prevItem.chap.number}/${prevItem.sub.id}">
            <span class="nav-card-label">← Sebelumnya</span>
            <span class="nav-card-title">${escapeHtml(prevItem.sub.code)} ${escapeHtml(prevItem.sub.title)}</span>
          </a>` : '<span></span>'}
        ${nextItem ? `
          <a class="nav-card" style="text-align:right;" href="#bab/${nextItem.chap.number}/${nextItem.sub.id}">
            <span class="nav-card-label">Berikutnya →</span>
            <span class="nav-card-title">${escapeHtml(nextItem.sub.code)} ${escapeHtml(nextItem.sub.title)}</span>
          </a>` : '<span></span>'}
      </div>
    `;

    appEl.innerHTML = `
      <h1 class="page-title">${escapeHtml(sub.code)} ${escapeHtml(sub.title)}</h1>
      <div class="quote-block muted">
        Bab ${chap.number} : ${escapeHtml(chap.title)} · MATH6183 Scientific Computing
      </div>
      ${mapHtml}
      <div class="toggle-controls">
        <button id="btn-expand-all" class="subtle-action-btn">Buka Semua Materi</button>
        <button id="btn-collapse-all" class="subtle-action-btn">Tutup Semua</button>
      </div>
      ${sectionsHtml}
      ${dbSectionHtml}
      ${exercisesHtml}
      ${footerNavHtml}
    `;

    renderMath(appEl);
    attachCopyHandlers(appEl);

    // Expand / Collapse All buttons
    document.getElementById('btn-expand-all').addEventListener('click', () => {
      appEl.querySelectorAll('details.concept-toggle').forEach(d => (d.open = true));
    });
    document.getElementById('btn-collapse-all').addEventListener('click', () => {
      appEl.querySelectorAll('details.concept-toggle').forEach(d => (d.open = false));
    });

    // Populate & filter Contoh Soal table
    if (examples.length) {
      const tbody = document.getElementById('examples-tbody');
      const scopeSel = document.getElementById('filter-scope');
      const skillSel = document.getElementById('filter-skill');
      const queryInp = document.getElementById('filter-query');

      function drawTable() {
        const scVal = scopeSel.value;
        const skVal = skillSel.value;
        const qVal = queryInp.value.trim().toLowerCase();

        const filtered = examples.filter(e => {
          if (scVal && !(e.scope || []).includes(scVal)) return false;
          if (skVal && (e.skill || 'Medium') !== skVal) return false;
          if (qVal) {
            const hay = `${e.no} ${e.title || ''} ${(e.scope || []).join(' ')} ${e.problem}`.toLowerCase();
            if (!hay.includes(qVal)) return false;
          }
          return true;
        });

        if (!filtered.length) {
          tbody.innerHTML = `<tr><td colspan="4" style="color:var(--text-muted);text-align:center;padding:18px;">Tidak ada contoh soal yang cocok.</td></tr>`;
          return;
        }

        tbody.innerHTML = filtered.map((ex, idx) => `
          <tr data-filtered-idx="${idx}">
            <td>
              <strong>${escapeHtml(ex.no)}</strong>${ex.title ? ` <span style="color:var(--text-muted);">— ${escapeHtml(ex.title)}</span>` : ''}
              <span class="db-open-hint">Buka</span>
            </td>
            <td>${(ex.scope || []).map(sc => `<span class="pill ${scopePillClass(sc)}">${escapeHtml(sc)}</span>`).join('')}</td>
            <td><span class="pill ${skillPillClass(ex.skill)}">${escapeHtml(ex.skill || 'Medium')}</span></td>
            <td><span class="pill ${ex.source === 'Slide' ? 'pill-purple' : 'pill-gray'}">${escapeHtml(ex.source || 'Teks')}</span></td>
          </tr>
        `).join('');

        tbody.querySelectorAll('tr[data-filtered-idx]').forEach(tr => {
          tr.addEventListener('click', () => {
            const i = Number(tr.dataset.filteredIdx);
            openPeek(filtered, i, chap, sub);
          });
        });
      }

      scopeSel.addEventListener('change', drawTable);
      skillSel.addEventListener('change', drawTable);
      queryInp.addEventListener('input', drawTable);
      drawTable();
    }
  }

  /* ---------- Search Modal ---------- */
  function openSearch() {
    searchModal.hidden = false;
    searchInput.value = '';
    renderSearchResults('');
    setTimeout(() => searchInput.focus(), 20);
  }
  function closeSearch() {
    searchModal.hidden = true;
  }

  function renderSearchResults(q) {
    const query = q.trim().toLowerCase();
    const chapters = getChapters();
    const hits = [];

    for (const c of chapters) {
      if (!query || `bab ${c.number} ${c.title}`.toLowerCase().includes(query)) {
        hits.push({
          title: `Bab ${c.number} : ${c.title}`,
          sub: `${c.subbabs.length} subbab`,
          href: `#bab/${c.number}`
        });
      }
      for (const s of c.subbabs) {
        const subText = `${s.code} ${s.title} ${(s.sections || []).map(x => x.title).join(' ')}`.toLowerCase();
        if (!query || subText.includes(query)) {
          hits.push({
            title: `${s.code} ${s.title}`,
            sub: `Bab ${c.number} : ${c.title}`,
            href: `#bab/${c.number}/${s.id}`
          });
        }
        if (query) {
          for (const ex of (s.examples || [])) {
            const exText = `${ex.no} ${ex.title || ''} ${(ex.scope || []).join(' ')}`.toLowerCase();
            if (exText.includes(query)) {
              hits.push({
                title: `${ex.no} — ${ex.title || ''}`,
                sub: `Contoh Soal · ${s.code} ${s.title}`,
                href: `#bab/${c.number}/${s.id}`
              });
            }
          }
        }
      }
    }

    const top = hits.slice(0, 24);
    if (!top.length) {
      searchResults.innerHTML = `<div style="padding:18px;text-align:center;color:var(--text-muted);font-size:14px;">Tidak ditemukan hasil untuk "${escapeHtml(q)}".</div>`;
      return;
    }

    searchResults.innerHTML = top.map(h => `
      <a class="search-item" href="${h.href}">
        <div class="search-item-title">${escapeHtml(h.title)}</div>
        <div class="search-item-sub">${escapeHtml(h.sub)}</div>
      </a>
    `).join('');

    searchResults.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', closeSearch);
    });
  }

  /* ---------- Router ---------- */
  function handleRoute() {
    closePeek();
    const raw = (window.location.hash || '#home').replace(/^#/, '');
    const parts = raw.split('/').filter(Boolean);

    if (parts[0] === 'bab' && parts[1] && parts[2]) {
      renderSubbab(parts[1], parts[2]);
    } else if (parts[0] === 'bab' && parts[1]) {
      renderChapterIndex(parts[1]);
    } else {
      renderHome();
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  /* ---------- Init ---------- */
  function init() {
    initTheme();

    document.getElementById('btn-sidebar-toggle').addEventListener('click', openSidebar);
    document.getElementById('btn-sidebar-close').addEventListener('click', closeSidebar);
    sidebarBackdrop.addEventListener('click', closeSidebar);

    document.getElementById('btn-peek-close').addEventListener('click', closePeek);
    peekBackdrop.addEventListener('click', closePeek);
    document.getElementById('btn-peek-expand').addEventListener('click', () => {
      peekDrawer.classList.toggle('expanded');
    });
    document.getElementById('btn-peek-prev').addEventListener('click', () => {
      if (currentPeekIndex > 0) { currentPeekIndex--; renderPeekContent(); }
    });
    document.getElementById('btn-peek-next').addEventListener('click', () => {
      if (currentPeekIndex < currentPeekList.length - 1) { currentPeekIndex++; renderPeekContent(); }
    });

    document.getElementById('btn-search').addEventListener('click', openSearch);
    document.getElementById('btn-search-close').addEventListener('click', closeSearch);
    searchModal.addEventListener('click', e => { if (e.target === searchModal) closeSearch(); });
    searchInput.addEventListener('input', () => renderSearchResults(searchInput.value));

    document.addEventListener('keydown', e => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        openSearch();
      } else if (e.key === 'Escape') {
        closeSearch();
        closePeek();
        closeSidebar();
      }
    });

    window.addEventListener('hashchange', handleRoute);

    // Wait briefly if KaTeX auto-render script is still loading
    if (typeof window.renderMathInElement === 'function') {
      handleRoute();
    } else {
      window.addEventListener('load', handleRoute);
    }
  }

  init();
})();
