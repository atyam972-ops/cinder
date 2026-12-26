// Cinder — app: router, views and interactions.
// Content lives in js/data.js. Styles live in css/styles.css.

import {
  IMG, site, fitNotes, products, drops, seenOut, looks, popups, faqs, sizeCharts,
} from './data.js';

/* ---------- tiny helpers ---------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const money = (n) => `$${n}`;
const pad2 = (n) => String(n).padStart(2, '0');
const bySlug = Object.fromEntries(products.map((p) => [p.slug, p]));
const dropBySlug = Object.fromEntries(drops.map((d) => [d.slug, d]));

const app = $('#app');
const FEATURED = ['gothic-tee', 'gothic-hoodie', 'raw-denim-jacket', 'flight-bomber'];
const featured = () => FEATURED.map((s) => bySlug[s]);

/* ---------- shared partials ---------- */
const kicker = (no, label) => `<div class="kicker"><b>${esc(no)}</b><i></i><span>${esc(label)}</span></div>`;

const secHead = (no, label, title, lead = '') => `
  <div class="sec-head" data-reveal>
    <div>${kicker(no, label)}<h2 class="h2">${title}</h2></div>
    ${lead ? `<p class="lead">${lead}</p>` : ''}
  </div>`;

const pcard = (p) => {
  const def = p.sizes.find((s) => !p.soldOut.includes(s));
  return `
  <article class="pcard">
    <div class="pcard-stage">
      <a class="pcard-hit" href="/shop/${p.slug}" aria-label="${esc(p.name)}, ${esc(p.colour)}, ${money(p.price)}. View piece"></a>
      <span class="pcard-rail" aria-hidden="true"></span>
      <img class="pcard-img" src="${IMG}${p.image}" alt="${esc(p.name)} in ${esc(p.colour)} on a hanger" loading="lazy" draggable="false">
      <span class="pcard-num">${p.no}</span>
      <span class="pcard-chip" aria-hidden="true">${p.viewLabel || 'View'} <span>→</span></span>
      ${def ? `<button class="pcard-quick" type="button" data-quick="${p.slug}" aria-label="Quick add ${esc(p.name)}, size ${esc(def)}, to bag">+ Bag · ${esc(def)}</button>` : ''}
    </div>
    <div class="pcard-info">
      <h3><a class="pcard-name" href="/shop/${p.slug}">${esc(p.name)}</a><span class="price">${money(p.price)}</span></h3>
      <p>${esc(p.colour)} · ${p.left} of ${p.run} left</p>
    </div>
  </article>`;
};

const archiveRow = (d) => `
  <a class="archive-row" href="/drops/${d.slug}" data-reveal>
    <span class="a-thumb"><img src="${IMG}${d.image}" alt="" loading="lazy"></span>
    <span class="a-num">${d.no}</span>
    <div class="a-title"><h3>${esc(d.name)}</h3><p>${d.pieces} pieces</p></div>
    <span class="a-sold">${esc(d.sold)}</span>
    <span class="a-stamp">Sold out</span>
    <span class="a-arrow" aria-hidden="true">→</span>
  </a>`;

const faqList = (items) => `
  <div class="faq-list" data-reveal>
    ${items.map((f, i) => `
      <div class="faq-item">
        <button class="faq-q" type="button" aria-expanded="false" aria-controls="faq-a-${i}">
          <span>${esc(f.q)}</span><span class="faq-toggle" aria-hidden="true"></span>
        </button>
        <div class="faq-a" id="faq-a-${i}"><p>${esc(f.a)}</p></div>
      </div>`).join('')}
  </div>`;

const popupRow = (p, withTag = false) => `
  <div class="popup-row${withTag ? ' with-tag' : ''}" data-reveal>
    <h3 class="popup-city">${esc(p.city)}</h3>
    <div class="popup-where"><strong>${esc(p.venue)}</strong><span>${esc(p.address)}</span></div>
    <span class="popup-date">${esc(p.dates)}</span>
    ${withTag ? `<span class="popup-tag">${esc(p.status)}</span>` : ''}
  </div>`;

/* ---------- bag (localStorage) ---------- */
const BAG_KEY = 'cinder_bag_v1';
function getBag() {
  try { const v = JSON.parse(localStorage.getItem(BAG_KEY) || '[]'); return Array.isArray(v) ? v : []; } catch { return []; }
}
function setBag(bag) {
  try { localStorage.setItem(BAG_KEY, JSON.stringify(bag)); } catch { /* private mode */ }
  updateBagUI();
}
function bagCount() { return getBag().reduce((n, i) => n + i.qty, 0); }
function addToBag(slug, size, qty = 1) {
  const bag = getBag();
  const found = bag.find((i) => i.slug === slug && i.size === size);
  if (found) found.qty += qty; else bag.push({ slug, size, qty });
  setBag(bag);
  $$('[data-bag-count]').forEach((el) => { el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); });
}
function updateBagUI() {
  const n = bagCount();
  $$('[data-bag-count]').forEach((el) => { el.textContent = n; });
}
function quickAdd(btn) {
  const p = bySlug[btn.dataset.quick];
  if (!p) return;
  const size = p.sizes.find((s) => !p.soldOut.includes(s));
  if (!size) return;
  addToBag(p.slug, size);
  showToast(`Added: ${p.name}, ${size} · Bag (${bagCount()})`);
  if (!btn.dataset.label) btn.dataset.label = btn.textContent;
  btn.classList.add('added');
  btn.textContent = 'Added ✓';
  clearTimeout(btn._t);
  btn._t = setTimeout(() => { btn.classList.remove('added'); btn.textContent = btn.dataset.label; }, 1500);
}

/* ---------- saved pieces (localStorage) ---------- */
const SAVED_KEY = 'cinder_saved_v1';
function getSaved() {
  try { const v = JSON.parse(localStorage.getItem(SAVED_KEY) || '[]'); return Array.isArray(v) ? v.filter((s) => bySlug[s]) : []; } catch { return []; }
}
function setSaved(list) {
  try { localStorage.setItem(SAVED_KEY, JSON.stringify(list)); } catch { /* private mode */ }
  updateSavedUI();
}
function toggleSaved(slug) {
  const list = getSaved();
  const i = list.indexOf(slug);
  if (i >= 0) list.splice(i, 1); else list.unshift(slug);
  setSaved(list);
  return i < 0;
}
function updateSavedUI() {
  const list = getSaved();
  $$('[data-saved-count]').forEach((el) => { el.textContent = list.length; });
  $$('[data-save]').forEach((btn) => {
    const on = list.includes(btn.dataset.slug);
    btn.classList.toggle('on', on);
    btn.setAttribute('aria-pressed', String(on));
    const label = btn.querySelector('span');
    if (label) label.textContent = on ? 'Saved' : 'Save';
  });
  renderSaved();
}
function renderSaved() {
  const body = $('#saved-body');
  if (!body) return;
  const list = getSaved();
  if (!list.length) {
    body.innerHTML = '<div class="saved-empty"><p>Nothing saved yet. Hit Save on a piece and it waits for you here.</p><a class="pill pill-outline pill-sm" href="/shop">Shop Drop 07</a></div>';
    return;
  }
  body.innerHTML = list.map((slug) => {
    const p = bySlug[slug];
    const def = p.sizes.find((s) => !p.soldOut.includes(s));
    return `
    <div class="saved-item" data-slug="${p.slug}">
      <a class="saved-thumb" href="/shop/${p.slug}" aria-label="${esc(p.name)}"><img src="${IMG}${p.image}" alt="" loading="lazy"></a>
      <div class="saved-main">
        <a href="/shop/${p.slug}">${esc(p.name)}</a>
        <p>${esc(p.colour)} · ${money(p.price)} · ${p.left} of ${p.run} left</p>
        ${def ? `<button class="pill pill-solid saved-add" type="button" data-saved-add="${p.slug}">Add to bag · ${esc(def)}</button>` : '<span class="saved-out">Sold out in every size</span>'}
      </div>
      <button class="bag-remove" type="button" data-saved-remove="${p.slug}" aria-label="Remove ${esc(p.name)} from saved">×</button>
    </div>`;
  }).join('');
}
let savedHideTimer;
function openSaved() {
  const d = $('#saved-drawer');
  const s = $('#saved-scrim');
  if (!d) return;
  renderSaved();
  d.classList.add('open');
  d.setAttribute('aria-hidden', 'false');
  if (s) { clearTimeout(savedHideTimer); s.hidden = false; requestAnimationFrame(() => s.classList.add('on')); }
  document.body.classList.add('no-scroll');
  const close = $('.saved-close', d);
  if (close) close.focus({ preventScroll: true });
}
function closeSaved(instant = false) {
  const d = $('#saved-drawer');
  const s = $('#saved-scrim');
  if (!d) return;
  d.classList.remove('open');
  d.setAttribute('aria-hidden', 'true');
  if (s) {
    s.classList.remove('on');
    clearTimeout(savedHideTimer);
    if (instant) s.hidden = true;
    else savedHideTimer = setTimeout(() => { if (!d.classList.contains('open')) s.hidden = true; }, 380);
  }
  document.body.classList.remove('no-scroll');
}

async function copyText(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(text); return true; }
  } catch { /* fall through */ }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    return ok;
  } catch { return false; }
}

/* ---------- countdown ---------- */
function dropEndsAt() {
  const now = new Date();
  const t = new Date(now);
  t.setHours(23, 59, 0, 0);
  const add = (7 - t.getDay()) % 7;
  t.setDate(t.getDate() + add);
  if (t.getTime() <= now.getTime()) t.setDate(t.getDate() + 7);
  return t.getTime();
}
function countdownParts() {
  const ms = Math.max(0, dropEndsAt() - Date.now());
  return [Math.floor(ms / 864e5), Math.floor((ms % 864e5) / 36e5), Math.floor((ms % 36e5) / 6e4), Math.floor((ms % 6e4) / 1e3)];
}
function updateCountdowns() {
  const parts = countdownParts();
  const text = `${parts[0] > 0 ? `${parts[0]}d ` : ''}${pad2(parts[1])}h ${pad2(parts[2])}m ${pad2(parts[3])}s`;
  $$('[data-countdown]').forEach((el) => { el.textContent = text; });
  const clock = $('[data-clock]');
  if (!clock) return;
  const digits = parts.map(pad2).join('');
  $$('[data-cell]', clock).forEach((el, i) => {
    if (el.textContent === digits[i]) return;
    el.textContent = digits[i];
    el.classList.remove('tick');
    void el.offsetWidth;
    el.classList.add('tick');
  });
}

/* ---------- toast ---------- */
let toastTimer;
function showToast(message) {
  const el = $('#toast');
  if (!el) return;
  el.textContent = message;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2400);
}

/* ---------- drop clock bar (home hero) ---------- */
const EMBERS = Array.from({ length: 14 }, (_, i) => {
  const x = 4 + ((i * 37) % 92);
  const dx = ((i * 13) % 30) - 15;
  const t = 5 + ((i * 7) % 6);
  const d = -((i * 1.3) % 8);
  const s = 0.7 + ((i * 5) % 5) * 0.18;
  return `<i style="--x:${x}%;--dx:${dx}px;--t:${t.toFixed(1)}s;--d:${d.toFixed(1)}s;--s:${s.toFixed(2)}"></i>`;
}).join('');
const dbDigits = (unit) => `<span class="db-group"><span class="db-pair"><span class="dcell"><b data-cell>0</b></span><span class="dcell"><b data-cell>0</b></span></span><em>${unit}</em></span>`;
const dbColon = '<span class="db-colon" aria-hidden="true"><i></i><i></i></span>';

const dropbar = () => `
  <div class="dropbar" role="group" aria-label="Drop 07 closes on Sunday at 23:59">
    <div class="db-embers" aria-hidden="true">${EMBERS}</div>
    <div class="db-side db-left">
      <span class="db-pulse" aria-hidden="true"></span><span>Drop 07 · Ash</span><i aria-hidden="true"></i><span class="db-red">No restocks</span>
    </div>
    <div class="db-clock">
      <span class="db-seal" aria-hidden="true">
        <svg viewBox="0 0 64 64">
          <defs><path id="db-seal-path" d="M32,32 m-24,0 a24,24 0 1,1 48,0 a24,24 0 1,1 -48,0"></path></defs>
          <circle cx="32" cy="32" r="30.5" fill="none" stroke="rgba(200,35,28,.6)" stroke-width="1"></circle>
          <circle cx="32" cy="32" r="17" fill="none" stroke="rgba(236,235,230,.16)" stroke-width="1"></circle>
          <text font-size="5.4" font-weight="600" letter-spacing="0.8" fill="#ecebe6" font-family="Inter Tight, Arial, sans-serif"><textPath href="#db-seal-path" startOffset="0">DROP 07 · ASH · CLOSES SUN 23:59 ·</textPath></text>
        </svg>
        <b>C</b>
      </span>
      <span class="db-label">Drop closes in</span>
      <div class="db-digits" data-clock aria-hidden="true">
        ${dbDigits('Days')}${dbColon}${dbDigits('Hrs')}${dbColon}${dbDigits('Min')}${dbColon}${dbDigits('Sec')}
      </div>
      <span class="sr-only" data-countdown></span>
    </div>
    <div class="db-side db-right"><span>Limited run</span><i aria-hidden="true"></i><span>Closes Sun 23:59</span></div>
  </div>`;

/* ==========================================================================
   Views
   ========================================================================== */

/* Home */
function viewHome() {
  const railItems = products.map((p, i) => `
    <button class="rail-g" type="button" data-i="${i}" aria-label="${esc(p.name)}, ${esc(p.colour)}, ${money(p.price)}. Open">
      <span class="rail-gw" style="--dl:${(0.15 + i * 0.03).toFixed(3)}s">
        <img class="rail-gi" src="${IMG}${p.image}" alt="" draggable="false" loading="${i < 6 ? 'eager' : 'lazy'}"
             style="--sw:${(6 + ((i * 7) % 5) * 0.8).toFixed(1)}s;--sd:${(-((i * 1.7) % 6)).toFixed(2)}s">
      </span>
      <span class="rail-plabel"><b>${esc(p.name)}</b><span>${money(p.price)}</span></span>
    </button>`).join('');

  const stockBars = products.map((p, i) => {
    const h = Math.round(12 + (p.left / p.run) * 260);
    const low = p.left < 10;
    return `<div class="stock-col${low ? ' low' : ''}" title="${esc(p.name)} — ${p.left} of ${p.run} left">
      <i style="--h:${h};--i:${i}"></i><span>${p.no}</span>
    </div>`;
  }).join('');

  const featuredCards = featured().map((p) => pcard({ ...p })).join('');

  return `
  <section class="hero" aria-label="Drop 07 — the rail">
    <div class="rail" id="rail">
      <div class="rail-stage">
        <div class="rail-rail">
          <div class="rail-inner">
            <div class="rail-bar" aria-hidden="true"></div>
            <div class="rail-row" id="rail-row" style="--n:${products.length}">${railItems}</div>
          </div>
        </div>
        <div class="rail-label" id="rail-label" aria-hidden="true"></div>
      </div>
      <div class="rail-cursor" id="rail-cursor" aria-hidden="true"><span>Pull</span></div>
      <div class="hero-foot">
        <p class="hero-line">Drop 07. Twelve pieces, a short run of each.</p>
        <a class="pill pill-outline" href="/shop">Shop the drop</a>
        <span class="hero-hint hero-hint-d">Move along the rail. Click a piece.</span>
        <span class="hero-hint hero-hint-p">Swipe the rail. Tap a piece.</span>
      </div>
      ${dropbar()}
    </div>
  </section>

  <section class="this-drop" id="this-drop">
    <div class="container drop-grid">
      <div class="drop-left" data-reveal>
        <span class="ghost-ash" aria-hidden="true">Ash</span>
        <div class="tag-wrap">
          <span class="tag-string" aria-hidden="true"></span>
          <div class="swing-tag">
            <span class="eyelet" aria-hidden="true"></span>
            <p class="tag-kicker">Drop 07</p>
            <p class="tag-name">Ash</p>
            <dl class="tag-rows">
              <div class="tag-row"><dt>Pieces</dt><dd>12</dd></div>
              <div class="tag-row"><dt>Run</dt><dd>30 to 60 each</dd></div>
              <div class="tag-row"><dt>Opens</dt><dd>Fri 12:00</dd></div>
              <div class="tag-row"><dt>Closes</dt><dd>Sun 23:59</dd></div>
              <div class="tag-row red"><dt>Restocks</dt><dd>Never</dd></div>
            </dl>
          </div>
        </div>
        <div class="stamp" aria-hidden="true">Limited run</div>
      </div>
      <div class="drop-copy" data-reveal>
        ${kicker('01', 'This drop')}
        <h2 class="h2">Twelve pieces. A short run of each. Then it’s gone.</h2>
        <p class="lead">Drop 07 is the Ash run: washed greys, black, bone and one oxblood hoodie. Nothing here comes back.</p>
        <div class="btn-row">
          <a class="pill pill-solid" href="/shop">Shop Drop 07</a>
          <a class="pill pill-outline" href="/#how">How drops work</a>
        </div>
      </div>
    </div>
  </section>

  <section class="section" id="run">
    <div class="container">
      ${secHead('02', 'The run', 'Four we’d queue for.', 'Picked from Drop 07. All twelve hang in the shop.')}
      <div class="run-grid">${featuredCards}</div>
      <div class="run-more" data-reveal><a class="pill pill-outline" href="/shop">See all twelve</a></div>
    </div>
  </section>

  <section class="how" id="how">
    <div class="container">
      ${secHead('03', 'How it works', 'Alert. Open. Gone.', 'Every drop runs the same three days, so you always know when to look.')}
      <div class="how-rail" data-reveal aria-hidden="true"></div>
      <div class="steps">
        <article class="step" data-reveal>
          <span class="step-date">Thursday 18:00</span><span class="step-no" aria-hidden="true">1</span>
          <h3>The alert</h3><p>One text or email the night before. That is the only message we send.</p>
        </article>
        <article class="step" data-reveal>
          <span class="step-date">Friday 12:00</span><span class="step-no" aria-hidden="true">2</span>
          <h3>Doors open</h3><p>The rail goes live. Each piece has a numbered run of thirty to sixty.</p>
        </article>
        <article class="step" data-reveal>
          <span class="step-date">Sunday 23:59</span><span class="step-no" aria-hidden="true">3</span>
          <h3>Gone for good</h3><p>Whatever is left comes down. We never remake a piece.</p>
        </article>
      </div>
    </div>
  </section>

  <section class="stock" id="stock">
    <div class="container stock-grid">
      <div class="stock-copy" data-reveal>
        ${kicker('04', 'Right now')}
        <h2 class="h2">What’s left on the rail.</h2>
        <p class="lead">Each bar is one piece. Red means fewer than ten left.</p>
        <a class="pill pill-outline" href="/shop">Shop what’s left</a>
      </div>
      <div class="stock-chart" role="img" aria-label="Stock left for each of the twelve pieces in Drop 07. Pieces 02, 05 and 09 have fewer than ten left.">${stockBars}</div>
    </div>
  </section>

  <section class="split" aria-label="Lookbook">
    <img class="split-img" src="${IMG}lookbook-hero.webp" alt="Man with dark hoodie and shadows on face" loading="lazy">
    <div class="split-panel" data-reveal>
      ${kicker('05', 'Lookbook')}
      <p class="goth">Lookbook</p>
      <p>Eight looks from Drop 07, shot at night around Toronto.</p>
      <a class="pill pill-solid" href="/lookbook">Open the lookbook</a>
    </div>
  </section>

  <section class="seen">
    <div class="container seen-head">
      ${secHead('06', 'Seen out', 'Worn, not styled.', 'People in the last drop, on their own streets. Swipe along.')}
    </div>
    <div class="seen-scroller" aria-label="People wearing the last drop">
      ${seenOut.map((s) => `
        <a class="seen-item" href="/lookbook">
          <img src="${IMG}${s.image}" alt="Person wearing ${esc(s.caption)}" loading="lazy">
          <p>${s.no}  ·  ${esc(s.caption)}</p>
        </a>`).join('')}
    </div>
  </section>

  <section class="hand">
    <div class="container hand-grid">
      <div class="hand-copy" data-reveal>
        ${kicker('07', 'Made by hand')}
        <h2 class="h2">Printed one at a time, in one room.</h2>
        <p>Blanks are cut and sewn in Toronto and Montréal. Every print is pulled by hand in our own studio, which is why runs stay short.</p>
        <div class="btn-row"><a class="pill pill-outline" href="/about">About the studio</a></div>
      </div>
      <div class="collage" data-reveal>
        <img class="collage-big" src="${IMG}studio-press.webp" alt="Screen printing press in the studio" loading="lazy">
        <div class="collage-col">
          <img src="${IMG}studio-inks.webp" alt="Shelves of ink buckets in the studio" loading="lazy">
          <img src="${IMG}studio-sewing.webp" alt="A sewing machine finishing a hem" loading="lazy">
        </div>
      </div>
    </div>
  </section>

  <section class="fit">
    <div class="container fit-grid">
      <div class="fit-card" data-reveal>
        <img class="fit-img" src="${IMG}blank-hoodie.webp" alt="Blank Hoodie in black on a hanger with flat measurements" loading="lazy">
        <span class="fit-line chest" aria-hidden="true"></span>
        <span class="fit-label chest">Chest 62 cm</span>
        <span class="fit-line length" aria-hidden="true"></span>
        <span class="fit-label length">Length 71 cm</span>
      </div>
      <div class="fit-copy" data-reveal>
        ${kicker('08', 'Fit')}
        <h2 class="h2">Cut boxy. Measured flat.</h2>
        <p>Tees and hoodies run half a size big. Knits and jackets are true to size. Every piece lists its flat measurements.</p>
        <a class="pill pill-outline" href="/size-guide">Size guide</a>
      </div>
    </div>
  </section>

  <section class="quote" aria-label="Fabric">
    <img src="${IMG}fabric.webp" alt="" loading="lazy">
    <blockquote>460 grams of brushed fleece. You feel it when the bag lands.</blockquote>
  </section>

  <section class="archive" id="archive">
    <div class="container">
      ${secHead('09', 'Archive', 'Six drops. All gone.', 'Every run we have made, how big it was and how long it lasted.')}
      <div class="archive-list">${drops.map(archiveRow).join('')}</div>
      <div class="archive-more" data-reveal><a class="pill pill-outline" href="/drops">All drops</a></div>
    </div>
  </section>

  <section class="popups">
    <div class="container">
      ${secHead('10', 'Pop-ups', 'Try it on before it’s gone.', 'A few weekends a year we hang the rail somewhere you can walk in.')}
      <div class="popup-rows">${popups.slice(0, 4).map((p) => popupRow(p)).join('')}</div>
    </div>
  </section>

  <section class="faq" id="faq">
    <div class="container faq-grid">
      <div class="faq-copy" data-reveal>
        ${kicker('11', 'Before you ask')}
        <h2 class="h2">Short answers.</h2>
        <a class="pill pill-outline" href="/contact#faq">All questions</a>
      </div>
      ${faqList(faqs.slice(0, 4))}
    </div>
  </section>

  <section class="droplist" id="drop-list">
    <div class="container droplist-grid">
      <div data-reveal>
        ${kicker('12', 'Drop list')}
        <h2>Get the drop list</h2>
        <p>One message the night before a drop opens. Nothing else, ever.</p>
      </div>
      <form class="droplist-form js-droplist" data-reveal>
        <input type="email" name="email" placeholder="Your email" aria-label="Your email" autocomplete="email" required>
        <button class="pill pill-solid" type="submit">Join</button>
      </form>
    </div>
  </section>`;
}

/* Shop */
function viewShop() {
  const cards = products.map((p) => pcard({ ...p })).join('');
  return `
  <section class="page-hero shop-page">
    <div class="container">
      <div class="shop-head" data-reveal>
        <div>
          ${kicker('Shop', 'Drop 07 · Ash · Open now')}
          <h1 class="page-title">All twelve.</h1>
          <p class="page-lead">Twelve pieces in numbered runs of thirty to sixty. The rail comes down on Sunday at 23:59.</p>
        </div>
        <div class="stats">
          <div class="stat"><span class="k">Pieces</span><span class="v">12</span></div>
          <div class="stat"><span class="k">Run</span><span class="v">30 to 60 each</span></div>
          <div class="stat"><span class="k">Closes</span><span class="v">Sun 23:59</span></div>
          <div class="stat"><span class="k">Restocks</span><span class="v red">Never</span></div>
        </div>
      </div>
      <div class="shop-grid">${cards}</div>
      <div class="split-cta" data-reveal>
        <div><span class="k">Archive</span><p>Missed a drop? Every run we’ve made is in the archive.</p></div>
        <a class="pill pill-outline" href="/drops">See past drops</a>
      </div>
    </div>
  </section>`;
}

/* Product */
function viewProduct(slug) {
  const p = bySlug[slug];
  if (!p) return viewNotFound();
  const chart = sizeCharts.find((c) => c.key === p.chart) || sizeCharts[0];
  const pairs = (p.pairs || []).map((s) => bySlug[s]).filter(Boolean).map((x) => pcard(x)).join('');
  const firstOk = p.sizes.find((s) => !p.soldOut.includes(s)) || '';
  const fitNote = (fitNotes && fitNotes[p.chart]) || fitNotes.tees;
  return `
  <section class="product-section">
    <div class="container">
      <nav class="crumbs" aria-label="Breadcrumb" data-reveal>
        <a href="/shop">Shop</a><span aria-hidden="true">/</span><span>Drop 07 · Ash</span><span aria-hidden="true">/</span><span aria-current="page">No. ${p.no}</span>
      </nav>
      <div class="product-grid">
        <div class="product-visual" data-reveal>
          <span class="pcard-rail" aria-hidden="true"></span>
          <img src="${IMG}${p.image}" alt="${esc(p.name)} in ${esc(p.colour)} on a hanger" loading="eager" draggable="false">
          <span class="pv-stamp" aria-hidden="true">Numbered · ${p.run}</span>
          <span class="pcard-num">No. ${p.no}</span>
          <span class="pv-chip">Drop 07</span>
        </div>
        <div class="product-info js-product" data-slug="${p.slug}" data-reveal>
          ${kicker('Drop 07', `Ash · No. ${p.no} / 12`)}
          <h1 class="product-name">${esc(p.name)}</h1>
          <p class="product-price">${money(p.price)} <span class="dot">·</span> <span class="colour">${esc(p.colour)}</span></p>
          <p class="product-desc">${esc(p.description)}</p>
          <div class="field-label-row">
            <span class="field-label">Size</span>
            <span class="size-stock-line" data-size-stock aria-live="polite"></span>
          </div>
          <div class="size-buttons" role="radiogroup" aria-label="Size">
            ${p.sizes.map((s) => {
              const out = p.soldOut.includes(s);
              return `<button class="size-btn${out ? ' out' : ''}" type="button" role="radio" aria-checked="false" data-size="${s}" ${out ? 'disabled aria-disabled="true"' : ''}>${s}</button>`;
            }).join('')}
          </div>
          ${p.soldOut.length ? `<p class="product-soldout">Sold out: ${p.soldOut.join(', ')}</p>` : ''}
          <div class="product-stock">
            <span class="bar" aria-hidden="true"><i style="width:${Math.max(4, Math.round((p.left / p.run) * 100))}%"></i></span>
            <span>Left in the run: <b>${p.left}</b> of ${p.run}</span>
          </div>
          <div class="product-actions">
            <button class="pill pill-solid add-btn" type="button" data-add>Add to bag</button>
            <button class="pill pill-outline save-btn" type="button" data-save data-slug="${p.slug}" aria-pressed="false"><svg class="ic-heart" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5 4.6 13.4a4.6 4.6 0 0 1 0-6.6 4.8 4.8 0 0 1 6.7 0l.7.7.7-.7a4.8 4.8 0 0 1 6.7 0 4.6 4.6 0 0 1 0 6.6L12 20.5Z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg><span>Save</span></button>
            <button class="text-link share-btn" type="button" data-share>Share</button>
          </div>
          <dl class="specs">
            <div><dt>Fabric</dt><dd>${esc(p.fabric)}</dd></div>
            <div><dt>Fit</dt><dd>${esc(p.fit)}</dd></div>
            <div><dt>Care</dt><dd>${esc(p.care)}</dd></div>
            <div><dt>Edition</dt><dd>Run of ${p.run}, numbered · Drop 07 · No. ${p.no}</dd></div>
            <div><dt>Ships</dt><dd>From Toronto in 3 working days</dd></div>
          </dl>
        </div>
      </div>

      <div class="product-more">
        <div class="pm-block" data-reveal>
          <h2 class="pm-title">The details</h2>
          <ul class="details-list">
            ${p.details.map((d) => `<li>${esc(d)}</li>`).join('')}
          </ul>
        </div>
        <div class="pm-block" data-reveal>
          <div class="pm-title-row"><h2 class="pm-title">Size &amp; fit</h2><a class="text-link" href="/size-guide">Full size guide</a></div>
          <p class="pm-note">${esc(fitNote)}</p>
          <div class="size-table pm-table">
            <table>
              <thead><tr><th scope="col">Size</th><th scope="col">A · Chest</th><th scope="col">B · Length</th></tr></thead>
              <tbody>${chart.rows.map((r) => `<tr><td>${r[0]}</td><td>${r[1]} cm</td><td>${r[2]} cm</td></tr>`).join('')}</tbody>
            </table>
          </div>
        </div>
      </div>

      <div class="p-acc" data-reveal>
        <details>
          <summary>Shipping &amp; returns<span aria-hidden="true"></span></summary>
          <div class="p-acc-body"><p>Leaves the studio in Toronto within three working days. Canada and the US: 2–5 working days. UK and EU: 5–8. Returns accepted within 14 days, unworn with tags. <a href="/legal">Read the small print</a>.</p></div>
        </details>
        <details>
          <summary>Edition &amp; numbering<span aria-hidden="true"></span></summary>
          <div class="p-acc-body"><p>Made once in a numbered run of ${p.run}. When the run closes on Sunday at 23:59, this piece comes off the press for good. No restocks, no second colours.</p></div>
        </details>
        <details>
          <summary>Care &amp; repairs<span aria-hidden="true"></span></summary>
          <div class="p-acc-body"><p>${esc(p.care)} Need a repair or unsure about washing? <a href="mailto:${site.email}">Email the studio</a> and a person replies within one working day.</p></div>
        </details>
      </div>
    </div>
  </section>

  ${pairs ? `
  <section class="related">
    <div class="container">
      <div class="sec-head" data-reveal>
        <div>${kicker('Drop 07', 'Styled with')}<h2 class="h2">Hangs well with.</h2></div>
        <a class="pill pill-outline" href="/shop">See all twelve</a>
      </div>
      <div class="run-grid run-grid-3">${pairs}</div>
    </div>
  </section>` : ''}

  <div class="sticky-buy" aria-label="Add to bag">
    <div class="sb-info"><b>${esc(p.name)}</b><span>${money(p.price)}${firstOk ? ` · ${esc(firstOk)}` : ''}</span></div>
    <button class="pill pill-solid" type="button" data-sticky-add>Add to bag${firstOk ? ` · ${esc(firstOk)}` : ''}</button>
  </div>`;
}

/* Bag */
function bagItemRow(it) {
  const p = bySlug[it.slug];
  return `
  <div class="bag-item" data-slug="${p.slug}" data-size="${esc(it.size)}">
    <a class="bag-thumb" href="/shop/${p.slug}" aria-label="${esc(p.name)}"><img src="${IMG}${p.image}" alt="${esc(p.name)} in ${esc(p.colour)}" loading="lazy"></a>
    <div class="bag-main">
      <a class="bag-name" href="/shop/${p.slug}">${esc(p.name)}</a>
      <p class="bag-meta">${esc(p.colour)} · ${esc(it.size)}</p>
    </div>
    <div class="bag-qty">
      <button type="button" data-qty="-1" aria-label="One less">−</button><span>${it.qty}</span><button type="button" data-qty="1" aria-label="One more">+</button>
    </div>
    <span class="bag-price">${money(p.price * it.qty)}</span>
    <button class="bag-remove" type="button" data-remove aria-label="Remove ${esc(p.name)}, size ${esc(it.size)}">×</button>
  </div>`;
}

function viewBag() {
  const items = getBag().map((it) => ({ ...it, product: bySlug[it.slug] })).filter((it) => it.product);
  const count = items.reduce((n, it) => n + it.qty, 0);
  const subtotal = items.reduce((n, it) => n + it.product.price * it.qty, 0);
  const stillOnRail = products.slice(-4).reverse().map((p) => pcard(p)).join('');
  return `
  <section class="bag-section">
    <div class="container">
      <div data-reveal>
        ${kicker('Bag', count ? `${count} ${count === 1 ? 'piece' : 'pieces'}` : 'Empty')}
        <h1 class="page-title">Your bag.</h1>
        <p class="page-lead">Held for fifteen minutes. After that they go back on the rail.</p>
      </div>
      ${count ? `
      <div class="bag-layout">
        <div class="bag-list" data-reveal>${items.map(bagItemRow).join('')}</div>
        <aside class="bag-summary" data-reveal>
          <div class="bag-row"><span>Subtotal</span><b>${money(subtotal)}</b></div>
          <div class="bag-row"><span>Shipping</span><b>At checkout</b></div>
          <div class="bag-row total"><span>Total</span><span>${money(subtotal)} ${site.currency}</span></div>
          <button class="pill pill-solid js-checkout" type="button">Checkout</button>
          <p class="bag-note">Every piece ships from Toronto within three working days.</p>
        </aside>
      </div>` : `
      <div class="bag-empty" data-reveal>
        <p>Your bag is empty. Nothing is on hold yet.</p>
        <a class="pill pill-solid" href="/shop">Shop Drop 07</a>
      </div>`}
    </div>
  </section>
  <section class="related">
    <div class="container">
      <div class="sec-head" data-reveal>
        <div>${kicker('Drop 07', 'Still on the rail')}<h2 class="h2">Before it closes.</h2></div>
      </div>
      <div class="run-grid">${stillOnRail}</div>
    </div>
  </section>`;
}

/* Drops */
function viewDrops() {
  return `
  <section class="page-hero">
    <div class="container" data-reveal>
      ${kicker('Drops', 'Archive')}
      <h1 class="page-title">Every run, once.</h1>
      <p class="page-lead">Seven drops so far. Each one made once, numbered, and never repeated.</p>
    </div>
  </section>
  <section>
    <div class="container drops-feature">
      <div data-reveal>
        ${kicker('Drop 07', 'Open now')}
        <p class="goth">Ash</p>
        <p class="lead">Twelve pieces in black, bone, ash and one oxblood hoodie. Sixty of most, thirty of the jackets. Closes Sunday at 23:59.</p>
        <div class="btn-row"><a class="pill pill-solid" href="/shop">Shop Drop 07</a></div>
      </div>
      <div class="drops-visual" data-reveal>
        <span class="pcard-rail" aria-hidden="true"></span>
        <img src="${IMG}ash-hoodie.webp" alt="Ash Hoodie on a hanger" loading="lazy">
        <span class="dv-label">Drop 07 · Ash</span>
      </div>
    </div>
  </section>
  <section class="archive" style="padding-top:0">
    <div class="container">
      ${secHead('01 to 06', 'Sold out', 'Gone, but on record.', 'How big each run was and how long it lasted.')}
      <div class="archive-list">${drops.map(archiveRow).join('')}</div>
    </div>
  </section>`;
}

function viewDrop(slug) {
  const d = dropBySlug[slug];
  if (!d) return viewNotFound();
  return `
  <section class="drop-detail">
    <div class="container">
      <div data-reveal>
        ${kicker(`Drop ${d.no}`, 'Sold out')}
        <h1 class="page-title goth">${esc(d.name)}</h1>
        <p class="page-lead">${esc(d.tagline)}</p>
        <div class="drop-meta">
          <div><span class="k">Size</span><span class="v">${d.pieces} pieces</span></div>
          <div><span class="k">Run</span><span class="v">${esc(d.sold)}</span></div>
        </div>
        <div class="drop-story">
          <h3>The story</h3>
          <p>${esc(d.story)}</p>
        </div>
      </div>
    </div>
  </section>
  <section class="related">
    <div class="container">
      ${secHead('Drop 07', 'On the rail now', 'Still on the rail.', 'Drop 07 closes on Sunday at 23:59.')}
      <div class="run-grid">${featured().map((p) => pcard(p)).join('')}</div>
      <div class="btn-row" data-reveal>
        <a class="pill pill-solid" href="/shop">Shop Drop 07</a>
        <a class="pill pill-outline" href="/drops">All drops</a>
      </div>
    </div>
  </section>`;
}

/* Lookbook */
function viewLookbook() {
  return `
  <section class="lookbook-section">
    <div class="container">
      <div data-reveal>
        ${kicker('Lookbook', 'Drop 07 · Ash')}
        <h1 class="page-title goth">Lookbook</h1>
        <p class="page-lead">Eight looks, shot at night around Toronto. Everything worn is from the current run.</p>
        <div class="btn-row"><a class="pill pill-solid" href="/shop">Shop the run</a></div>
      </div>
      <div class="lookbook-grid">
        ${looks.map((l) => `
          <figure class="look" data-reveal>
            <div class="look-media"><img class="look-img" src="${IMG}${l.image}" alt="${esc(l.product)} — ${esc(l.quote)}" loading="lazy"></div>
            <figcaption>
              <span class="look-num">${l.no}</span>
              <p class="look-quote">${esc(l.quote)}</p>
              <p class="look-meta"><span>${esc(l.product)}</span><span>${esc(l.place)}</span></p>
            </figcaption>
          </figure>`).join('')}
      </div>
    </div>
  </section>
  <section class="lookbook-cta" data-reveal>
    <p>Shot between eleven and four. No lights but the street.</p>
    <a class="pill pill-solid" href="/shop">Shop the looks</a>
  </section>`;
}

/* About */
function viewAbout() {
  const rules = [
    ['1', 'One run', 'Each piece is made once, in a numbered run. No restocks, no second colours later.'],
    ['2', 'Printed by hand', 'Every print is pulled by hand, which keeps runs small and edges a little different.'],
    ['3', 'Made close to home', 'Cut and sewn within a day’s drive of the studio, by people we know by name.'],
  ];
  return `
  <section class="page-hero">
    <div class="container" data-reveal>
      ${kicker('Cinder', 'About')}
      <h1 class="page-title">Small runs, made close to home.</h1>
      <p class="page-lead">Cinder is a streetwear label from Toronto. We make a few pieces at a time, print them by hand and never make them again.</p>
    </div>
  </section>
  <section class="about-story container">
    <img class="about-photo" src="${IMG}studio-press.webp" alt="Screen printing press in the studio" loading="lazy" data-reveal>
    <div class="about-copy" data-reveal>
      <p class="big">“It started with four blank tees on a folding table at a friend’s gallery.”</p>
      <p>They sold in five days. We used the money to make six more pieces, then eight, then twelve. The rule never changed: make a short run, print it ourselves, and let it go.</p>
      <p>Our blanks are cut and sewn in Toronto and Montréal by people we can visit. <strong>Every print is pulled by hand in one room on Dundas Street.</strong></p>
    </div>
  </section>
  <section class="about-room">
    <div class="container">
      <div data-reveal>
        ${kicker('Studio', 'The room')}
        <h2 class="h2">Three tables, two presses, one rail.</h2>
        <p class="page-lead">Everything you buy passes through here.</p>
      </div>
      <div class="about-room-grid" data-reveal>
        <img src="${IMG}studio-inks.webp" alt="Shelves of ink buckets in the studio" loading="lazy">
        <img src="${IMG}studio-sewing.webp" alt="A sewing machine finishing a hem" loading="lazy">
        <img src="${IMG}studio-sewing2.webp" alt="Sewing machine at the studio table" loading="lazy">
      </div>
      <ul class="about-list" data-reveal>
        <li>Water-based inks, mixed by eye</li>
        <li>Hems finished in Montréal</li>
        <li>Labels sewn last</li>
      </ul>
    </div>
  </section>
  <section class="about-rules">
    <div class="container">
      ${secHead('How we work', 'Three rules', 'We keep it simple on purpose.')}
      <div class="rules-grid">
        ${rules.map((r) => `<article class="rule" data-reveal><span class="step-no" aria-hidden="true">${r[0]}</span><h3>${r[1]}</h3><p>${r[2]}</p></article>`).join('')}
      </div>
    </div>
  </section>
  <section class="about-popups">
    <div class="container">
      ${secHead('On the road', 'Pop-ups', 'Where the rail goes next.', 'Weekends only, usually the one a drop opens.')}
      <div class="popup-rows">${popups.map((p) => popupRow(p, true)).join('')}</div>
    </div>
  </section>
  <section class="about-cta">
    <div class="container">
      <h2 class="h2" data-reveal>Questions about a piece? Ask us.</h2>
      <a class="pill pill-outline" href="/contact" data-reveal>Contact</a>
    </div>
    <div class="container">
      <p class="credit-line" data-reveal>${esc(site.credit.replace('Mahmoud Atya Kasem', '|')) .replace('|', '<b>Mahmoud Atya Kasem</b>')}</p>
    </div>
  </section>`;
}

/* Contact */
function viewContact() {
  return `
  <section class="contact-section">
    <div class="container">
      <div data-reveal>
        ${kicker('Studio', 'Contact')}
        <h1 class="page-title">Ask us anything.</h1>
        <p class="page-lead">Orders, sizing, pop-ups or press. A person replies within one working day.</p>
      </div>
      <div class="contact-layout">
        <form class="contact-form js-contact" data-reveal>
          <div class="field"><label for="c-name">Name</label><input id="c-name" name="name" type="text" autocomplete="name" required></div>
          <div class="field"><label for="c-email">Email</label><input id="c-email" name="email" type="email" autocomplete="email" required></div>
          <div class="field full"><label for="c-order">Order number</label><input id="c-order" name="order" type="text" placeholder="Optional"></div>
          <div class="field full"><label for="c-msg">Message</label><textarea id="c-msg" name="message" required></textarea></div>
          <button class="pill pill-solid" type="submit">Send message</button>
          <p class="form-done" role="status" hidden></p>
        </form>
        <aside class="studio-card" data-reveal>
          <div class="studio-row"><span class="k">Email</span><a class="v" href="mailto:hello@cinder.example">hello@cinder.example</a></div>
          <div class="studio-row"><span class="k">Studio</span><span class="v">Unit 4, 1100 Dundas St W, Toronto</span></div>
          <div class="studio-row"><span class="k">Hours</span><span class="v">Mon to Fri, 10:00 to 17:00</span></div>
          <div class="studio-row"><span class="k">Press</span><a class="v" href="mailto:press@cinder.example">press@cinder.example</a></div>
        </aside>
      </div>
    </div>
  </section>
  <section class="faq-contact" id="faq">
    <div class="container">
      <div class="faq-grid">
        <div class="faq-copy" data-reveal>
          ${kicker('FAQ', 'Questions')}
          <h2 class="h2">Short answers.</h2>
        </div>
        ${faqList(faqs)}
      </div>
    </div>
  </section>`;
}

/* Size guide */
function viewSizeGuide() {
  return `
  <section class="size-section">
    <div class="container">
      <div data-reveal>
        ${kicker('Size guide', 'Fit')}
        <h1 class="page-title">Measured flat.</h1>
        <p class="page-lead">All measurements in centimetres, garment laid flat. Tees and hoodies run half a size big; knits and jackets are true to size.</p>
      </div>
      <div class="size-intro">
        <div class="size-visual" data-reveal>
          <span class="pcard-rail" aria-hidden="true"></span>
          <img src="${IMG}heavy-blank-tee.webp" alt="Heavy Blank Tee on a hanger" loading="lazy">
        </div>
        <div data-reveal>
          <div class="size-legend"><span><b>A</b> Chest</span><span><b>B</b> Length</span></div>
          <p class="page-lead">Measure a piece you already own flat, from seam to seam across the chest (A) and from the shoulder seam to the hem (B). Between sizes? Size down in tees and hoodies.</p>
        </div>
      </div>
      <div class="size-grid">
        ${sizeCharts.map((c) => `
          <div class="size-table" data-reveal>
            <h3>${esc(c.title)}</h3>
            <table>
              <thead><tr><th scope="col">Size</th><th scope="col">A · Chest</th><th scope="col">B · Length</th></tr></thead>
              <tbody>${c.rows.map((r) => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</tbody>
            </table>
          </div>`).join('')}
      </div>
    </div>
  </section>`;
}

/* Legal */
function viewLegal() {
  const sections = [
    ['Terms', [
      'Prices are in Canadian dollars and include duties for Canada and the US. A drop closes at the time shown or when the run sells out, whichever comes first.',
      'We hold items in your bag for fifteen minutes. An order is confirmed when you receive our email.',
    ]],
    ['Privacy', [
      'We keep your name, email, address and order history so we can ship your order and answer questions. If you join the drop list we also keep your email or phone number for that one message per drop.',
      'We never sell your details. Write to hello@cinder.example and we will delete them within thirty days.',
    ]],
    ['Returns', [
      'Return anything unworn, with tags, within 14 days of delivery for a refund to the original payment. Exchanges depend on what is left in the run.',
      'Return shipping is free in Canada. Elsewhere, we send you a prepaid label at cost.',
    ]],
  ];
  return `
  <section class="legal-section">
    <div class="container">
      <div data-reveal>
        ${kicker('Small print', 'Legal')}
        <h1 class="page-title">The small print.</h1>
        <p class="page-lead">Terms, privacy and returns for cinder.example, in plain English. Last updated November 2026.</p>
      </div>
      <div class="legal-body">
        ${sections.map((s) => `
          <section data-reveal>
            <h2>${s[0]}</h2>
            ${s[1].map((p) => `<p>${esc(p)}</p>`).join('')}
          </section>`).join('')}
      </div>
    </div>
  </section>`;
}

/* 404 */
function viewNotFound() {
  return `
  <section class="notfound">
    <div class="container">
      <p class="goth">Lost.</p>
      <p>That page has come down. The rail is still up in the shop.</p>
      <a class="pill pill-solid" href="/shop">Shop Drop 07</a>
    </div>
  </section>`;
}

/* ==========================================================================
   Router
   ========================================================================== */
function resolve(pathname) {
  let m;
  if (pathname === '/' || pathname === '') return { title: 'Cinder · Limited streetwear drops from Toronto', html: viewHome() };
  if ((m = pathname.match(/^\/shop\/?$/))) return { title: 'Shop Drop 07 · Cinder', html: viewShop() };
  if ((m = pathname.match(/^\/shop\/([^/]+)\/?$/))) {
    const p = bySlug[decodeURIComponent(m[1])];
    return p ? { title: `${p.name} · Cinder`, html: viewProduct(p.slug) } : { title: 'Page not found · Cinder', html: viewNotFound() };
  }
  if (pathname.match(/^\/bag\/?$/)) return { title: 'Bag · Cinder', html: viewBag() };
  if (pathname.match(/^\/drops\/?$/)) return { title: 'Drops · Cinder', html: viewDrops() };
  if ((m = pathname.match(/^\/drops\/([^/]+)\/?$/))) {
    const d = dropBySlug[decodeURIComponent(m[1])];
    return d ? { title: `Drop ${d.no} · ${d.name} · Cinder`, html: viewDrop(d.slug) } : { title: 'Page not found · Cinder', html: viewNotFound() };
  }
  if (pathname.match(/^\/lookbook\/?$/)) return { title: 'Lookbook · Cinder', html: viewLookbook() };
  if (pathname.match(/^\/about\/?$/)) return { title: 'About · Cinder', html: viewAbout() };
  if (pathname.match(/^\/contact\/?$/)) return { title: 'Contact · Cinder', html: viewContact() };
  if (pathname.match(/^\/size-guide\/?$/)) return { title: 'Size guide · Cinder', html: viewSizeGuide() };
  if (pathname.match(/^\/legal\/?$/)) return { title: 'Legal · Cinder', html: viewLegal() };
  return { title: 'Page not found · Cinder', html: viewNotFound() };
}

function render(path, { scroll = true } = {}) {
  let [pathname, hash] = String(path).split('#');
  if (!pathname) pathname = '/';
  const view = resolve(pathname);
  removeOverlay();
  closeMenu();
  closeSaved(true);
  app.innerHTML = view.html;
  document.title = view.title;
  afterRender();
  if (hash) {
    const target = document.getElementById(hash);
    if (target) setTimeout(() => target.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
    else if (scroll) window.scrollTo(0, 0);
  } else if (scroll) {
    window.scrollTo(0, 0);
  }
}

/* ==========================================================================
   Page init after each render
   ========================================================================== */
function afterRender() {
  updateBagUI();
  updateSavedUI();
  updateCountdowns();
  initReveals();
  initFaq();
  initForms();
  initStock();
  if ($('#rail')) initRail();
  if ($('.js-product')) initProduct();
  if ($('.bag-list')) initBag();
  const checkout = $('.js-checkout');
  if (checkout) checkout.addEventListener('click', () => showToast('Checkout is not connected yet'));
}

function initReveals() {
  const els = $$('[data-reveal]:not(.in)');
  if (!('IntersectionObserver' in window)) { els.forEach((el) => el.classList.add('in')); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    });
  }, { rootMargin: '0px 0px -6% 0px', threshold: 0.04 });
  els.forEach((el) => io.observe(el));
  // Anything already in the first screen should not wait for a scroll.
  requestAnimationFrame(() => {
    els.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.95 && r.bottom > 0) el.classList.add('in');
    });
  });
}

function initStock() {
  const chart = $('.stock-chart');
  if (!chart) return;
  if (!('IntersectionObserver' in window)) { chart.classList.add('in'); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { chart.classList.add('in'); io.disconnect(); } });
  }, { threshold: 0.25 });
  io.observe(chart);
}

function initFaq() {
  $$('.faq-q').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const panel = $('.faq-a', item);
      const open = !item.classList.contains('open');
      item.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', String(open));
      panel.style.maxHeight = open ? `${panel.scrollHeight}px` : '0px';
    });
  });
}

function initForms() {
  $$('.js-droplist').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      form.innerHTML = '<p class="form-done" role="status">You’re on the list. One message when a drop opens.</p>';
    });
  });
  $$('.js-contact').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      const done = $('.form-done', form);
      if (done) { done.hidden = false; done.textContent = 'Message sent. We reply within one working day.'; }
      form.reset();
    });
  });
}

/* ---------- hero rail ---------- */
function initRail() {
  const rail = $('#rail');
  const row = $('#rail-row', rail);
  const label = $('#rail-label', rail);
  const cursor = $('#rail-cursor', rail);
  const items = $$('.rail-g', row);
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  let current = -1;

  const setHover = (i) => {
    if (current === i) return;
    current = i;
    items.forEach((el, k) => el.classList.toggle('on', k === i));
    if (i < 0) { label.classList.remove('on'); return; }
    const p = products[i];
    label.innerHTML = `<b>${esc(p.name)} — ${esc(p.colour)}</b><span>${money(p.price)}</span>`;
    const stage = row.closest('.rail-stage').getBoundingClientRect();
    const ir = items[i].getBoundingClientRect();
    label.style.left = `${ir.left - stage.left + ir.width / 2}px`;
    label.classList.add('on');
  };

  items.forEach((el, i) => {
    el.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') setHover(i); });
    el.addEventListener('focus', () => setHover(i));
    el.addEventListener('blur', () => setHover(-1));
    el.addEventListener('click', () => openPiece(i));
  });
  row.addEventListener('pointerleave', () => { if (fine) setHover(-1); });

  rail.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    const r = rail.getBoundingClientRect();
    if (window.innerWidth > 1024) {
      const a = Math.min(1, Math.max(0, ((e.clientX - r.left) / r.width - 0.1) / 0.8));
      const maxPan = Math.max(0, row.offsetWidth - r.width + r.width * 0.12);
      row.style.setProperty('--pan', `${((0.5 - a) * maxPan).toFixed(1)}px`);
    }
    if (cursor) {
      cursor.style.transform = `translate3d(${(e.clientX - r.left).toFixed(1)}px, ${(e.clientY - r.top).toFixed(1)}px, 0)`;
      cursor.classList.add('on');
      cursor.classList.toggle('big', !!(e.target.closest && e.target.closest('.rail-g')));
    }
  });
  rail.addEventListener('pointerleave', () => {
    if (cursor) cursor.classList.remove('on', 'big');
  });
}

/* ---------- piece overlay (hero) ---------- */
let pieceIndex = -1;

function removeOverlay() {
  const el = $('#piece-overlay');
  if (el) el.remove();
  document.body.classList.remove('no-scroll');
}

function closePiece() {
  const el = $('#piece-overlay');
  if (!el) return;
  el.classList.remove('show');
  document.body.classList.remove('no-scroll');
  setTimeout(() => { el.remove(); }, 280);
}

function renderPiece(dir = 0) {
  const el = $('#piece-overlay');
  const p = products[pieceIndex];
  const len = products.length;
  const avail = p.sizes.find((s) => !p.soldOut.includes(s)) || '';
  el.dataset.sel = avail;
  el.setAttribute('aria-label', `${p.name}, ${p.colour}`);
  el.innerHTML = `
    <div class="po-top">
      <span class="po-count">${pad2(pieceIndex + 1)} / ${len}</span>
      <button class="po-x" type="button" data-close>Close</button>
    </div>
    <div class="po-mid">
      <button class="po-arrow prev" type="button" data-dir="-1" aria-label="Previous piece">
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M10 3 5 8l5 5" stroke="#ecebe6" stroke-width="1.4"/></svg>
      </button>
      <div class="po-imgbox">
        <img class="po-img in" src="${IMG}${p.image}" alt="${esc(p.name)} in ${esc(p.colour)} on a hanger" draggable="false" style="--dir:${dir}">
      </div>
      <button class="po-arrow next" type="button" data-dir="1" aria-label="Next piece">
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M6 3l5 5-5 5" stroke="#ecebe6" stroke-width="1.4"/></svg>
      </button>
    </div>
    <div class="po-info">
      <h2 class="po-name">${esc(p.name)}</h2>
      <div class="po-meta">${esc(p.colour)} · <b>${money(p.price)}</b></div>
      <div class="po-sizes" role="radiogroup" aria-label="Size">
        ${p.sizes.map((s) => {
          const out = p.soldOut.includes(s);
          return `<button class="po-size${s === avail ? ' sel' : ''}${out ? ' out' : ''}" type="button" role="radio" aria-checked="${s === avail}" ${out ? 'disabled aria-disabled="true"' : ''} data-size="${s}">${s}</button>`;
        }).join('')}
      </div>
      <div class="po-stock"><span class="po-meter" aria-hidden="true"><i style="width:${Math.max(4, Math.round((p.left / p.run) * 100))}%"></i></span>${p.left} of ${p.run} left</div>
      <div class="po-btns">
        <button class="pill pill-solid" type="button" data-add>Add to bag</button>
        <button class="pill pill-outline save-btn" type="button" data-save data-slug="${p.slug}" aria-pressed="false"><span>Save</span></button>
        <a class="pill pill-outline" href="/shop/${p.slug}">See availability</a>
      </div>
    </div>`;
  updateSavedUI();
  const closeBtn = $('.po-x', el);
  if (closeBtn) closeBtn.focus({ preventScroll: true });
}

function openPiece(i) {
  pieceIndex = ((i % products.length) + products.length) % products.length;
  let el = $('#piece-overlay');
  if (!el) {
    el = document.createElement('div');
    el.id = 'piece-overlay';
    el.className = 'piece-overlay';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    document.body.appendChild(el);
    document.body.classList.add('no-scroll');
    el.addEventListener('click', onOverlayClick);
    requestAnimationFrame(() => el.classList.add('show'));
  }
  renderPiece(0);
}

function stepPiece(delta) {
  pieceIndex = (pieceIndex + delta + products.length) % products.length;
  renderPiece(delta);
}

function onOverlayClick(e) {
  const el = $('#piece-overlay');
  if (!el) return;
  if (e.target === el || e.target.closest('[data-close]')) { closePiece(); return; }
  const arrow = e.target.closest('[data-dir]');
  if (arrow) { stepPiece(Number(arrow.dataset.dir)); return; }
  const size = e.target.closest('.po-size');
  if (size) {
    if (size.disabled) return;
    el.dataset.sel = size.dataset.size;
    $$('.po-size', el).forEach((b) => { b.classList.toggle('sel', b === size); b.setAttribute('aria-checked', String(b === size)); });
    return;
  }
  const add = e.target.closest('[data-add]');
  if (add) {
    const p = products[pieceIndex];
    const sel = el.dataset.sel || '';
    if (!sel) { showToast('Sold out in every size'); return; }
    addToBag(p.slug, sel);
    showToast(`Added: ${p.name}, ${sel}`);
  }
}

/* ---------- product page ---------- */
function initProduct() {
  const root = $('.js-product');
  if (!root) return;
  const slug = root.dataset.slug;
  const p = bySlug[slug];
  const btns = $$('.size-btn', root);
  const stockLine = $('[data-size-stock]', root);
  const sticky = $('.sticky-buy');
  const stickyBtn = sticky ? $('[data-sticky-add]', sticky) : null;
  const stickyInfo = sticky ? $('.sb-info span', sticky) : null;
  let sel = '';
  const setSel = (s) => {
    sel = s;
    btns.forEach((b) => {
      b.classList.toggle('sel', b.dataset.size === s);
      b.setAttribute('aria-checked', String(b.dataset.size === s));
    });
    if (stockLine) {
      const left = (p.sizeStock || {})[s];
      stockLine.textContent = left === undefined ? '' : (left <= 3 ? `Only ${left} left in ${s}` : `${left} left in size ${s}`);
      stockLine.classList.toggle('low', left !== undefined && left <= 3);
    }
    if (stickyBtn) stickyBtn.textContent = sel ? `Add to bag · ${sel}` : 'Sold out';
    if (stickyInfo) stickyInfo.textContent = `${money(p.price)}${sel ? ` · ${sel}` : ''}`;
  };
  const firstOk = btns.find((b) => !b.disabled);
  if (firstOk) setSel(firstOk.dataset.size);
  btns.forEach((b) => b.addEventListener('click', () => { if (!b.disabled) setSel(b.dataset.size); }));
  const add = () => {
    if (!sel) { showToast('Sold out in every size'); return; }
    addToBag(slug, sel);
    showToast(`Added: ${p.name}, ${sel} · Bag (${bagCount()})`);
  };
  $('[data-add]', root)?.addEventListener('click', add);
  stickyBtn?.addEventListener('click', add);
  $('[data-share]', root)?.addEventListener('click', async () => {
    const ok = await copyText(location.href);
    showToast(ok ? 'Link copied to clipboard' : 'Could not copy the link');
  });
  const actions = $('.product-actions', root);
  if (actions && sticky && 'IntersectionObserver' in window) {
    new IntersectionObserver(([en]) => {
      sticky.classList.toggle('on', !en.isIntersecting && en.boundingClientRect.top < 0);
    }, { threshold: 0 }).observe(actions);
  }
}

/* ---------- bag page ---------- */
function initBag() {
  const list = $('.bag-list');
  if (!list) return;
  list.addEventListener('click', (e) => {
    const row = e.target.closest('.bag-item');
    if (!row) return;
    const slug = row.dataset.slug;
    const size = row.dataset.size;
    const bag = getBag();
    const item = bag.find((i) => i.slug === slug && i.size === size);
    if (!item) return;
    const step = e.target.closest('[data-qty]');
    if (step) {
      item.qty += Number(step.dataset.qty);
      if (item.qty < 1) bag.splice(bag.indexOf(item), 1);
      setBag(bag);
      rerenderBag();
      return;
    }
    if (e.target.closest('[data-remove]')) {
      bag.splice(bag.indexOf(item), 1);
      setBag(bag);
      rerenderBag();
    }
  });
}

function rerenderBag() {
  const y = window.scrollY;
  render(location.pathname, { scroll: false });
  window.scrollTo(0, y);
}

/* ==========================================================================
   Global listeners
   ========================================================================== */
function closeMenu() {
  const menu = $('#mobile-menu');
  if (!menu) return;
  menu.classList.remove('open');
  menu.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('no-scroll');
  const btn = $('#menu-toggle');
  if (btn) btn.setAttribute('aria-expanded', 'false');
}

function initChrome() {
  const menu = $('#mobile-menu');
  $('#menu-toggle')?.addEventListener('click', () => {
    menu.classList.add('open');
    menu.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    $('#menu-toggle').setAttribute('aria-expanded', 'true');
  });
  $('.mobile-menu-close')?.addEventListener('click', closeMenu);

  // Saved drawer
  const drawer = $('#saved-drawer');
  const scrim = $('#saved-scrim');
  $('.saved-close')?.addEventListener('click', () => closeSaved());
  scrim?.addEventListener('click', () => closeSaved());
  drawer?.addEventListener('click', (e) => {
    const add = e.target.closest('[data-saved-add]');
    if (add) {
      const p = bySlug[add.dataset.savedAdd];
      const size = p && p.sizes.find((s) => !p.soldOut.includes(s));
      if (p && size) { addToBag(p.slug, size); showToast(`Added: ${p.name}, ${size} · Bag (${bagCount()})`); }
      return;
    }
    const rm = e.target.closest('[data-saved-remove]');
    if (rm) { toggleSaved(rm.dataset.savedRemove); showToast('Removed from saved'); }
  });

  // Open saved, quick add and save toggles — work on every view, including the piece overlay.
  document.addEventListener('click', (e) => {
    const opener = e.target.closest('[data-open-saved]');
    if (opener) { e.preventDefault(); closeMenu(); openSaved(); return; }
    const quick = e.target.closest('[data-quick]');
    if (quick) { quickAdd(quick); return; }
    const save = e.target.closest('[data-save]');
    if (save) {
      const now = toggleSaved(save.dataset.slug);
      const p = bySlug[save.dataset.slug];
      if (p) showToast(now ? `Saved: ${p.name}` : 'Removed from saved');
    }
  });

  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest('a[href]');
    if (!a) return;
    const href = a.getAttribute('href');
    if (!href || /^(https?:|mailto:|tel:)/i.test(href) || a.target === '_blank' || a.hasAttribute('download')) return;
    e.preventDefault();
    let target = href;
    if (!target.startsWith('/')) target = `/${target}`;
    if (target === '/' + location.pathname.replace(/^\//, '') + location.search + location.hash) { /* fallthrough: re-render for hash scroll */ }
    try { history.pushState({}, '', target); } catch { /* file:// */ }
    render(target);
  });

  window.addEventListener('popstate', () => render(location.pathname + location.hash, { scroll: false }));

  document.addEventListener('keydown', (e) => {
    const el = $('#piece-overlay');
    if (el) {
      if (e.key === 'Escape') closePiece();
      else if (e.key === 'ArrowRight') stepPiece(1);
      else if (e.key === 'ArrowLeft') stepPiece(-1);
      return;
    }
    if (e.key === 'Escape') { closeSaved(); closeMenu(); }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return;
    const el = $('#piece-overlay');
    if (!el) return;
    const focusable = $$('button:not([disabled]), a[href]', el);
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  // Drag-to-scroll for the "Seen out" strip (mouse only; touch scrolls natively).
  document.addEventListener('pointerdown', (e) => {
    const sc = e.target.closest('.seen-scroller');
    if (!sc || e.pointerType !== 'mouse') return;
    sc.classList.add('dragging');
    const startX = e.clientX;
    const startLeft = sc.scrollLeft;
    const move = (ev) => { sc.scrollLeft = startLeft - (ev.clientX - startX); };
    const up = () => { sc.classList.remove('dragging'); window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  });

  setInterval(updateCountdowns, 1000);
}

initChrome();
render(location.pathname + location.hash, { scroll: false });
