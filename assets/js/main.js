/*
 * Portfolio Aness Khenichil : interactions de la page.
 * Langue FR/EN, thème, compétences, réalisations et fiches détaillées, tableau E5,
 * fil de veille, parcours, animations, fond réseau et fenêtre d'aperçu.
 */
(function () {
    'use strict';

    const $ = (s, r = document) => r.querySelector(s);
    const $$ = (s, r = document) => [...r.querySelectorAll(s)];
    const root = document.documentElement;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const L = () => (root.dataset.lang === 'en' ? 'en' : 'fr');
    const tr = v => (v && typeof v === 'object' && !Array.isArray(v)) ? (v[L()] ?? v.fr) : v;
    const ui = k => window.UI[L()][k];
    const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const safeUrl = u => /^https?:\/\//i.test(u || '') ? u : '#';

    const C = window.COMPETENCES, R = window.REALISATIONS, G = window.GROUPS;
    const byId = Object.fromEntries(C.map(c => [c.id, c]));
    const countFor = id => R.filter(r => r.comps.includes(id)).length;
    const state = { comp: 'all', ctx: 'all', sheet: -1 };

    /* ================= Apparition au défilement ================= */
    const revealIO = 'IntersectionObserver' in window && !reduced ? new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (!e.isIntersecting) return;
            e.target.classList.add('in');
            revealIO.unobserve(e.target);
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }) : null;
    function observeReveal(scope = document) {
        $$('.reveal:not(.in)', scope).forEach(el => revealIO ? revealIO.observe(el) : el.classList.add('in'));
    }

    /* ================= Thème ================= */
    const themeBtn = $('#theme-btn');
    const themeMeta = $('meta[name="theme-color"]');
    function paintThemeButton() {
        const dark = root.dataset.theme !== 'light';
        themeBtn.innerHTML = `<i class="fas ${dark ? 'fa-sun' : 'fa-moon'}" aria-hidden="true"></i>`;
        themeBtn.setAttribute('aria-label', dark ? ui('themeToLight') : ui('themeToDark'));
        themeMeta.content = dark ? '#07080a' : '#f6f7f9';
    }
    function setTheme(t) {
        const next = t === 'light' || t === 'dark' ? t : (root.dataset.theme === 'dark' ? 'light' : 'dark');
        root.dataset.theme = next;
        try { localStorage.setItem('theme', next); } catch (e) {}
        paintThemeButton();
        document.dispatchEvent(new CustomEvent('themechange'));
        return next;
    }
    themeBtn.addEventListener('click', () => setTheme());

    /* ================= Langue ================= */
    function applyStaticI18n() {
        document.title = ui('title');
        $('meta[name="description"]').content = ui('description');
        $('#lang-sr').textContent = ui('langSwitch') + ' : ';
        $('#term-input').setAttribute('aria-label', ui('termLabel'));
        const search = $('#feed-search');
        search.placeholder = ui('feedSearch');
        search.setAttribute('aria-label', ui('feedSearch'));
        $('#drawer-close').setAttribute('aria-label', ui('close'));
        $('#viewer-close').setAttribute('aria-label', ui('close'));
        $('#viewer-newtab .label').textContent = ui('viewerTab');
        $('#drawer-prev .label').textContent = ui('prev');
        $('#drawer-next .label').textContent = ui('next');
        $$('.cert-thumb img').forEach(img => {
            const a = img.closest('a');
            img.alt = (L() === 'fr' ? 'Certificat Cisco : ' : 'Cisco certificate: ') + a.dataset['title' + (L() === 'fr' ? 'Fr' : 'En')];
        });
        paintThemeButton();
        setMenu(nav.classList.contains('menu-open'));
    }
    function setLang(l) {
        if (l !== 'fr' && l !== 'en') l = L() === 'fr' ? 'en' : 'fr';
        root.lang = l;
        root.dataset.lang = l;
        try { localStorage.setItem('lang', l); } catch (e) {}
        try {
            const u = new URL(location.href);
            if (l === 'en') u.searchParams.set('lang', 'en'); else u.searchParams.delete('lang');
            history.replaceState(history.state, '', u);
        } catch (e) {}
        applyStaticI18n();
        renderAll();
        Feed.render();
        Typed.restart();
        if (window.Terminal) window.Terminal.reset();
        if (state.sheet >= 0) renderSheet();
    }
    $('#lang-btn').addEventListener('click', () => setLang());

    /* ================= Navigation ================= */
    const nav = $('#nav');
    const navLinks = $('#nav-links');
    const menuBtn = $('#menu-btn');
    function setMenu(open) {
        navLinks.classList.toggle('open', open);
        nav.classList.toggle('menu-open', open);
        menuBtn.setAttribute('aria-expanded', String(open));
        menuBtn.setAttribute('aria-label', open ? ui('menuClose') : ui('menuOpen'));
        menuBtn.innerHTML = `<i class="fas ${open ? 'fa-xmark' : 'fa-bars'}" aria-hidden="true"></i>`;
    }
    menuBtn.addEventListener('click', () => setMenu(!navLinks.classList.contains('open')));
    navLinks.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && navLinks.classList.contains('open')) setMenu(false); });

    // Barre de progression, navigation opaque, bouton haut de page
    const progress = $('#progress'), toTop = $('#to-top');
    let ticking = false;
    function onScroll() {
        ticking = false;
        const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
        progress.style.setProperty('--p', h > 0 ? (y / h).toFixed(4) : 0);
        nav.classList.toggle('scrolled', y > 12);
        toTop.classList.toggle('show', y > 800);
    }
    addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
    onScroll();
    toTop.addEventListener('click', () => scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' }));

    // Lien actif selon la section visible
    if ('IntersectionObserver' in window) {
        const links = $$('a', navLinks);
        const spy = new IntersectionObserver(entries => {
            entries.forEach(e => {
                if (!e.isIntersecting) return;
                links.forEach(a => {
                    const on = a.getAttribute('href') === '#' + e.target.id;
                    a.classList.toggle('active', on);
                    if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
                });
            });
        }, { rootMargin: '-45% 0px -50% 0px' });
        links.map(a => $(a.getAttribute('href'))).filter(Boolean).forEach(s => spy.observe(s));
    }

    function goTo(id) {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    }

    /* ================= Halo des cartes ================= */
    if (matchMedia('(hover: hover)').matches) {
        document.addEventListener('pointermove', e => {
            const card = e.target.closest && e.target.closest('.card');
            if (!card) return;
            const r = card.getBoundingClientRect();
            card.style.setProperty('--mx', `${e.clientX - r.left}px`);
            card.style.setProperty('--my', `${e.clientY - r.top}px`);
        }, { passive: true });
    }

    /* ================= Rôle tapé au clavier ================= */
    const Typed = (function () {
        const el = $('#role-typed'), sr = $('#role-sr');
        let timer = null, gen = 0;
        function restart() {
            clearTimeout(timer);
            const roles = ui('roles');
            sr.textContent = roles.join(', ');
            if (reduced) { el.textContent = roles[0]; return; }
            const g = ++gen;
            let i = 0, j = 0, deleting = false;
            el.textContent = '';
            (function tick() {
                if (g !== gen) return;
                const word = roles[i];
                if (!deleting) {
                    el.textContent = word.slice(0, ++j);
                    if (j === word.length) { deleting = true; timer = setTimeout(tick, 2000); return; }
                    timer = setTimeout(tick, 55 + Math.random() * 40);
                } else {
                    el.textContent = word.slice(0, --j);
                    if (j === 0) { deleting = false; i = (i + 1) % roles.length; timer = setTimeout(tick, 350); return; }
                    timer = setTimeout(tick, 28);
                }
            })();
        }
        return { restart };
    })();

    /* ================= Compteurs ================= */
    function animateCount(el) {
        const end = +el.dataset.count, suffix = el.dataset.suffix || '';
        if (reduced) { el.textContent = end + suffix; return; }
        const start = performance.now(), dur = 1300;
        (function frame(now) {
            const p = Math.min(1, (now - start) / dur), eased = 1 - Math.pow(1 - p, 4);
            el.textContent = Math.round(end * eased) + suffix;
            if (p < 1) requestAnimationFrame(frame);
        })(start);
    }
    if ('IntersectionObserver' in window && !reduced) {
        const countIO = new IntersectionObserver(entries => entries.forEach(e => {
            if (e.isIntersecting) { animateCount(e.target); countIO.unobserve(e.target); }
        }), { threshold: 0.6 });
        $$('[data-count]').forEach(el => { el.textContent = '0' + (el.dataset.suffix || ''); countIO.observe(el); });
    }

    /* ================= Bandeau des technologies (boucle continue) ================= */
    const mList = $('.marquee-list');
    if (mList) {
        const clone = mList.cloneNode(true);
        clone.setAttribute('aria-hidden', 'true');
        mList.parentNode.appendChild(clone);
    }

    /* ================= Compétences ================= */
    function renderCompetences() {
        const total = R.length;
        $('#comp-grid').innerHTML = C.map((c, i) => {
            const n = countFor(c.id);
            return `<article class="card comp-card reveal${state.comp === c.id ? ' active' : ''}" data-comp="${c.id}" style="--d:${i % 3}">
                <div class="comp-top"><span class="comp-badge">${c.id}</span><span class="muted tiny">${esc(tr(c.short))}</span></div>
                <h3>${esc(tr(c.title))}</h3>
                <ul>${c.items.map(it => `<li>${esc(tr(it))}</li>`).join('')}</ul>
                <div class="meter" role="img" aria-label="${esc(ui('meterLabel')(n, total))}">
                    <div class="meter-row"><span class="muted">${esc(ui('meterShort'))}</span><strong>${n}<span class="muted">/${total}</span></strong></div>
                    <div class="meter-track"><div class="meter-fill" style="--w:${(n / total * 100).toFixed(1)}%"></div></div>
                </div>
                <button class="count" type="button">${esc(ui('compShow')(n))} <i class="fas fa-arrow-down" aria-hidden="true"></i></button>
            </article>`;
        }).join('');
        observeReveal($('#comp-grid'));
    }
    $('#comp-grid').addEventListener('click', e => {
        const card = e.target.closest('.comp-card');
        if (!card) return;
        state.ctx = 'all';
        setFilter(card.dataset.comp);
        goTo('realisations');
    });

    /* ================= Réalisations ================= */
    function renderFilters() {
        const ctx = [['all', ui('all')], ['formation', ui('formation')], ['alternance', ui('alternance')]];
        $('#ctx-filters').innerHTML = ctx.map(([v, label]) => {
            const n = v === 'all' ? R.length : R.filter(r => r.group === v).length;
            return `<button type="button" data-ctx="${v}" aria-pressed="${state.ctx === v}">${esc(label)} <span class="muted">${n}</span></button>`;
        }).join('');
        $('#filters').innerHTML = `<button class="chip" type="button" data-f="all" aria-pressed="${state.comp === 'all'}">${esc(ui('all'))}</button>` +
            C.map(c => `<button class="chip" type="button" data-f="${c.id}" aria-pressed="${state.comp === c.id}" title="${esc(tr(c.title))}">${c.id} · ${esc(tr(c.short))}<span class="n">${countFor(c.id)}</span></button>`).join('');
    }
    $('#ctx-filters').addEventListener('click', e => {
        const b = e.target.closest('button');
        if (!b) return;
        state.ctx = b.dataset.ctx;
        applyFilters(true);
    });
    $('#filters').addEventListener('click', e => {
        const b = e.target.closest('.chip');
        if (b) setFilter(b.dataset.f);
    });

    function cardHtml(r, idx) {
        const techs = r.techs.map(tr);
        const shown = techs.slice(0, 4).map(x => `<span class="tag">${esc(x)}</span>`).join('') + (techs.length > 4 ? `<span class="tag">+${techs.length - 4}</span>` : '');
        const tag = r.group === 'formation'
            ? `<i class="fas fa-graduation-cap" aria-hidden="true"></i> ${esc(ui('formation'))}`
            : `<i class="fas fa-building" aria-hidden="true"></i> ${esc(ui('alternanceTag'))}`;
        const docs = r.links.filter(l => l.kind === 'doc').length;
        return `<article class="card real reveal" id="real-${r.slug}" data-i="${idx}" data-comps="${r.comps.join(' ')}" data-group="${r.group}" style="--d:${idx % 2}">
            <div class="real-top"><span class="real-icon"><i class="fas ${r.icon}" aria-hidden="true"></i></span><span class="tag">${tag}</span></div>
            <span class="period"><i class="far fa-calendar" aria-hidden="true"></i>${esc(tr(r.period))}</span>
            <h3>${esc(tr(r.title))}</h3>
            <p>${esc(tr(r.summary))}</p>
            <div class="comps">${r.comps.map(c => `<span class="comp-badge" title="${esc(tr(byId[c].title))}">${c}<span class="sr-only"> : ${esc(tr(byId[c].title))}</span></span>`).join('')}</div>
            <div class="techs">${shown}</div>
            <div class="real-foot">
                <button class="btn ghost sm open-sheet" type="button">${esc(ui('openSheet'))} <i class="fas fa-arrow-right" aria-hidden="true"></i></button>
                ${docs ? `<span class="docs" title="${esc(ui('docs'))}"><i class="fas fa-paperclip" aria-hidden="true"></i> ${docs}<span class="sr-only"> ${esc(ui('docs'))}</span></span>` : ''}
            </div>
            <div class="real-print"><strong>${esc(ui('context'))} :</strong> ${esc(tr(r.context))}<br><strong>${esc(ui('goals'))} :</strong> ${esc(tr(r.goals))}<br><strong>${esc(ui('done'))} :</strong> ${tr(r.done).map(esc).join(' ; ')}</div>
        </article>`;
    }
    function renderRealisations() {
        $('#real-list').innerHTML = Object.keys(G).map(g =>
            `<div class="real-group" data-group="${g}">
                <h3 class="group-title">${esc(tr(G[g]))}</h3>
                <div class="grid g3">${R.map((r, i) => r.group === g ? cardHtml(r, i) : '').join('')}</div>
            </div>`).join('');
        applyFilters(false);
        observeReveal($('#real-list'));
    }
    function applyFilters(fromUser) {
        let visible = 0;
        $$('.real').forEach(el => {
            const ok = (state.comp === 'all' || el.dataset.comps.split(' ').includes(state.comp)) && (state.ctx === 'all' || el.dataset.group === state.ctx);
            el.classList.toggle('hidden', !ok);
            if (ok) { visible++; if (fromUser) el.classList.add('in'); }
        });
        $$('.real-group').forEach(g => g.classList.toggle('hidden', !g.querySelector('.real:not(.hidden)')));
        $$('#filters .chip').forEach(c => c.setAttribute('aria-pressed', String(c.dataset.f === state.comp)));
        $$('#ctx-filters button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.ctx === state.ctx)));
        $$('.comp-card').forEach(c => c.classList.toggle('active', c.dataset.comp === state.comp));
        $('#results-count').textContent = ui('nResults')(visible);
        $('#real-empty').hidden = visible > 0;
    }
    function setFilter(f) { state.comp = f; applyFilters(true); }
    $('#real-reset').addEventListener('click', () => { state.ctx = 'all'; setFilter('all'); });

    $('#real-list').addEventListener('click', e => {
        const card = e.target.closest('.real');
        if (!card || e.target.closest('a')) return;
        openSheet(+card.dataset.i);
    });

    /* ================= Fiche détaillée ================= */
    const drawer = $('#drawer');
    let lastFocus = null;
    function renderSheet() {
        const r = R[state.sheet];
        const tag = r.group === 'formation' ? ui('formation') : ui('alternanceTag');
        $('#drawer-meta').innerHTML = `<span class="tag"><i class="fas ${r.group === 'formation' ? 'fa-graduation-cap' : 'fa-building'}" aria-hidden="true"></i> ${esc(tag)}</span><span class="period"><i class="far fa-calendar" aria-hidden="true"></i> ${esc(tr(r.period))}</span>`;
        const docs = r.links.length
            ? `<div class="d-docs">${r.links.map(l => l.kind === 'ext'
                ? `<a class="btn ghost sm" href="${l.href}" target="_blank" rel="noopener">${esc(tr(l.label))} <i class="fas fa-arrow-up-right-from-square" aria-hidden="true"></i></a>`
                : `<a class="btn primary sm" href="${l.href}" target="_blank" rel="noopener"><i class="fas ${/\.pdf$/i.test(l.href) ? 'fa-file-pdf' : 'fa-display'}" aria-hidden="true"></i> ${esc(tr(l.label))}</a>`).join('')}</div>`
            : `<p class="d-note"><i class="fas fa-circle-info accent" aria-hidden="true"></i> ${esc(ui('noDocs'))}</p>`;
        $('#drawer-body').innerHTML = `
            <span class="d-icon"><i class="fas ${r.icon}" aria-hidden="true"></i></span>
            <h2 id="drawer-title">${esc(tr(r.title))}</h2>
            <p class="d-summary">${esc(tr(r.summary))}</p>
            <h3>${esc(ui('skills'))}</h3>
            <ul class="d-comps">${r.comps.map(c => `<li><span class="comp-badge">${c}</span>${esc(tr(byId[c].title))}</li>`).join('')}</ul>
            <h3>${esc(ui('context'))}</h3><p class="d-text">${esc(tr(r.context))}</p>
            <h3>${esc(ui('goals'))}</h3><p class="d-text">${esc(tr(r.goals))}</p>
            <h3>${esc(ui('done'))}</h3>
            <ul class="d-done">${tr(r.done).map(d => `<li><i class="fas fa-check" aria-hidden="true"></i><span>${esc(d)}</span></li>`).join('')}</ul>
            <h3>${esc(ui('tech'))}</h3>
            <div class="d-techs">${r.techs.map(x => `<span class="tag">${esc(tr(x))}</span>`).join('')}</div>
            <h3>${esc(ui('docs'))}</h3>${docs}`;
        $('#drawer-pos').textContent = `${state.sheet + 1} ${ui('of')} ${R.length}`;
        $('#drawer-body').scrollTop = 0;
    }
    function openSheet(i, { updateHash = true } = {}) {
        if (i < 0 || i >= R.length) return;
        if (state.sheet < 0) lastFocus = document.activeElement;
        state.sheet = i;
        renderSheet();
        drawer.hidden = false;
        document.body.classList.add('no-scroll');
        if (updateHash) history.replaceState(history.state, '', '#fiche-' + R[i].slug);
        $('#drawer-close').focus({ preventScroll: true });
    }
    function closeSheet() {
        if (state.sheet < 0) return;
        const slug = R[state.sheet].slug;
        state.sheet = -1;
        drawer.hidden = true;
        document.body.classList.remove('no-scroll');
        history.replaceState(history.state, '', location.pathname + location.search + '#realisations');
        const card = document.getElementById('real-' + slug);
        if (lastFocus && document.contains(lastFocus) && lastFocus !== document.body) lastFocus.focus({ preventScroll: true });
        else if (card) card.querySelector('.open-sheet').focus({ preventScroll: true });
    }
    drawer.addEventListener('click', e => { if (e.target.closest('[data-close]')) closeSheet(); });
    $('#drawer-prev').addEventListener('click', () => openSheet((state.sheet - 1 + R.length) % R.length));
    $('#drawer-next').addEventListener('click', () => openSheet((state.sheet + 1) % R.length));
    document.addEventListener('keydown', e => {
        if (state.sheet < 0 || !$('#viewer').hidden) return;
        if (e.key === 'Escape') closeSheet();
        else if (e.key === 'ArrowRight' && !e.target.closest('input')) openSheet((state.sheet + 1) % R.length);
        else if (e.key === 'ArrowLeft' && !e.target.closest('input')) openSheet((state.sheet - 1 + R.length) % R.length);
        else if (e.key === 'Tab') trapFocus(e, $('.drawer-panel'));
    });
    function trapFocus(e, box) {
        const f = $$('a[href], button:not([disabled]), input, iframe, [tabindex]:not([tabindex="-1"])', box).filter(el => el.offsetParent !== null || el.tagName === 'IFRAME');
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
    function openFromHash() {
        const m = location.hash.match(/^#fiche-(.+)$/);
        if (!m) return;
        const i = R.findIndex(r => r.slug === m[1]);
        if (i >= 0) openSheet(i, { updateHash: false });
    }
    addEventListener('hashchange', openFromHash);

    /* ================= Tableau de synthèse ================= */
    function renderTable() {
        const table = $('#synth-table');
        $$('thead, tbody, tfoot', table).forEach(n => n.remove());
        let html = `<thead><tr><th scope="col">${esc(ui('tableHead'))}</th><th scope="col">${esc(ui('period'))}</th>` +
            C.map(c => `<th scope="col" title="${esc(tr(c.title))}"><span class="c">${c.id}</span>${esc(tr(c.short))}</th>`).join('') + '</tr></thead><tbody>';
        Object.keys(G).forEach(g => {
            html += `<tr class="group-row"><td colspan="${C.length + 2}">${esc(tr(G[g]))}</td></tr>`;
            R.forEach((r, i) => {
                if (r.group !== g) return;
                html += `<tr class="row" data-i="${i}" tabindex="0"><th scope="row">${esc(tr(r.title))}</th><td class="period">${esc(tr(r.period))}</td>` +
                    C.map(c => `<td>${r.comps.includes(c.id) ? `<span class="tick" aria-hidden="true"><i class="fas fa-check"></i></span><span class="sr-only">${esc(ui('yes'))}</span>` : ''}</td>`).join('') + '</tr>';
            });
        });
        html += `</tbody><tfoot><tr><th scope="row">${esc(ui('total'))}</th><td></td>${C.map(c => `<td>${countFor(c.id)}</td>`).join('')}</tr></tfoot>`;
        table.insertAdjacentHTML('beforeend', html);
        $('#legend').innerHTML = C.map(c => `<span><strong>${c.id}</strong>${esc(tr(c.title))}</span>`).join('');
    }
    const table = $('#synth-table');
    table.addEventListener('click', e => { const row = e.target.closest('tr.row'); if (row) openSheet(+row.dataset.i); });
    table.addEventListener('keydown', e => { const row = e.target.closest('tr.row'); if (row && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); openSheet(+row.dataset.i); } });
    table.addEventListener('mouseover', e => {
        const cell = e.target.closest('td, th');
        $$('.col-hl', table).forEach(c => c.classList.remove('col-hl'));
        if (!cell || cell.cellIndex < 2 || cell.closest('.group-row')) return;
        $$('tr', table).forEach(row => { if (!row.classList.contains('group-row') && row.cells[cell.cellIndex]) row.cells[cell.cellIndex].classList.add('col-hl'); });
    });
    table.addEventListener('mouseleave', () => $$('.col-hl', table).forEach(c => c.classList.remove('col-hl')));

    /* ================= Fil de veille ================= */
    const Feed = (function () {
        const list = $('#feed-list'), status = $('#feed-status'), more = $('#feed-more');
        const st = { items: [], updated: null, mode: 'theme', source: 'all', q: '', limit: 8, loaded: false, error: false };
        const rtf = () => new Intl.RelativeTimeFormat(L(), { numeric: 'auto' });
        function relative(d) {
            if (!d) return '';
            const diff = (new Date(d) - Date.now()) / 1000, a = Math.abs(diff);
            if (a < 3600) return rtf().format(Math.round(diff / 60), 'minute');
            if (a < 86400) return rtf().format(Math.round(diff / 3600), 'hour');
            if (a < 86400 * 7) return rtf().format(Math.round(diff / 86400), 'day');
            return new Date(d).toLocaleDateString(L() === 'fr' ? 'fr-FR' : 'en-US', { day: 'numeric', month: 'short', year: 'numeric' });
        }
        function filtered() {
            const q = st.q.trim().toLowerCase();
            return st.items.filter(i => (st.mode === 'all' || i.theme) && (st.source === 'all' || i.source === st.source) &&
                (!q || (i.title + ' ' + (i.summary || '') + ' ' + i.source).toLowerCase().includes(q)));
        }
        function render() {
            $('#feed-mode').innerHTML = [['theme', ui('feedTheme')], ['all', ui('feedAll')]]
                .map(([v, label]) => `<button type="button" data-mode="${v}" aria-pressed="${st.mode === v}">${esc(label)}</button>`).join('');
            const sources = [...new Set(st.items.map(i => i.source))].sort();
            $('#feed-sources').innerHTML = `<button class="chip" type="button" data-src="all" aria-pressed="${st.source === 'all'}">${esc(ui('feedAllSources'))}</button>` +
                sources.map(s => `<button class="chip" type="button" data-src="${esc(s)}" aria-pressed="${st.source === s}">${esc(s)}</button>`).join('');
            if (!st.loaded) { list.innerHTML = `<li class="empty">${esc(st.error ? ui('feedError') : ui('feedLoading'))}</li>`; more.hidden = true; return; }
            const items = filtered();
            list.innerHTML = items.length ? items.slice(0, st.limit).map(i => `<li>
                <div class="meta"><span class="tag">${esc(i.source)}</span><span>${esc(relative(i.date))}</span>${i.theme ? `<span class="theme-badge"><i class="fas fa-shield-halved" aria-hidden="true"></i> ${esc(ui('themeBadge'))}</span>` : ''}</div>
                <a href="${esc(safeUrl(i.link))}" target="_blank" rel="noopener">${esc(i.title)}</a>
                ${i.summary ? `<p>${esc(i.summary)}</p>` : ''}
            </li>`).join('') : `<li class="empty">${esc(ui('feedEmpty'))}</li>`;
            more.hidden = items.length <= st.limit;
            more.textContent = ui('feedMore');
            if (st.updated) status.textContent = ui('feedUpdated')(relative(st.updated));
        }
        $('#feed-mode').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { st.mode = b.dataset.mode; st.limit = 8; render(); } });
        $('#feed-sources').addEventListener('click', e => { const b = e.target.closest('.chip'); if (b) { st.source = b.dataset.src; st.limit = 8; render(); } });
        $('#feed-search').addEventListener('input', e => { st.q = e.target.value; st.limit = 8; render(); });
        more.addEventListener('click', () => { st.limit += 8; render(); });
        function load() {
            render();
            fetch('veille.json', { cache: 'no-cache' })
                .then(r => r.json())
                .then(d => {
                    st.items = Array.isArray(d.items) ? d.items : [];
                    st.updated = d.updated;
                    st.loaded = true;
                    if (st.items.filter(i => i.theme).length < 3) st.mode = 'all';
                    render();
                })
                .catch(() => { st.error = true; render(); });
        }
        return { load, render };
    })();

    /* ================= Parcours ================= */
    function layoutTimeline() {
        let k = 0;
        $$('.tl-item').forEach(li => { if (!li.classList.contains('hidden')) li.classList.toggle('right', k++ % 2 === 1); });
    }
    $('#tl-filters').addEventListener('click', e => {
        const b = e.target.closest('button');
        if (!b) return;
        $$('#tl-filters button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
        $$('.tl-item').forEach(li => {
            const show = b.dataset.tl === 'all' || li.dataset.type === b.dataset.tl;
            li.classList.toggle('hidden', !show);
            if (show) li.classList.add('in');
        });
        layoutTimeline();
    });

    /* ================= Contact ================= */
    const toast = $('#toast');
    let toastTimer = null;
    function showToast(msg) {
        toast.textContent = msg;
        toast.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
    }
    $('#copy-email').addEventListener('click', e => {
        const mail = e.currentTarget.dataset.email;
        (navigator.clipboard ? navigator.clipboard.writeText(mail) : Promise.reject())
            .then(() => showToast(ui('copied')))
            .catch(() => showToast(ui('copyFail')));
    });

    /* ================= Fenêtre d'aperçu (PDF et présentations) ================= */
    const Viewer = (function () {
        const viewer = $('#viewer'), frame = $('#viewer-frame'), title = $('#viewer-title'), newTab = $('#viewer-newtab'), closeBtn = $('#viewer-close');
        let last = null;
        const mobile = matchMedia('(max-width: 700px), (pointer: coarse)').matches;
        function open(url, label) {
            last = document.activeElement;
            title.textContent = label;
            frame.title = label;
            newTab.href = url;
            frame.src = url;
            viewer.hidden = false;
            viewer.classList.add('open');
            document.body.classList.add('no-scroll');
            closeBtn.focus();
        }
        function close() {
            viewer.classList.remove('open');
            viewer.hidden = true;
            frame.src = 'about:blank';
            if (state.sheet < 0) document.body.classList.remove('no-scroll');
            if (last && document.contains(last)) last.focus({ preventScroll: true });
        }
        function labelFor(a) {
            const k = 'title' + (L() === 'fr' ? 'Fr' : 'En');
            if (a.dataset[k]) return a.dataset[k];
            if (a.closest('.drawer')) return $('#drawer-title').textContent + ' · ' + a.innerText.trim();
            return a.innerText.trim() || ui('document');
        }
        document.addEventListener('click', e => {
            const a = e.target.closest('a[href]');
            if (!a || a.closest('#viewer') || a.hasAttribute('download') || e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) return;
            const url = new URL(a.href, location.href);
            if (url.origin !== location.origin) return;
            const isPdf = /\.pdf$/i.test(url.pathname);
            const isPage = /\.html$/i.test(url.pathname) && !/\/(index\.html)?$/i.test(url.pathname);
            if (!isPdf && !isPage) return;
            if (isPdf && mobile) return;
            e.preventDefault();
            if (isPage) url.searchParams.set('lang', L()); // la présentation s'affiche dans la langue du portfolio
            open(url.href, labelFor(a));
        });
        closeBtn.addEventListener('click', close);
        viewer.addEventListener('click', e => { if (e.target === viewer) close(); });
        document.addEventListener('keydown', e => {
            if (viewer.hidden) return;
            if (e.key === 'Escape') { e.stopImmediatePropagation(); close(); }
            if (e.key === 'Tab') trapFocus(e, viewer);
        }, true);
        frame.addEventListener('load', () => {
            try { frame.contentWindow.document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); }); } catch (err) {}
        });
        return { open };
    })();
    function openCv() {
        const url = L() === 'fr' ? 'documents/CV-Aness-Khenichil.pdf' : 'documents/CV-Aness-Khenichil-EN.pdf';
        if (matchMedia('(max-width: 700px), (pointer: coarse)').matches) window.open(url, '_blank', 'noopener');
        else Viewer.open(url, L() === 'fr' ? 'CV · Aness Khenichil' : 'Resume · Aness Khenichil');
    }

    /* ================= Fond réseau animé ================= */
    (function network() {
        const canvas = $('#net'), hero = $('#accueil');
        if (!canvas || !canvas.getContext) return;
        const ctx = canvas.getContext('2d');
        let w = 0, h = 0, nodes = [], packets = [], raf = 0, visible = true;
        const mouse = { x: -9999, y: -9999 };
        const LINK = 150;
        function palette() {
            return root.dataset.theme === 'light'
                ? { node: '194,65,12', hub: '3,105,161', link: '15,23,42', linkA: 0.12 }
                : { node: '255,140,60', hub: '0,212,255', link: '255,255,255', linkA: 0.1 };
        }
        function resize() {
            const r = canvas.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2);
            w = r.width; h = r.height;
            canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            const n = Math.max(24, Math.min(85, Math.round(w * h / 17000)));
            nodes = Array.from({ length: n }, () => ({
                x: Math.random() * w, y: Math.random() * h,
                vx: (Math.random() - 0.5) * 0.32, vy: (Math.random() - 0.5) * 0.32,
                r: Math.random() * 1.4 + 1.1, hub: Math.random() < 0.14
            }));
            packets = [];
        }
        function draw(animate) {
            const p = palette();
            ctx.clearRect(0, 0, w, h);
            for (const n of nodes) {
                if (animate) {
                    n.x += n.vx; n.y += n.vy;
                    if (n.x < 0 || n.x > w) n.vx *= -1;
                    if (n.y < 0 || n.y > h) n.vy *= -1;
                    const dx = mouse.x - n.x, dy = mouse.y - n.y, d = Math.hypot(dx, dy);
                    if (d < 180 && d > 1) { n.x += dx / d * 0.25; n.y += dy / d * 0.25; }
                }
            }
            for (let i = 0; i < nodes.length; i++) {
                const a = nodes[i];
                for (let j = i + 1; j < nodes.length; j++) {
                    const b = nodes[j], d = Math.hypot(a.x - b.x, a.y - b.y);
                    if (d < LINK) {
                        ctx.strokeStyle = `rgba(${p.link},${(1 - d / LINK) * p.linkA * 2.2})`;
                        ctx.lineWidth = 1;
                        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
                    }
                }
                const near = Math.hypot(mouse.x - a.x, mouse.y - a.y) < 160;
                ctx.fillStyle = `rgba(${a.hub ? p.hub : p.node},${near ? 0.95 : 0.6})`;
                ctx.beginPath(); ctx.arc(a.x, a.y, a.hub ? a.r + 1.3 : a.r, 0, Math.PI * 2); ctx.fill();
            }
            if (!animate) return;
            // Paquets qui circulent entre deux nœuds voisins
            if (packets.length < 7 && Math.random() < 0.06) {
                const a = nodes[Math.floor(Math.random() * nodes.length)];
                const b = nodes.filter(n => n !== a && Math.hypot(n.x - a.x, n.y - a.y) < LINK)[0];
                if (b) packets.push({ a, b, t: 0 });
            }
            packets = packets.filter(k => (k.t += 0.018) < 1 && Math.hypot(k.a.x - k.b.x, k.a.y - k.b.y) < LINK * 1.2);
            for (const k of packets) {
                const x = k.a.x + (k.b.x - k.a.x) * k.t, y = k.a.y + (k.b.y - k.a.y) * k.t;
                ctx.fillStyle = `rgba(${p.hub},0.95)`;
                ctx.shadowColor = `rgba(${p.hub},0.9)`; ctx.shadowBlur = 10;
                ctx.beginPath(); ctx.arc(x, y, 2.2, 0, Math.PI * 2); ctx.fill();
                ctx.shadowBlur = 0;
            }
        }
        function loop() { draw(true); raf = requestAnimationFrame(loop); }
        function start() { if (!raf && visible && !document.hidden && !reduced) loop(); }
        function stop() { cancelAnimationFrame(raf); raf = 0; }
        resize();
        draw(false);
        if (reduced) return;
        let rt = null;
        addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { resize(); draw(false); }, 150); });
        hero.addEventListener('pointermove', e => { const r = canvas.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; }, { passive: true });
        hero.addEventListener('pointerleave', () => { mouse.x = mouse.y = -9999; });
        document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
        document.addEventListener('themechange', () => draw(false));
        if ('IntersectionObserver' in window) {
            new IntersectionObserver(([e]) => { visible = e.isIntersecting; visible ? start() : stop(); }).observe(hero);
        }
        start();
    })();

    /* ================= Impression ================= */
    addEventListener('beforeprint', () => {
        $$('.reveal').forEach(el => el.classList.add('in'));
        $$('[data-count]').forEach(el => { el.textContent = el.dataset.count + (el.dataset.suffix || ''); });
    });

    /* ================= Démarrage ================= */
    function renderAll() {
        renderCompetences();
        renderFilters();
        renderRealisations();
        renderTable();
    }
    $('#year').textContent = new Date().getFullYear();
    applyStaticI18n();
    renderAll();
    layoutTimeline();
    Typed.restart();
    Feed.load();
    observeReveal();
    if (reduced) $$('.reveal').forEach(el => el.classList.add('in'));

    // API utilisée par le terminal
    window.Site = { setLang, setTheme, goTo, openSheet, openCv, lang: L };
    if (window.Terminal) window.Terminal.init();
    openFromHash();
})();
