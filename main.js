/* =====================================================================
   Site behavior: navigation + dropdowns, asymmetric project cards,
   copy-email button, and project detail pages.
   ===================================================================== */
(function () {
  const isHome = document.body.dataset.page === 'home';
  const home = isHome ? '' : 'index.html';
  const projectHref = p => p.page ? p.page : 'project.html?id=' + encodeURIComponent(p.id);
  const wide = () => window.matchMedia('(min-width: 761px)').matches;

  /* ------------------------- Mobile menu button ------------------------- */
  const menu = document.querySelector('.menu');
  const navlinks = document.getElementById('navlinks');

  function closeMenu() {
    navlinks.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
  }
  menu.addEventListener('click', () => {
    const open = navlinks.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
  });
  navlinks.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));

  /* ----------------------- Research / Projects dropdowns ---------------------- */
  const subs = Array.from(document.querySelectorAll('.has-sub'));

  function setOpen(item, open) {
    item.classList.toggle('open', open);
    item.querySelector('.sub-toggle').setAttribute('aria-expanded', String(open));
  }
  function closeSubs(except) {
    subs.forEach(s => { if (s !== except) setOpen(s, false); });
  }

  subs.forEach(item => {
    const cfg = SECTIONS[item.dataset.section];
    const toggle = item.querySelector('.sub-toggle');

    item.querySelector('.sub').innerHTML =
      visibleProjects(item.dataset.section).map(p =>
        `<li><a href="${projectHref(p)}"><strong>${esc(p.title)}</strong><small>${esc(p.type)}</small></a></li>`
      ).join('');

    const list = item.querySelector('.sub');
    const isShown = () => getComputedStyle(list).display !== 'none';

    toggle.addEventListener('click', () => {
      const wasShown = isShown();
      closeSubs(item);
      if (wasShown) { setOpen(item, false); item.classList.add('dismissed'); }
      else { item.classList.remove('dismissed'); setOpen(item, true); }
    });
    item.addEventListener('keydown', e => {
      if (e.key === 'Escape' && isShown()) {
        setOpen(item, false);
        item.classList.add('dismissed');
        toggle.focus();
      }
    });
    item.addEventListener('focusout', e => {
      if (e.relatedTarget && !item.contains(e.relatedTarget)) setOpen(item, false);
    });
    item.addEventListener('mouseleave', () => {
      item.classList.remove('dismissed');
      if (wide()) setOpen(item, false);
    });
  });
  document.addEventListener('click', e => { if (!e.target.closest('.has-sub')) closeSubs(); });

  /* ------------------ Highlight the current section in the nav ------------------ */
  const navLinks = {};
  document.querySelectorAll('[data-nav]').forEach(a => { navLinks[a.dataset.nav] = a; });
  function setCurrent(id) {
    Object.keys(navLinks).forEach(k => {
      if (k === id) navLinks[k].setAttribute('aria-current', 'true');
      else navLinks[k].removeAttribute('aria-current');
    });
  }

  if (isHome) {
    const ids = ['home', 'research', 'projects', 'contact'];
    let ticking = false;
    const spy = () => {
      ticking = false;
      let current = '';
      const probe = window.innerHeight * 0.35;
      ids.forEach(id => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= probe) current = id;
      });
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = 'contact';
      setCurrent(current);
    };
    window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(spy); } }, { passive: true });
    spy();
  }

  /* ------------------------- Copy email button ------------------------- */
  document.querySelectorAll('[data-copy]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const text = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(text);
        const orig = btn.textContent;
        btn.textContent = 'Copied ✓';
        btn.classList.add('copied');
        setTimeout(() => { btn.textContent = orig; btn.classList.remove('copied'); }, 2000);
      } catch (_) {
        window.location.href = 'mailto:' + text;
      }
    });
  });

  /* ------------------------- Selected work cards (home page) ------------------------- */
  function card(p, idx, section) {
    const isFeatured = Boolean(p.featured || idx === 0);
    const variant = section === 'projects'
      ? (isFeatured ? 'project-spotlight' : 'project-compact')
      : (isFeatured ? 'project-lead' : 'project-secondary');

    const liveLink = (isFeatured && p.links && p.links[0])
      ? `<a class="card-pill-cta" href="${esc(p.links[0].href)}" target="_blank" rel="noopener">${esc(p.links[0].label)}</a>`
      : '';

    const vis = projectVisual(p);
    const bgStyle = p.imageBg ? ` style="background:${esc(p.imageBg)}"` : '';
    const visBlock = vis ? `<a class="project-visual" href="${projectHref(p)}" aria-label="${esc(p.title)}"${bgStyle}>${vis}</a>` : '';
    return `<article class="project ${variant}${vis ? '' : ' no-visual'}">
      ${visBlock}
      <div class="project-body">
        <div class="tag-row">
          <span class="tag">${esc(p.type)}</span>
          ${p.dates ? `<span class="dates">${esc(p.dates)}</span>` : ''}
        </div>
        <h3><a href="${projectHref(p)}">${esc(p.title)}</a></h3>
        ${p.highlight ? `<p class="highlight-pill">${esc(p.highlight)}</p>` : ''}
        <p class="summary">${esc(p.summary)}</p>
        <div class="card-footer">
          <a class="more" href="${projectHref(p)}">Read project ↗</a>
          ${liveLink}
        </div>
      </div>
    </article>`;
  }

  document.querySelectorAll('[data-grid]').forEach(grid => {
    const section = grid.dataset.grid;
    grid.innerHTML = homeProjects(section).map((p, idx) => card(p, idx, section)).join('');
  });

  /* ---------------------------- Project page ---------------------------- */
  const detail = document.getElementById('detail');
  if (!detail) return;

  const p = projects.find(x => x.id === new URLSearchParams(location.search).get('id'));
  if (p && p.page) { location.replace(p.page); return; }
  if (!p) {
    document.title = 'Project not found | Darragh Flanders';
    detail.innerHTML = '<h1>Project not found</h1><p>That project does not exist. It may have been renamed.</p><a class="button" href="index.html#selected-work">Return to selected work</a>';
    return;
  }

  const cfg = SECTIONS[p.section];
  const h = cfg.headings;
  const list = visibleProjects(p.section);
  const i = list.indexOf(p);
  const prev = i > 0 ? list[i - 1] : null;
  const next = i >= 0 && i < list.length - 1 ? list[i + 1] : null;
  const otherKey = p.section === 'research' ? 'projects' : 'research';
  const other = SECTIONS[otherKey];

  document.title = p.title + ' | Darragh Flanders';
  setCurrent(p.section);

  const leftColumn = p.paper
    ? `<div class="paper-box">
        <div class="paper-bar">
          <span class="paper-label">RESEARCH PAPER</span>
          <div class="paper-bar-actions">
            <a class="paper-dl" href="${esc(p.paper)}" download="${esc(p.paperDownload || '')}">Download PDF ↓</a>
            <a class="paper-open" href="${esc(p.paper)}" target="_blank" rel="noopener">Open ↗</a>
          </div>
        </div>
        <iframe class="paper-frame" src="${esc(p.paper)}#view=FitH&toolbar=1" title="${esc(p.title)} — Paper"></iframe>
      </div>`
    : `<div class="paper-fallback">
        ${p.placeholder ? '<div class="notice"><strong>Open project slot.</strong> Replace this entry in <code>projects.js</code> and remove <code>placeholder: true</code> when ready.</div>' : ''}
        <p class="lead">${esc(p.summary)}</p>
        <h3>${esc(h.objective)}</h3><p>${esc(p.objective)}</p>
        <h3>${esc(h.methods)}</h3><p>${esc(p.methods)}</p>
        <h3>${esc(h.findings)}</h3><p>${esc(p.findings)}</p>
        ${p.links ? `<div class="actions">${p.links.map(l => `<a class="button" href="${esc(l.href)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join('')}</div>` : ''}
      </div>`;

  detail.innerHTML = `
    <div class="detail-header">
      <p class="eyebrow">${esc(p.type)}</p>
      <h1>${esc(p.title)}</h1>
    </div>

    <div class="detail-split">
      <div class="detail-left">
        ${leftColumn}
      </div>
      <aside class="detail-skills">
        <h2>Skills</h2>
        <ul class="skills-list">${p.skills.map(s => `<li>${esc(s)}</li>`).join('')}</ul>
        ${p.paper && p.links ? `<div class="actions">${p.links.map(l => `<a class="button" href="${esc(l.href)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join('')}</div>` : ''}
      </aside>
    </div>

    <div class="explore">
      <p class="eyebrow">KEEP EXPLORING</p>
      <div class="actions">
        <a class="button secondary" href="index.html#${other.anchor}">${esc(other.name)} ↗</a>
        <a class="button secondary" href="cv.html">CV ↗</a>
        <a class="button secondary" href="mailto:darragh.flanders@gmail.com">Contact ↗</a>
      </div>
    </div>`;
})();
