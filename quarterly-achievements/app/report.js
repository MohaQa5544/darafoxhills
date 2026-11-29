/* سجل الإنجاز — توليد التقرير بأسلوب إنفوجرافيك
   كتل تُولَّد من البيانات وفق تخطيط كل قسم (catalogue.layout): بطاقة بطل، بطاقات مجمّعة، إجمالي بشريط مقسّم، شريط 100%،
   دونات، أشرطة أفقية، مقاييس المعتمد/المنصرف، طرق الطرح، شريط مؤشرات صغيرة، وملاحظات. الكثافة تُضبط آلياً بالقياس
   في المتصفح (من الأرحب إلى الأكثف) لتبقى صفحة واحدة لكل قسم ما أمكن، وإلا تُقسَّم الكتل على صفحتين. */
(function () {
  const S = window.SI; const { esc, fmtNum, periodLabel } = S; const CAT = S.CAT;
  const UNIT_F = { 'ر.ق': 1, 'مليون ر.ق': 1e6, 'مليار ر.ق': 1e9 };
  const PAL = ['#0a6a4b', '#c9a45c', '#1f8a9e', '#8e1536', '#d9731f', '#6c4fd8', '#5e6f69', '#3fbf8f', '#b07600', '#2f6fd6'];
  const ACC = ['#0a6a4b', '#c9a45c', '#1f8a9e', '#d9731f', '#6c4fd8', '#8e1536'];
  const ind = c => S.indByCode[c];
  const yearOf = p => S.parsePeriod(p).year;
  const toBase = (v, unit) => (v == null ? null : v * (UNIT_F[unit] || 1));
  let CTX = { b: null, p: null };
  const hasAny = c => !!(S.itemOf(CTX.p, c) || S.itemOf(CTX.b, c));
  const live = c => S.isActive(c) && hasAny(c);

  function fmtVal(v, i) {
    if (v == null || isNaN(v)) return { v: '—', u: '', na: true };
    if (i.kind === 'percent' || i.unit === '%') return { v: fmtNum(v, 1), u: '%' };
    const a = Math.abs(v);
    if (i.unit === 'ر.ق') { if (a >= 1e9) return { v: fmtNum(v / 1e9, 3), u: 'مليار ر.ق' }; if (a >= 1e6) return { v: fmtNum(v / 1e6, a / 1e6 >= 100 ? 1 : 2), u: 'مليون ر.ق' }; return { v: fmtNum(v, 0), u: 'ر.ق' }; }
    if (i.unit === 'مليون ر.ق' || i.unit === 'مليار ر.ق') return { v: fmtNum(v, a >= 100 ? 1 : (a >= 10 ? 2 : 3)), u: i.unit };
    if (i.kind === 'count' || i.kind === 'list') return { v: fmtNum(v, 0), u: i.kind === 'list' ? 'بند' : (i.unit === 'عدد' ? '' : i.unit) };
    return { v: fmtNum(v), u: i.unit };
  }
  const stateText = it => (!it ? '—' : it.state === 'na' ? 'غير متاح' : it.state === 'np' ? 'لا ينطبق' : null);
  const val = (c, p) => S.numOf(p, c);
  function disp(c, p) {
    const i = ind(c); const it = S.itemOf(p, c); const st = stateText(it); if (st) return { v: st, u: '', na: true };
    if (i.kind === 'text' || i.kind === 'status') return { v: it && it.v ? String(it.v) : '—', u: '', text: true };
    if (i.kind === 'budgetline') { const sp = it.v != null ? Number(it.v) : null, ap = it.v2 != null ? Number(it.v2) : null; const f = fmtVal(sp, { kind: 'amount', unit: 'ر.ق' }); return { v: f.v, u: f.u, spent: sp, approved: ap, pct: ap ? 100 * (sp || 0) / ap : null }; }
    return fmtVal(val(c, p), i);
  }
  function pill(c, b, p, cls) { const d = S.delta(val(c, b), val(c, p), ind(c)); if (!d) return ''; const arrow = d.abs > 0 ? '▲' : (d.abs < 0 ? '▼' : '●'); const txt = d.pct != null ? Math.abs(d.pct).toFixed(1) + '%' : fmtNum(Math.abs(d.abs), 2); return `<span class="pill ${d.tone} ${cls || ''}">${arrow} ${txt}</span>`; }
  function prev(c, b) { const d = disp(c, b); return `<div class="prev"><span class="yr">${yearOf(b)}:</span> <b>${esc(d.v)}</b> <small>${esc(d.u)}</small></div>`; }
  const big = (d, cls) => `<div class="big ${cls || ''} ${d.na || d.text ? 'na' : ''}">${esc(d.v)} <small>${esc(d.u)}</small></div>`;
  const L = (block, k, c) => (block.labels && block.labels[k]) || ind(c).name;
  const cf = (c, b, p) => `<div class="cf">${prev(c, b)}${pill(c, b, p)}</div>`;

  /* ---------- الكتل ---------- */
  function heroCard(code, b, p, o) {
    const i = ind(code); const d = disp(code, p); let subs = '', meter = '';
    const subCodes = (o.sub || []).filter(live);
    if (subCodes.length) subs = `<div class="subs">${subCodes.map(c => { const k = o.sub.indexOf(c); const s = disp(c, p), sp = disp(c, b); return `<div><span>${esc(L(o, k, c))}</span><b>${esc(s.v)} <small>${esc(s.u)}</small></b><s><span class="yr">${yearOf(b)}:</span> ${esc(sp.v)}</s></div>`; }).join('')}</div>`;
    if (o.meter) { const sp = val(o.meter[0], p), ap = val(o.meter[1], p); if (sp != null && ap) meter = `<div class="hmeter" title="نسبة الصرف"><i style="width:${Math.min(100, 100 * sp / ap).toFixed(1)}%"></i></div>`; }
    return { html: `<div class="ib hero"><div class="t">${esc(o.title || i.name)}</div>${big(d)}${meter}${cf(code, b, p)}${subs}</div>`, span: 'c4', max: 6 };
  }
  function card(code, b, p, acc, title) { const d = disp(code, p); return { html: `<div class="ib" style="--acc:${acc}"><div class="t">${esc(title || ind(code).name)}</div>${big(d)}${cf(code, b, p)}</div>`, span: 'c3', max: 6 }; }
  function group(block, b, p, acc) {
    const of = block.of.filter(live); if (!of.length) return null; const [first, ...rest] = of; const d = disp(first, p);
    const rows = rest.map(c => { const k = block.of.indexOf(c); const dv = disp(c, p), bv = disp(c, b); return `<div class="mrow"><span>${esc(L(block, k, c))}</span><b>${esc(dv.v)} <small>${esc(dv.u)}</small></b><s>${esc(bv.v)}</s><em>${pill(c, b, p, 'mini')}</em></div>`; }).join('');
    return { html: `<div class="ib" style="--acc:${acc}"><div class="t">${esc(block.title)}</div><div class="lbl">${esc(L(block, block.of.indexOf(first), first))}</div>${big(d)}${cf(first, b, p)}${rows ? `<div class="mrows"><div class="mrow head"><span></span><b>${yearOf(p)}</b><s>${yearOf(b)}</s><em></em></div>${rows}</div>` : ''}</div>`, span: of.length >= 4 ? 'c4' : 'c3', max: 6 };
  }
  function legendRows(parts, b) { return parts.map(x => { const dv = fmtVal(x.v, ind(x.c)), bv = fmtVal(x.bv, ind(x.c)); return `<div><i style="background:${PAL[x.k % PAL.length]}"></i><span>${esc(x.label)}</span><b>${esc(dv.v)} <small>${esc(dv.u)}</small></b><s><span class="yr">${yearOf(b)}:</span> ${esc(bv.v)}</s><em>${x.share || ''}</em></div>`; }).join(''); }
  function breakdown(block, b, p, acc) {
    const T = block.total; const parts = block.parts.filter(live).map(c => { const k = block.parts.indexOf(c); return { c, k, label: L(block, k, c), v: val(c, p), bv: val(c, b), base: toBase(val(c, p), ind(c).unit) }; });
    if (!parts.length && !live(T)) return null;
    const sum = parts.reduce((a, x) => a + (x.base || 0), 0); parts.forEach(x => { x.share = sum && x.base ? Math.round(100 * x.base / sum) + '%' : ''; });
    const seg = parts.map(x => (x.base ? `<i style="flex:${x.base};background:${PAL[x.k % PAL.length]}"></i>` : '')).join('');
    const dT = disp(T, p); let head;
    if (block.nototal) head = `<div class="t">${esc(block.title || ind(T).name)}</div>`;
    else if (block.hero) head = `<div class="t">${esc(block.title || ind(T).name)}</div>${big(dT)}${cf(T, b, p)}`;
    else head = `<div class="t">${esc(block.title || ind(T).name)}</div><div class="row2">${big(dT, 'sm')}${pill(T, b, p)}</div>${prev(T, b)}`;
    const span = block.hero ? 'c8' : (parts.length >= 6 ? 'c8' : (parts.length <= 2 ? 'c4' : 'c6'));
    return { html: `<div class="ib bd ${block.hero ? 'herob' : ''}" style="--acc:${acc}">${head}<div class="seg">${seg || '<i style="flex:1;background:var(--line)"></i>'}</div><div class="leg ${parts.length > 4 && span !== 'c4' ? 'two' : ''}">${legendRows(parts, b)}</div></div>`, span, max: 12 };
  }
  function stack100(block, b, p, acc) {
    const parts = block.parts.filter(live); if (!parts.length) return null;
    const mk = (per, tall) => { const xs = parts.map(c => ({ v: val(c, per) || 0, k: block.parts.indexOf(c) })); const sum = xs.reduce((a, x) => a + x.v, 0); const rest = Math.max(0, 100 - sum); return `<div class="seg ${tall ? 'tall' : 'thin'}">${xs.map(x => (x.v ? `<i style="flex:${x.v};background:${PAL[x.k % PAL.length]}">${tall && x.v >= 7 ? x.v.toFixed(0) + '%' : ''}</i>` : '')).join('')}${rest ? `<i class="rest" style="flex:${rest}">${tall && rest >= 7 ? rest.toFixed(0) + '%' : ''}</i>` : ''}</div>`; };
    const leg = parts.map(c => { const k = block.parts.indexOf(c); return `<div><i style="background:${PAL[k % PAL.length]}"></i><span>${esc(L(block, k, c))}</span><b>${fmtNum(val(c, p), 1)}%</b><s><span class="yr">${yearOf(b)}:</span> ${fmtNum(val(c, b), 1)}%</s><em></em></div>`; }).join('') + (block.rest ? `<div><i class="rest"></i><span>${esc(block.rest)}</span><b></b><s></s><em></em></div>` : '');
    return { html: `<div class="ib stack" style="--acc:${acc}"><div class="t">${esc(block.title)}</div><div class="yl">${yearOf(p)}</div>${mk(p, true)}<div class="yl">${yearOf(b)}</div>${mk(b, false)}<div class="leg two">${leg}</div></div>`, span: 'c8', max: 12 };
  }
  function donut(block, b, p, acc) {
    const parts = block.parts.filter(live).map(c => ({ c, k: block.parts.indexOf(c), v: val(c, p) || 0 })); if (!parts.length) return null;
    const r = 34, C = 2 * Math.PI * r; let off = 0;
    const arcs = parts.map(x => { const len = C * Math.min(100, x.v) / 100; const s = `<circle r="${r}" cx="44" cy="44" fill="none" stroke="${PAL[x.k % PAL.length]}" stroke-width="12" stroke-dasharray="${len.toFixed(2)} ${(C - len).toFixed(2)}" stroke-dashoffset="${(-off).toFixed(2)}" transform="rotate(-90 44 44)"/>`; off += len; return s; }).join('');
    const leg = parts.map(x => `<div><i style="background:${PAL[x.k % PAL.length]}"></i><span>${esc(L(block, x.k, x.c))}</span><b>${fmtNum(x.v, 1)}%</b><s><span class="yr">${yearOf(b)}:</span> ${fmtNum(val(x.c, b), 1)}%</s><em></em></div>`).join('');
    return { html: `<div class="ib" style="--acc:${acc}"><div class="t">${esc(block.title)}</div><div class="donut"><svg viewBox="0 0 88 88" role="img" aria-label="${esc(block.title)}"><circle r="${r}" cx="44" cy="44" fill="none" stroke="#e9efeb" stroke-width="12"/>${arcs}<text x="44" y="47" text-anchor="middle" class="dv">${fmtNum(parts[0].v, 0)}%</text><text x="44" y="59" text-anchor="middle" class="dl">${esc(L(block, parts[0].k, parts[0].c))}</text></svg><div class="leg">${leg}</div></div></div>`, span: 'c4', max: 6 };
  }
  function bars(block, b, p, acc) {
    const parts = block.parts.filter(live).map(c => ({ c, k: block.parts.indexOf(c), v: val(c, p), bv: val(c, b) })); if (!parts.length) return null;
    const max = Math.max(...parts.map(x => Math.abs(x.v || 0)), 1e-9);
    const rows = parts.map(x => { const dv = fmtVal(x.v, ind(x.c)), bv = fmtVal(x.bv, ind(x.c)); return `<div class="r"><span>${esc(L(block, x.k, x.c))}</span><div class="bar"><i style="width:${(100 * Math.abs(x.v || 0) / max).toFixed(1)}%;background:${PAL[x.k % PAL.length]}"></i></div><div class="v"><b>${esc(dv.v)} <small>${esc(dv.u)}</small></b><s><span class="yr">${yearOf(b)}:</span> ${esc(bv.v)}</s></div></div>`; }).join('');
    const tot = block.total && live(block.total) ? `<div class="tot">${big(disp(block.total, p), 'sm')}<div class="row2">${pill(block.total, b, p)}<div class="prev"><span class="yr">${yearOf(b)}:</span> <b>${esc(disp(block.total, b).v)}</b></div></div></div>` : '';
    return { html: `<div class="ib bars" style="--acc:${acc}"><div class="row2"><div class="t">${esc(block.title)}</div>${tot}</div>${rows}</div>`, span: 'c6', max: 12 };
  }
  function meters(block, b, p, acc) {
    const codes = block.of.filter(live); if (!codes.length) return null;
    const rows = codes.map(c => { const k = block.of.indexOf(c); const it = S.itemOf(p, c), bt = S.itemOf(b, c); const st = stateText(it), bst = stateText(bt); const sp = it && it.v != null ? Number(it.v) : null, ap = it && it.v2 != null ? Number(it.v2) : null; const pct = ap ? 100 * (sp || 0) / ap : null; const bp = bt && bt.v != null && bt.v2 ? 100 * Number(bt.v) / Number(bt.v2) : null; const col = pct >= 99.5 ? 'var(--green)' : (pct >= 50 ? '#3fbf8f' : '#c9a45c'); return `<div class="r"><span>${esc(L(block, k, c))}</span><div class="track">${st || pct == null ? '' : `<i style="width:${Math.min(100, pct).toFixed(1)}%;background:${col}"></i>`}</div><div class="pct">${st ? esc(st) : (pct != null ? pct.toFixed(0) + '%' : '—')}</div><div class="amt"><span>${st ? '' : `${fmtNum(sp, 0)} / ${fmtNum(ap, 0)}`}</span><s><span class="yr">${yearOf(b)}:</span> ${bst ? esc(bst) : (bp != null ? bp.toFixed(0) + '%' : '—')}</s></div></div>`; }).join('');
    return { html: `<div class="ib meters" style="--acc:${acc}"><div class="t">${esc(block.title)}</div><div class="r head"><span>البند</span><span>نسبة الصرف ${yearOf(p)}</span><span></span><span>المنصرف / المعتمد (ر.ق) · ونسبة ${yearOf(b)}</span></div>${rows}</div>`, span: codes.length <= 4 ? 'c6' : 'c8', max: 12 };
  }
  function methods(block, b, p, acc) {
    const rows = block.rows.filter(r => live(r[1]) || live(r[2])).map((r, k) => ({ title: r[0], n: val(r[1], p), bn: val(r[1], b), v: val(r[2], p), bv: val(r[2], b), k, vi: ind(r[2]) })); if (!rows.length) return null;
    const maxN = Math.max(...rows.map(x => x.n || 0), 1e-9), maxV = Math.max(...rows.map(x => x.v || 0), 1e-9);
    const html = rows.map(x => { const fv = fmtVal(x.v, x.vi), fbv = fmtVal(x.bv, x.vi); return `<div class="r"><span>${esc(x.title)}</span><div class="cell"><div class="bar"><i style="width:${(100 * (x.n || 0) / maxN).toFixed(1)}%;background:${PAL[x.k % PAL.length]}"></i></div><div class="v"><b>${fmtNum(x.n, 0)}</b><s><span class="yr">${yearOf(b)}:</span> ${fmtNum(x.bn, 0)}</s></div></div><div class="cell"><div class="bar"><i style="width:${(100 * (x.v || 0) / maxV).toFixed(1)}%;background:${PAL[x.k % PAL.length]};opacity:.7"></i></div><div class="v"><b>${esc(fv.v)} <small>${esc(fv.u)}</small></b><s><span class="yr">${yearOf(b)}:</span> ${esc(fbv.v)}</s></div></div></div>`; }).join('');
    return { html: `<div class="ib methods" style="--acc:${acc}"><div class="t">${esc(block.title)}</div><div class="r head"><span></span><span>عدد الطلبات</span><span>التكلفة التقديرية</span></div>${html}</div>`, span: 'c8', max: 12 };
  }
  function tiles(block, b, p, acc) {
    const codes = block.of.filter(live); if (!codes.length) return null;
    const t = codes.map(c => { const k = block.of.indexOf(c); const d = disp(c, p), bd = disp(c, b); return `<div class="tile"><div class="l">${esc(L(block, k, c))}</div><div class="v ${d.na ? 'na' : ''}">${esc(d.v)} <small>${esc(d.u)}</small></div><div class="p"><span class="yr">${yearOf(b)}:</span> ${esc(bd.v)} ${pill(c, b, p, 'mini')}</div></div>`; }).join('');
    return { html: `<div class="ib tilesb" style="--acc:${acc}"><div class="t">${esc(block.title)}</div><div class="tiles">${t}</div></div>`, span: codes.length <= 3 ? 'c6' : 'c12', max: 12 };
  }
  function notes(block, b, p, acc) {
    const codes = block.of.filter(live); if (!codes.length) return null;
    const items = codes.map(c => { const i = ind(c); const it = S.itemOf(p, c); const st = stateText(it); if (st) return `<li><b>${esc(i.name)}:</b> ${esc(st)}</li>`; if (i.kind === 'list') { const lines = it && it.items ? String(it.items).split('\n').filter(x => x.trim()) : []; const cnt = it && it.v != null ? `${fmtNum(it.v)} بند` : ''; return `<li><b>${esc(i.name)}</b>${cnt ? ` <span class="pill mini">${cnt}</span>` : ''}${lines.length ? `<ul>${lines.slice(0, 8).map(l => `<li>${esc(l)}</li>`).join('')}${lines.length > 8 ? `<li>… و${lines.length - 8} أخرى</li>` : ''}</ul>` : ' <span class="muted">— لا بنود مُدخلة بعد</span>'}</li>`; } const txt = it && it.v ? String(it.v) : '—'; return block.quote ? `<li class="q">${esc(txt)}</li>` : `<li><b>${esc(i.name)}:</b> ${esc(txt)}</li>`; }).join('');
    return { html: `<div class="ib notes ${block.quote ? 'quote' : ''}" style="--acc:${acc}"><div class="t">${esc(block.title)}</div><ul>${items}</ul></div>`, span: 'c6', max: 12 };
  }

  /* ---------- كتل القسم ---------- */
  function sectionBlocks(dept, sec, b, p) {
    const layout = (CAT.layout && CAT.layout[sec]) || []; const out = []; const covered = new Set(); let ai = 0;
    const acc = () => ACC[(ai++) % ACC.length];
    const mark = codes => codes.forEach(c => covered.add(c));
    for (const bl of layout) {
      let r = null;
      switch (bl.type) {
        case 'hero': if (live(bl.of)) r = heroCard(bl.of, b, p, bl); mark([bl.of].concat(bl.sub || [])); break;
        case 'heroes': for (const c of bl.of) if (live(c)) out.push(heroCard(c, b, p, {})); mark(bl.of); break;
        case 'card': if (live(bl.of)) r = card(bl.of, b, p, acc(), bl.title); mark([bl.of]); break;
        case 'group': r = group(bl, b, p, acc()); mark(bl.of); break;
        case 'breakdown': r = breakdown(bl, b, p, acc()); mark([bl.total].concat(bl.parts)); break;
        case 'stack100': r = stack100(bl, b, p, acc()); mark(bl.parts); break;
        case 'donut': r = donut(bl, b, p, acc()); mark(bl.parts); break;
        case 'bars': r = bars(bl, b, p, acc()); mark(bl.parts.concat(bl.total ? [bl.total] : [])); break;
        case 'meters': r = meters(bl, b, p, acc()); mark(bl.of); break;
        case 'methods': r = methods(bl, b, p, acc()); mark(bl.rows.flatMap(x => [x[1], x[2]])); break;
        case 'tiles': r = tiles(bl, b, p, acc()); mark(bl.of); break;
        case 'notes': r = notes(bl, b, p, acc()); mark(bl.of); break;
      }
      if (r) out.push(r);
    }
    const rest = S.indicatorsOf(dept, sec).filter(i => live(i.code) && !covered.has(i.code));
    if (rest.length) { const num = rest.filter(i => i.kind !== 'text' && i.kind !== 'status' && i.kind !== 'list'); const txt = rest.filter(i => !num.includes(i)); if (num.length) out.push(tiles({ title: 'مؤشرات أخرى', of: num.map(i => i.code) }, b, p, acc())); if (txt.length) out.push(notes({ title: 'ملاحظات', of: txt.map(i => i.code) }, b, p, acc())); }
    return out.filter(Boolean);
  }
  /* المؤشرات المفتاحية للقسم (للمحة على غلاف الإدارة) */
  function keyCodes(sec, n) {
    const out = []; const push = c => { if (c && live(c) && !out.includes(c)) out.push(c); };
    for (const bl of ((CAT.layout && CAT.layout[sec]) || [])) { if (out.length >= n) break; if (bl.type === 'hero') push(bl.of); else if (bl.type === 'heroes') bl.of.forEach(push); else if (bl.type === 'breakdown' || bl.type === 'bars') push(bl.total); else if (bl.type === 'group') push(bl.of[0]); else if (bl.type === 'card') push(bl.of); else if (bl.type === 'donut') push(bl.parts[0]); else if (bl.type === 'tiles') bl.of.slice(0, 2).forEach(push); }
    return out.slice(0, n);
  }
  function glance(title, codes, b, p, acc, labels) {
    const rows = codes.map((c, k) => { const d = disp(c, p); return `<div class="gr"><span>${esc(labels && labels[k] || ind(c).name)}</span><b>${esc(d.v)} <small>${esc(d.u)}</small></b>${pill(c, b, p, 'mini')}</div>`; }).join('');
    return `<div class="ib glance" style="--acc:${acc}"><div class="t">${esc(title)}</div>${rows || '<div class="muted small">لا بيانات بعد</div>'}</div>`;
  }

  /* ---------- الصفحات والقياس ---------- */
  function head() { return `<div class="sheet-head"><img src="${window.LOGO_AWQAF}" alt=""><div class="mid"><h2>الإدارة العامة للأوقاف</h2><p>وزارة الأوقاف والشؤون الإسلامية — دولة قطر</p></div><img src="${window.LOGO_MOE}" alt=""></div>`; }
  function chips(b, p) { return `<div class="chips"><span class="chip prev">${esc(periodLabel(b))}</span><span class="chip cur">${esc(periodLabel(p))}</span></div>`; }
  function band(title, sub, b, p) { return `<div class="band"><div><h1>${esc(title)}</h1><div class="sub">${esc(sub)}</div></div>${chips(b, p)}</div>`; }
  function sheet(body, density, foot, pageNo, total) { return `<section class="sheet ${density || 'd1'}">${head()}<div class="sheet-body">${body}</div><div class="sheet-foot"><span>${esc(foot)}</span><span>${pageNo} / ${total}</span></div></section>`; }
  function fits(sheetHtml) {
    if (typeof document === 'undefined' || !document.body) return true;
    const probe = document.createElement('div'); probe.style.cssText = 'position:absolute;left:-30000px;top:0;width:297mm;pointer-events:none;';
    probe.innerHTML = sheetHtml; document.body.appendChild(probe);
    const body = probe.querySelector('.sheet-body'); const ok = !!body && body.scrollHeight <= body.clientHeight + 2; probe.remove(); return ok;
  }
  function paginate(blocks, mk) {
    for (const d of ['d0', 'd1', 'd2', 'd3']) if (fits(mk(blocks, d))) return [[blocks, d]];
    const pages = []; let cur = [];
    for (const bl of blocks) { cur.push(bl); if (!fits(mk(cur, 'd2'))) { cur.pop(); if (cur.length) pages.push([cur, 'd2']); cur = [bl]; if (!fits(mk(cur, 'd3'))) { pages.push([cur, 'd3']); cur = []; } } }
    if (cur.length) pages.push([cur, 'd1']); return pages;
  }
  function pack(blocks) {
    const rows = []; let cur = [], w = 0;
    for (const bl of blocks) { const sp = +String(bl.span).slice(1); if (w + sp > 12) { rows.push(cur); cur = []; w = 0; } cur.push({ bl, s: sp }); w += sp; }
    if (cur.length) rows.push(cur);
    for (const row of rows) { let left = 12 - row.reduce((a, x) => a + x.s, 0); let guard = 0; while (left > 0 && guard++ < 24) { let best = null; for (const x of row) { const gap = (x.bl.max || 12) - x.s; if (gap > 0 && (!best || gap > ((best.bl.max || 12) - best.s) || (gap === ((best.bl.max || 12) - best.s) && x.s > best.s))) best = x; } if (!best) break; best.s++; left--; } }
    return rows.flat().map(x => ({ html: x.bl.html, span: 'c' + x.s }));
  }
  const grid = (blocks, cls) => `<div class="ig ${cls || ''}">${pack(blocks).map(x => `<div class="${x.span}">${x.html}</div>`).join('')}</div>`;
  function badge(p, b) { const q = S.parsePeriod(p); return `<div class="qbadge"><span class="q">الربع ${S.QN[q.quarter]}</span><span class="y">${q.year}</span><span class="vs">مقارنة بـ ${yearOf(b)}</span></div>`; }
  const LEGEND_NOTE = '▲ ▼ التغير عن نفس الربع من العام السابق؛ اللون يتبع الاتجاه المرغوب للمؤشر لا إشارة الرقم · الرقم الصغير بالأحمر الداكن هو قيمة العام السابق';

  function render(period) {
    const rep = S.periodRec(period); const bi = S.baselineInfo(period); const b = bi.id; const p = period; CTX = { b, p };
    const foot = `المقارنة حتى ${S.quarterEnd(p)} و${S.quarterEnd(b)} · البيانات غير المتاحة لا تعني أن الإنجاز صفر · ${rep.status === 'frozen' ? 'نسخة مثبّتة ' + (rep.frozenHash || '').slice(0, 12) + ' بتاريخ ' + S.fmtDateTime(rep.frozenAt) : 'مسودة غير مثبّتة'} · أُنتج من سجل الإنجاز`;
    const deptPages = {}; let count = 1 + CAT.depts.length;
    for (const d of CAT.depts) {
      deptPages[d.code] = [];
      for (const s of CAT.sections.filter(x => x.dept === d.code)) {
        const blocks = sectionBlocks(d.code, s.code, b, p); const n = S.indicatorsOf(d.code, s.code).filter(i => S.isActive(i.code)).length;
        const sub = `${d.name} · ${n} مؤشراً`;
        const mk = (bls, dens) => sheet(band(s.name, sub, b, p) + grid(bls), dens, foot, 0, 0);
        const pages = blocks.length ? paginate(blocks, mk) : [[[], 'd1']];
        pages.forEach((pg, k) => { deptPages[d.code].push({ sec: s, body: band(s.name + (k ? ' (تابع)' : ''), sub, b, p) + (pg[0].length ? grid(pg[0]) : '<p class="muted">لا مؤشرات فعّالة في هذا القسم</p>'), density: pg[1] }); count++; });
      }
    }
    const out = []; let no = 0;
    /* غلاف الإدارة العامة: 8 بطاقات + لمحة لكل إدارة */
    const genCards = CAT.cover.gen.filter(live).map((c, k) => Object.assign(card(c, b, p, ACC[k % ACC.length]), { span: 'c3', max: 4 }));
    const deptGlance = CAT.depts.map((d, k) => ({ html: glance(d.name, (CAT.cover[d.code] || []).filter(live).slice(0, 3), b, p, ACC[k % ACC.length]), span: 'c4', max: 6 }));
    const coverSheet = (body) => { for (const d of ['d1', 'd2', 'd3']) if (fits(sheet(body, d, foot, 0, 0))) return sheet(body, d, foot, ++no, count); return sheet(body, 'd3', foot, ++no, count); };
    out.push(coverSheet(`<div class="cover-top"><div><div class="eyebrow">تقرير الإنجازات — ملخص تنفيذي</div><h1 class="cover-title">الإدارة العامة للأوقاف</h1><div class="cover-sub">الإنجازات حتى ${esc(periodLabel(p))} مقارنة بـ ${esc(periodLabel(b))}</div><div class="strip">${CAT.depts.map(d => `<span class="chip soft">${esc(d.name)}</span>`).join('')}</div></div>${badge(p, b)}</div><div class="cover-lead">أبرز الإنجازات</div>${grid(genCards, 'cover')}<div class="cover-lead">لمحة عن الإدارات</div>${grid(deptGlance)}<div class="legend-note">${LEGEND_NOTE}</div>`));
    /* لكل إدارة: غلاف (بطاقاتها + لمحة عن أقسامها) ثم صفحات أقسامها */
    for (const d of CAT.depts) {
      const codes = (CAT.cover[d.code] || []).filter(live); const n = codes.length; const sp = n && n <= 4 ? 12 / n : (n === 6 ? 4 : 3); const cards = codes.map((c, k) => Object.assign(card(c, b, p, ACC[k % ACC.length]), { span: 'c' + sp, max: Math.max(sp, 6) }));
      const cardsHtml = n === 5 || n === 7 ? `<div class="ig cover flexrow">${cards.map(x => `<div>${x.html}</div>`).join('')}</div>` : grid(cards, 'cover');
      const secs = CAT.sections.filter(x => x.dept === d.code); let pn = no + 2; const secList = []; const secGlance = [];
      const tableRows = [];
      secs.forEach((s, k) => { const n = deptPages[d.code].filter(x => x.sec.code === s.code).length; secList.push(`<span class="chip soft">${esc(s.short)} <b>ص ${pn}</b></span>`); if (secs.length <= 3) secGlance.push({ html: glance(`${s.name} · ص ${pn}`, keyCodes(s.code, 3), b, p, ACC[k % ACC.length]), span: 'c4', max: 6 }); else { const kc = keyCodes(s.code, 1)[0]; const dv = kc ? disp(kc, p) : null; tableRows.push(`<div class="gr"><span><b class="sn">${esc(s.name)}</b> <small>ص ${pn}</small>${kc ? ' — ' + esc(ind(kc).name) : ''}</span><b>${dv ? esc(dv.v) + ' <small>' + esc(dv.u) + '</small>' : ''}</b>${kc ? pill(kc, b, p, 'mini') : ''}</div>`); } pn += n; });
      if (tableRows.length) secGlance.push({ html: `<div class="ib glance" style="--acc:${ACC[0]}"><div class="t">المؤشر الرئيسي لكل قسم</div>${tableRows.join('')}</div>`, span: 'c12', max: 12 });
      out.push(coverSheet(`<div class="cover-top"><div><div class="eyebrow">ملخص تنفيذي — تقرير الإنجازات</div><h1 class="cover-title">${esc(d.name)}</h1><div class="cover-sub">أبرز الإنجازات حتى ${esc(periodLabel(p))} مقارنة بـ ${esc(periodLabel(b))}</div><div class="strip">${secList.join('')}</div></div>${badge(p, b)}</div><div class="cover-lead">أبرز الإنجازات</div>${cardsHtml}<div class="cover-lead">لمحة عن الأقسام</div>${grid(secGlance)}<div class="legend-note">${LEGEND_NOTE}</div>`));
      for (const pg of deptPages[d.code]) out.push(sheet(pg.body, pg.density, foot, ++no, count));
    }
    return out.join('');
  }
  S.report = { render, sectionBlocks };
})();
