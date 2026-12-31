{
const $ = i => document.getElementById(i), all = (q, f) => document.querySelectorAll(q).forEach(f), C = window.SITE, T = window.TEXT;
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';'), N = x => x.toLocaleString('en-US'), usd = n => '$' + N(Math.round(n));
const calm = matchMedia('(prefers-reduced-motion:reduce)'), wide = matchMedia('(min-width:861px)'), store = {get(k) {try {return localStorage.getItem(k)} catch (e) {}}, set(k, v) {try {localStorage.setItem(k, v)} catch (e) {}}};
const HEIGHT = [2, 1.75, 1.5, 1.25], INCH = ['2"', '1¾"', '1½"', '1¼"'], GRASS = ['altura-2', 'altura-1-75', 'altura-1-5', 'altura-1-25'], GROUND = ['suelo-tierra', 'suelo-cesped', 'suelo-cemento'], USES = ['uso-jardin', 'uso-perros', 'uso-putting'], PRE = [[18, 9], [20, 20], [60, 30]], LMIN = 8, LMAX = 60, WMIN = 5, WMAX = 50;

/* ---------- días de visita ---------- */
const days = (() => {const r = [], d = new Date(); while (r.length < C.daysShown) {d.setDate(d.getDate() + 1); if (C.visitDays.includes(d.getDay()) && !C.closed.includes(`${d.getMonth() + 1}-${d.getDate()}`)) r.push(new Date(d))} return r})();
const at = (i, h) => {const d = new Date(days[i]); d.setHours(h ? 12 : 8, 0, 0, 0); return +d};

/* ---------- estado ---------- */
const S = {lang: '', y: {a: 30, b: 20, hi: 2, gr: 0}, rates: [...C.grass, C.removal, C.minimum], tab: 0, sort: 'n', open: 0, sent: 0, touched: 0,
  leads: [{id: 1, nm: 'Karen Whitfield', a: 30, b: 24, hi: 3, gr: 1, zi: '75214', te: '(555) 555-0118', h: 3, v: 0, l: 'en'}, {id: 2, nm: 'Luis Ortega', a: 20, b: 15, hi: 2, gr: 0, zi: '75211', te: '(555) 555-0163', h: 20, v: at(1, 0), l: 'es'}, {id: 3, nm: 'Dana Pruitt', a: 24, b: 12, hi: 1, gr: 2, zi: '75230', te: '(555) 555-0187', h: 51, v: 0, l: 'en'}, {id: 4, nm: 'Rob Miller', a: 40, b: 30, hi: 0, gr: 1, zi: '75218', te: '(555) 555-0129', h: 75, v: at(2, 1), l: 'en'}]};
let t = T.en, pics = [], bin = null; const shots = {};
try {const q = JSON.parse(store.get('quote') || 'null'); if (q && q.a >= LMIN && q.a <= LMAX && q.b >= WMIN && q.b <= WMAX && INCH[q.hi] && GROUND[q.gr]) {S.y = q; S.touched = 1}} catch (e) {}

/* ---------- precio ---------- */
const est = x => {const R = S.rates, m0 = x.a * x.b * (R[x.hi] + (x.gr === 1 ? R[4] : 0)), m = Math.max(m0, R[5]), k = n => Math.round(n / 50) * 50; return {lo: Math.max(k(m * C.range[0]), Math.min(R[5], k(m))), hi: k(m * C.range[1]), mid: m, min: m0 < R[5]}};
const rng = x => {const e = x.e || est(x); return usd(e.lo) + ' – ' + usd(e.hi)};
const area = x => `${N(x.a * x.b)} ${t.sq}`;
const when = v => new Intl.DateTimeFormat(t.loc, {weekday: 'short', day: 'numeric', month: 'short'}).format(v) + ', ' + t.hr[new Date(v).getHours() < 12 ? 0 : 1];

/* ---------- el rollo ---------- */
const scene = $('scene'), roll = $('roll'), span = () => wide.matches ? [37, 93] : [34, 88];
const toP = a => {const [m, M] = span(); return m + (a - LMIN) / (LMAX - LMIN) * (M - m)}, toA = p => {const [m, M] = span(); return LMIN + (p - m) / (M - m) * (LMAX - LMIN)};
const place = p => {const [m, M] = span(); scene.style.setProperty('--p', p + '%'); scene.style.setProperty('--k', 66 - 26 * (p - m) / (M - m) + 'px')};
const clamp = (v, m, M) => Math.max(m, Math.min(M, v));
let anim = 0;
const slide = (to, ms) => {cancelAnimationFrame(anim); const from = parseFloat(scene.style.getPropertyValue('--p')) || to; if (calm.matches || !ms) return place(to); let t0; const f = n => {t0 ??= n; const k = Math.min(1, (n - t0) / ms), e = 1 - (1 - k) ** 3; place(from + (to - from) * e); if (k < 1) anim = requestAnimationFrame(f)}; anim = requestAnimationFrame(f)};
const save = () => store.set('quote', JSON.stringify(S.y));
const used = () => {if (!S.touched) {S.touched = 1} roll.classList.remove('wait')};
const size = (a, b, move = 1) => {S.y.a = clamp(Math.round(a), LMIN, LMAX); S.y.b = clamp(Math.round(b), WMIN, WMAX); if (move) slide(toP(S.y.a), 220); paint()};
{let off = 0, id = null;
const pos = e => {const r = scene.getBoundingClientRect(); return wide.matches ? (e.clientX - r.left) / r.width * 100 : (e.clientY - r.top) / r.height * 100};
roll.addEventListener('pointerdown', e => {if (e.button) return; cancelAnimationFrame(anim); used(); id = e.pointerId; try {roll.setPointerCapture(id)} catch (x) {} off = pos(e) - (parseFloat(scene.style.getPropertyValue('--p')) || 0); roll.classList.add('on'); e.preventDefault()});
roll.addEventListener('pointermove', e => {if (e.pointerId !== id) return; const p = clamp(pos(e) - off, ...span()), a = Math.round(toA(p)); place(p); if (a !== S.y.a) {if (a % 5 === 0) navigator.vibrate?.(6); size(a, S.y.b, 0)}});
const end = e => {if (e.pointerId !== id) return; id = null; roll.classList.remove('on'); slide(toP(S.y.a), 160); save()};
roll.addEventListener('pointerup', end); roll.addEventListener('pointercancel', end)}
roll.addEventListener('keydown', e => {const d = {ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1, PageUp: 5, PageDown: -5}[e.key]; if (d) {e.preventDefault(); used(); size(S.y.a + d, S.y.b); save()}});
wide.addEventListener('change', () => place(toP(S.y.a)));

/* ---------- pintar ---------- */
const paint = () => {const y = S.y, e = est(y), r = rng(y);
  all('.pv', x => {if (!x.closest('#ok')) x.textContent = r}); $('pn').textContent = `${area(y)}. ${e.min ? t.mn : t.pn}`; $('rl').textContent = `${y.a} ${t.ft}`; roll.setAttribute('aria-valuenow', y.a); roll.setAttribute('aria-valuetext', `${y.a} ${t.ft}, ${r}`);
  if (document.activeElement !== $('la')) $('la').value = y.a; if (document.activeElement !== $('an')) $('an').value = y.b;
  $('pre').querySelectorAll('button').forEach((b, i) => b.setAttribute('aria-pressed', PRE[i][0] === y.a && PRE[i][1] === y.b));
  $('gs').querySelectorAll('.pr').forEach((x, i) => x.textContent = rng({...y, hi: i})); $('fl').querySelectorAll('small').forEach((x, i) => x.textContent = i === 1 ? t.ex(usd(y.a * y.b * S.rates[4])) : t.noex);
  $('hh' + y.hi).checked = $('gg' + y.gr).checked = true;
  $('sm').textContent = `${y.a} × ${y.b} ${t.ft}, ${t.g[y.hi][0].toLowerCase()} ${INCH[y.hi]}, ${t.f[y.gr][0].toLowerCase()}`; $('bs').textContent = `${area(y)}, ${INCH[y.hi]}`};

/* ---------- barra fija ---------- */
const STEP = ['size', 'grass', 'floor', 'visit'], NEXT = ['grass', 'floor', 'visit', 'visit']; let at0 = 0, typing = false;
const bar = () => {const y = innerHeight * .5; let i = 0; STEP.concat('uses').forEach((s, k) => {if ($(s).getBoundingClientRect().top < y) i = k}); at0 = i; const v = $('visit').getBoundingClientRect(), k = Math.min(i, 3), hide = S.sent && i > 2 || typing || (v.top < innerHeight * .62 && v.bottom > innerHeight * .3) || (wide.matches && i === 0);
  $('bar').hidden = false; $('bar').classList.toggle('off', !!hide); $('bar').classList.toggle('first', $('pv').getBoundingClientRect().bottom > 60 && !wide.matches); $('bn').textContent = t['b' + k]; $('bn').href = '#' + NEXT[k]; $('pg').querySelectorAll('i').forEach((x, n) => x.classList.toggle('y', n <= k))};
let tick = 0; addEventListener('scroll', () => {tick ||= requestAnimationFrame(() => {tick = 0; bar()})}, {passive: true}); addEventListener('resize', bar);
document.addEventListener('focusin', e => {typing = !!e.target.closest('form') && /text|tel|number/.test(e.target.type); bar()}); document.addEventListener('focusout', () => {typing = false; setTimeout(bar, 80)});

/* ---------- textos ---------- */
const digits = s => '+1' + String(s).replace(/\D/g, '').slice(-10);
const words = () => {t = T[S.lang] || T.en; document.documentElement.lang = t.lang; document.title = `${C.brand} | ${t.title}`;
  all('[data-t]', e => e.textContent = t[e.dataset.t]); all('[data-brand]', e => e.textContent = C.brand); all('[data-phone]', e => e.textContent = C.phone); all('[data-email]', e => e.textContent = C.email); all('[data-tel]', e => {e.href = 'tel:' + digits(C.phone)}); all('[data-sms]', e => e.href = 'sms:' + digits(C.phone));
  document.querySelector('.call').setAttribute('aria-label', `${t.cl} ${C.phone}`); roll.setAttribute('aria-label', t.len); $('lg').textContent = t.otherName; $('lg').lang = t.other; all('[data-s]', b => b.setAttribute('aria-label', `${b.dataset.s.includes('-') ? t.less : t.more} ${b.dataset.s[0] === 'a' ? t.len : t.wid}`));
  $('pre').innerHTML = PRE.map((p, i) => `<button type="button" data-p="${i}">${t.pre[i]}<small>${p[0]} × ${p[1]} ${t.ft}</small></button>`).join('');
  $('gs').setAttribute('aria-label', t.h2g); $('gs').innerHTML = t.g.map((g, i) => `<label><span class="pe" style="--h:${HEIGHT[i]}"><em>${INCH[i]}</em><img src="img/${GRASS[i]}.webp" alt="" loading="lazy" width="440" height="442"></span><h3>${g[0]}</h3><p>${g[1]}</p><span class="pr"></span><input type="radio" name="hh" id="hh${i}" value="${i}" aria-label="${g[0]}, ${esc(INCH[i])}"></label>`).join('');
  $('fl').setAttribute('aria-label', t.h2f); $('fl').innerHTML = t.f.map((g, i) => `<label><img src="img/${GROUND[i]}.webp" alt="" loading="lazy" width="420" height="420"><span><h3>${g[0]}</h3><p>${g[1]}</p><small></small></span><input type="radio" name="gg" id="gg${i}" value="${i}" aria-label="${g[0]}"></label>`).join('');
  const d0 = document.querySelector('[name=dd]:checked')?.value || 0, h0 = document.querySelector('[name=tt]:checked')?.value || 0, F = o => new Intl.DateTimeFormat(t.loc, o);
  $('ds').innerHTML = days.map((d, i) => `<label>${F({weekday: 'short'}).format(d)}<b>${d.getDate()}</b>${F({month: 'short'}).format(d)}<input type="radio" name="dd" value="${i}"${+d0 === i ? ' checked' : ''} aria-label="${F({weekday: 'long', day: 'numeric', month: 'long'}).format(d)}"></label>`).join(''); $('hs').innerHTML = t.hr.map((h, i) => `<label>${h}<input type="radio" name="tt" value="${i}"${+h0 === i ? ' checked' : ''}></label>`).join('');
  $('us').innerHTML = t.u.map((u, i) => `<figure><img src="img/${USES[i]}.webp" alt="" loading="lazy" width="640" height="800"><h3>${u[0]}</h3><p>${u[1]}</p></figure>`).join(''); $('st').innerHTML = t.s.map(s => `<li><h3>${s[0]}</h3><p>${s[1]}</p></li>`).join(''); $('qa').innerHTML = t.q.map(q => `<details name="qa"><summary>${q[0]}</summary><p>${q[1]}</p></details>`).join('');
  paint(); thanks(); owner(); bar(); centre(0)};
const centre = smooth => {const g = $('gs'), c = g.children[S.y.hi]; if (c && g.scrollWidth > g.clientWidth) g.scrollTo({left: c.offsetLeft - g.offsetLeft - (g.clientWidth - c.offsetWidth) / 2, behavior: smooth && !calm.matches ? 'smooth' : 'instant'})};

/* ---------- controles ---------- */
$('sheet').addEventListener('click', e => {const s = e.target.closest('[data-s]'), p = e.target.closest('[data-p]'), y = S.y; if (s) {used(); const d = +s.dataset.s.slice(1); s.dataset.s[0] === 'a' ? size(y.a + d, y.b) : size(y.a, y.b + d)} if (p) {used(); size(...PRE[p.dataset.p])} if (s || p) save()});
for (const [i, k, m, M] of [['la', 'a', LMIN, LMAX], ['an', 'b', WMIN, WMAX]]) {$(i).addEventListener('focus', e => e.target.select()); $(i).addEventListener('input', e => {const v = +e.target.value; if (v >= m && v <= M) {used(); S.y[k] = Math.round(v); slide(toP(S.y.a), 220); paint()}}); $(i).addEventListener('change', e => {S.y[k] = clamp(Math.round(+e.target.value) || S.y[k], m, M); e.target.value = S.y[k]; slide(toP(S.y.a), 220); paint(); save()}); $(i).addEventListener('keydown', e => {if (e.key === 'Enter') e.target.blur()})}
$('gs').addEventListener('change', e => {S.y.hi = +e.target.value; paint(); centre(1); save()}); $('fl').addEventListener('change', e => {S.y.gr = +e.target.value; paint(); save()});
$('lg').onclick = () => {S.lang = t.other; store.set('lang', S.lang); words()};

/* ---------- reserva ---------- */
$('cf').onchange = e => {$('when').disabled = e.target.checked};
$('ft').addEventListener('input', e => {const x = e.target; if (e.inputType?.startsWith('delete')) return; const d = x.value.replace(/\D/g, '').replace(/^1(?=\d{10})/, '').slice(0, 10); x.value = d.length < 4 ? d : d.length < 7 ? `(${d.slice(0, 3)}) ${d.slice(3)}` : `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`});
$('fp').onchange = e => {pics = [...e.target.files].slice(0, 3).map(f => URL.createObjectURL(f)); $('fv').innerHTML = pics.map(u => `<img src="${u}" alt="">`).join('')};
const bad = {fn: v => v.trim() ? '' : t.eN, ft: v => v.replace(/\D/g, '').length >= 10 ? '' : t.eT, fc: v => /^\d{5}$/.test(v) ? '' : t.eZ};
const check = i => {const x = $(i), m = bad[i](x.value); x.setAttribute('aria-invalid', !!m); let e = x.parentNode.querySelector('em'); if (m) {e ||= x.parentNode.appendChild(document.createElement('em')); e.id = i + 'e'; e.textContent = m; x.setAttribute('aria-describedby', e.id)} else {e?.remove(); x.removeAttribute('aria-describedby')} return !m};
$('f').noValidate = true; for (const i in bad) $(i).addEventListener('input', () => {if ($(i).getAttribute('aria-invalid') === 'true') check(i)});
$('f').onsubmit = e => {e.preventDefault(); const w = Object.keys(bad).filter(i => !check(i)); if (w.length) return $(w[0]).focus();
  const id = Math.max(0, ...S.leads.map(l => l.id), bin?.id || 0) + 1, v = k => +document.querySelector(`[name=${k}]:checked`).value, l = {id, nm: $('fn').value.trim(), ...S.y, e: est(S.y), zi: $('fc').value, te: $('ft').value, h: 0, v: $('cf').checked ? 0 : at(v('dd'), v('tt')), l: S.lang};
  S.leads.push(l); shots[id] = pics; pics = []; $('fv').innerHTML = ''; $('f').reset(); $('when').disabled = false; S.sent = S.open = id; S.tab = 0; S.sort = 'n'; bin = null; document.activeElement.blur?.(); thanks(); owner(); $('ok').focus({preventScroll: true}); $('visit').scrollIntoView({block: 'start'}); bar(); clearTimeout(ring); ring = setTimeout(() => {$('nt').textContent = t.nt(l.nm.split(' ')[0], area(l), rng(l)); $('note').hidden = false; navigator.vibrate?.([30, 60, 30]); ring = setTimeout(() => $('note').hidden = true, 12000)}, 1500)};
let ring = 0; $('note').onclick = () => {$('note').hidden = true; show()};
const thanks = () => {const l = S.leads.find(x => x.id === S.sent); $('f').hidden = !!l; $('visit').classList.toggle('sent', !!l); $('ok').hidden = !l; if (l) $('ok').innerHTML = `<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="32" fill="#a6d13c"/><path d="m19 33 9 9 18-20" fill="none" stroke="#12351d" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg><h3>${esc(t.ok(l.nm.split(' ')[0]))}</h3><p>${l.v ? t.okv(when(l.v)) : t.okc}</p><strong class="pv">${rng(l)}</strong><button type="button" class="b wide" data-own>${t.see}</button><button type="button" class="lk" id="ag">${t.again}</button><p class="fine">${t.okd}</p>`};
$('ok').onclick = e => {if (e.target.id === 'ag') {S.sent = 0; thanks(); $('visit').scrollIntoView(); bar()}};

/* ---------- vista del dueño ---------- */
const row = (a, b) => `<p><span>${a}</span><span>${b}</span></p>`, tag = l => l.c ? `<span class="tg">${t.con}</span>` : l.v ? `<span class="tg">${t.vis} ${new Intl.DateTimeFormat(t.loc, {weekday: 'short', day: 'numeric'}).format(l.v)}</span>` : `<span class="tg o">${l.h < 1 ? t.nw : l.h > 48 ? t.fol : t.wait}</span>`;
const mini = l => {const k = 44 / Math.max(l.a, l.b), w = l.a * k, h = l.b * k; return `<svg viewBox="0 0 58 58" aria-hidden="true"><rect x="${29 - w / 2}" y="${29 - h / 2}" width="${w}" height="${h}" rx="2" fill="#4c9427"/></svg>`};
const owner = () => {for (const i of [0, 1]) $('t' + i).setAttribute('aria-pressed', S.tab === i); $('ot').textContent = t['t' + S.tab];
  if (S.tab) {$('vw').innerHTML = `<p class="fine" style="margin-bottom:10px">${t.rp}</p>` + S.rates.map((v, i) => `<label class="rt" for="r${i}">${i < 4 ? t.rh(INCH[i]) : t['r' + i]}<span>$<input id="r${i}" data-r="${i}" type="number" inputmode="decimal" min="0" step="${i === 5 ? 100 : .5}" value="${v}"></span></label>`).join(''); return}
  const A = [...S.leads].sort((a, b) => S.sort === 'v' ? b.e.mid - a.e.mid : a.h - b.h || b.id - a.id);
  $('vw').innerHTML = `<label class="so" for="so">${t.srt}<select id="so"><option value="n">${t.s_n}</option><option value="v"${S.sort === 'v' ? ' selected' : ''}>${t.s_v}</option></select></label>${bin ? `<div class="un" role="status">${t.gone}<button type="button" class="lk" data-u>${t.undo}</button></div>` : ''}` + (A.length ? A.map(l => {const o = S.open === l.id, tt = T[l.l] || t; return `<article class="le${l.id === S.sent ? ' nw' : ''}"><button type="button" data-o="${l.id}" aria-expanded="${o}">${mini(l)}<b>${esc(l.nm)}</b><span class="e">${usd(l.e.lo)}+</span><span class="q">${tag(l)}<br>${area(l)}, ${l.h ? t.ago(l.h).toLowerCase() : t.now.toLowerCase()}</span></button>${o ? `<div class="dt">${row(t.est, rng(l))}${row(t.size, `${l.a} × ${l.b} ${t.ft}`)}${row(t.turf, `${t.g[l.hi][0]} ${INCH[l.hi]}`)}${row(t.floor, t.f[l.gr][0])}${row(t.phone, esc(l.te))}${row('ZIP', esc(l.zi))}${l.v ? row(t.visit, when(l.v)) : ''}${row(t.nx, l.c ? t.nx3 : l.v ? t.nx2 : l.h < 1 ? t.nx0 : l.h > 48 ? t.nx1 : t.nx4)}${shots[l.id]?.length ? `<div class="fx">${shots[l.id].map(u => `<img src="${u}" alt="">`).join('')}</div>` : ''}<div class="ac"><a class="y" href="tel:${digits(l.te)}">${t.cl}</a><a class="y" href="sms:${digits(l.te)}?&body=${encodeURIComponent(tt.sms(l.nm.split(' ')[0], C.brand, `${N(l.a * l.b)} ${tt.sq}`))}">${t.tx}</a><button type="button" data-c="${l.id}">${l.c ? t.mark2 : t.mark}</button><button type="button" class="z" data-d="${l.id}">${t.del}</button></div></div>` : ''}</article>`}).join('') : `<p>${t.empty}</p>`)};
const show = () => {owner(); if (!$('own').open) $('own').showModal(); document.documentElement.style.overflow = 'hidden'; $('vw').scrollTop = 0; $('note').hidden = true; clearTimeout(ring)};
$('own').addEventListener('close', () => {document.documentElement.style.overflow = ''; if (location.hash === '#owner') history.replaceState(null, '', location.pathname + location.search)});
document.addEventListener('click', e => {if (e.target.closest('[data-own]')) show()}); $('ox').onclick = () => $('own').close(); $('own').onclick = e => {if (e.target === $('own')) $('own').close()};
$('vw').onclick = e => {const b = e.target.closest('button'); if (!b) return; const d = b.dataset; if (d.o) S.open = S.open === +d.o ? 0 : +d.o; if (d.c) {const l = S.leads.find(x => x.id === +d.c); l.c = !l.c} if (d.d) {bin = S.leads.find(x => x.id === +d.d); S.leads = S.leads.filter(x => x !== bin); if (S.sent === bin.id) {S.sent = 0; thanks()}} if ('u' in d) {S.leads.push(bin); bin = null} owner()};
$('vw').onchange = e => {if (e.target.id === 'so') {S.sort = e.target.value; owner()}}; $('vw').oninput = e => {const k = e.target.dataset.r; if (k) {S.rates[k] = Math.max(0, +e.target.value || 0); paint()}};
for (const i of [0, 1]) $('t' + i).onclick = () => {S.tab = i; owner(); $('vw').scrollTop = 0};

/* ---------- arranque ---------- */
S.leads.forEach(l => l.e = est(l));
S.lang = (new URLSearchParams(location.search).get('lang') || store.get('lang') || navigator.language || 'en').startsWith('es') ? 'es' : 'en';
place(calm.matches ? toP(S.y.a) : span()[0]); words(); slide(toP(S.y.a), 1500); if (!S.touched) roll.classList.add('wait');
if (location.hash === '#owner') show();
}
