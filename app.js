{
const $ = s => document.querySelector(s), still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const byId = id => SERVICES.find(s => s.id === id), N = SERVICES.length;
const TEL = 'tel:0355617534';

/* ---------- Vòng sáng sau lưng ---------- */
$('#ring').innerHTML = `<g fill="none" stroke="currentColor"><circle cx="300" cy="300" r="290" stroke-width="2" opacity=".6"/><circle cx="300" cy="300" r="272" opacity=".45" stroke-width="12" stroke-dasharray="2 12"/><circle cx="300" cy="300" r="206" opacity=".4" stroke-width="2"/><g opacity=".8" stroke-width="3">${[0, 1, 2, 3, 4].map(i => `<path stroke="${SERVICES[i].color}" transform="rotate(${i * 72} 300 300)" d="M300 28 558.700 216"/>`).join('')}</g></g><g>${[0, 1, 2, 3, 4].map(i => `<path fill="${SERVICES[i].color}" stroke="#F0CE86" stroke-width="1.5" transform="rotate(${i * 72} 300 300)" d="M300 14 312 34 300 54 288 34Z"/>`).join('')}</g>`;

/* ---------- Nhân vật ---------- */
let accent = SERVICES[0].color, aura = accent;
// Có WebGL: hiện ra qua cổng phép. Không có: ảnh tĩnh hiện dần. Giảm chuyển động: hiện ngay.
const figure = $('#figure'), plain = how => { figure.classList.remove('live'); figure.classList.add(how); };
NhanVat.onready = () => { if (still) return; NhanVat.draw(0, 0, 0, aura); figure.classList.add('live'); };
NhanVat.onlost = () => { plain('shown'); document.documentElement.classList.remove('cho'); };
// Chữ dưới tiêu đề banner chỉ hiện sau khi nhân vật đã hiện đủ
const moChu = () => document.documentElement.classList.remove('cho');
NhanVat.onshown = moChu; if (!NhanVat.ok) setTimeout(moChu, 2800);
if (still) plain('shown'); else if (!NhanVat.ok) plain('fade'); else if (NhanVat.ready) NhanVat.onready();
// aura: màu hoạ tiết phía sau; accent: màu nút bấm
function setAura(c) { if (c === aura) return; aura = c; $('#hero').style.setProperty('--aura', c); }
function setAccent(c) { accent = c; document.body.style.setProperty('--accent', c); document.body.style.setProperty('--on', c === '#C8363A' || c === '#8E5BD6' ? '#fff' : '#1C1508'); setAura(c); }

/* ---------- Năm lá bài bay quanh ---------- */
const orbit = $('#orbit'), stage = $('#stage'), fig = $('#figure');
orbit.innerHTML = SERVICES.map((s, i) => `<button type="button" class="oc" data-i="${i}" aria-label="Xem ${s.name}">${cardFace(s)}</button>`).join('');
// Lá ở sau lưng phải nằm dưới nhân vật nên đưa thẳng vào sân khấu
const oc = [...orbit.children]; oc.forEach(c => { c.style.top = `calc(var(--oy,57%) - var(--cw,132px)*.75)`; stage.append(c); });
let Rx = 330, Ry = 70, ang = .5, vel = .28, grow = still ? 1 : 0, mode = 'idle', cur = 0, spin = null, mx = 0, my = 0, px = 0, py = 0, vis = true;
function size() {
  const small = innerWidth <= 860, W = innerWidth;
  Rx = small ? Math.min(W * .37, 260) : Math.min(W * .215, 370); Ry = small ? 44 : 72;
  stage.style.setProperty('--cw', (small ? Math.min(96, W * .23) : Math.min(148, W * .105)) + 'px');
  const r = $('#hero').getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 1.5);
  cv.width = r.width * d; cv.height = r.height * d; place(0);
}
const front = () => { let b = 0, m = -2; for (let i = 0; i < N; i++) { const z = Math.sin(ang + i * Math.PI * 2 / N); if (z > m) { m = z; b = i; } } return b; };
// Nội dung lá đang ở trước mặt, hiện dưới hai nút
let toldI = -1;
function tell(i) {
  if (i === toldI) return; toldI = i; const s = SERVICES[i], b = $('#told');
  b.style.setProperty('--c', s.color); b.innerHTML = `<strong>${s.name}</strong><p>${s.value}</p>`;
  if (!still) b.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 450, easing: 'ease-out' });
}
// Mỗi lá có thêm một bản sao nằm trên nhân vật, hiện dần khi lá vòng ra trước. Nhờ vậy lá đi qua áo choàng không bị bật lớp đột ngột
const veil = SERVICES.map((sv, i) => { const v = document.createElement('div'); v.className = 'oc veil'; v.setAttribute('aria-hidden', 'true'); v.innerHTML = cardFace(sv); v.style.top = oc[i].style.top; v.onclick = () => oc[i].click(); stage.append(v); return v; });
function place(t) {
  oc.forEach((c, i) => {
    const a = ang + i * Math.PI * 2 / N, z = Math.sin(a), x = Math.cos(a) * Rx * grow, y = z * Ry + Math.sin(t * 1.3 + i * 2) * 7 + (1 - grow) * 60;
    const end = mode === 'spin' ? Math.max(0, spin.u - .7) / .3 : mode === 'throw' ? 1 : 0, lit = i === cur ? 1 + .14 * end : 1, k = (.8 + z * .22) * lit * (.3 + .7 * grow);
    c.style.transform = `translate3d(${x + px * (8 + z * 14)}px,${y + py * 8}px,0) perspective(700px) rotateY(${Math.cos(a) * -34}deg) rotateZ(${Math.cos(a) * 7}deg) scale(${k})`;
    const dim = grow * (i !== cur ? 1 - .45 * end : 1), q = Math.min(1, Math.max(0, z / .7 + .5)), near = q * q * (3 - 2 * q), v = veil[i];
    c.style.zIndex = 1; c.style.opacity = dim; c.style.visibility = grow < .03 ? 'hidden' : 'visible';
    v.style.transform = c.style.transform; v.style.opacity = dim * near; v.style.visibility = grow < .03 || !near ? 'hidden' : 'visible'; v.style.pointerEvents = near > .5 ? 'auto' : 'none';
  });
}

/* ---------- Tàn lửa ---------- */
const cv = $('#embers'), cx = cv.getContext('2d');
const spot = () => innerWidth < 860 ? Math.random() : .4 + Math.random() * .6;
const em = Array.from({ length: innerWidth < 860 ? 34 : 70 }, () => ({ x: spot(), y: Math.random(), r: .6 + Math.random() * 2, v: .02 + Math.random() * .05, p: Math.random() * 7 }));
function embers(t, dt) {
  const W = cv.width, H = cv.height; cx.clearRect(0, 0, W, H); cx.fillStyle = aura;
  const boost = mode === 'spin' ? 5 : 1 + NhanVat.rush * 5;
  for (const e of em) { e.y -= e.v * dt * boost; if (e.y < -.02) { e.y = 1.02; e.x = spot(); } cx.globalAlpha = .25 + .5 * Math.abs(Math.sin(t + e.p)); cx.beginPath(); cx.arc((e.x + Math.sin(t * .4 + e.p) * .012) * W, e.y * H, e.r * (W / 1300 + .5), 0, 7); cx.fill(); }
}

/* ---------- Vòng lặp chuyển động ---------- */
let last = 0, raf = 0;
function tick(ms) {
  const t = ms / 1000, dt = Math.min(.05, t - last || 0); last = t;
  grow += (1 - grow) * Math.min(1, dt * 2.4);
  if (mode === 'spin') { // quay đúng một vòng, chậm dần, lá đã chọn dừng ngay trước mặt
    spin.u = Math.min(1, spin.u + dt / 1.25); const u = spin.u; ang = spin.from + spin.by * (u < .5 ? 4 * u * u * u : 1 - (2 - 2 * u) ** 3 / 2);
    if (u >= 1) lock();
  } else { vel += (.28 + NhanVat.rush * 3 - vel) * Math.min(1, dt * 3); ang += vel * dt; }
  if (mode !== 'spin') tell(front()); else if (spin.u > .75) tell(cur); // đang quay nhanh thì chưa đổi chữ
  if (mode === 'spin') setAura(SERVICES[front()].color);
  else if (mode === 'idle') setAura(NhanVat.entering ? SERVICES[0].color : SERVICES[front()].color); // hoạ tiết đổi theo lá đang ở trước mặt
  px += (mx - px) * dt * 4; py += (my - py) * dt * 4;
  fig.style.transform = `translate3d(${-px * 9}px,0,0)`;
  NhanVat.draw(t, dt, mode === 'spin' ? 1 : 0, aura);
  place(t); embers(t, dt); raf = requestAnimationFrame(tick);
}
const run = () => { cancelAnimationFrame(raf); if (vis && !still && !$('#reveal').open) raf = requestAnimationFrame(tick); };
new IntersectionObserver(e => { vis = e[0].isIntersecting; if (!vis && mode === 'spin') idle(); run(); }).observe($('#hero'));
addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; }, { passive: true });
addEventListener('resize', size);

/* ---------- Rút bài ---------- */
const draw = $('#draw');
const busy = b => { draw.setAttribute('aria-disabled', b); draw.textContent = b ? 'Đang rút…' : 'Rút bài'; };
function idle() { mode = 'idle'; spin = null; busy(false); setAccent(SERVICES[0].color); }
function lock() { mode = 'throw'; setAccent(SERVICES[cur].color); show(cur, still ? null : oc[cur]); setTimeout(() => { ang += Math.PI * 2 / N; place(0); tell(front()); }, 450); } // nhích bộ bài sau lưng bảng để lần rút sau ra lá khác
// Bấm một lần: chọn lá đang ở trước mặt nhất, bài quay nhanh một vòng rồi lá đó mở ra. Đang rút thì bỏ qua mọi lần bấm thêm.
draw.onclick = () => {
  if (mode !== 'idle') return;
  cur = front(); busy(true);
  if (still) return lock();
  const d = Math.PI / 2 - (ang + cur * Math.PI * 2 / N), near = Math.atan2(Math.sin(d), Math.cos(d));
  spin = { u: 0, from: ang, by: Math.PI * 2 + near }; mode = 'spin';
};
oc.forEach((c, i) => c.onclick = () => { if (mode !== 'idle') return; cur = i; busy(true); lock(); });

/* ---------- Lật bài ---------- */
const dlg = $('#reveal');
function show(i, from) {
  const s = SERVICES[i], r0 = from && from.getBoundingClientRect(); setAccent(s.color);
  dlg.style.setProperty('--c', s.color);
  $('#rvcard').innerHTML = `<div class="flip3">${cardFace(s)}${cardBack()}</div>`;
  $('#rvinfo').innerHTML = `<h2 id="rv-name">${s.name}</h2><p class="say">${s.value}</p><ul class="does">${s.does.map(([a, b]) => `<li><strong>${a}</strong><p>${b}</p></li>`).join('')}</ul><p class="keep"><strong>Phù hợp với</strong> ${s.fit}</p><p class="keep"><strong>Cam kết</strong> ${s.keep}</p><div class="act"><a class="btn" href="${TEL}">Gọi tư vấn</a><a class="btn ghost" href="bao-gia.html#${s.id}">Xem báo giá</a><button class="btn bare" type="button" id="again">Xem lá khác</button></div>`;
  $('#again').onclick = () => show((i + 1) % N);
  if (!dlg.open) dlg.showModal(); dlg.scrollTop = 0; cancelAnimationFrame(raf);
  if (still) return;
  const f = $('.flip3'), r1 = f.getBoundingClientRect(), o = { duration: 950, easing: 'cubic-bezier(.2,.9,.25,1)' };
  const dx = r0 ? r0.x + r0.width / 2 - r1.x - r1.width / 2 : 0, dy = r0 ? r0.y + r0.height / 2 - r1.y - r1.height / 2 : 0, k = r0 ? r0.width / r1.width : .8;
  dlg.style.overflow = 'visible';
  f.animate([{ transform: `translate(${dx}px,${dy}px) scale(${k}) rotateY(-540deg)` }, { transform: 'none' }], o).finished.finally(() => dlg.style.overflow = '');
  [...$('#rvinfo').children].forEach((e, n) => e.animate([{ opacity: 0, transform: 'translateX(26px)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: 260 + n * 70, fill: 'backwards', easing: 'ease-out' }));
}
$('#close').onclick = () => dlg.close();
dlg.onclick = e => { if (e.target === dlg) dlg.close(); };
dlg.addEventListener('close', () => { idle(); run(); });

/* ---------- Hỏi theo triệu chứng ---------- */
const picks = $('#picks');
picks.innerHTML = PROBLEMS.map((p, i) => `<button class="pick" type="button" data-i="${i}">${p.q}</button>`).join('');
function answer(i, move) {
  const p = PROBLEMS[i], s = byId(p.card), box = $('#answer');
  [...picks.children].forEach((b, n) => b.setAttribute('aria-pressed', n === i));
  box.style.setProperty('--c', s.color);
  box.innerHTML = `<div class="turn"><i>${cardFace(s)}${cardBack()}</i></div><div class="sol"><h3>${p.a}</h3><p>${p.d}</p><ul>${p.s.map(([a, b]) => `<li><strong>${a}</strong><p>${b}</p></li>`).join('')}</ul><div class="act"><button class="btn" type="button" id="see">Mở lá bài này</button><a class="btn ghost" href="bao-gia.html#${p.to || 'goi-giai-phap'}">Xem báo giá</a></div></div>`;
  $('#see').onclick = () => show(SERVICES.indexOf(s), box.querySelector('.turn'));
  if (!move || still) return;
  box.querySelector('.turn i').animate([{ transform: 'rotateY(-180deg) scale(.86)' }, { transform: 'none' }], { duration: 800, easing: 'cubic-bezier(.3,1.2,.5,1)' });
  [...box.querySelectorAll('.sol h3,.sol>p,.sol li')].forEach((e, n) => e.animate([{ opacity: 0, transform: 'translateY(16px)' }, { opacity: 1, transform: 'none' }], { duration: 380, delay: 120 + n * 60, fill: 'backwards', easing: 'ease-out' }));
}
picks.onclick = e => { const b = e.target.closest('.pick'); if (b) answer(+b.dataset.i, true); };
answer(0);

/* ---------- Xoè bài: lá đang chọn chiếu màu của nó lên mặt bàn ---------- */
const hand = $('#hand'), now = $('#now'), deck = $('#dich-vu');
let sel = -1;
hand.innerHTML = FAN.map(byId).map((s, k) => `<button type="button" class="hc" style="--k:${k - 2}" data-i="${SERVICES.indexOf(s)}" aria-label="${s.name}: xem giải pháp">${cardFace(s)}</button>`).join('');
function choose(i) {
  if (i === sel) return; sel = i; const s = SERVICES[i];
  deck.style.setProperty('--c', s.color); [...hand.children].forEach(b => b.classList.toggle('on', +b.dataset.i === i));
  now.innerHTML = `<h3>${s.name}</h3><p>${s.value}</p><button class="btn ghost" type="button">Xem giải pháp</button>`;
  now.querySelector('button').onclick = () => show(sel, hand.querySelector('.on svg'));
}
const over = e => { const b = e.target.closest('.hc'); if (b) choose(+b.dataset.i); };
hand.addEventListener('pointerover', e => e.pointerType === 'mouse' && over(e)); hand.addEventListener('focusin', over);
hand.onclick = e => { const b = e.target.closest('.hc'); if (b) { choose(+b.dataset.i); show(+b.dataset.i, b.querySelector('svg')); } };
// Trên điện thoại bài xếp hàng ngang: lá ở giữa màn hình là lá đang chọn
const mid = () => { if (hand.scrollWidth <= hand.clientWidth + 4) return; const m = innerWidth / 2; let b = 0, d = 1e9; [...hand.children].forEach(c => { const r = c.getBoundingClientRect(), v = Math.abs(r.x + r.width / 2 - m); if (v < d) { d = v; b = +c.dataset.i; } }); choose(b); };
hand.addEventListener('scroll', mid, { passive: true });
// Mặc định đứng ở lá chính giữa (lá mạnh nhất), kể cả khi trình duyệt nhớ vị trí cuộn cũ hoặc xoay ngang dọc máy
function center() {
  const c = hand.children[2];
  if (hand.scrollWidth > hand.clientWidth + 4) { hand.scrollTo({ left: c.offsetLeft - hand.offsetLeft + c.offsetWidth / 2 - hand.clientWidth / 2, behavior: 'instant' }); }
  choose(+c.dataset.i);
}
center(); addEventListener('load', center); document.fonts.ready.then(center);
let wide = innerWidth; addEventListener('resize', () => { if (innerWidth !== wide) { wide = innerWidth; center(); } });
if (!still) new IntersectionObserver((e, o) => {
  if (!e[0].isIntersecting) return; o.disconnect();
  const c = hand.getBoundingClientRect(), row = hand.scrollWidth > hand.clientWidth + 4;
  // Hàng ngang (điện thoại) chỉ trượt lên: dồn bài vào giữa sẽ làm co vùng cuộn và đẩy hàng bài lệch khỏi lá chính
  [...hand.children].forEach((b, n) => { const r = b.getBoundingClientRect(); b.animate([row ? { opacity: 0, translate: '0 60px' } : { transform: `translate(${c.x + c.width / 2 - r.x - r.width / 2}px,80px) rotate(0)` }, row ? { opacity: 1, translate: '0 0' } : {}], { duration: 850, delay: n * 60, fill: 'backwards', easing: 'cubic-bezier(.25,1.2,.4,1)' }); });
  if (row) center();
}, { threshold: .2 }).observe(hand);

/* ---------- Hiện dần khi cuộn tới ---------- */
if (!still) {
  const io = new IntersectionObserver(es => es.filter(e => e.isIntersecting).forEach((e, n) => {
    const el = e.target; io.unobserve(el); el.style.opacity = '';
    el.animate([{ opacity: 0, translate: '0 32px' }, { opacity: 1, translate: '0 0' }], { duration: 800, delay: n * 110, fill: 'backwards', easing: 'cubic-bezier(.2,.8,.3,1)' });
  }), { rootMargin: '0px 0px -8% 0px' });
  // Nhân vật ở phần liên hệ lướt từ ngoài mép trái màn hình vào
  const seat = $('.seat'); seat.style.opacity = 0;
  new IntersectionObserver((e, o) => {
    if (!e[0].isIntersecting) return; o.disconnect(); seat.style.opacity = '';
    const far = seat.getBoundingClientRect().right;
    seat.animate([{ translate: `${-far}px 0` }, { translate: '0 0' }], { duration: 850, easing: 'cubic-bezier(.22,.8,.24,1)' });
  }, { threshold: .15 }).observe(seat);
  document.querySelectorAll('.picks,.answer,ol li,.workgrid>div,.shot,.endgrid>div:last-child').forEach(el => { el.style.opacity = 0; io.observe(el); });
}

if (still) ang = Math.PI * .5; size(); tell(front()); if (still) embers(1, 0); else run();
}
