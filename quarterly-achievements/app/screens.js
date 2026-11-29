/* سجل الإنجاز — الشاشات */
(function () {
  const S = window.SI; const { $, $$, esc, fmtNum, periodLabel, badge, opts, toast } = S; const CAT = S.CAT;
  const sectionName = code => (S.sectionByCode[code] ? S.sectionByCode[code].name : code);
  const deptName = code => (S.deptByCode[code] ? S.deptByCode[code].name : code);
  const ACTION_LABELS = { login: 'دخول', logout: 'خروج', value: 'تعديل قيمة', complete: 'تعليم الاكتمال', approve_section: 'اعتماد قسم', unapprove_section: 'إلغاء اعتماد قسم', approve_dept: 'اعتماد إدارة', return_section: 'إرجاع قسم', freeze: 'تثبيت التقرير', unfreeze: 'إلغاء التثبيت', period_open: 'فتح فترة', password_change: 'تغيير كلمة المرور', password_reset: 'إعادة تعيين كلمة مرور', user_save: 'حفظ مستخدم', seed_reports: 'تعبئة من التقارير', import: 'استيراد', unify: 'قرار توحيد', catalog_toggle: 'تفعيل/تعطيل مؤشر', switch_store: 'تغيير مكان البيانات', settings: 'إعدادات' };

  /* ---------- أدوات مشتركة ---------- */
  function periodSelect(cur, screen) { const reps = S.reportPeriods(); return `<select data-change="gotoPeriod" data-screen="${screen}">${reps.map(p => `<option value="${p.id}" ${p.id === cur ? 'selected' : ''}>${esc(periodLabel(p.id))}${p.status === 'frozen' ? ' (مثبّت)' : ''}</option>`).join('')}</select>`; }
  S.changes.gotoPeriod = el => { const parts = location.hash.replace(/^#\//, '').split('/'); const rest = parts.slice(2).join('/'); S.navigate('#/' + (el.dataset.screen || parts[0]) + '/' + el.value + (rest ? '/' + rest : '')); };
  function sectionSelect(cur) { const secs = S.visibleSections(); return `<select data-change="gotoSection">${secs.map(s => `<option value="${s.dept}-${s.code}" ${cur === s.dept + '-' + s.code ? 'selected' : ''}>${esc(S.deptByCode[s.dept].short)} — ${esc(s.name)}</option>`).join('')}</select>`; }
  S.changes.gotoSection = el => { const parts = location.hash.replace(/^#\//, '').split('/'); S.navigate('#/entry/' + parts[1] + '/' + el.value); };
  S.changes.noop = () => { };
  function valText(item, ind) {
    if (!item) return '—'; if (item.state === 'na') return 'غير متاح'; if (item.state === 'np') return 'لا ينطبق';
    if (ind.kind === 'budgetline') return `${fmtNum(item.v)} / ${fmtNum(item.v2)}` + (item.v2 ? ` (${(100 * Number(item.v || 0) / Number(item.v2)).toFixed(0)}%)` : '');
    if (ind.kind === 'text' || ind.kind === 'status') return item.v == null || item.v === '' ? '—' : String(item.v);
    if (ind.kind === 'list') { const n = item.items ? String(item.items).split('\n').filter(x => x.trim()).length : 0; return (item.v == null || item.v === '' ? '—' : fmtNum(item.v)) + (n ? ` · ${n} بند` : ''); }
    return fmtNum(item.v);
  }
  function deltaHtml(d) { if (!d) return '<span class="muted">—</span>'; const sign = d.abs > 0 ? '+' : (d.abs < 0 ? '−' : ''); return `${sign}${fmtNum(Math.abs(d.abs), 3)}${d.pct != null ? `<br><span class="small">${sign}${Math.abs(d.pct).toFixed(1)}%</span>` : ''}`; }
  const noPeriods = () => `<div class="card"><h2>لا توجد فترة تقرير مفتوحة</h2>${S.isAdmin() ? '<p><a class="btn primary" href="#/periods">فتح فترة</a> <button class="btn" data-act="seedReports">تعبئة أولية من تقارير 2026</button></p>' : '<p class="muted">اطلب من مدير النظام فتح الفترة.</p>'}</div>`;
  S.filterRows = q => { q = (q || '').trim(); $$('#main tbody tr[data-text]').forEach(tr => { tr.hidden = !!q && !(tr.dataset.text || '').includes(q); }); };

  /* ---------- الدخول وكلمة المرور ---------- */
  S.screens.login = function () {
    const app = $('#app'); const seedHelp = S.state.settings.showSeedHelp !== false && S.state.data.users.some(u => u.mustChange);
    app.innerHTML = `<div class="setup"><div class="setup-card login"><div class="logos"><img src="${window.LOGO_AWQAF}" alt="الأوقاف"><img src="${window.LOGO_MOE}" alt="الوزارة"></div><h1>سجل الإنجاز</h1><p class="muted small">تقارير الإنجازات الربعية — الإدارة العامة للأوقاف</p>
      <form data-form="login" autocomplete="off"><div class="field"><span class="lbl">اسم المستخدم</span><input id="login-user" name="username" required autofocus></div><div class="field" style="margin-top:8px"><span class="lbl">كلمة المرور</span><input id="login-pass" name="password" type="password" required></div><div class="form-err" hidden></div><div style="margin-top:12px"><button class="btn primary" type="submit">دخول</button></div></form>
      ${seedHelp ? seedHelpHtml() : ''}<p class="small muted" style="margin-top:12px">${esc(S.state.store.describe())} · <button class="linkbtn" data-act="changeStore">تغيير مكان البيانات</button></p></div></div>`;
  };
  function seedHelpHtml() { const rows = S.state.data.users.filter(u => u.mustChange && u.active).map(u => `<tr><td><code>${esc(u.username)}</code></td><td>${esc(u.name)}</td></tr>`).join(''); return `<details class="seed-help"><summary>حسابات التجربة (كلمة المرور الأولية 123456 وتُغيَّر عند أول دخول)</summary><div class="tbl" style="max-height:220px;overflow:auto"><table><thead><tr><th>اسم المستخدم</th><th>الحساب</th></tr></thead><tbody>${rows}</tbody></table></div></details>`; }
  S.forms.login = async f => { const d = S.formData(f); await S.login(d.username, d.password); S.navigate('#/home'); };
  S.actions.changeStore = async () => { if (await S.confirm('سيتم الخروج والعودة إلى شاشة اختيار مكان البيانات.')) await S.switchMode('setup'); };
  S.screens.password = function (main) { main.innerHTML = `<div class="narrow card"><h2>${S.state.user.mustChange ? 'تغيير كلمة المرور عند أول دخول' : 'تغيير كلمة المرور'}</h2><form data-form="password"><div class="field"><span class="lbl">كلمة المرور الجديدة</span><input name="p1" type="password" minlength="6" required autofocus></div><div class="field" style="margin-top:8px"><span class="lbl">تأكيدها</span><input name="p2" type="password" minlength="6" required></div><div class="form-err" hidden></div><div style="margin-top:12px"><button class="btn primary" type="submit">حفظ</button></div></form></div>`; };
  S.forms.password = async f => { const d = S.formData(f); if (d.p1 !== d.p2) throw new Error('كلمتا المرور غير متطابقتين'); await S.setPassword(S.state.user, d.p1); toast('تم تغيير كلمة المرور', 'ok'); S.navigate('#/home'); };

  /* ---------- الرئيسية ---------- */
  S.screens.home = function (main) {
    const rep = S.currentReport(); const secs = S.visibleSections();
    if (!rep) { main.innerHTML = `<div class="card"><h2>مرحباً ${esc(S.state.user.name)}</h2><p>لا توجد فترة تقرير مفتوحة بعد.</p>${S.isAdmin() ? '<p><a class="btn primary" href="#/periods">فتح فترة التقرير الأولى</a> <button class="btn" data-act="seedReports">تعبئة أولية من تقارير 2026</button></p><p class="small muted">التعبئة الأولية تفتح فترات الأرباع الأول والثاني والثالث من 2026 وتنقل إليها القيم الواردة في التقارير، مع قيم الربع الثالث 2025، لتبدأ المراجعة من أرقام فعلية.</p>' : '<p class="muted">اطلب من مدير النظام فتح الفترة.</p>'}</div>`; return; }
    const bi = S.baselineInfo(rep.id); const N = S.ownerSections().length;
    const rows = secs.map(s => { const st = S.sectionStage(rep.id, s.dept, s.code); const c = S.completeness(rep.id, s.dept, s.code); const pct = c.total ? Math.round(100 * c.done / c.total) : 0; return `<tr><td>${esc(S.deptByCode[s.dept].short)}</td><td><a href="#/entry/${rep.id}/${s.dept}-${s.code}">${esc(s.name)}</a></td><td><div class="progress"><div style="width:${pct}%"></div></div><span class="small muted">${c.done} / ${c.total}</span></td><td>${badge(st.label, st.cls)}</td><td><a class="btn small" href="#/entry/${rep.id}/${s.dept}-${s.code}">${S.canEdit(rep.id, s.dept, s.code) ? 'إدخال' : 'عرض'}</a></td></tr>`; }).join('');
    const ready = S.readiness(rep.id); const approved = S.ownerSections().filter(s => S.sectionStage(rep.id, s.dept, s.code).key === 'manager').length;
    const kp = [[periodLabel(rep.id), 'الفترة الحالية'], [`${approved} / ${N}`, 'أقسام معتمدة من الإدارات'], [rep.status === 'frozen' ? 'مثبّت' : 'مفتوح', 'حالة التقرير'], [bi.label, 'أساس المقارنة: ' + periodLabel(bi.id)]];
    main.innerHTML = `<div class="kpis">${kp.map(([v, l]) => `<div class="kpi"><b style="font-size:19px">${esc(v)}</b><span>${esc(l)}</span></div>`).join('')}</div>
      <div class="card"><div class="row between"><h2>حالة الأقسام — ${esc(periodLabel(rep.id))} مقارنة بـ ${esc(periodLabel(bi.id))}</h2><div class="row wrap"><a class="btn small" href="#/compare/${rep.id}">المقارنة</a><a class="btn small" href="#/report/${rep.id}">التقرير</a><a class="btn small" href="#/approvals/${rep.id}">الاعتماد</a></div></div>
      <div class="tbl"><table><thead><tr><th>الإدارة</th><th>القسم</th><th>اكتمال الإدخال</th><th>الحالة</th><th></th></tr></thead><tbody>${rows}</tbody></table></div></div>
      ${rep.status === 'frozen' ? `<div class="note ok">هذا التقرير مثبّت بتاريخ ${S.fmtDateTime(rep.frozenAt)} بواسطة ${esc(rep.frozenByName || '')} — بصمة <code>${esc((rep.frozenHash || '').slice(0, 16))}…</code>. قيمه أصبحت أساس المقارنة لـ ${esc(periodLabel(S.periodId(rep.year + 1, rep.quarter)))}.</div>` : (S.canFreeze() ? `<div class="note ${ready.ok ? 'ok' : ''}">${ready.ok ? 'كل الأقسام معتمدة؛ يمكن تثبيت التقرير من شاشة الاعتماد.' : `بانتظار اعتماد ${ready.pending.length} قسم قبل التثبيت.`}</div>` : '')}`;
  };

  /* ---------- الإدخال ---------- */
  S.screens.entry = function (main, period, secKey) {
    const reps = S.reportPeriods(); if (!reps.length) { main.innerHTML = noPeriods(); return; }
    const rep = reps.find(p => p.id === period) || S.currentReport(); period = rep.id;
    const secs = S.visibleSections(); if (!secs.length) { main.innerHTML = '<div class="card">لا توجد أقسام ضمن صلاحياتك.</div>'; return; }
    const usr = S.state.user;
    const sec = secs.find(s => s.dept + '-' + s.code === secKey) || (usr.section ? secs.find(s => s.code === usr.section && s.dept === usr.dept) : null) || secs[0];
    const dept = sec.dept, owner = sec.code, key = dept + '-' + owner;
    if (location.hash !== `#/entry/${period}/${key}`) history.replaceState(null, '', `#/entry/${period}/${key}`);
    const bi = S.baselineInfo(period); const editable = S.canEdit(period, dept, owner); const st = S.sectionStage(period, dept, owner); const a = S.secStatus(period, dept, owner); const comp = S.completeness(period, dept, owner); const pct = comp.total ? Math.round(100 * comp.done / comp.total) : 0;
    const groups = S.sectionsOwnedBy(owner).map(s => ({ sec: s, inds: S.indicatorsOf(dept, s.code).filter(i => S.isActive(i.code)) }));
    const canHead = S.isHeadOf(dept, owner), canOfficer = S.isOfficerOf(dept, owner) || canHead;
    let btns = '';
    if (rep.status === 'open') {
      if (canOfficer && !a.head) btns += a.complete ? `<button class="btn" data-act="unmarkComplete">إلغاء علامة الاكتمال</button>` : `<button class="btn primary" data-act="markComplete">تعليم القسم مكتملاً</button>`;
      if (canHead) btns += a.head ? (a.manager ? '' : ` <button class="btn" data-act="unapproveSection">إلغاء اعتماد القسم</button>`) : ` <button class="btn primary" data-act="approveSection">اعتماد القسم</button>`;
      if (S.isManagerOf(dept) || S.isAdmin() || S.isDG()) btns += ` <a class="btn" href="#/approvals/${period}">شاشة الاعتماد</a>`;
    }
    const lockMsg = rep.status === 'frozen' ? 'التقرير مثبّت؛ القيم للقراءة فقط.' : (a.head ? 'القسم معتمد من رئيسه؛ لتعديل القيم يلزم إلغاء الاعتماد أولاً.' : (!canOfficer ? 'عرض فقط؛ الإدخال من مسؤول القسم أو رئيسه.' : ''));
    let html = `<div class="card"><div class="entry-head"><div><h2>الإدخال — ${esc(sec.name)}</h2><div class="muted small">${esc(deptName(dept))} · التقرير: ${esc(periodLabel(period))} · الأساس: ${esc(periodLabel(bi.id))} (${esc(bi.label)})</div></div><div class="row wrap"><div class="field"><span class="lbl">الفترة</span>${periodSelect(period, 'entry')}</div><div class="field"><span class="lbl">القسم</span>${sectionSelect(key)}</div></div></div>
      <div class="status-line"><span class="stage">${badge(st.label, st.cls)}</span><div class="progress"><div style="width:${pct}%"></div></div><span class="small muted cnt">${comp.done} من ${comp.total} حقلاً</span>${a.returned ? badge('مُرجَع: ' + a.returned.reason, 'b-bad') : ''}<span class="grow"></span>${btns}</div>
      ${lockMsg ? `<div class="note small">${esc(lockMsg)}</div>` : ''}
      <div class="row wrap gap"><input class="search" id="entry-q" placeholder="بحث في المؤشرات" oninput="SI.filterEntry()"><label class="chk"><input type="checkbox" id="entry-missing" onchange="SI.filterEntry()"> غير المكتمل فقط</label><span class="small muted">القيمة المحسوبة من المكونات تظهر تحت الحقل ويمكن اعتمادها بنقرة؛ «غير متاح» ليس صفراً.</span></div></div>`;
    for (const g of groups) {
      let idx = 0;
      html += `<div class="card"><h3>${esc(g.sec.name)}${g.sec.code !== owner ? ' ' + badge('يعدّه ' + sec.short, 'b-muted') : ''}</h3><div class="tbl"><table class="entry"><thead><tr><th style="width:36px">#</th><th>المؤشر</th><th style="width:210px">${esc(periodLabel(bi.id))}<br><span class="small">${esc(bi.label)}</span></th><th style="width:210px">${esc(periodLabel(period))}</th><th style="width:110px">التغير</th><th style="width:220px">ملاحظة / مرجع</th></tr></thead><tbody>${g.inds.map(i => rowHtml(i, period, bi, editable, ++idx)).join('')}</tbody></table></div></div>`;
    }
    main.innerHTML = html; main.dataset.period = period; main.dataset.dept = dept; main.dataset.owner = owner; main.dataset.stage = st.key;
  };
  function rowHtml(i, period, bi, editable, idx) {
    const alias = S.aliasPair(i.code); const canon = S.canonical(i.code);
    const bItem = S.itemOf(bi.id, i.code), pItem = S.itemOf(period, i.code);
    const d = S.delta(S.numOf(bi.id, i.code), S.numOf(period, i.code), i);
    const flags = [];
    if (i.cover.includes('gen')) flags.push(badge('غلاف عام', 'b-gold')); else if (i.cover.includes('dept')) flags.push(badge('غلاف الإدارة', 'b-soft'));
    if (i.calc) flags.push(badge('محسوب', 'b-muted'));
    if (alias) flags.push(badge('موحّد مع: ' + S.indByCode[canon].name, 'b-warn'));
    const meta = `<div class="ind-name">${esc(i.name)}</div><div class="ind-meta"><code>${i.code}</code> · ${esc(i.unit)} · ${esc(S.BASIS[i.basis].short)} · ${esc(S.KIND[i.kind] || i.kind)} ${flags.join(' ')}</div>${i.note ? `<div class="hint">${esc(i.note)}</div>` : ''}`;
    const text = esc(i.name + ' ' + i.code);
    if (alias) return `<tr class="alias" data-code="${i.code}" data-text="${text}"><td>${idx}</td><td>${meta}</td><td>${roHtml(bItem, i)}</td><td>${roHtml(pItem, i)}</td><td class="delta ${d ? d.tone : ''}">${deltaHtml(d)}</td><td class="small muted">يُدخل مرة واحدة في ${esc(sectionName(S.indByCode[canon].section))}</td></tr>`;
    const missing = !S.filled(pItem, i) || (bi.editable && !S.filled(bItem, i));
    const notes = editable ? `<input data-change="val" data-field="note" data-code="${i.code}" data-period="${period}" value="${esc(pItem && pItem.note || '')}" placeholder="ملاحظة تظهر في التقرير"><input data-change="val" data-field="ref" data-code="${i.code}" data-period="${period}" value="${esc(pItem && pItem.ref || '')}" placeholder="المرجع أو الدليل">` : `<div class="small">${esc(pItem && pItem.note || '')}</div><div class="small muted">${esc(pItem && pItem.ref || '')}</div>`;
    const seeded = (pItem && pItem.seeded) || (bItem && bItem.seeded) ? `<div>${badge('منقول من التقرير — للمراجعة', 'b-warn')}</div>` : ''; const saved = pItem && pItem.at ? `<div class="saved">آخر حفظ: ${S.fmtDateTime(pItem.at)}${pItem.byName ? ' — ' + esc(pItem.byName) : ''}</div>` : '';
    return `<tr data-code="${i.code}" class="${missing ? 'missing' : ''} ${idx % 2 ? '' : 'odd'}" data-text="${text}"><td>${idx}</td><td>${meta}</td><td>${bi.editable && editable ? cellEdit(bi.id, i, bItem) : roHtml(bItem, i, bi.editable ? '' : bi.label)}</td><td>${editable ? cellEdit(period, i, pItem) : roHtml(pItem, i)}${calcHintHtml(period, i, editable)}</td><td class="delta ${d ? d.tone : ''}">${deltaHtml(d)}</td><td class="notecell">${seeded}${notes}${saved}</td></tr>`;
  }
  function roHtml(item, ind, label) { return `<span class="ro ${item ? '' : 'muted'}">${esc(valText(item, ind))}</span>${label ? `<div class="hint">${esc(label)}</div>` : ''}${item && item.items ? `<div class="hint" style="white-space:pre-line">${esc(item.items)}</div>` : ''}`; }
  function cellEdit(period, ind, item) {
    const st = (item && item.state) || 'value'; const dis = st !== 'value' ? 'disabled' : '';
    const attrs = f => `data-change="val" data-field="${f}" data-code="${ind.code}" data-period="${period}"`;
    const stateSel = `<select class="stin" ${attrs('state')} aria-label="حالة القيمة"><option value="value" ${st === 'value' ? 'selected' : ''}>قيمة</option><option value="na" ${st === 'na' ? 'selected' : ''}>غير متاح</option><option value="np" ${st === 'np' ? 'selected' : ''}>لا ينطبق</option></select>`;
    const v = item && item.v != null ? item.v : '', v2 = item && item.v2 != null ? item.v2 : '';
    if (ind.kind === 'budgetline') return `<div class="vcell"><div class="two"><label>المعتمد<input class="vin" inputmode="decimal" ${attrs('v2')} value="${esc(v2)}" ${dis}></label><label>المنصرف<input class="vin" inputmode="decimal" ${attrs('v')} value="${esc(v)}" ${dis}></label></div>${stateSel}<div class="hint">${item && item.v2 ? 'نسبة الصرف: ' + (100 * Number(item.v || 0) / Number(item.v2)).toFixed(1) + '%' : ''}</div></div>`;
    if (ind.kind === 'text' || ind.kind === 'status') return `<div class="vcell"><input ${attrs('v')} value="${esc(v)}" ${dis}>${stateSel}</div>`;
    if (ind.kind === 'list') return `<div class="vcell"><input class="vin" inputmode="numeric" ${attrs('v')} value="${esc(v)}" placeholder="العدد" ${dis}><textarea ${attrs('items')} placeholder="البنود، سطر لكل بند" ${dis}>${esc(item && item.items || '')}</textarea>${stateSel}</div>`;
    return `<div class="vcell"><input class="vin" inputmode="decimal" ${attrs('v')} value="${esc(v)}" ${dis}>${stateSel}</div>`;
  }
  function calcHintHtml(period, ind, editable) { if (!ind.calc) return ''; const c = S.calcValue(period, ind.code); if (!c) return `<div class="calc-hint" data-calc="${ind.code}">من المكونات: لا قيم بعد</div>`; return `<div class="calc-hint" data-calc="${ind.code}">من المكونات: <b>${fmtNum(c.v, 3)}</b>${c.missing.length ? ` <span class="muted">(ينقص ${c.missing.length})</span>` : ''}${editable ? ` <button class="btn small" data-act="applyCalc" data-code="${ind.code}" data-period="${period}">اعتمد المحسوب</button>` : ''}</div>`; }
  S.filterEntry = () => { const q = ($('#entry-q') ? $('#entry-q').value : '').trim(); const onlyMissing = $('#entry-missing') && $('#entry-missing').checked; $$('table.entry tbody tr').forEach(tr => { tr.hidden = !((!q || (tr.dataset.text || '').includes(q)) && (!onlyMissing || tr.classList.contains('missing'))); }); };
  function refreshEntry() { const main = $('#main'); const y = window.scrollY; S.screens.entry(main, main.dataset.period, main.dataset.dept + '-' + main.dataset.owner); window.scrollTo(0, y); }
  function refreshRow(code) {
    const main = $('#main'); const period = main.dataset.period, dept = main.dataset.dept, owner = main.dataset.owner; const bi = S.baselineInfo(period); const editable = S.canEdit(period, dept, owner);
    const act = document.activeElement; const tr = main.querySelector(`tr[data-code="${code}"]`);
    if (tr) { const idx = tr.firstElementChild.textContent; const field = act && tr.contains(act) ? act.dataset.field : null; const fper = act && tr.contains(act) ? act.dataset.period : null; const tmp = document.createElement('tbody'); tmp.innerHTML = rowHtml(S.indByCode[code], period, bi, editable, idx); const nt = tmp.firstElementChild; tr.replaceWith(nt); nt.classList.add('saved-flash'); if (field) { const n = nt.querySelector(`[data-field="${field}"][data-period="${fper}"]`) || nt.querySelector(`[data-field="${field}"]`); if (n) n.focus(); } }
    for (const ind of CAT.indicators) if (ind.calc && ind.calc.of.includes(code)) { const h = main.querySelector(`.calc-hint[data-calc="${ind.code}"]`); if (h) { const tmp = document.createElement('div'); tmp.innerHTML = calcHintHtml(period, ind, editable); h.replaceWith(tmp.firstElementChild); } }
    const comp = S.completeness(period, dept, owner); const pct = comp.total ? Math.round(100 * comp.done / comp.total) : 0; const pr = main.querySelector('.status-line .progress div'); if (pr) pr.style.width = pct + '%'; const cnt = main.querySelector('.status-line .cnt'); if (cnt) cnt.textContent = `${comp.done} من ${comp.total} حقلاً`;
    const st = S.sectionStage(period, dept, owner); if (st.key !== main.dataset.stage) refreshEntry();
  }
  S.changes.val = async el => {
    const { field, code, period } = el.dataset; const ind = S.indByCode[code]; const patch = {};
    if (field === 'v' || field === 'v2') { if (ind.kind === 'text' || ind.kind === 'status') patch[field] = el.value.trim(); else { const n = S.parseNum(el.value); if (Number.isNaN(n)) { toast('القيمة ليست رقماً', 'bad'); el.focus(); return; } patch[field] = n; } }
    else if (field === 'state') patch.state = el.value; else patch[field] = el.value;
    await S.setItem(period, code, patch); refreshRow(code);
  };
  S.actions.applyCalc = async el => { const c = S.calcValue(el.dataset.period, el.dataset.code); if (!c) return; await S.setItem(el.dataset.period, el.dataset.code, { v: Math.round(c.v * 1000) / 1000, state: 'value' }); refreshRow(el.dataset.code); toast('اعتُمدت القيمة المحسوبة', 'ok'); };
  S.actions.markComplete = async () => { const m = $('#main'); try { await S.markComplete(m.dataset.period, m.dataset.dept, m.dataset.owner); toast('تم تعليم القسم مكتملاً', 'ok'); } catch (e) { if (e.missing) { $('#entry-missing').checked = true; S.filterEntry(); } throw e; } refreshEntry(); };
  S.actions.unmarkComplete = async () => { const m = $('#main'); await S.unmarkComplete(m.dataset.period, m.dataset.dept, m.dataset.owner); refreshEntry(); };
  S.actions.approveSection = async () => { const m = $('#main'); if (!(await S.confirm('اعتماد صفحة القسم لهذه الفترة؟ بعد الاعتماد تُقفل القيم حتى يُلغى الاعتماد.', 'اعتماد'))) return; await S.approveSection(m.dataset.period, m.dataset.dept, m.dataset.owner); toast('تم اعتماد القسم', 'ok'); refreshEntry(); };
  S.actions.unapproveSection = async () => { const m = $('#main'); await S.unapproveSection(m.dataset.period, m.dataset.dept, m.dataset.owner); toast('أُلغي اعتماد القسم', 'ok'); refreshEntry(); };

  /* ---------- المقارنة ---------- */
  function compareRows(period, bi, secs) { const out = []; for (const s of secs) for (const disp of S.sectionsOwnedBy(s.code)) for (const i of S.indicatorsOf(s.dept, disp.code)) { if (!S.isActive(i.code)) continue; out.push({ s, disp, i, bItem: S.itemOf(bi.id, i.code), pItem: S.itemOf(period, i.code), d: S.delta(S.numOf(bi.id, i.code), S.numOf(period, i.code), i) }); } return out; }
  S.screens.compare = function (main, period, deptF, secF) {
    const reps = S.reportPeriods(); if (!reps.length) { main.innerHTML = noPeriods(); return; }
    const rep = reps.find(p => p.id === period) || S.currentReport(); period = rep.id; const bi = S.baselineInfo(period);
    const secs = S.visibleSections().filter(s => (!deptF || s.dept === deptF) && (!secF || s.code === secF)); const depts = S.visibleDepts();
    const rows = compareRows(period, bi, secs);
    main.innerHTML = `<div class="card"><div class="entry-head"><div><h2>المقارنة — ${esc(periodLabel(period))} مقابل ${esc(periodLabel(bi.id))}</h2><div class="muted small">${rows.length} مؤشراً · ${esc(bi.label)} · اللون يتبع الاتجاه المرغوب للمؤشر لا إشارة الرقم</div></div><div class="row wrap"><div class="field"><span class="lbl">الفترة</span>${periodSelect(period, 'compare')}</div><div class="field"><span class="lbl">الإدارة</span><select data-change="compareFilter" data-k="dept">${opts([['', 'كل الإدارات']].concat(depts.map(d => [d.code, d.name])), deptF || '')}</select></div><div class="field"><span class="lbl">القسم</span><select data-change="compareFilter" data-k="sec">${opts([['', 'كل الأقسام']].concat(S.visibleSections().filter(s => !deptF || s.dept === deptF).map(s => [s.code, s.name])), secF || '')}</select></div><div class="field"><span class="lbl">بحث</span><input class="search" oninput="SI.filterRows(this.value)"></div><button class="btn" data-act="exportCompare">تصدير CSV</button></div></div></div>
      <div class="card"><div class="tbl"><table><thead><tr><th>القسم</th><th>المؤشر</th><th class="num">${esc(periodLabel(bi.id))}</th><th class="num">${esc(periodLabel(period))}</th><th>التغير</th><th>ملاحظة</th></tr></thead><tbody>${rows.map(r => `<tr data-text="${esc(r.i.name + ' ' + r.i.code)}"><td class="small muted">${esc(r.disp.short)}</td><td><div>${esc(r.i.name)}${S.aliasPair(r.i.code) ? ' ' + badge('موحّد', 'b-warn') : ''}</div><div class="small muted"><code>${r.i.code}</code> · ${esc(r.i.unit)} · ${esc(S.BASIS[r.i.basis].short)}</div></td><td class="num">${esc(valText(r.bItem, r.i))}</td><td class="num">${esc(valText(r.pItem, r.i))}</td><td class="delta ${r.d ? r.d.tone : ''}">${deltaHtml(r.d)}</td><td class="small">${esc(r.pItem && r.pItem.note || '')}</td></tr>`).join('') || '<tr><td colspan="6" class="empty">لا مؤشرات</td></tr>'}</tbody></table></div></div>`;
    main.dataset.period = period; main.dataset.deptF = deptF || ''; main.dataset.secF = secF || '';
  };
  S.changes.compareFilter = el => { const m = $('#main'); const dept = el.dataset.k === 'dept' ? el.value : m.dataset.deptF; const sec = el.dataset.k === 'sec' ? el.value : (el.dataset.k === 'dept' ? '' : m.dataset.secF); S.navigate(`#/compare/${m.dataset.period}/${dept}/${sec}`); };
  S.actions.exportCompare = () => {
    const m = $('#main'); const period = m.dataset.period; const bi = S.baselineInfo(period); const secs = S.visibleSections().filter(s => (!m.dataset.deptF || s.dept === m.dataset.deptF) && (!m.dataset.secF || s.code === m.dataset.secF));
    const head = ['الإدارة', 'القسم', 'الرمز', 'المؤشر', 'الوحدة', 'الأساس الزمني', periodLabel(bi.id), periodLabel(period), 'التغير', 'النسبة %', 'ملاحظة', 'المرجع'];
    const lines = [head.map(S.csvCell).join(',')];
    for (const r of compareRows(period, bi, secs)) lines.push([deptName(r.s.dept), r.disp.name, r.i.code, r.i.name, r.i.unit, S.BASIS[r.i.basis].label, valText(r.bItem, r.i), valText(r.pItem, r.i), r.d ? r.d.abs : '', r.d && r.d.pct != null ? r.d.pct.toFixed(1) : '', r.pItem && r.pItem.note || '', r.pItem && r.pItem.ref || ''].map(S.csvCell).join(','));
    S.download(`مقارنة-${period}.csv`, lines.join('\n'), 'text/csv;charset=utf-8');
  };

  /* ---------- الاعتماد والتثبيت ---------- */
  S.screens.approvals = function (main, period) {
    const reps = S.reportPeriods(); if (!reps.length) { main.innerHTML = noPeriods(); return; }
    const rep = reps.find(p => p.id === period) || S.currentReport(); period = rep.id; const bi = S.baselineInfo(period); const ready = S.readiness(period);
    let html = `<div class="card"><div class="entry-head"><div><h2>الاعتماد والتثبيت — ${esc(periodLabel(period))}</h2><div class="muted small">المسار: مسؤول القسم يعلّم الاكتمال ← رئيس القسم يعتمد ← مدير الإدارة يعتمد ← المدير العام أو مدير النظام يثبّت.</div></div><div class="field"><span class="lbl">الفترة</span>${periodSelect(period, 'approvals')}</div></div>${rep.status === 'frozen' ? `<div class="note ok">مثبّت بتاريخ ${S.fmtDateTime(rep.frozenAt)} (${esc(rep.frozenByName || '')})، الإصدار ${rep.frozenVersion || 1}، البصمة <code>${esc(rep.frozenHash || '')}</code>${rep.frozenReason ? ' — سبب التثبيت مع اعتمادات ناقصة: ' + esc(rep.frozenReason) : ''}</div>` : ''}</div>`;
    for (const d of S.visibleDepts()) {
      const secs = S.visibleSections().filter(s => s.dept === d.code); const pendingHead = S.ownerSections().filter(s => s.dept === d.code && S.secStatus(period, d.code, s.code).head && !S.secStatus(period, d.code, s.code).manager).length;
      html += `<div class="card"><div class="row between"><h3>${esc(d.name)}</h3>${(S.isManagerOf(d.code)) && rep.status === 'open' ? `<button class="btn primary" data-act="approveDept" data-dept="${d.code}" ${pendingHead ? '' : 'disabled'}>اعتماد الإدارة (${pendingHead} بانتظاره)</button>` : ''}</div><div class="tbl"><table><thead><tr><th>القسم</th><th>الإدخال</th><th>رئيس القسم</th><th>مدير الإدارة</th><th>ملاحظات</th><th>إجراءات</th></tr></thead><tbody>`;
      for (const s of secs) {
        const a = S.secStatus(period, d.code, s.code); const c = S.completeness(period, d.code, s.code); const st = S.sectionStage(period, d.code, s.code);
        const who = x => x ? `<span class="ok-text">✓</span> <span class="small">${esc(x.name || '')} · ${S.fmtDateTime(x.at)}</span>` : '<span class="muted">—</span>';
        let acts = `<a class="btn small" href="#/entry/${period}/${d.code}-${s.code}">فتح</a>`;
        if (rep.status === 'open') {
          if (S.isHeadOf(d.code, s.code)) acts += a.head ? (a.manager ? '' : ` <button class="btn small" data-act="unapproveSec" data-dept="${d.code}" data-owner="${s.code}">إلغاء اعتمادي</button>`) : ` <button class="btn small primary" data-act="approveSec" data-dept="${d.code}" data-owner="${s.code}" ${c.missing.length ? 'disabled title="لم يكتمل الإدخال"' : ''}>اعتماد</button>`;
          if ((S.isManagerOf(d.code) || S.isAdmin()) && (a.complete || a.head || a.manager)) acts += ` <button class="btn small danger" data-act="returnSec" data-dept="${d.code}" data-owner="${s.code}">إرجاع</button>`;
        }
        html += `<tr><td>${esc(s.name)}</td><td>${badge(st.label, st.cls)}<div class="small muted">${c.done} / ${c.total}</div></td><td>${who(a.head)}</td><td>${who(a.manager)}</td><td class="small">${a.returned ? `<span class="bad-text">مُرجَع (${esc(a.returned.name || '')}): ${esc(a.returned.reason)}</span>` : ''}</td><td class="row wrap">${acts}</td></tr>`;
      }
      html += `</tbody></table></div></div>`;
    }
    if (S.canFreeze()) {
      const snaps = S.state.data.snapshots.filter(x => x.period === period).sort((x, y) => y.version - x.version);
      html += `<div class="card"><h3>التثبيت</h3>${rep.status === 'frozen' ? `<p>التقرير مثبّت. أي تصحيح لاحق يتطلب إلغاء التثبيت بسبب موثق ثم إعادة التثبيت (ينشئ إصداراً جديداً ويبقى السابق محفوظاً).</p><button class="btn danger" data-act="unfreeze">إلغاء التثبيت (مع سبب)</button>` : `<p>${ready.ok ? 'كل الأقسام معتمدة من مديري الإدارات. التثبيت ينشئ نسخة غير قابلة للتعديل ببصمة رقمية، ويقفل القيم، ويجعل أرقام ${esc(periodLabel(period))} أساس المقارنة لـ ${esc(periodLabel(S.periodId(rep.year + 1, rep.quarter)))}؛ وتُثبَّت معها قيم الأساس ${esc(periodLabel(bi.id))} المُدخلة يدوياً.' : `بانتظار اعتماد الإدارات لـ ${ready.pending.length} قسم: ${ready.pending.map(s => esc(s.short)).join('، ')}. يمكن التثبيت رغم ذلك بسبب موثق (لا يُنصح به).`}</p><button class="btn primary" data-act="freeze">تثبيت التقرير</button>`}
        ${snaps.length ? `<h4>الإصدارات المثبّتة</h4><ul class="small">${snaps.map(x => `<li>الإصدار ${x.version} — ${S.fmtDateTime(x.at)} — ${esc(x.byName)} — <code>${esc(x.hash.slice(0, 20))}…</code>${x.reason ? ' — ' + esc(x.reason) : ''}</li>`).join('')}</ul>` : ''}</div>`;
    }
    main.innerHTML = html; main.dataset.period = period;
  };
  S.actions.approveSec = async el => { const p = $('#main').dataset.period; if (!(await S.confirm('اعتماد صفحة القسم لهذه الفترة؟', 'اعتماد'))) return; await S.approveSection(p, el.dataset.dept, el.dataset.owner); toast('تم الاعتماد', 'ok'); S.render(); };
  S.actions.unapproveSec = async el => { const p = $('#main').dataset.period; await S.unapproveSection(p, el.dataset.dept, el.dataset.owner); S.render(); };
  S.actions.approveDept = async el => { const p = $('#main').dataset.period; if (!(await S.confirm('اعتماد كل الأقسام التي اعتمدها رؤساؤها في هذه الإدارة؟', 'اعتماد'))) return; const n = await S.approveDept(p, el.dataset.dept); toast(`اعتُمد ${n} قسم`, 'ok'); S.render(); };
  S.actions.returnSec = async el => { const p = $('#main').dataset.period; const d = await S.modal({ title: 'إرجاع القسم للتعديل', body: `<form id="mf"><div class="field"><span class="lbl">سبب الإرجاع</span><textarea name="reason" required rows="3"></textarea></div></form>`, okText: 'إرجاع' }); if (!d) return; await S.returnSection(p, el.dataset.dept, el.dataset.owner, d.reason); toast('أُرجع القسم للتعديل', 'ok'); S.render(); };
  S.actions.freeze = async () => {
    const p = $('#main').dataset.period; const ready = S.readiness(p);
    const d = await S.modal({ title: 'تثبيت التقرير', body: `<p>سيُنشأ إصدار مثبّت ببصمة SHA-256 وتُقفل قيم ${esc(periodLabel(p))} وقيم أساسه.</p><form id="mf">${ready.ok ? '' : `<div class="note small">اعتمادات ناقصة في ${ready.pending.length} قسم. اكتب سبب التثبيت رغم ذلك:</div><div class="field"><textarea name="reason" rows="3" required></textarea></div>`}<label class="chk"><input type="checkbox" name="ok" required> أؤكد التثبيت</label></form>`, okText: 'تثبيت' });
    if (!d) return; const snap = await S.freezeReport(p, d.reason || null); toast('ثُبّت التقرير — ' + snap.hash.slice(0, 12), 'ok'); S.render();
  };
  S.actions.unfreeze = async () => { const p = $('#main').dataset.period; const d = await S.modal({ title: 'إلغاء التثبيت', body: `<form id="mf"><div class="field"><span class="lbl">السبب (يُحفظ في السجل ويظهر في الإصدار التالي)</span><textarea name="reason" rows="3" required></textarea></div></form>`, okText: 'إلغاء التثبيت' }); if (!d) return; await S.unfreezeReport(p, d.reason); toast('أُلغي التثبيت', 'ok'); S.render(); };

  /* ---------- الفترات (مدير النظام) ---------- */
  S.screens.periods = function (main) {
    if (!S.isAdmin()) { main.innerHTML = '<div class="card">هذه الشاشة لمدير النظام.</div>'; return; }
    const reps = S.reportPeriods(); const y0 = new Date().getFullYear(); const years = []; for (let y = 2024; y <= y0 + 3; y++) years.push([y, y]);
    main.innerHTML = `<div class="card"><h2>فترات التقارير</h2><form data-form="openPeriod" class="toolbar"><div class="field"><span class="lbl">السنة</span><select name="year">${opts(years, y0)}</select></div><div class="field"><span class="lbl">الربع</span><select name="quarter">${opts([[1, 'الأول'], [2, 'الثاني'], [3, 'الثالث'], [4, 'الرابع']], 4)}</select></div><button class="btn primary" type="submit">فتح فترة تقرير</button><button class="btn" type="button" data-act="seedReports">تعبئة أولية من تقارير 2026</button></form><p class="small muted">عند فتح فترة يحدد البرنامج أساسها تلقائياً: إن كان تقرير نفس الربع من السنة السابقة مثبّتاً يُقرأ منه، وإلا تُفتح فترة أساس تُدخل قيمها يدوياً وتُثبَّت مع التقرير.</p></div>
      <div class="card"><div class="tbl"><table><thead><tr><th>الفترة</th><th>الحالة</th><th>الأساس</th><th>وضع الأساس</th><th>الاعتمادات</th><th></th></tr></thead><tbody>${reps.map(p => { const bi = S.baselineInfo(p.id); const n = S.ownerSections().filter(s => S.secStatus(p.id, s.dept, s.code).manager).length; return `<tr><td><b>${esc(periodLabel(p.id))}</b>${S.state.settings.currentPeriod === p.id ? ' ' + badge('الحالية', 'b-soft') : ''}</td><td>${p.status === 'frozen' ? badge('مثبّت', 'b-ok') : badge('مفتوح', 'b-warn')}</td><td>${esc(periodLabel(bi.id))}</td><td class="small">${esc(bi.label)}</td><td>${n} / ${S.ownerSections().length}</td><td class="row wrap"><a class="btn small" href="#/approvals/${p.id}">الاعتماد</a><a class="btn small" href="#/report/${p.id}">التقرير</a>${S.state.settings.currentPeriod === p.id ? '' : `<button class="btn small" data-act="setCurrent" data-id="${p.id}">اجعلها الحالية</button>`}</td></tr>`; }).join('') || '<tr><td colspan="6" class="empty">لا فترات بعد</td></tr>'}</tbody></table></div></div>`;
  };
  S.forms.openPeriod = async f => { const d = S.formData(f); await S.openPeriod(+d.year, +d.quarter); toast('فُتحت الفترة وأصبحت الحالية', 'ok'); S.render(); };
  S.actions.setCurrent = async el => { S.state.settings.currentPeriod = el.dataset.id; await S.saveSettings(); S.render(); };
  S.actions.seedReports = async () => { if (!(await S.confirm('ستُفتح فترات 2026 (الأرباع الأول والثاني والثالث) وتُنقل إليها القيم الواردة في التقارير وقيم الربع الثالث 2025 كأساس، دون استبدال أي قيمة مُدخلة. متابعة؟', 'تعبئة'))) return; const n = await S.seedFromReports(); toast(`أُدخلت ${n} قيمة من التقارير`, 'ok'); S.navigate('#/home'); };

  /* ---------- المستخدمون (مدير النظام) ---------- */
  function userForm(u) {
    u = u || {}; const secs = S.ownerSections();
    return `<form id="mf" class="stack"><div class="field"><span class="lbl">الاسم</span><input name="name" required value="${esc(u.name || '')}"></div><div class="field"><span class="lbl">اسم المستخدم</span><input name="username" required pattern="[A-Za-z0-9._\\-]+" value="${esc(u.username || '')}" ${u.id ? 'readonly' : ''}></div><div class="field"><span class="lbl">الدور</span><select name="role">${opts(Object.entries(S.ROLES), u.role || 'officer')}</select></div><div class="grid2"><div class="field"><span class="lbl">الإدارة</span><select name="dept">${opts([['', '—']].concat(CAT.depts.map(d => [d.code, d.name])), u.dept || '')}</select></div><div class="field"><span class="lbl">القسم</span><select name="section">${opts([['', '—']].concat(secs.map(s => [s.code, S.deptByCode[s.dept].short + ' — ' + s.name])), u.section || '')}</select></div></div><label class="chk"><input type="checkbox" name="active" ${u.active !== false ? 'checked' : ''}> حساب فعّال</label><p class="hint">مدير الإدارة يحتاج إدارة؛ رئيس القسم ومسؤول الإدخال يحتاجان إدارة وقسماً. كلمة المرور الأولية 123456 وتُغيَّر عند أول دخول.</p></form>`;
  }
  async function saveUserFrom(d, existing) {
    if (['dept_manager', 'section_head', 'officer'].includes(d.role) && !d.dept) throw new Error('حدد الإدارة');
    if (['section_head', 'officer'].includes(d.role) && !d.section) throw new Error('حدد القسم');
    if (d.section && S.sectionByCode[d.section].dept !== d.dept) throw new Error('القسم لا يتبع الإدارة المختارة');
    const dup = S.state.data.users.find(x => x.username.toLowerCase() === d.username.toLowerCase() && (!existing || x.id !== existing.id)); if (dup) throw new Error('اسم المستخدم مستخدم');
    const u = existing ? S.clone(existing) : { id: S.uid(), createdAt: S.nowISO(), salt: S.uid(), mustChange: true };
    Object.assign(u, { name: d.name, username: d.username, role: d.role, dept: d.dept || null, section: d.role === 'dept_manager' || d.role === 'admin' || d.role === 'dg' ? null : (d.section || null), active: d.active === 'on' });
    if (!existing) u.hash = await S.hashPassword('123456', u.salt);
    await S.state.store.put('users', u); await S.audit('user_save', 'users', u.id, { username: u.username, role: u.role });
  }
  S.screens.users = function (main) {
    if (!S.isAdmin()) { main.innerHTML = '<div class="card">هذه الشاشة لمدير النظام.</div>'; return; }
    const us = S.state.data.users.slice().sort((a, b) => (a.role + a.dept + a.section + a.username).localeCompare(b.role + b.dept + b.section + b.username));
    main.innerHTML = `<div class="card"><div class="row between"><h2>المستخدمون (${us.length})</h2><button class="btn primary" data-act="userNew">إضافة مستخدم</button></div><p class="small muted">الحسابات الأولية عامة بأسماء الأدوار؛ عدّل الاسم ليكون اسم الموظف الفعلي أو أضف حسابات جديدة. مدير الإدارة يرى أقسام إدارته كلها، ورئيس القسم ومسؤول الإدخال يريان قسمهما فقط.</p>
      <div class="tbl"><table><thead><tr><th>الاسم</th><th>اسم المستخدم</th><th>الدور</th><th>الإدارة</th><th>القسم</th><th>الحالة</th><th>آخر دخول</th><th></th></tr></thead><tbody>${us.map(u => `<tr><td>${esc(u.name)}</td><td><code>${esc(u.username)}</code></td><td>${esc(S.ROLES[u.role] || u.role)}</td><td>${u.dept ? esc(S.deptByCode[u.dept].short) : '—'}</td><td>${u.section ? esc(S.sectionByCode[u.section].short) : '—'}</td><td>${u.active ? badge('فعّال', 'b-ok') : badge('موقوف', 'b-bad')}${u.mustChange ? ' ' + badge('كلمة مرور أولية', 'b-warn') : ''}</td><td class="small">${S.fmtDateTime(u.lastLoginAt)}</td><td class="row wrap"><button class="btn small" data-act="userEdit" data-id="${u.id}">تعديل</button><button class="btn small" data-act="userReset" data-id="${u.id}">إعادة تعيين كلمة المرور</button></td></tr>`).join('')}</tbody></table></div></div>`;
  };
  S.actions.userNew = async () => { const d = await S.modal({ title: 'إضافة مستخدم', body: userForm(), okText: 'حفظ' }); if (!d) return; await saveUserFrom(d, null); toast('أُضيف المستخدم', 'ok'); S.render(); };
  S.actions.userEdit = async el => { const u = S.byId('users', el.dataset.id); const d = await S.modal({ title: 'تعديل مستخدم', body: userForm(u), okText: 'حفظ' }); if (!d) return; await saveUserFrom(d, u); toast('حُفظ', 'ok'); S.render(); };
  S.actions.userReset = async el => { const u = S.byId('users', el.dataset.id); if (!(await S.confirm(`إعادة تعيين كلمة مرور ${u.name} إلى 123456 مع إلزامه بتغييرها؟`))) return; await S.resetPassword(u); toast('أُعيد تعيين كلمة المرور', 'ok'); S.render(); };

  /* ---------- فهرس المؤشرات ---------- */
  S.screens.catalogue = function (main) {
    const admin = S.isAdmin();
    const rows = CAT.indicators.map(i => { const alias = S.aliasPair(i.code); return `<tr data-dept="${i.dept}" data-sec="${i.section}" data-src="${i.source}" data-basis="${i.basis}" data-text="${esc(i.name + ' ' + i.code + ' ' + i.system)}" class="${S.isActive(i.code) ? '' : 'inactive'}"><td><code>${i.code}</code></td><td><div>${esc(i.name)}</div><div class="small muted">${esc(i.system)}${i.calc ? ' · محسوب من ' + i.calc.of.length + ' مكونات' : ''}${alias ? ' · موحّد مع ' + esc(S.indByCode[S.canonical(i.code)].name) : ''}</div></td><td class="small">${esc(S.sectionByCode[i.section].short)}</td><td class="small">${esc(i.unit)}</td><td class="small">${esc(S.BASIS[i.basis].short)}</td><td class="small">${esc(S.SOURCES[i.source].label)}</td><td class="small">${i.cover.includes('gen') ? badge('غلاف عام', 'b-gold') : i.cover.includes('dept') ? badge('غلاف الإدارة', 'b-soft') : ''}</td><td>${admin ? `<label class="chk small"><input type="checkbox" data-change="toggleActive" data-code="${i.code}" ${S.isActive(i.code) ? 'checked' : ''}> فعّال</label>` : (S.isActive(i.code) ? badge('فعّال', 'b-ok') : badge('معطّل', 'b-muted'))}</td></tr>`; }).join('');
    main.innerHTML = `<div class="card"><h2>فهرس المؤشرات (${CAT.indicators.length})</h2><p class="small muted">مستخلص من تقارير الأرباع الأول والثاني والثالث 2026. المؤشر المعطّل لا يظهر في الإدخال ولا في التقرير. تصنيف المصدر وصفي في هذه المرحلة؛ كل الإدخال يدوي.</p><div class="toolbar"><div class="field"><span class="lbl">الإدارة</span><select data-change="catFilter" id="cf-dept">${opts([['', 'الكل']].concat(CAT.depts.map(d => [d.code, d.name])), '')}</select></div><div class="field"><span class="lbl">القسم</span><select data-change="catFilter" id="cf-sec">${opts([['', 'الكل']].concat(CAT.sections.map(s => [s.code, s.name])), '')}</select></div><div class="field"><span class="lbl">المصدر</span><select data-change="catFilter" id="cf-src">${opts([['', 'الكل']].concat(Object.entries(S.SOURCES).map(([k, v]) => [k, v.label])), '')}</select></div><div class="field"><span class="lbl">الأساس</span><select data-change="catFilter" id="cf-basis">${opts([['', 'الكل']].concat(Object.entries(S.BASIS).map(([k, v]) => [k, v.label])), '')}</select></div><div class="field wide"><span class="lbl">بحث</span><input id="cf-q" oninput="SI.filterCatalogue()"></div></div><div class="small muted" id="cf-count"></div></div>
      <div class="card"><div class="tbl"><table><thead><tr><th>الرمز</th><th>المؤشر</th><th>القسم</th><th>الوحدة</th><th>الأساس</th><th>المصدر</th><th>الغلاف</th><th>الحالة</th></tr></thead><tbody id="cat-body">${rows}</tbody></table></div></div>`;
    S.filterCatalogue();
  };
  S.changes.catFilter = () => S.filterCatalogue();
  S.filterCatalogue = () => { const dept = $('#cf-dept').value, sec = $('#cf-sec').value, src = $('#cf-src').value, basis = $('#cf-basis').value, q = $('#cf-q').value.trim(); let n = 0; $$('#cat-body tr').forEach(tr => { const ok = (!dept || tr.dataset.dept === dept) && (!sec || tr.dataset.sec === sec) && (!src || tr.dataset.src === src) && (!basis || tr.dataset.basis === basis) && (!q || tr.dataset.text.includes(q)); tr.hidden = !ok; if (ok) n++; }); $('#cf-count').textContent = `يعرض ${n} من ${CAT.indicators.length}`; };
  S.changes.toggleActive = async el => { S.state.settings.inactive = S.state.settings.inactive || {}; if (el.checked) delete S.state.settings.inactive[el.dataset.code]; else S.state.settings.inactive[el.dataset.code] = true; await S.saveSettings(); await S.audit('catalog_toggle', 'settings', el.dataset.code, { active: el.checked }); el.closest('tr').classList.toggle('inactive', !el.checked); };

  /* ---------- التوحيد ---------- */
  S.screens.unify = function (main) {
    const rep = S.currentReport(); const bi = rep ? S.baselineInfo(rep.id) : null; const admin = S.isAdmin();
    const side = code => { const i = S.indByCode[code]; const vals = rep ? `<div class="small num">${esc(periodLabel(bi.id))}: ${esc(valText(S.itemOf(bi.id, code), i))} · ${esc(periodLabel(rep.id))}: ${esc(valText(S.itemOf(rep.id, code), i))}</div>` : ''; return `<div class="side"><div><b>${esc(i.name)}</b></div><div class="small muted"><code>${i.code}</code> · ${esc(deptName(i.dept))} / ${esc(S.sectionByCode[i.section].short)} · ${esc(i.unit)} · ${esc(S.BASIS[i.basis].short)}</div>${vals}</div>`; };
    const confCls = c => c === 'مرتفع' ? 'hi' : c === 'متوسط' ? 'md' : 'lo';
    const decLabel = { unified: ['موحَّد', 'b-ok'], separate: ['منفصلان', 'b-muted'], pending: ['بانتظار القرار', 'b-warn'] };
    const cards = CAT.unify.map(p => { const dec = S.unifyDecision(p); const [dl, dc] = decLabel[dec] || decLabel.pending; return `<div class="card"><div class="row between"><div class="row wrap"><b>${p.id}</b> <span class="conf ${confCls(p.confidence)}">اشتباه ${esc(p.confidence)}</span> ${badge(dl, dc)}</div>${admin ? `<div class="row wrap"><button class="btn small ${dec === 'unified' ? 'primary' : ''}" data-act="unifyDecide" data-id="${p.id}" data-dec="unified">توحيد</button><button class="btn small ${dec === 'separate' ? 'primary' : ''}" data-act="unifyDecide" data-id="${p.id}" data-dec="separate">إبقاؤهما منفصلين</button><button class="btn small ${dec === 'pending' ? 'primary' : ''}" data-act="unifyDecide" data-id="${p.id}" data-dec="pending">تأجيل</button></div>` : ''}</div><div class="pair" style="margin-top:8px">${side(p.a)}<div class="mid">≟</div>${side(p.b)}</div><p class="small" style="margin:8px 0 2px"><b>لماذا:</b> ${esc(p.reason)}</p><p class="small" style="margin:0"><b>الاقتراح:</b> ${esc(p.suggest)}</p>${dec === 'unified' ? `<div class="note ok small">عند التوحيد يُدخل المؤشر مرة واحدة في <b>${esc(S.sectionByCode[S.indByCode[p.a].section].short)}</b> ويظهر للقراءة في <b>${esc(S.sectionByCode[S.indByCode[p.b].section].short)}</b> وفي التقرير باسمه هناك.</div>` : ''}</div>`; }).join('');
    main.innerHTML = `<div class="card"><h2>توحيد المؤشرات المتشابهة</h2><p>مؤشرات تظهر في قسمين باسمين مختلفين وأرجّح أنها الشيء نفسه، أو تتشابه أسماؤها ويختلف معناها. المرجعي (يميناً) هو الذي يبقى ويُدخل مرة واحدة، والآخر (يساراً) يصبح مرآة له. القرار لمدير النظام بعد التشاور مع القسمين، ويُسجَّل في سجل التدقيق.</p><div class="row wrap small"><span class="conf hi">اشتباه مرتفع: القيم متطابقة</span><span class="conf md">متوسط: تطابق جزئي</span><span class="conf lo">منخفض: تشابه اسم أو علاقة جزء بكل</span></div></div>${cards}`;
  };
  S.actions.unifyDecide = async el => { S.state.settings.unify = S.state.settings.unify || {}; S.state.settings.unify[el.dataset.id] = el.dataset.dec; await S.saveSettings(); await S.audit('unify', 'settings', el.dataset.id, { decision: el.dataset.dec }); toast('حُفظ القرار', 'ok'); S.render(); };

  /* ---------- التقرير ---------- */
  S.screens.report = function (main, period) {
    const reps = S.reportPeriods(); if (!reps.length) { main.innerHTML = noPeriods(); return; }
    const rep = reps.find(p => p.id === period) || S.currentReport(); period = rep.id;
    main.innerHTML = `<div class="print-bar"><div class="field"><span class="lbl">الفترة</span>${periodSelect(period, 'report')}</div><button class="btn primary" data-act="print">طباعة / حفظ PDF</button><span class="small muted">A4 عرضي: غلاف الإدارة العامة، ثم غلاف لكل إدارة، ثم صفحة لكل قسم. ${rep.status === 'frozen' ? 'نسخة مثبّتة.' : 'مسودة: التقرير غير مثبّت بعد.'}</span></div>${S.report.render(period)}`;
  };
  S.actions.print = () => window.print();

  /* ---------- البيانات (مدير النظام) ---------- */
  S.screens.data = function (main) {
    if (!S.isAdmin()) { main.innerHTML = '<div class="card">هذه الشاشة لمدير النظام.</div>'; return; }
    const d = S.state.data; const folder = window.SI_STORE.supportsFolder();
    main.innerHTML = `<div class="card"><h2>البيانات</h2><dl class="kv"><dt>مكان البيانات</dt><dd>${esc(S.state.store.describe())}</dd><dt>المستخدمون</dt><dd>${d.users.length}</dd><dt>الفترات</dt><dd>${d.periods.length} (${d.periods.filter(p => p.kind === 'report').length} تقارير)</dd><dt>سجلات القيم</dt><dd>${d.values.length} ملف قسم × فترة، ${d.values.reduce((n, r) => n + Object.keys(r.items || {}).length, 0)} قيمة</dd><dt>الإصدارات المثبّتة</dt><dd>${d.snapshots.length}</dd><dt>سجل التدقيق</dt><dd>${d.audit.length} حدث</dd></dl></div>
      <div class="card"><h3>نسخ احتياطي ونقل</h3><div class="row wrap"><button class="btn" data-act="exportJSON">تصدير كل البيانات (JSON)</button><label class="btn">استيراد ملف JSON <input type="file" accept="application/json,.json" data-change="importFile" hidden></label><button class="btn" data-act="seedReports">تعبئة أولية من تقارير 2026</button></div><p class="small muted" style="margin-top:8px">الاستيراد يدمج: السجل بالمعرّف نفسه يُستبدل وما سواه يبقى. يُنصح بتصدير نسخة قبل أي تثبيت.</p></div>
      <div class="card"><h3>مكان التخزين</h3><div class="row wrap">${S.state.store.mode === 'local' ? `<button class="btn" data-act="toFolder" ${folder ? '' : 'disabled'}>الانتقال إلى مجلد بيانات مشترك</button>` : `<button class="btn" data-act="toLocal">الانتقال إلى المتصفح على هذا الجهاز</button>`}<button class="btn" data-act="changeStore">شاشة اختيار المكان</button></div><p class="small muted" style="margin-top:8px">الانتقال لا ينقل البيانات تلقائياً: صدّر نسخة JSON ثم استوردها في المكان الجديد.</p></div>
      <div class="card"><h3>إعدادات</h3><label class="chk"><input type="checkbox" data-change="toggleSeedHelp" ${S.state.settings.showSeedHelp !== false ? 'checked' : ''}> إظهار قائمة حسابات التجربة في شاشة الدخول</label></div>
      <div class="card"><h3 class="bad-text">منطقة الخطر</h3><button class="btn danger" data-act="wipe">حذف كل البيانات في هذا المكان</button></div>`;
  };
  S.actions.exportJSON = async () => { const t = await S.state.store.exportAll(); const d = new Date(); S.download(`sijil-alinjaz-${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}.json`, t, 'application/json'); };
  S.changes.importFile = async el => { const f = el.files && el.files[0]; if (!f) return; const txt = await f.text(); el.value = ''; let parsed; try { parsed = JSON.parse(txt); } catch (e) { throw new Error('الملف ليس JSON صالحاً'); } if (!parsed || parsed.app !== 'sijil-alinjaz') { if (!(await S.confirm('الملف لا يحمل توقيع البرنامج. هل تريد محاولة استيراده على أي حال؟'))) return; } else if (!(await S.confirm(`استيراد ${f.name} ودمجه مع البيانات الحالية؟`, 'استيراد'))) return; await S.state.store.importAll(txt); S.state.data = await S.state.store.load(); S.state.settings = Object.assign({ unify: {}, inactive: {}, currentPeriod: null, showSeedHelp: true }, S.state.data.settings || {}); await S.audit('import', 'data', f.name); toast('تم الاستيراد', 'ok'); S.render(); };
  S.changes.toggleSeedHelp = async el => { S.state.settings.showSeedHelp = el.checked; await S.saveSettings(); };
  S.actions.toFolder = async () => { if (!(await S.confirm('سيُفتح منتقي المجلدات؛ اختر المجلد المشترك. البيانات الحالية في المتصفح تبقى ويمكن استيرادها من نسخة JSON.'))) return; await S.pickFolder(); };
  S.actions.toLocal = async () => { if (!(await S.confirm('الانتقال إلى التخزين في المتصفح على هذا الجهاز؟'))) return; await S.switchMode('local'); };
  S.actions.wipe = async () => { const d = await S.modal({ title: 'حذف كل البيانات', body: `<p class="bad-text">سيُحذف كل شيء في ${esc(S.state.store.describe())}: المستخدمون والفترات والقيم والإصدارات المثبّتة والسجل. لا يمكن التراجع.</p><form id="mf"><div class="field"><span class="lbl">اكتب كلمة <b>حذف</b> للتأكيد</span><input name="confirm" required></div></form>`, okText: 'حذف نهائي' }); if (!d || d.confirm !== 'حذف') { if (d) toast('لم تُكتب كلمة التأكيد', 'bad'); return; } await S.state.store.wipe(); try { sessionStorage.removeItem('si_user'); } catch (e) { } location.hash = ''; location.reload(); };

  /* ---------- سجل التدقيق ---------- */
  S.screens.audit = function (main) {
    if (!(S.isAdmin() || S.isDG())) { main.innerHTML = '<div class="card">هذه الشاشة لمدير النظام والمدير العام.</div>'; return; }
    const rows = S.state.data.audit.slice().sort((a, b) => (a.at < b.at ? 1 : -1)).slice(0, 400);
    main.innerHTML = `<div class="card"><h2>سجل التدقيق (آخر ${rows.length})</h2><div class="tbl"><table><thead><tr><th>الوقت</th><th>المستخدم</th><th>الإجراء</th><th>الكيان</th><th>التفاصيل</th></tr></thead><tbody>${rows.map(a => `<tr><td class="small">${S.fmtDateTime(a.at)}</td><td>${esc(a.actorName || '')}</td><td>${esc(ACTION_LABELS[a.action] || a.action)}</td><td class="small"><code>${esc(a.entityId || '')}</code></td><td class="small muted" style="direction:ltr;text-align:left">${esc(a.details ? JSON.stringify(a.details).slice(0, 160) : '')}</td></tr>`).join('')}</tbody></table></div></div>`;
  };
})();
