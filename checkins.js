/* Shared by the static website and the Node regression checks. */
(function (root) {
  "use strict";

  // Keep the original key so existing visits migrate without being lost.
  const STORAGE_KEY = "rome-architecture-map.checkins.v1";
  const MAX_NOTE_LENGTH = 1000;

  function today() {
    const date = new Date();
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
  }

  function validDate(value) {
    if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value) || value.startsWith("0000")) return false;
    const date = new Date(`${value}T12:00:00Z`);
    return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value && value <= today();
  }

  function invalid() {
    return new Error("invalid");
  }

  function decode(text, knownIds) {
    let data;
    try { data = JSON.parse(text); } catch { throw invalid(); }
    if (!data || ![1, 2].includes(data.version) || !Array.isArray(data.records) || data.records.length > 10000) throw invalid();
    if (data.version === 2 && (!Array.isArray(data.wishlist) || data.wishlist.length > 10000)) throw invalid();
    const records = new Map();
    const seen = new Set();
    let skipped = 0;
    for (const record of data.records) {
      if (!record || typeof record.buildingId !== "string" || !record.buildingId ||
          seen.has(record.buildingId) || !validDate(record.date) ||
          typeof record.note !== "string" || record.note.length > MAX_NOTE_LENGTH) throw invalid();
      seen.add(record.buildingId);
      if (!knownIds.has(record.buildingId)) { skipped++; continue; }
      records.set(record.buildingId, { buildingId: record.buildingId, date: record.date, note: record.note });
    }
    const wishlist = new Set();
    const wishIds = new Set();
    for (const id of data.version === 2 ? data.wishlist : []) {
      if (typeof id !== "string" || !id || wishIds.has(id)) throw invalid();
      wishIds.add(id);
      if (!knownIds.has(id)) { skipped++; continue; }
      // A visit takes priority over a plan to visit the same building.
      if (!records.has(id)) wishlist.add(id);
    }
    return { records, wishlist, skipped };
  }

  class Store {
    constructor(storage, buildingIds) {
      this.storage = storage;
      this.knownIds = new Set(buildingIds);
      this.records = new Map();
      this.wishlist = new Set();
      this.loadError = null;
      try {
        if (!storage) throw new Error("storage");
        const saved = storage.getItem(STORAGE_KEY);
        if (saved !== null) {
          const decoded = decode(saved, this.knownIds);
          this.records = decoded.records;
          this.wishlist = decoded.wishlist;
        }
      } catch (error) {
        // Preserve unreadable saved data rather than silently overwriting it.
        this.loadError = error.message === "invalid" ? "corrupt" : "storage";
      }
    }

    get(id) {
      const record = this.records.get(id);
      return record ? { ...record } : null;
    }

    has(id) { return this.records.has(id); }
    get size() { return this.records.size; }
    wants(id) { return this.wishlist.has(id); }
    get wantSize() { return this.wishlist.size; }

    commit(records, wishlist = this.wishlist) {
      if (this.loadError) throw new Error(this.loadError);
      const nextWishlist = new Set([...wishlist].filter((id) => !records.has(id)));
      try {
        this.storage.setItem(STORAGE_KEY, JSON.stringify({ version: 2, records: [...records.values()], wishlist: [...nextWishlist] }));
      } catch { throw new Error("storage"); }
      // Only update the UI's state after persistent storage succeeds.
      this.records = records;
      this.wishlist = nextWishlist;
    }

    save(id, date, note = "") {
      if (!this.knownIds.has(id) || !validDate(date) || typeof note !== "string" || note.length > MAX_NOTE_LENGTH) throw invalid();
      const records = new Map(this.records);
      records.set(id, { buildingId: id, date, note: note.trim() });
      return this.commit(records);
    }

    remove(id) {
      const records = new Map(this.records);
      records.delete(id);
      return this.commit(records);
    }

    setWanted(id, wanted) {
      if (!this.knownIds.has(id) || typeof wanted !== "boolean" || (wanted && this.has(id))) throw invalid();
      const wishlist = new Set(this.wishlist);
      if (wanted) wishlist.add(id);
      else wishlist.delete(id);
      return this.commit(new Map(this.records), wishlist);
    }

    exportJSON() {
      return JSON.stringify({ version: 2, exportedAt: new Date().toISOString(), records: [...this.records.values()], wishlist: [...this.wishlist] }, null, 2);
    }

    importJSON(text) {
      const { records: incoming, wishlist: incomingWishlist, skipped } = decode(text, this.knownIds);
      const records = new Map(this.records);
      const wishlist = new Set(this.wishlist);
      let added = 0;
      let kept = 0;
      incoming.forEach((record, id) => {
        if (records.has(id)) { kept++; return; }
        records.set(id, record);
        added++;
      });
      let wishlistAdded = 0;
      let wishlistKept = 0;
      incomingWishlist.forEach((id) => {
        if (records.has(id)) return;
        if (wishlist.has(id)) { wishlistKept++; return; }
        wishlist.add(id);
        wishlistAdded++;
      });
      this.commit(records, wishlist);
      return { added, kept, skipped, wishlistAdded, wishlistKept };
    }
  }

  const api = { Store, STORAGE_KEY, MAX_NOTE_LENGTH, today, validDate };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.RomeCheckins = api;
})(globalThis);
