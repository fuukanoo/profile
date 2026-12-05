// 制作物は data/works.json を編集するだけで増やせる
fetch('data/works.json').then(r => r.json()).then(d => {
  const root = document.getElementById('works');
  const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  for (const c of d.categories) {
    const items = d.items.filter(i => i.category === c.id);
    if (!items.length) continue;
    const sec = document.createElement('section');
    sec.className = 'cat';
    sec.innerHTML = `<h2>${esc(c.label)}<small>${esc(c.sub)}</small></h2><div class="grid ${esc(c.id)}">` +
      items.map(i => `<a class="card" href="${esc(i.url)}" target="_blank" rel="noopener" data-goatcounter-click="work-${esc(c.id)}" data-goatcounter-title="${esc(i.title)}"><div class="ph"><img src="${esc(i.image)}" alt="" loading="lazy"></div><div class="tx"><b>${esc(i.title)}</b><span>${esc(i.note)}</span></div></a>`).join('') +
      `</div>`;
    root.appendChild(sec);
  }
});
