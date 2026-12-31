{
const $ = s => document.querySelector(s), x = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const card = id => SERVICES.find(s => s.id === id), Q = QUOTE;
const price = p => p.startsWith('Từ ') ? `<small>Từ</small> ${x(p.slice(3))}` : x(p);
$('#lead').textContent = Q.lead;
$('#fan').innerHTML = FAN.map(card).map((s, i) => `<a href="#${s.id}" style="--k:${i - 2}" aria-label="${s.name}">${cardFace(s)}</a>`).join('');
$('#jump').innerHTML = `<div class="wrap"><a href="#goi-giai-phap">Gói giải pháp</a>${SERVICES.map(s => `<a href="#${s.id}" style="--c:${s.color}">${s.name}</a>`).join('')}<a href="#dieu-khoan">Điều khoản</a></div>`;
const L = ['Đơn giản', 'Vừa', 'Phức tạp'];
$('#packs').innerHTML = `<table class="grid3"><thead><tr><th>Tình trạng của bạn</th>${L.map((l, i) => `<th>${l}<span>${x(Q.levels[i])}</span></th>`).join('')}</tr></thead><tbody>${Q.packs.map(p => `<tr><td><strong>${x(p.q)}</strong><p>${x(p.name)}: ${x(p.desc[0].toLowerCase() + p.desc.slice(1))}</p></td>${p.p.map((v, i) => `<td class="n" data-l="${L[i]}"><small>Từ</small> ${x(v)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
$('#check').textContent = Q.check;
const group = g => {
  const head = `<h3>${x(g.name)}</h3>${g.note ? `<p class="note">${x(g.note)}</p>` : ''}`;
  if (g.kind === 'price') return head + `<table class="rows"><thead><tr><th>Dịch vụ</th><th>Đơn vị</th><th>Giá (VNĐ)</th></tr></thead><tbody>${g.rows.map(([a, b, u, p]) => `<tr><td><strong>${x(a)}</strong><p>${x(b)}</p></td><td class="u">${x(u)}</td><td class="n">${price(p)}</td></tr>`).join('')}</tbody></table>`;
  if (g.kind === 'matrix') return head + `<table class="grid3"><thead><tr><th>${x(g.head[0])}</th>${g.head.slice(2).map(h => `<th>${x(h)}</th>`).join('')}</tr></thead><tbody>${g.rows.map(([a, b, ...p]) => `<tr><td><strong>${x(a)}</strong><p>${x(b)}</p></td>${p.map((v, i) => `<td class="n" data-l="${x(g.head[i + 2])}">${price(v)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  return '';
};
// Giữ đúng thứ tự lá bài như trang chủ
$('#services').innerHTML = SERVICES.map(s => {
  const q = Q.services.find(v => v.id === s.id), of = k => q.groups.find(g => g.kind === k), sum = of('sum'), st = of('steps'), t = of('terms');
  return `<section class="svc" id="${s.id}" style="--c:${s.color};--d:${s.deep}"><div class="wrap"><div class="side"><div class="art">${cardFace(s)}</div></div><div class="body">
  <h2>${x(q.title)}</h2><p class="lead">${x(q.lead)}</p><p class="fit">${x(q.fit)}</p>${q.groups.map(group).join('')}
  <div class="bill"><h3>${x(sum.name)}</h3><p>${x(sum.note)}</p><ul>${sum.rows.map(([a, n, u, v]) => `<li><span>${x(a)}<small>${x(n)} × ${x(u)}</small></span><b>${x(v)}</b></li>`).join('')}</ul><p class="total"><span>Tổng cộng</span><b>${x(sum.total)}</b></p></div>
  <details><summary>Quy trình làm việc</summary><ul class="pairs">${st.rows.map(([a, b, c]) => `<li><strong>${x(a)}</strong><p>${x(b)}<em>Bạn nhận: ${x(c[0].toLowerCase() + c.slice(1))}</em></p></li>`).join('')}</ul></details>
  <details><summary>${x(t.name)}</summary><ul class="pairs">${t.rows.map(([a, b]) => `<li><strong>${x(a)}</strong><p>${x(b)}</p></li>`).join('')}</ul></details>
  </div></div></section>`;
}).join('');
$('#terms').innerHTML = Q.terms.map(([a, b]) => `<div><dt>${x(a)}</dt><dd>${x(b)}</dd></div>`).join('');
// Mục đang đọc
const links = [...document.querySelectorAll('.jump a')];
const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; links.forEach(l => { const on = l.hash === '#' + e.target.id; l.classList.toggle('on', on); if (on) { const b = l.closest('.wrap'); b.scrollTo({ left: l.offsetLeft - b.clientWidth / 2 + l.offsetWidth / 2 }); } }); }), { rootMargin: '-35% 0px -60%' });
document.querySelectorAll('main section[id]').forEach(s => io.observe(s));
// Nội dung vừa được dựng nên phải tự cuộn tới mục trên thanh địa chỉ
if (location.hash) { const go = () => { const e = document.getElementById(location.hash.slice(1)); if (e) e.scrollIntoView({ behavior: 'instant' }); }; go(); document.fonts.ready.then(go); }
addEventListener('beforeprint', () => document.querySelectorAll('details').forEach(d => d.open = true));
}
