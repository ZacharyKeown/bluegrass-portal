(function () {
  const NAV_ITEMS = [
    { href: 'index.html', label: 'Hub', id: 'hub' },
    { href: 'v1-az-directory.html', label: 'V1: A–Z Directory', id: 'v1' },
    { href: 'v2-data-table.html', label: 'V2: Sortable Table', id: 'v2' },
    { href: 'v3-card-grid.html', label: 'V3: Card Grid', id: 'v3' },
    { href: 'v4-faceted-explorer.html', label: 'V4: Faceted Explorer', id: 'v4' },
    { href: 'detail-standard.html', label: 'Detail 1: Standard', id: 'd1' },
    { href: 'detail-interactive.html', label: 'Detail 2: Interactive TOC', id: 'd2' },
    { href: 'automation-blueprint.html', label: 'Automation & Pods Plan', id: 'bp' },
  ];

  window.escapeHtml = function (str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  };

  window.showToast = function (msg) {
    let el = document.getElementById('proto-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'proto-toast';
      el.className = 'toast';
      el.setAttribute('role', 'status');
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(window.__toastTimer);
    window.__toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
  };

  window.copyText = function (text, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => window.showToast((label || 'Copied') + ' to clipboard'),
        () => fallbackCopy(text, label)
      );
    } else {
      fallbackCopy(text, label);
    }
  };

  function fallbackCopy(text, label) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); window.showToast((label || 'Copied') + ' to clipboard'); }
    catch { window.showToast('Copy failed — please select manually'); }
    ta.remove();
  }

  window.buildCitation = function (rec, style) {
    const creator = rec.creator || rec.title.split(',')[0] || 'Unknown creator';
    const title = rec.display_title || rec.title;
    const call = rec.call_number && rec.call_number !== 'Not parsed' ? rec.call_number : '[Call number]';
    const url = rec.url || 'https://filsonhistorical.org/';
    if (style === 'apa') {
      return `${creator}. ${title} (${call}). The Filson Historical Society, Louisville, KY. ${url}`;
    }
    if (style === 'mla') {
      return `${title}. ${call}, The Filson Historical Society, Louisville, KY. Accessed ${new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}.`;
    }
    // Chicago (default for archival collections)
    return `${title}, ${call}, The Filson Historical Society, Louisville, Kentucky.`;
  };

  window.renderChrome = function (activeId, subtitle) {
    const top = document.getElementById('proto-header');
    if (top) {
      const links = NAV_ITEMS.map(item => {
        const cls = item.id === activeId ? ' class="active"' : '';
        return `<a href="${item.href}"${cls}>${escapeHtml(item.label)}</a>`;
      }).join('');
      top.innerHTML = `
        <div class="proto-bar" aria-label="Prototype switcher">
          <div class="proto-bar-inner">
            <span class="proto-bar-label">Prototypes</span>
            <nav class="proto-nav">${links}</nav>
          </div>
        </div>
        <header class="site-header">
          <div class="site-header-inner">
            <a class="brand-mark" href="index.html">
              <span class="brand-crest" aria-hidden="true">FH</span>
              <span>
                <span class="brand-title" style="display:block;">The Filson Historical Society</span>
                <span class="brand-sub" style="display:block;">${escapeHtml(subtitle || 'Finding Aids Redesign & Pods Prototypes')}</span>
              </span>
            </a>
            <span class="header-meta">Design Prototype &bull; Real Sample Data (Dec 2026)</span>
          </div>
        </header>
      `;
    }

    const foot = document.getElementById('proto-footer');
    if (foot) {
      foot.innerHTML = `
        <footer class="site-footer">
          <div class="site-footer-inner">
            <span>Internal design prototype for team review &mdash; using publicly listed data from <a href="https://filsonhistorical.org/view-all-finding-aids/" target="_blank" rel="noopener">filsonhistorical.org/view-all-finding-aids/</a>.</span>
            <span><a href="index.html">Prototype Hub</a> &middot; <a href="automation-blueprint.html">Automation &amp; Pods Plan</a></span>
          </div>
        </footer>
      `;
    }
  };

  window.getSampleById = function (id) {
    const samples = (window.FILSON_DATA && window.FILSON_DATA.samples) || [];
    if (!id) return samples[1] || samples[0]; // Default to Abell, Irvin Papers (rich + PDF!)
    return samples.find(s => s.id === id) || samples[0];
  };

  window.formatBadge = function (fmt) {
    return `<span class="badge badge-format">${escapeHtml(fmt || 'Collection')}</span>`;
  };

  window.pdfOrHtmlBadge = function (rec) {
    if (rec.has_pdf) {
      return rec.pdf_button_style === 'inline_link'
        ? `<span class="badge badge-pdf" title="PDF linked inline on current site">PDF (inline)</span>`
        : `<span class="badge badge-pdf">PDF</span>`;
    }
    return `<span class="badge badge-html">Web</span>`;
  };

  window.renderSampleSwitcher = function (currentId, onSelectHref) {
    const samples = (window.FILSON_DATA && window.FILSON_DATA.samples) || [];
    const opts = samples.map(s => {
      const sel = s.id === currentId ? ' selected' : '';
      const short = s.title.length > 72 ? s.title.slice(0, 69) + '…' : s.title;
      return `<option value="${s.id}"${sel}>${escapeHtml(short)} (${escapeHtml(s.call_number)})</option>`;
    }).join('');
    return `
      <div class="toolbar-panel" style="margin-bottom:18px; padding:12px 16px;">
        <div class="toolbar-row" style="justify-content:space-between;">
          <label for="sample-picker" style="font-weight:700; font-size:13.5px; color:var(--filson-purple);">
            Preview Collection (20 real parsed records):
          </label>
          <select id="sample-picker" class="select-ctrl" style="flex:1 1 360px; max-width:680px;"
            onchange="location.href='${onSelectHref}?id=' + encodeURIComponent(this.value)">
            ${opts}
          </select>
        </div>
      </div>
    `;
  };
})();
