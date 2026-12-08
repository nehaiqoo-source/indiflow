/*
 * SIE adapter for IndiFlow.
 *
 * Keep credentials out of this static bundle. A backend can expose a short-lived
 * token and set window.INDIFLOW_SIE_CONFIG before app.js loads.
 */
(function () {
  class SIEClient {
    constructor(config = {}) {
      this.baseUrl = (config.baseUrl || 'https://api.superlinked.com').replace(/\/$/, '');
      this.apiKey = config.apiKey || '';
      this.proxyUrl = (config.proxyUrl || '').replace(/\/$/, '');
      this.scoreModel = config.scoreModel || 'BAAI/bge-reranker-v2-m3';
      this.extractModel = config.extractModel || 'fastino/GLiNER2.5-Decide';
    }

    get enabled() { return Boolean(this.proxyUrl || (this.baseUrl && this.apiKey)); }

    async request(path, body) {
      if (!this.enabled) return null;
      const response = await fetch(`${this.proxyUrl || this.baseUrl}${path}`, {
        method: 'POST',
        headers: { 'content-type': 'application/json', ...(this.apiKey ? { authorization: `Bearer ${this.apiKey}` } : {}) },
        body: JSON.stringify(body)
      });
      if (!response.ok) throw new Error(`SIE request failed (${response.status})`);
      return response.json();
    }

    score(query, items) {
      return this.request(`/v1/score/${encodeURIComponent(this.scoreModel)}`, { query: { text: query }, items: items.map(item => ({ id: item.id, text: item.text })) });
    }

    extract(text, instruction = 'Extract invoice number, customer, amount and due date from this document.') {
      return this.request(`/v1/extract/${encodeURIComponent(this.extractModel)}`, { text, instruction });
    }
  }

  window.IndiFlowSIE = new SIEClient(window.INDIFLOW_SIE_CONFIG || {});
})();
