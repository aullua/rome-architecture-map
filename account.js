/* global RomeCheckins */
(function (root) {
  "use strict";

  class API {
    constructor(fetcher = root.fetch.bind(root)) { this.fetcher = fetcher; this.csrf = ''; }
    async request(path, method = 'GET', body) {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 15000);
      try {
        const response = await this.fetcher(`api/${path}`, {
          method, credentials: 'same-origin', signal: controller.signal,
          headers: { 'Content-Type': 'application/json', 'X-Rome-Client': '1', 'X-CSRF-Token': this.csrf },
          ...(body === undefined ? {} : { body: JSON.stringify(body) }),
        });
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || 'serverError');
        if (data.csrf) this.csrf = data.csrf;
        return data;
      } catch (error) {
        if (error instanceof TypeError || error.name === 'AbortError' || error instanceof SyntaxError) throw new Error('network');
        throw error;
      } finally { clearTimeout(timer); }
    }
  }

  function memoryStorage(initial) {
    let text = initial || null;
    return { getItem: () => text, setItem: (_, value) => { text = value; } };
  }

  class Store extends RomeCheckins.Store {
    constructor(api, buildingIds, snapshot) {
      super(memoryStorage(JSON.stringify(snapshot.state)), buildingIds);
      if (this.loadError) throw new Error('serverError');
      this.api = api;
      this.revision = snapshot.revision;
      this.busy = false;
      this.remote = true;
    }
    async commit(records, wishlist = this.wishlist) {
      if (this.busy) throw new Error('busy');
      this.busy = true;
      try {
        const state = { version: 2, records: [...records.values()], wishlist: [...wishlist].filter(id => !records.has(id)) };
        const result = await this.api.request('state', 'PUT', { revision: this.revision, state });
        this.records = new Map(result.state.records.map(record => [record.buildingId, { ...record }]));
        this.wishlist = new Set(result.state.wishlist);
        this.revision = result.revision;
      } finally { this.busy = false; }
    }
    async importJSON(text) {
      const draft = new RomeCheckins.Store(memoryStorage(this.exportJSON()), this.knownIds);
      const result = draft.importJSON(text);
      await this.commit(draft.records, draft.wishlist);
      return result;
    }
  }

  root.RomeAccount = { API, Store };
  if (typeof module !== 'undefined' && module.exports) module.exports = { API, Store };
})(globalThis);
