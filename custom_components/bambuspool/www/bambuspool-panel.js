(() => {
  const _panelVer = (() => {
    try {
      const v = new URL(import.meta.url).searchParams.get('v') || '1.0.0';
      return `${v}-${Date.now()}`;
    } catch {
      return String(Date.now());
    }
  })();
  const MODULES = [
    `/bambuspool_static/drying-chart.js?v=${encodeURIComponent(_panelVer)}`,
    `/bambuspool_static/stl-viewer.js?v=${encodeURIComponent(_panelVer)}`,
    `/bambuspool_static/bambu-flow-builder.js?v=${encodeURIComponent(_panelVer)}`,
    `/bambuspool_static/spool-detail-popup.js?v=${encodeURIComponent(_panelVer)}`,
    `/bambuspool_static/spoolman-library-card.js?v=${encodeURIComponent(_panelVer)}`,
    `/bambuspool_static/spoolman-tabs-card.js?v=${encodeURIComponent(_panelVer)}`,
  ];

  const loadScript = (src) =>
    new Promise((resolve) => {
      if (document.querySelector(`script[src="${src}"]`)) {
        resolve();
        return;
      }
      const s = document.createElement('script');
      s.type = 'module';
      s.src = src;
      s.onload = () => resolve();
      s.onerror = () => resolve();
      document.head.appendChild(s);
    });

  class BambuSpoolPanel extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: 'open' });
      this._built = false;
      this._card = null;
    }

    set hass(hass) {
      this._hass = hass;
      if (this._card) this._card.hass = hass;
      const mb = this.shadowRoot?.querySelector('ha-menu-button');
      if (mb) mb.hass = hass;
    }

    set narrow(val) {
      this._narrow = val;
      const mb = this.shadowRoot?.querySelector('ha-menu-button');
      if (mb) mb.narrow = val;
    }

    connectedCallback() {
      if (!this._built) {
        this._built = true;
        this._init();
      }
    }

    async _init() {
      this.shadowRoot.innerHTML = `
        <style>
          :host {
            display: block;
            min-height: 100vh;
            background: var(--primary-background-color, #f1f5f9);
            color: var(--primary-text-color, #0f172a);
          }
          .topbar {
            display: flex;
            align-items: center;
            gap: 10px;
            padding: 8px 16px 0;
          }
          .wrap {
            padding: 12px 18px 24px;
            max-width: 1480px;
            margin: 0 auto;
            box-sizing: border-box;
          }
          @media (max-width: 768px) {
            .wrap {
              padding: 8px 8px 20px;
            }
          }
        </style>
        <div class="topbar">
          <ha-menu-button></ha-menu-button>
        </div>
        <div class="wrap" id="mount"></div>
      `;

      const mb = this.shadowRoot.querySelector('ha-menu-button');
      if (mb && this._hass) {
        mb.hass = this._hass;
        mb.narrow = Boolean(this._narrow);
      }

      for (const m of MODULES) {
        await loadScript(m);
      }

      const mount = this.shadowRoot.getElementById('mount');
      const card = document.createElement('spoolman-tabs-card');
      card.setConfig({
        filaments_cards: [{ type: 'custom:spoolman-library-card' }],
      });
      if (this._hass) card.hass = this._hass;
      this._card = card;
      mount.appendChild(card);
    }
  }

  if (!customElements.get('bambuspool-panel')) {
    customElements.define('bambuspool-panel', BambuSpoolPanel);
  }
})();
