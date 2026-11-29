/* طبقة التخزين — سجل الإنجاز
   LocalStore : localStorage في المتصفح على هذا الجهاز.
   FolderStore: ملفات JSON داخل مجلد البيانات (data/) عبر File System Access API — مناسب لمجلد مشترك؛
                كل قسم يكتب ملف قيمه وحده فلا تتعارض الأقسام. */
window.SI_STORE = (function () {
  const COLLS = ['users', 'periods', 'values', 'snapshots'];
  const empty = () => ({ users: [], periods: [], values: [], snapshots: [], settings: null, audit: [] });
  const upsert = (arr, rec) => { const i = arr.findIndex(r => r.id === rec.id); if (i >= 0) arr[i] = rec; else arr.push(rec); };

  function idb() { return new Promise((res, rej) => { const r = indexedDB.open('si_store', 1); r.onupgradeneeded = () => r.result.createObjectStore('kv'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); }); }
  async function idbGet(k) { try { const db = await idb(); return await new Promise((res, rej) => { const t = db.transaction('kv', 'readonly').objectStore('kv').get(k); t.onsuccess = () => res(t.result); t.onerror = () => rej(t.error); }); } catch (e) { return undefined; } }
  async function idbSet(k, v) { try { const db = await idb(); await new Promise((res, rej) => { const t = db.transaction('kv', 'readwrite').objectStore('kv').put(v, k); t.onsuccess = () => res(); t.onerror = () => rej(t.error); }); } catch (e) { } }
  async function idbDel(k) { try { const db = await idb(); await new Promise((res, rej) => { const t = db.transaction('kv', 'readwrite').objectStore('kv').delete(k); t.onsuccess = () => res(); t.onerror = () => rej(t.error); }); } catch (e) { } }

  class LocalStore {
    constructor() { this.mode = 'local'; this.key = 'si_db_v1'; this.data = empty(); }
    async init() { try { const raw = localStorage.getItem(this.key); if (raw) this.data = Object.assign(empty(), JSON.parse(raw)); } catch (e) { console.warn(e); } return this; }
    async load() { return this.data; }
    persist() {
      try { localStorage.setItem(this.key, JSON.stringify(this.data)); }
      catch (e) { const err = new Error(/quota/i.test((e && (e.name + ' ' + e.message)) || '') ? 'امتلأت مساحة المتصفح المخصصة للبرنامج فلم يُحفظ التعديل. صدّر نسخة احتياطية أو استخدم مجلد البيانات المشترك.' : 'تعذر الحفظ في المتصفح: ' + (e && e.message)); err.storage = true; throw err; }
    }
    guarded(change, undo) { change(); try { this.persist(); } catch (e) { undo(); throw e; } }
    async put(coll, rec) { const arr = this.data[coll], i = arr.findIndex(r => r.id === rec.id), old = arr[i]; this.guarded(() => upsert(arr, rec), () => { if (i >= 0) arr[i] = old; else arr.splice(arr.indexOf(rec), 1); }); }
    async remove(coll, id) { const before = this.data[coll]; this.guarded(() => { this.data[coll] = before.filter(r => r.id !== id); }, () => { this.data[coll] = before; }); }
    async putSettings(s) { const old = this.data.settings; this.guarded(() => { this.data.settings = s; }, () => { this.data.settings = old; }); }
    async appendAudit(rec) { const a = this.data.audit; const trimmed = a.length >= 5000 ? a.slice(0, a.length - 4999) : []; this.guarded(() => { a.push(rec); if (trimmed.length) a.splice(0, trimmed.length); }, () => { a.pop(); if (trimmed.length) a.unshift(...trimmed); }); }
    async exportAll() { return JSON.stringify(Object.assign({}, this.data, { exportedAt: new Date().toISOString(), app: 'sijil-alinjaz', schema: 1 })); }
    /* الاستيراد دمج: السجل بالمعرّف نفسه يُستبدل، وما سواه يبقى */
    async importAll(json) {
      const d = JSON.parse(json); const snap = {}; for (const c of COLLS) snap[c] = this.data[c].slice(); const oldSettings = this.data.settings, oldAudit = this.data.audit.length;
      this.guarded(() => {
        for (const c of COLLS) for (const r of (Array.isArray(d[c]) ? d[c] : [])) if (r && r.id) upsert(this.data[c], r);
        if (d.settings) this.data.settings = Object.assign({}, this.data.settings || {}, d.settings);
        if (Array.isArray(d.audit)) { const have = new Set(this.data.audit.map(a => a.id)); for (const a of d.audit) if (a && a.id && !have.has(a.id)) this.data.audit.push(a); }
      }, () => { for (const c of COLLS) this.data[c].splice(0, Infinity, ...snap[c]); this.data.settings = oldSettings; this.data.audit.length = oldAudit; });
    }
    async wipe() { this.data = empty(); try { localStorage.removeItem(this.key); } catch (e) { } }
    describe() { return 'المتصفح على هذا الجهاز (بيانات غير مشتركة)'; }
  }

  class FolderStore {
    constructor(handle) { this.mode = 'folder'; this.root = handle; this.data = empty(); this.conflicts = 0; }
    async dir(name, create = true) { if (!this.dataDir) this.dataDir = await this.root.getDirectoryHandle('data', { create: true }); return name ? await this.dataDir.getDirectoryHandle(name, { create }) : this.dataDir; }
    async init() { await this.dir(); for (const c of COLLS) await this.dir(c); await this.dir('audit'); return this; }
    async readJSON(dirH, name) { const fh = await dirH.getFileHandle(name); const f = await fh.getFile(); const t = await f.text(); return t ? JSON.parse(t) : null; }
    async writeJSON(dirH, name, obj) { const fh = await dirH.getFileHandle(name, { create: true }); const w = await fh.createWritable(); await w.write(JSON.stringify(obj, null, 1)); await w.close(); }
    async load() {
      const data = empty(); this.conflicts = 0;
      for (const c of COLLS) {
        const d = await this.dir(c);
        for await (const [name, h] of d.entries()) {
          if (h.kind !== 'file' || !name.endsWith('.json')) continue;
          if (/conflicted copy|نسخة متعارضة|conflict/i.test(name)) { this.conflicts++; continue; }
          try { const rec = await this.readJSON(d, name); if (rec && rec.id) data[c].push(rec); } catch (e) { console.warn('ملف غير صالح', c, name, e); }
        }
      }
      try { data.settings = await this.readJSON(await this.dir(), 'settings.json'); } catch (e) { data.settings = null; }
      const ad = await this.dir('audit');
      for await (const [name, h] of ad.entries()) { if (h.kind !== 'file' || !name.endsWith('.json')) continue; try { const arr = await this.readJSON(ad, name); if (Array.isArray(arr)) data.audit.push(...arr); } catch (e) { } }
      data.audit.sort((a, b) => (a.at < b.at ? -1 : 1));
      this.data = data; return data;
    }
    fileName(id) { return String(id).replace(/[\\/:*?"<>|]/g, '_') + '.json'; }
    async put(coll, rec) { await this.writeJSON(await this.dir(coll), this.fileName(rec.id), rec); upsert(this.data[coll], rec); }
    async remove(coll, id) { try { await (await this.dir(coll)).removeEntry(this.fileName(id)); } catch (e) { } this.data[coll] = this.data[coll].filter(r => r.id !== id); }
    async putSettings(s) { await this.writeJSON(await this.dir(), 'settings.json', s); this.data.settings = s; }
    async appendAudit(rec) { const name = `${rec.at.slice(0, 7)}__${rec.actorName || 'system'}.json`.replace(/[\\/:*?"<>|]/g, '_'); const ad = await this.dir('audit'); let arr = []; try { arr = (await this.readJSON(ad, name)) || []; } catch (e) { } arr.push(rec); await this.writeJSON(ad, name, arr); this.data.audit.push(rec); }
    async exportAll() { return JSON.stringify(Object.assign({}, this.data, { exportedAt: new Date().toISOString(), app: 'sijil-alinjaz', schema: 1 })); }
    async importAll(json) { const d = JSON.parse(json); for (const c of COLLS) for (const r of (d[c] || [])) if (r && r.id) await this.put(c, r); if (d.settings) await this.putSettings(Object.assign({}, this.data.settings || {}, d.settings)); }
    async wipe() { for (const c of COLLS) { const d = await this.dir(c); for await (const [name, h] of d.entries()) if (h.kind === 'file') await d.removeEntry(name); } try { await (await this.dir()).removeEntry('settings.json'); } catch (e) { } this.data = empty(); }
    describe() { return 'مجلد البيانات المشترك: ' + this.root.name + '\\data'; }
  }

  return { LocalStore, FolderStore, idbGet, idbSet, idbDel, supportsFolder: () => typeof window.showDirectoryPicker === 'function' };
})();
