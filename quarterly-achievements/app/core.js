/* سجل الإنجاز — النواة: الحالة، الأدوات، الدخول والصلاحيات، منطق الفترات والقيم والاعتماد والتثبيت */
window.SI = (function () {
  const CAT = window.SI_CATALOGUE;
  const state = { store: null, data: null, settings: null, user: null, pendingHandle: null };
  const screens = {}, actions = {}, changes = {}, forms = {};

  /* ---------- أدوات عامة ---------- */
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const uid = () => (crypto.randomUUID ? crypto.randomUUID() : 'id' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10));
  const nowISO = () => new Date().toISOString();
  const clone = o => JSON.parse(JSON.stringify(o));
  const pad2 = n => String(n).padStart(2, '0');
  const fmtDateTime = iso => { if (!iso) return ''; const d = new Date(iso); if (isNaN(d)) return iso; return `${pad2(d.getDate())}/${pad2(d.getMonth() + 1)}/${d.getFullYear()} ${pad2(d.getHours())}:${pad2(d.getMinutes())}`; };
  const fmtNum = (v, maxD) => { if (v == null || v === '' || isNaN(Number(v))) return '—'; const n = Number(v); const d = maxD == null ? (Number.isInteger(n) ? 0 : 3) : maxD; return n.toLocaleString('en-US', { maximumFractionDigits: d }); };
  function fmtCompact(v, unit) {
    if (v == null || v === '' || isNaN(Number(v))) return { v: '—', u: unit || '' };
    const n = Number(v);
    if (unit === 'ر.ق' && Math.abs(n) >= 1e9) return { v: (n / 1e9).toLocaleString('en-US', { maximumFractionDigits: 3 }), u: 'مليار ر.ق' };
    if (unit === 'ر.ق' && Math.abs(n) >= 1e6) return { v: (n / 1e6).toLocaleString('en-US', { maximumFractionDigits: 2 }), u: 'مليون ر.ق' };
    return { v: fmtNum(n), u: unit || '' };
  }
  /* يقبل الأرقام العربية والفواصل */
  function parseNum(s) { if (s == null) return null; let t = String(s).trim(); if (!t) return null; t = t.replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/٫/g, '.').replace(/[,٬\s]/g, ''); if (!/^-?\d*\.?\d+$/.test(t) && !/^-?\d+\.?\d*$/.test(t)) return NaN; return Number(t); }
  const QN = ['', 'الأول', 'الثاني', 'الثالث', 'الرابع'];
  const parsePeriod = id => { const m = /^(\d{4})Q([1-4])$/.exec(id || ''); return m ? { year: +m[1], quarter: +m[2] } : null; };
  const periodId = (y, q) => `${y}Q${q}`;
  const periodLabel = id => { const p = parsePeriod(id); return p ? `الربع ${QN[p.quarter]} ${p.year}` : (id || ''); };
  const baselineIdOf = id => { const p = parsePeriod(id); return p ? periodId(p.year - 1, p.quarter) : null; };
  const quarterEnd = id => { const p = parsePeriod(id); if (!p) return ''; return ['', '31/03', '30/06', '30/09', '31/12'][p.quarter] + '/' + p.year; };

  /* ---------- SHA-256 (WebCrypto مع بديل JavaScript) ---------- */
  const K256 = [0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5, 0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174, 0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da, 0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967, 0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85, 0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070, 0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3, 0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2];
  function sha256js(str) {
    const bytes = new TextEncoder().encode(str); const l = bytes.length; const padLen = ((l + 9 + 63) >> 6) << 6;
    const msg = new Uint8Array(padLen); msg.set(bytes); msg[l] = 0x80; const dv = new DataView(msg.buffer);
    dv.setUint32(padLen - 4, (l * 8) >>> 0); dv.setUint32(padLen - 8, Math.floor((l * 8) / 0x100000000));
    let H = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
    const W = new Uint32Array(64); const rotr = (x, n) => (x >>> n) | (x << (32 - n));
    for (let i = 0; i < padLen; i += 64) {
      for (let t = 0; t < 16; t++) W[t] = dv.getUint32(i + t * 4);
      for (let t = 16; t < 64; t++) { const s0 = rotr(W[t - 15], 7) ^ rotr(W[t - 15], 18) ^ (W[t - 15] >>> 3); const s1 = rotr(W[t - 2], 17) ^ rotr(W[t - 2], 19) ^ (W[t - 2] >>> 10); W[t] = (W[t - 16] + s0 + W[t - 7] + s1) >>> 0; }
      let [a, b, c, d, e, f, g, h] = H;
      for (let t = 0; t < 64; t++) { const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25); const ch = (e & f) ^ (~e & g); const t1 = (h + S1 + ch + K256[t] + W[t]) >>> 0; const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22); const mj = (a & b) ^ (a & c) ^ (b & c); const t2 = (S0 + mj) >>> 0; h = g; g = f; f = e; e = (d + t1) >>> 0; d = c; c = b; b = a; a = (t1 + t2) >>> 0; }
      const r = [a, b, c, d, e, f, g, h]; H = H.map((v, i) => (v + r[i]) >>> 0);
    }
    return H.map(v => v.toString(16).padStart(8, '0')).join('');
  }
  async function sha256(str) { if (crypto.subtle) { try { const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(str)); return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join(''); } catch (e) { } } return sha256js(str); }
  const hashPassword = (pw, salt) => sha256(salt + ':' + pw);

  /* ---------- الفهرس ---------- */
  const deptByCode = Object.fromEntries(CAT.depts.map(d => [d.code, d]));
  const sectionByCode = Object.fromEntries(CAT.sections.map(s => [s.code, s]));
  const indByCode = Object.fromEntries(CAT.indicators.map(i => [i.code, i]));
  const ownerOf = sec => (sectionByCode[sec] && sectionByCode[sec].owner) || sec;
  const ownerSections = () => CAT.sections.filter(s => s.owner === s.code);
  const sectionsOwnedBy = owner => CAT.sections.filter(s => s.owner === owner);
  const indicatorsOf = (dept, sec) => CAT.indicators.filter(i => i.dept === dept && i.section === sec);
  const ownedIndicators = (dept, owner) => CAT.indicators.filter(i => i.dept === dept && ownerOf(i.section) === owner);
  const ROLES = { admin: 'مدير النظام', dg: 'المدير العام', dept_manager: 'مدير إدارة', section_head: 'رئيس قسم', officer: 'مسؤول الإدخال في القسم' };
  const KIND = { amount: 'مبلغ', count: 'عدد', percent: 'نسبة', text: 'نص', status: 'حالة', list: 'سجل تفصيلي', budgetline: 'بند موازنة' };
  const isNumericKind = k => k === 'amount' || k === 'count' || k === 'percent';
  const BASIS = CAT.basis, SOURCES = CAT.sources;
  const roleLabel = u => { let s = ROLES[u.role] || u.role; if (u.dept && deptByCode[u.dept]) s += ' — ' + deptByCode[u.dept].short; if (u.section && sectionByCode[u.section]) s += ' / ' + sectionByCode[u.section].short; return s; };

  /* ---------- الإعدادات ---------- */
  const defaultSettings = () => ({ unify: {}, inactive: {}, currentPeriod: null, showSeedHelp: true });
  async function saveSettings() { await state.store.putSettings(clone(state.settings)); }
  const unifyDecision = p => (state.settings.unify && state.settings.unify[p.id]) || p.default || 'pending';
  const aliasPair = code => CAT.unify.find(p => p.b === code && unifyDecision(p) === 'unified') || null;
  const canonical = code => { const p = aliasPair(code); return p ? canonical(p.a) : code; };
  const isActive = code => !(state.settings.inactive && state.settings.inactive[code]);

  /* ---------- البيانات ---------- */
  const byId = (coll, id) => state.data[coll].find(r => r.id === id) || null;
  async function audit(action, entity, entityId, details) { try { await state.store.appendAudit({ id: uid(), at: nowISO(), actorId: state.user ? state.user.id : null, actorName: state.user ? state.user.name : 'system', action, entity, entityId, details: details || null }); } catch (e) { console.warn(e); } }

  /* القيم */
  const valId = (period, dept, owner) => `${period}__${dept}-${owner}`;
  const valRec = (period, dept, owner) => state.data.values.find(r => r.id === valId(period, dept, owner)) || null;
  function itemOf(period, code) { const c = canonical(code); const ind = indByCode[c]; if (!ind || !period) return null; const r = valRec(period, ind.dept, ownerOf(ind.section)); return (r && r.items && r.items[c]) || null; }
  function numOf(period, code) { const it = itemOf(period, code); if (!it || (it.state && it.state !== 'value')) return null; if (it.v == null || it.v === '') return null; const n = Number(it.v); return isFinite(n) ? n : null; }
  function filled(it, ind) { if (!it) return false; if (it.state === 'na' || it.state === 'np') return true; if (ind.kind === 'text' || ind.kind === 'status') return !!(it.v != null && String(it.v).trim()); if (ind.kind === 'budgetline') return it.v != null && it.v !== '' && it.v2 != null && it.v2 !== ''; return it.v != null && it.v !== '' && !isNaN(Number(it.v)); }
  async function setItem(period, code, patch, opts) {
    const ind = indByCode[code]; if (!ind) throw new Error('مؤشر غير معروف'); const owner = ownerOf(ind.section);
    let r = valRec(period, ind.dept, owner); const fresh = !r;
    r = fresh ? { id: valId(period, ind.dept, owner), period, dept: ind.dept, section: owner, items: {}, createdAt: nowISO() } : clone(r);
    const prev = r.items[code] || {}; const next = Object.assign({ state: 'value' }, prev, patch, { by: state.user.id, byName: state.user.name, at: nowISO() }); if ('v' in patch || 'v2' in patch || 'state' in patch) next.seeded = false;
    r.items[code] = next; r.updatedAt = nowISO(); r.updatedBy = state.user.id;
    await state.store.put('values', r);
    if (!(opts && opts.silent)) await audit('value', 'values', `${period}:${code}`, { before: { v: prev.v, v2: prev.v2, state: prev.state }, after: { v: next.v, v2: next.v2, state: next.state } });
    /* أي تعديل بعد تعليم الاكتمال يلغي العلامة */
    const rep = reportForPeriod(period); if (rep) { const a = secStatus(rep.id, ind.dept, owner); if (a.complete) await setApproval(rep.id, ind.dept, owner, 'complete', null); }
    return next;
  }
  async function setItemsBulk(period, entries, noteFn) {
    const groups = {};
    for (const [code, item] of entries) { const ind = indByCode[code]; if (!ind) continue; const owner = ownerOf(ind.section); const k = valId(period, ind.dept, owner); (groups[k] = groups[k] || { dept: ind.dept, owner, items: [] }).items.push([code, item]); }
    let n = 0;
    for (const k of Object.keys(groups)) { const g = groups[k]; let r = valRec(period, g.dept, g.owner); r = r ? clone(r) : { id: k, period, dept: g.dept, section: g.owner, items: {}, createdAt: nowISO() }; for (const [code, item] of g.items) { if (r.items[code] && filled(r.items[code], indByCode[code])) continue; r.items[code] = Object.assign({ state: 'value' }, item, { by: state.user.id, byName: state.user.name, at: nowISO() }); n++; } r.updatedAt = nowISO(); r.updatedBy = state.user.id; await state.store.put('values', r); }
    return n;
  }
  const valuesOf = period => { const o = {}; for (const r of state.data.values) if (r.period === period) o[r.id] = r.items; return o; };

  /* الفترات */
  const periodRec = id => byId('periods', id);
  const isFrozen = id => { const p = periodRec(id); return !!(p && p.status === 'frozen'); };
  const reportPeriods = () => state.data.periods.filter(p => p.kind === 'report').sort((a, b) => (a.id < b.id ? 1 : -1));
  const reportForPeriod = id => { const p = periodRec(id); if (!p) return null; if (p.kind === 'report') return p; return periodRec(p.ofReport) || reportPeriods().find(r => r.baselineId === id) || null; };
  function currentReport() { const reps = reportPeriods(); if (!reps.length) return null; return reps.find(p => p.id === state.settings.currentPeriod) || reps.find(p => p.status === 'open') || reps[0]; }
  /* الأساس قابل للإدخال فقط إن كان فترة أساس يدوية غير مثبّتة؛ أما إن كان تقريراً سابقاً فيُقرأ منه (آلي) */
  function baselineInfo(reportId) { const rep = periodRec(reportId); const b = rep ? rep.baselineId : baselineIdOf(reportId); const br = periodRec(b); if (!br) return { id: b, mode: 'manual', editable: true, label: 'أساس يُدخل يدوياً' }; if (br.kind === 'report') return { id: b, mode: 'auto', editable: false, label: br.status === 'frozen' ? 'آلي من تقرير مثبّت' : 'من تقرير ' + periodLabel(b) + ' (لم يُثبَّت بعد)', frozen: br.status === 'frozen' }; return { id: b, mode: br.status === 'frozen' ? 'frozen' : 'manual', editable: br.status !== 'frozen', label: br.status === 'frozen' ? 'أساس مثبّت' : 'أساس يُدخل يدوياً' }; }
  const baselineEditable = reportId => baselineInfo(reportId).editable;
  async function openPeriod(year, quarter) {
    const id = periodId(year, quarter); if (periodRec(id) && periodRec(id).kind === 'report') throw new Error('هذه الفترة مفتوحة مسبقاً');
    const b = baselineIdOf(id); const existing = periodRec(id);
    const rec = Object.assign({}, existing || {}, { id, kind: 'report', year: +year, quarter: +quarter, status: 'open', baselineId: b, approvals: {}, createdAt: nowISO(), createdBy: state.user.id });
    await state.store.put('periods', rec);
    if (!periodRec(b)) await state.store.put('periods', { id: b, kind: 'baseline', year: +year - 1, quarter: +quarter, status: 'baseline', ofReport: id, createdAt: nowISO() });
    state.settings.currentPeriod = id; await saveSettings(); await audit('period_open', 'periods', id); return rec;
  }

  /* الاعتماد */
  const secKey = (dept, owner) => dept + '-' + owner;
  function secStatus(reportId, dept, owner) { const p = periodRec(reportId); return (p && p.approvals && p.approvals[secKey(dept, owner)]) || {}; }
  async function setApproval(reportId, dept, owner, field, value) { const p = clone(periodRec(reportId)); p.approvals = p.approvals || {}; const k = secKey(dept, owner); p.approvals[k] = Object.assign({}, p.approvals[k]); if (value) p.approvals[k][field] = value; else delete p.approvals[k][field]; await state.store.put('periods', p); }
  function completeness(reportId, dept, owner) {
    const inds = ownedIndicators(dept, owner).filter(i => isActive(i.code) && canonical(i.code) === i.code);
    const bi = baselineInfo(reportId); const missing = [];
    for (const i of inds) { if (!filled(itemOf(reportId, i.code), i)) missing.push({ code: i.code, period: reportId }); if (bi.editable && !filled(itemOf(bi.id, i.code), i)) missing.push({ code: i.code, period: bi.id }); }
    const total = inds.length * (bi.editable ? 2 : 1); return { total, missing, done: total - missing.length };
  }
  const stamp = () => ({ by: state.user.id, name: state.user.name, at: nowISO() });
  function sectionStage(reportId, dept, owner) { const a = secStatus(reportId, dept, owner); if (a.manager) return { key: 'manager', label: 'معتمد من مدير الإدارة', cls: 'b-ok' }; if (a.head) return { key: 'head', label: 'معتمد من رئيس القسم', cls: 'b-ok' }; if (a.complete) return { key: 'complete', label: 'مكتمل الإدخال', cls: 'b-soft' }; if (a.returned) return { key: 'returned', label: 'مُرجَع للتعديل', cls: 'b-bad' }; return { key: 'draft', label: 'قيد الإدخال', cls: 'b-warn' }; }
  async function markComplete(reportId, dept, owner) { const c = completeness(reportId, dept, owner); if (c.missing.length) { const e = new Error(`بقي ${c.missing.length} حقلاً دون قيمة أو حالة`); e.missing = c.missing; throw e; } await setApproval(reportId, dept, owner, 'complete', stamp()); await setApproval(reportId, dept, owner, 'returned', null); await audit('complete', 'periods', reportId, { section: secKey(dept, owner) }); }
  async function unmarkComplete(reportId, dept, owner) { await setApproval(reportId, dept, owner, 'complete', null); }
  async function approveSection(reportId, dept, owner) { const a = secStatus(reportId, dept, owner); if (!a.complete) { const c = completeness(reportId, dept, owner); if (c.missing.length) throw new Error('لا يمكن الاعتماد قبل اكتمال الإدخال'); await setApproval(reportId, dept, owner, 'complete', stamp()); } await setApproval(reportId, dept, owner, 'head', stamp()); await setApproval(reportId, dept, owner, 'returned', null); await audit('approve_section', 'periods', reportId, { section: secKey(dept, owner) }); }
  async function unapproveSection(reportId, dept, owner) { const a = secStatus(reportId, dept, owner); if (a.manager) throw new Error('اعتمدته الإدارة؛ اطلب إرجاعه من مدير الإدارة'); await setApproval(reportId, dept, owner, 'head', null); await audit('unapprove_section', 'periods', reportId, { section: secKey(dept, owner) }); }
  async function approveDept(reportId, dept) { const secs = ownerSections().filter(s => s.dept === dept); let n = 0; for (const s of secs) { const a = secStatus(reportId, dept, s.code); if (a.head && !a.manager) { await setApproval(reportId, dept, s.code, 'manager', stamp()); n++; } } if (!n) throw new Error('لا يوجد قسم معتمد من رئيسه بانتظار اعتماد الإدارة'); await audit('approve_dept', 'periods', reportId, { dept, sections: n }); return n; }
  async function returnSection(reportId, dept, owner, reason) { if (!reason) throw new Error('سبب الإرجاع مطلوب'); for (const f of ['manager', 'head', 'complete']) await setApproval(reportId, dept, owner, f, null); await setApproval(reportId, dept, owner, 'returned', Object.assign(stamp(), { reason })); await audit('return_section', 'periods', reportId, { section: secKey(dept, owner), reason }); }
  function readiness(reportId) { const pending = ownerSections().filter(s => !secStatus(reportId, s.dept, s.code).manager); return { pending, ok: pending.length === 0 }; }
  async function freezeReport(reportId, reason) {
    const p = periodRec(reportId); if (!p || p.kind !== 'report') throw new Error('الفترة غير موجودة'); if (p.status === 'frozen') throw new Error('التقرير مثبّت مسبقاً');
    const ready = readiness(reportId); if (!ready.ok && !reason) { const e = new Error('لم تكتمل اعتمادات الإدارات؛ التثبيت مع سبب موثق فقط'); e.pending = ready.pending; throw e; }
    const b = p.baselineId; const at = nowISO();
    const payload = { period: reportId, baseline: b, values: { [reportId]: valuesOf(reportId), [b]: valuesOf(b) }, approvals: p.approvals || {}, frozenBy: state.user.name, at, reason: reason || null };
    const hash = await sha256(JSON.stringify(payload)); const version = state.data.snapshots.filter(s => s.period === reportId).length + 1;
    const snap = { id: `${reportId}__v${version}`, period: reportId, version, baselineId: b, hash, at, by: state.user.id, byName: state.user.name, reason: reason || null, data: payload };
    await state.store.put('snapshots', snap);
    const np = clone(p); Object.assign(np, { status: 'frozen', frozenAt: at, frozenBy: state.user.id, frozenByName: state.user.name, frozenHash: hash, frozenVersion: version, frozenReason: reason || null }); await state.store.put('periods', np);
    const br = periodRec(b); if (br && br.kind === 'baseline' && br.status !== 'frozen') { const nb = clone(br); nb.status = 'frozen'; nb.frozenWith = reportId; nb.frozenAt = at; await state.store.put('periods', nb); }
    await audit('freeze', 'periods', reportId, { hash, version, reason: reason || null }); return snap;
  }
  async function unfreezeReport(reportId, reason) {
    const p = periodRec(reportId); if (!p || p.status !== 'frozen') throw new Error('التقرير غير مثبّت'); if (!reason) throw new Error('سبب إلغاء التثبيت مطلوب');
    const np = clone(p); Object.assign(np, { status: 'open', unfrozenAt: nowISO(), unfrozenBy: state.user.name, unfreezeReason: reason }); await state.store.put('periods', np);
    const br = periodRec(p.baselineId); if (br && br.kind === 'baseline' && br.frozenWith === reportId) { const nb = clone(br); nb.status = 'baseline'; delete nb.frozenWith; await state.store.put('periods', nb); }
    await audit('unfreeze', 'periods', reportId, { reason });
  }

  /* الحساب المساعد والمقارنة */
  function calcValue(period, code) {
    const ind = indByCode[code]; const c = ind && ind.calc; if (!c) return null;
    const vals = c.of.map(k => numOf(period, k)); const missing = c.of.filter((k, i) => vals[i] == null); const scale = c.scale || 1;
    if (c.op === 'sum') { if (vals.every(v => v == null)) return null; return { v: vals.reduce((a, v) => a + (v || 0), 0) * scale, missing }; }
    if (c.op === 'ratio') { if (vals[0] == null || !vals[1]) return null; return { v: vals[0] / vals[1] * scale, missing }; }
    if (c.op === 'diff') { if (vals[0] == null || vals[1] == null) return null; return { v: (vals[0] - vals[1]) * scale, missing }; }
    if (c.op === 'complement') { if (vals[0] == null) return null; return { v: 100 - vals[0], missing }; }
    return null;
  }
  function delta(b, p, ind) { if (b == null || p == null || isNaN(b) || isNaN(p)) return null; const abs = p - b; const pct = b !== 0 ? (abs / Math.abs(b)) * 100 : null; let tone = 'neutral'; if (ind.direction !== 'neutral' && abs !== 0) tone = ((abs > 0) === (ind.direction === 'up')) ? 'good' : 'bad'; return { abs, pct, tone }; }

  /* ---------- الصلاحيات ---------- */
  const u = () => state.user;
  const isAdmin = () => !!u() && u().role === 'admin';
  const isDG = () => !!u() && u().role === 'dg';
  const isManagerOf = dept => !!u() && u().role === 'dept_manager' && u().dept === dept;
  const isHeadOf = (dept, owner) => !!u() && u().role === 'section_head' && u().dept === dept && u().section === owner;
  const isOfficerOf = (dept, owner) => !!u() && u().role === 'officer' && u().dept === dept && u().section === owner;
  const canView = (dept, owner) => isAdmin() || isDG() || isManagerOf(dept) || isHeadOf(dept, owner) || isOfficerOf(dept, owner);
  const canFreeze = () => isAdmin() || isDG();
  function canEdit(reportId, dept, owner) { const p = periodRec(reportId); if (!p || p.status !== 'open') return false; if (!(isHeadOf(dept, owner) || isOfficerOf(dept, owner))) return false; return !secStatus(reportId, dept, owner).head; }
  const visibleSections = () => ownerSections().filter(s => canView(s.dept, s.code));
  const visibleDepts = () => CAT.depts.filter(d => visibleSections().some(s => s.dept === d.code));

  /* ---------- المستخدمون والدخول ---------- */
  function defaultSeedUsers() {
    const out = [{ username: 'admin', name: 'مدير النظام', role: 'admin' }, { username: 'dg', name: 'المدير العام', role: 'dg' }];
    for (const d of CAT.depts) {
      const dl = d.code.toLowerCase(); out.push({ username: dl + '.manager', name: 'مدير ' + d.name, role: 'dept_manager', dept: d.code });
      for (const s of ownerSections().filter(s => s.dept === d.code)) { const sl = s.code.toLowerCase(); out.push({ username: `${dl}.${sl}.head`, name: 'رئيس ' + s.name, role: 'section_head', dept: d.code, section: s.code }); out.push({ username: `${dl}.${sl}.officer`, name: 'مسؤول الإدخال — ' + s.short, role: 'officer', dept: d.code, section: s.code }); }
    }
    return out;
  }
  async function seedIfEmpty() {
    if (state.data.users.length) return;
    const seed = window.SI_SEED_USERS || defaultSeedUsers();
    for (const s of seed) { const usr = { id: uid(), username: s.username, name: s.name, role: s.role || 'officer', dept: s.dept || null, section: s.section || null, active: true, mustChange: true, salt: uid(), createdAt: nowISO() }; usr.hash = await hashPassword(s.password || '123456', usr.salt); await state.store.put('users', usr); }
  }
  async function login(username, password) {
    const name = String(username || '').trim().toLowerCase(); const usr = state.data.users.find(x => x.username.toLowerCase() === name && x.active);
    if (!usr) throw new Error('اسم المستخدم غير موجود أو الحساب موقوف');
    if ((await hashPassword(password, usr.salt)) !== usr.hash && (await hashPassword(String(password).trim(), usr.salt)) !== usr.hash) throw new Error('كلمة المرور غير صحيحة');
    state.user = usr; try { sessionStorage.setItem('si_user', usr.id); } catch (e) { } const nu = clone(usr); nu.lastLoginAt = nowISO(); await state.store.put('users', nu); state.user = nu; await audit('login', 'users', usr.id);
  }
  async function logout() { if (state.user) await audit('logout', 'users', state.user.id); state.user = null; try { sessionStorage.removeItem('si_user'); } catch (e) { } navigate('#/login'); }
  async function setPassword(usr, pw) { if (!pw || pw.length < 6) throw new Error('كلمة المرور 6 أحرف على الأقل'); const nu = clone(usr); nu.salt = uid(); nu.hash = await hashPassword(pw, nu.salt); nu.mustChange = false; await state.store.put('users', nu); if (state.user && state.user.id === nu.id) state.user = nu; await audit('password_change', 'users', nu.id); }
  async function resetPassword(usr) { const nu = clone(usr); nu.salt = uid(); nu.hash = await hashPassword('123456', nu.salt); nu.mustChange = true; await state.store.put('users', nu); await audit('password_reset', 'users', nu.id); }

  /* ---------- تعبئة أولية من تقارير 2026 ---------- */
  async function seedFromReports() {
    const reps = [['2026Q1', 2026, 1], ['2026Q2', 2026, 2], ['2026Q3', 2026, 3]];
    for (const [id, y, q] of reps) { if (!periodRec(id) || periodRec(id).kind !== 'report') { if (periodRec(id)) await state.store.remove('periods', id); const rec = { id, kind: 'report', year: y, quarter: q, status: 'open', baselineId: baselineIdOf(id), approvals: {}, createdAt: nowISO(), createdBy: state.user.id }; await state.store.put('periods', rec); const b = baselineIdOf(id); if (!periodRec(b)) await state.store.put('periods', { id: b, kind: 'baseline', year: y - 1, quarter: q, status: 'baseline', ofReport: id, createdAt: nowISO() }); } }
    const labels = { '2026Q1': 'تقرير الربع الأول 2026', '2026Q2': 'تقرير الربع الثاني 2026 (الإصدار 5)', '2026Q3': 'تقرير الربع الثالث 2026 (الإصدار 17)', '2025Q3': 'تقرير الربع الثالث 2026 (الإصدار 17) — عمود 2025' };
    let total = 0;
    for (const key of Object.keys(labels)) {
      const entries = [];
      for (const ind of CAT.indicators) {
        const v = ind.seed && ind.seed[key]; if (v === undefined) continue;
        const item = { ref: labels[key], seeded: true };
        if (v && typeof v === 'object') { item.v = v.spent; item.v2 = v.approved; item.state = 'value'; }
        else if (v === 'غير متاح') { item.state = 'na'; item.v = null; }
        else { item.v = v; item.state = 'value'; }
        entries.push([ind.code, item]);
      }
      total += await setItemsBulk(key, entries);
    }
    if (!state.settings.currentPeriod) { state.settings.currentPeriod = '2026Q3'; await saveSettings(); }
    await audit('seed_reports', 'values', 'all', { count: total }); return total;
  }

  /* ---------- الواجهة العامة: شل، تنقل، نوافذ ---------- */
  const navigate = h => { if (location.hash === h) render(); else location.hash = h; };
  function navTabs() {
    const t = [['#/home', 'الرئيسية'], ['#/entry', 'الإدخال'], ['#/compare', 'المقارنة'], ['#/approvals', 'الاعتماد'], ['#/report', 'التقرير'], ['#/catalogue', 'المؤشرات'], ['#/unify', 'التوحيد']];
    if (isAdmin()) t.push(['#/periods', 'الفترات'], ['#/users', 'المستخدمون'], ['#/data', 'البيانات']);
    if (isAdmin() || isDG()) t.push(['#/audit', 'السجل']);
    const cur = '#/' + (location.hash.split('/')[1] || 'home');
    return t.map(([h, l]) => `<a href="${h}" ${cur === h ? 'aria-current="page"' : ''}>${l}</a>`).join('');
  }
  function shell() {
    const usr = state.user;
    return `<header class="top"><div class="brand"><img src="${window.LOGO_AWQAF}" alt="الأوقاف"><div class="app-title"><h1>سجل الإنجاز</h1><p>تقارير الإنجازات الربعية — الإدارة العامة للأوقاف</p></div></div><div class="userbar"><span class="who"><b>${esc(usr.name)}</b> · ${esc(roleLabel(usr))}</span><a class="btn small" href="#/password">كلمة المرور</a><button class="btn small" data-act="logout">خروج</button></div></header><nav class="tabs">${navTabs()}</nav><main id="main" class="wide"></main><footer class="foot"><span>${esc(state.store.describe())}</span><span>سجل الإنجاز — مسودة 0.1</span></footer>`;
  }
  function render() {
    if (!state.store || !state.data) return;
    const h = location.hash || '#/home';
    if (!state.user) return screens.login();
    if (state.user.mustChange && h !== '#/password') return navigate('#/password');
    const parts = h.replace(/^#\//, '').split('/'); const name = parts.shift() || 'home';
    const fn = screens[name] || screens.home;
    const app = $('#app'); app.innerHTML = shell(); const main = $('#main');
    try { fn(main, ...parts.map(decodeURIComponent)); } catch (e) { console.error(e); main.innerHTML = `<div class="card err">تعذر عرض الشاشة: ${esc(e.message || e)}</div>`; }
    window.scrollTo(0, 0);
  }
  function modal(opts) {
    return new Promise(resolve => {
      const m = $('#modal'); m.hidden = false;
      m.innerHTML = `<div class="modal-box ${opts.wide ? 'wide' : ''}" role="dialog" aria-modal="true"><div class="modal-head"><h3>${esc(opts.title || '')}</h3><button class="icon-btn" data-m="cancel" aria-label="إغلاق">✕</button></div><div class="modal-body">${opts.body || ''}</div><div class="modal-foot">${opts.hideOk ? '' : `<button class="btn primary" data-m="ok">${esc(opts.okText || 'موافق')}</button>`}${opts.hideCancel ? '' : `<button class="btn" data-m="cancel">${esc(opts.cancelText || 'إلغاء')}</button>`}</div></div>`;
      const close = v => { m.hidden = true; m.innerHTML = ''; m.onclick = null; resolve(v); };
      m.onclick = ev => { const b = ev.target.closest('[data-m]'); if (!b) { if (ev.target === m) close(null); return; } if (b.dataset.m === 'ok') { const f = m.querySelector('form'); if (f && !f.reportValidity()) return; close(f ? formData(f) : true); } else close(null); };
      const first = m.querySelector('input:not([type=hidden]),select,textarea'); if (first) setTimeout(() => first.focus(), 30);
    });
  }
  const confirm = (text, okText) => modal({ title: 'تأكيد', body: `<p>${esc(text)}</p>`, okText: okText || 'نعم' }).then(v => !!v);
  const formData = f => { const o = {}; new FormData(f).forEach((v, k) => { o[k] = typeof v === 'string' ? v.trim() : v; }); return o; };
  function toast(msg, kind) { const box = $('#toast'); if (!box) return; const t = document.createElement('div'); t.className = 'toast ' + (kind || ''); t.textContent = msg; box.appendChild(t); requestAnimationFrame(() => t.classList.add('show')); setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 300); }, kind === 'bad' ? 5000 : 2600); }
  const badge = (text, cls) => `<span class="badge ${cls || 'b-muted'}">${esc(text)}</span>`;
  const opts = (arr, sel) => arr.map(([v, l]) => `<option value="${esc(v)}" ${String(v) === String(sel) ? 'selected' : ''}>${esc(l)}</option>`).join('');
  function download(name, text, type) { const bom = /csv/.test(type || '') ? "\ufeff" : ''; const blob = new Blob([bom + text], { type: type || 'text/plain;charset=utf-8' }); const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500); }
  const csvCell = v => { const s = String(v == null ? '' : v); return /[",\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };

  /* ---------- التشغيل واختيار مكان البيانات ---------- */
  function wireEvents() {
    if (wireEvents.done) return; wireEvents.done = true;
    document.addEventListener('click', ev => { const el = ev.target.closest('[data-act]'); if (!el) return; const fn = actions[el.dataset.act]; if (!fn) return; ev.preventDefault(); Promise.resolve(fn(el, ev)).catch(err => { console.warn(err); toast(err.message || String(err), 'bad'); }); });
    document.addEventListener('change', ev => { const el = ev.target.closest('[data-change]'); if (!el) return; const fn = changes[el.dataset.change]; if (!fn) return; Promise.resolve(fn(el, ev)).catch(err => { console.warn(err); toast(err.message || String(err), 'bad'); }); });
    document.addEventListener('submit', ev => { const f = ev.target.closest('form[data-form]'); if (!f) return; ev.preventDefault(); const fn = forms[f.dataset.form]; if (!fn) return; Promise.resolve(fn(f, ev)).catch(err => { console.warn(err); const box = f.querySelector('.form-err'); if (box) { box.textContent = err.message || String(err); box.hidden = false; } else toast(err.message || String(err), 'bad'); }); });
    window.addEventListener('hashchange', render);
  }
  function renderSetup(resume) {
    const app = $('#app'); const folder = window.SI_STORE.supportsFolder();
    app.innerHTML = `<div class="setup"><div class="setup-card"><div class="logos"><img src="${window.LOGO_AWQAF}" alt="الأوقاف"><img src="${window.LOGO_MOE}" alt="الوزارة"></div><h1>سجل الإنجاز</h1><p class="muted">برنامج إدارة ملف الإنجازات الربعية — مسودة تعمل دون اتصال</p>
      ${resume ? `<div class="note ok">يوجد مجلد بيانات محفوظ من جلسة سابقة. <button class="btn primary" data-act="resumeFolder">فتح مجلد البيانات</button></div>` : ''}
      <div class="choices">
        <div class="choice"><h3>هذا الجهاز</h3><p class="muted small">تُحفظ البيانات في المتصفح على هذا الجهاز فقط. مناسب للتجربة ولمستخدم واحد. يمكن تصدير نسخة JSON في أي وقت.</p><button class="btn primary" data-act="useLocal">ابدأ على هذا الجهاز</button></div>
        <div class="choice ${folder ? '' : 'disabled'}"><h3>مجلد بيانات مشترك</h3><p class="muted small">اختر مجلداً على الشبكة أو دروب بوكس؛ يكتب كل قسم ملفه داخل <code>data/</code> ويقرأ الجميع الكل. ${folder ? '' : 'يتطلب متصفح كروم أو إيدج.'}</p><button class="btn" data-act="pickFolder" ${folder ? '' : 'disabled'}>اختيار المجلد</button></div>
      </div></div></div>`;
  }
  async function afterStore() {
    state.data = await state.store.load(); await seedIfEmpty();
    state.settings = Object.assign(defaultSettings(), state.data.settings || {});
    let id = null; try { id = sessionStorage.getItem('si_user'); } catch (e) { } if (id) { const usr = byId('users', id); if (usr && usr.active) state.user = usr; }
    if (state.store.conflicts) toast(`تنبيه: ${state.store.conflicts} ملف متعارض في مجلد البيانات تم تجاهله`, 'warn');
    render();
  }
  async function useLocal() { state.store = await new window.SI_STORE.LocalStore().init(); try { localStorage.setItem('si_mode', 'local'); } catch (e) { } await afterStore(); }
  async function pickFolder() { const h = await window.showDirectoryPicker({ mode: 'readwrite' }); await window.SI_STORE.idbSet('dir', h); try { localStorage.setItem('si_mode', 'folder'); } catch (e) { } state.store = await new window.SI_STORE.FolderStore(h).init(); await afterStore(); }
  async function resumeFolder() { const h = state.pendingHandle; const perm = await h.requestPermission({ mode: 'readwrite' }); if (perm !== 'granted') throw new Error('لم يُسمح بالوصول إلى المجلد'); state.store = await new window.SI_STORE.FolderStore(h).init(); await afterStore(); }
  async function switchMode(mode) { if (state.user) await audit('switch_store', 'settings', mode); state.user = null; try { sessionStorage.removeItem('si_user'); } catch (e) { } state.store = null; state.data = null; if (mode === 'local') { await useLocal(); } else { try { localStorage.removeItem('si_mode'); } catch (e) { } await window.SI_STORE.idbDel('dir'); location.hash = ''; renderSetup(); } }
  async function boot() {
    wireEvents();
    let mode = null; try { mode = localStorage.getItem('si_mode'); } catch (e) { }
    if (mode === 'folder' && window.SI_STORE.supportsFolder()) { const h = await window.SI_STORE.idbGet('dir'); if (h) { state.pendingHandle = h; return renderSetup(true); } }
    if (mode === 'local') return useLocal();
    renderSetup(false);
  }
  actions.useLocal = () => useLocal();
  actions.pickFolder = () => pickFolder();
  actions.resumeFolder = () => resumeFolder();
  actions.logout = () => logout();

  return {
    CAT, state, screens, actions, changes, forms, $, $$, esc, uid, nowISO, clone, fmtDateTime, fmtNum, fmtCompact, parseNum, periodLabel, parsePeriod, periodId, baselineIdOf, quarterEnd, QN,
    sha256, sha256js, hashPassword, deptByCode, sectionByCode, indByCode, ownerOf, ownerSections, sectionsOwnedBy, indicatorsOf, ownedIndicators, ROLES, KIND, isNumericKind, BASIS, SOURCES, roleLabel,
    saveSettings, unifyDecision, aliasPair, canonical, isActive, byId, audit, valRec, itemOf, numOf, filled, setItem, setItemsBulk, valuesOf,
    periodRec, isFrozen, reportPeriods, reportForPeriod, currentReport, baselineInfo, baselineEditable, openPeriod,
    secStatus, setApproval, completeness, sectionStage, markComplete, unmarkComplete, approveSection, unapproveSection, approveDept, returnSection, readiness, freezeReport, unfreezeReport,
    calcValue, delta, isAdmin, isDG, isManagerOf, isHeadOf, isOfficerOf, canView, canFreeze, canEdit, visibleSections, visibleDepts,
    defaultSeedUsers, login, logout, setPassword, resetPassword, seedFromReports,
    navigate, render, modal, confirm, formData, toast, badge, opts, download, csvCell, boot, useLocal, pickFolder, switchMode,
  };
})();
