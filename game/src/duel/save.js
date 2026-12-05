// B2 save: one localStorage record (the spec allows localStorage for B2; T15 section G's IndexedDB
// 3-layer save comes later). Written on every health/sip change (T15 r42), at camp, on yield, and
// in the very frame health reaches 0 (T15 r43).
export class DuelSave {
  constructor(key) { this.key = key; this.writes = 0; this.lastReason = ''; }

  load() {
    try {
      const raw = localStorage.getItem(this.key);
      if (!raw) return null;
      const d = JSON.parse(raw);
      return d && d.v === 1 ? d : null;
    } catch { return null; }
  }

  write(data, reason) {
    try {
      localStorage.setItem(this.key, JSON.stringify({ v: 1, ...data, reason, at: Date.now() }));
      this.writes++;
      this.lastReason = reason;
      return true;
    } catch { return false; }  // private mode / quota: play on without saving
  }

  clear() { try { localStorage.removeItem(this.key); } catch { /* ignore */ } }
}
