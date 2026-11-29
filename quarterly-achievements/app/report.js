/* سجل الإنجاز — توليد التقرير: غلاف الإدارة العامة، غلاف لكل إدارة، صفحة لكل قسم */
(function () {
  const S = window.SI; const { esc, fmtNum, fmtCompact, periodLabel } = S; const CAT = S.CAT;
  const PER_PAGE = 24;

  function valueParts(item, ind) {
    if (!item) return { v: '—', u: '', na: true };
    if (item.state === 'na') return { v: 'غير متاح', u: '', na: true };
    if (item.state === 'np') return { v: 'لا ينطبق', u: '', na: true };
    if (ind.kind === 'budgetline') { const pct = item.v2 ? (100 * Number(item.v || 0) / Number(item.v2)) : null; return { v: fmtCompact(item.v, 'ر.ق').v, u: `منصرف من ${fmtCompact(item.v2, 'ر.ق').v} ${fmtCompact(item.v2, 'ر.ق').u}` + (pct != null ? ` · ${pct.toFixed(0)}%` : '') }; }
    if (ind.kind === 'text' || ind.kind === 'status') return { v: item.v == null || item.v === '' ? '—' : String(item.v), u: '', text: true };
    if (ind.kind === 'list') return { v: item.v == null || item.v === '' ? '—' : fmtNum(item.v), u: ind.unit === 'قائمة' ? 'بند' : ind.unit };
    if (ind.kind === 'percent') return { v: fmtNum(item.v, 1), u: '%' };
    const c = fmtCompact(item.v, ind.unit); return { v: c.v, u: c.u };
  }
  function card(ind, bId, pId) {
    const bItem = S.itemOf(bId, ind.code), pItem = S.itemOf(pId, ind.code);
    const b = valueParts(bItem, ind), p = valueParts(pItem, ind);
    const d = S.delta(S.numOf(bId, ind.code), S.numOf(pId, ind.code), ind);
    const by = S.parsePeriod(bId).year, py = S.parsePeriod(pId).year;
    let dl = '<span class="muted">—</span>'; if (d) { const sign = d.abs > 0 ? '+' : (d.abs < 0 ? '−' : ''); dl = `<b class="${d.tone}">${d.pct != null ? sign + Math.abs(d.pct).toFixed(1) + '%' : sign + fmtNum(Math.abs(d.abs), 2)}</b>`; }
    const note = pItem && pItem.note ? `<div class="items">${esc(pItem.note)}</div>` : (pItem && pItem.items ? `<div class="items">${esc(String(pItem.items).split('\n').filter(x => x.trim()).slice(0, 4).join('\n'))}</div>` : '');
    const fs = v => (String(v).length > 12 ? ' style="font-size:14px"' : (String(v).length > 9 ? ' style="font-size:16px"' : ''));
    return `<div class="rc"><div class="ttl">${esc(ind.name)}</div><div class="yrs"><div class="y prev"><div class="yl">${by}</div><div class="val"${fs(b.v)}>${esc(b.v)}</div><div class="u">${esc(b.u)}</div></div><div class="y cur"><div class="yl">${py}</div><div class="val"${fs(p.v)}>${esc(p.v)}</div><div class="u">${esc(p.u)}</div></div></div><div class="dl"><span>التغير عن نفس الربع</span>${dl}</div>${note}</div>`;
  }
  function sheet(body, ctx, pageNo) {
    return `<section class="sheet"><div class="sheet-head"><img src="${window.LOGO_AWQAF}" alt=""><div class="mid"><h2>الإدارة العامة للأوقاف</h2><p>وزارة الأوقاف والشؤون الإسلامية — دولة قطر</p></div><img src="${window.LOGO_MOE}" alt=""></div>${body}<div class="sheet-foot"><span>${esc(ctx.foot)}</span><span>${pageNo} / ${ctx.total}</span></div></section>`;
  }
  function render(period) {
    const rep = S.periodRec(period); const bi = S.baselineInfo(period); const b = bi.id; const q = S.parsePeriod(period);
    const foot = `المقارنة حتى ${S.quarterEnd(period)} و${S.quarterEnd(b)} · البيانات غير المتاحة لا تعني أن الإنجاز صفر · ${rep.status === 'frozen' ? 'نسخة مثبّتة ' + (rep.frozenHash || '').slice(0, 12) + ' بتاريخ ' + S.fmtDateTime(rep.frozenAt) : 'مسودة غير مثبّتة'} · أُنتج من سجل الإنجاز`;
    const pages = [];
    /* 1) غلاف الإدارة العامة */
    pages.push(`<div class="sheet-title"><h1>تقرير الإنجازات — ملخص تنفيذي</h1><span class="sub">إدارة المصارف الوقفية · إدارة الاستثمار · إدارة شؤون الأموال الوقفية</span></div><div class="cover-big"><div><p style="font-size:18px;margin:0">الإنجازات حتى ${esc(periodLabel(period))} مقارنة بـ ${esc(periodLabel(b))}</p><p class="muted small" style="margin:0">المؤشرات المختارة لأبرز الإنجازات، والتفاصيل في صفحات الإدارات والأقسام</p></div><div class="q">${S.QN[q.quarter] ? 'الربع ' + S.QN[q.quarter] : ''}<small>${q.year} / ${q.year - 1}</small></div></div><div class="rc-grid cover">${CAT.cover.gen.filter(c => S.isActive(c)).map(c => card(S.indByCode[c], b, period)).join('')}</div>`);
    /* 2) غلاف لكل إدارة ثم صفحات أقسامها */
    for (const d of CAT.depts) {
      const codes = (CAT.cover[d.code] || []).filter(c => S.isActive(c));
      const secs = CAT.sections.filter(s => s.dept === d.code);
      pages.push(`<div class="sheet-title"><h1>${esc(d.name)}</h1><span class="sub">أبرز الإنجازات حتى ${esc(periodLabel(period))} مقارنة بـ ${esc(periodLabel(b))}</span></div><div class="rc-grid three">${codes.map(c => card(S.indByCode[c], b, period)).join('')}</div><p class="small muted" style="margin-top:12px">الأقسام: ${secs.map(s => esc(s.name)).join(' · ')}</p>`);
      for (const s of secs) {
        const inds = S.indicatorsOf(d.code, s.code).filter(i => S.isActive(i.code));
        for (let k = 0; k < Math.max(1, Math.ceil(inds.length / PER_PAGE)); k++) {
          const chunk = inds.slice(k * PER_PAGE, (k + 1) * PER_PAGE); const cls = chunk.length > 16 ? 'six' : (chunk.length > 12 ? 'five' : '');
          pages.push(`<div class="sheet-title"><h1>${esc(s.name)}${k ? ' (تابع)' : ''}</h1><span class="sub">${esc(d.name)} · ${esc(periodLabel(period))} مقارنة بـ ${esc(periodLabel(b))} · ${chunk.length} مؤشراً</span></div><div class="rc-grid ${cls}">${chunk.map(i => card(i, b, period)).join('') || '<p class="muted">لا مؤشرات فعّالة</p>'}</div>`);
        }
      }
    }
    const ctx = { foot, total: pages.length };
    return pages.map((p, i) => sheet(p, ctx, i + 1)).join('');
  }
  S.report = { render, card };
})();
