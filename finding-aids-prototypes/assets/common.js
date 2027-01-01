(function () {
  const NAV_ITEMS = [
    { href: 'index.html', label: 'Hub', id: 'hub' },
    { href: 'v1-az-directory.html', label: 'V1: A–Z Directory', id: 'v1' },
    { href: 'v2-data-table.html', label: 'V2: Sortable Table', id: 'v2' },
    { href: 'v3-card-grid.html', label: 'V3: Card Grid', id: 'v3' },
    { href: 'v4-faceted-explorer.html', label: 'V4: Faceted Explorer', id: 'v4' },
    { href: 'detail-standard.html', label: 'Detail 1: Standard', id: 'd1' },
    { href: 'detail-interactive.html', label: 'Detail 2: Interactive TOC', id: 'd2' },
    { href: 'wp-admin-pods-demo.html', label: 'WP Admin: Add New', id: 'wp' },
    { href: 'automation-blueprint.html', label: 'Automation & Pods Plan', id: 'bp' },
  ];

  const FILSON_NAV = [
    { label: 'About Us', href: 'https://filsonhistorical.org/about-us/' },
    { label: 'Collections', href: 'https://filsonhistorical.org/collections/', current: true },
    { label: 'Events', href: 'https://filsonhistorical.org/events/upcoming-events/' },
    { label: 'Publications', href: 'https://filsonhistorical.org/publications/' },
    { label: 'Visit', href: 'https://filsonhistorical.org/visit/' },
    { label: 'Get Involved', href: 'https://filsonhistorical.org/membership/' },
    { label: 'Donate', href: 'https://filsonhistorical.org/donate/' },
  ];

  const SOCIAL_SVGS = `
    <ul class="filson-socials" aria-label="The Filson Historical Society social links">
      <li><a href="https://www.facebook.com/pages/The-Filson-Historical-Society/110479296400" target="_blank" rel="noopener" aria-label="Facebook">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z"/></svg>
      </a></li>
      <li><a href="https://www.instagram.com/filsonhistorical/" target="_blank" rel="noopener" aria-label="Instagram">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.2c3.2 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zm0 10.162a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/></svg>
      </a></li>
      <li><a href="https://www.youtube.com/user/FilsonHistoricalKY" target="_blank" rel="noopener" aria-label="YouTube">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
      </a></li>
    </ul>
  `;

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
    return `${title}, ${call}, The Filson Historical Society, Louisville, Kentucky.`;
  };

  window.renderChrome = function (activeId) {
    const top = document.getElementById('proto-header');
    if (top) {
      const protoLinks = NAV_ITEMS.map(item => {
        const cls = item.id === activeId ? ' class="active"' : '';
        return `<a href="${item.href}"${cls}>${escapeHtml(item.label)}</a>`;
      }).join('');

      const liveLinks = FILSON_NAV.map(item => {
        const cls = item.current ? ' class="nav-current"' : '';
        return `<li><a href="${item.href}" target="_blank" rel="noopener"${cls}>${escapeHtml(item.label)}</a></li>`;
      }).join('');

      top.innerHTML = `
        <div class="proto-bar" aria-label="Prototype switcher">
          <div class="proto-bar-inner">
            <span class="proto-bar-label">Prototype Preview</span>
            <nav class="proto-nav">${protoLinks}</nav>
          </div>
        </div>
        <div class="filson-meta-bar">
          <div class="filson-meta-inner">
            <div class="filson-meta-notice">
              <span>The Filson will be closed from Dec 24th through January 18th. Normal operating hours will resume on January 19th.</span>
            </div>
            ${SOCIAL_SVGS}
          </div>
        </div>
        <header class="site-header" role="banner">
          <div class="site-header-inner">
            <a class="filson-logo-link" href="https://filsonhistorical.org/" target="_blank" rel="noopener" aria-label="The Filson Historical Society">
              <img class="filson-logo-img"
                   src="https://filsonhistorical.org/wp-content/uploads/Filson_Logo-Final_White.png"
                   alt="The Filson Historical Society"
                   onerror="this.style.display='none'; this.nextElementSibling.style.display='inline';">
              <span class="filson-logo-fallback" style="display:none;">The Filson Historical Society</span>
            </a>
            <button type="button" class="filson-menu-toggle" aria-label="Toggle navigation" onclick="document.getElementById('filson-nav-list').classList.toggle('open')">&#9776;</button>
            <nav aria-label="Main navigation">
              <ul class="filson-main-nav" id="filson-nav-list">
                ${liveLinks}
                <li>
                  <a class="filson-search-icon" href="https://filsonhistorical.org/?s=" target="_blank" rel="noopener" aria-label="Search Filson website">
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                  </a>
                </li>
              </ul>
            </nav>
          </div>
        </header>
      `;
    }

    const foot = document.getElementById('proto-footer');
    if (foot) {
      foot.innerHTML = `
        <section class="visit-footer-wrap" aria-label="Visit the Filson">
          <div class="visit-footer-grid">
            <div>
              <h2>Visit the Filson</h2>
              <div class="visit-map-box">
                <strong>The Filson Historical Society</strong><br>
                1310 S. 3rd St., Louisville, KY 40208<br>
                <a href="https://maps.google.com/?q=1310+S+3rd+St+Louisville+KY+40208" target="_blank" rel="noopener" style="font-size:13.5px;">Open in Google Maps &nearr;</a>
              </div>
              <p>The Filson will be closed for research, exhibits, and tours from Dec 24th through Jan 18, 2027</p>
              <p>Open Monday through Friday, 9 am to 4:30 pm</p>
              <p>The Filson is closed to the public the 3rd Friday of every month.</p>
            </div>
            <div style="padding-top:10px;">
              <p>1310 S. 3rd St., Louisville, KY 40208<br><strong>(502) 635-5083</strong></p>
              <p><a href="https://filsonhistorical.org/visit/" target="_blank" rel="noopener">Plan Your Visit to the Filson!</a> To register or purchase tickets for our events, please visit our <a href="https://filsonhistorical.org/events/upcoming-events/" target="_blank" rel="noopener">Events Page</a>.</p>
              <p>The Research Library is open Monday through Friday, 9 am to 4:30pm; <strong>we are closed on the third Friday of each month.</strong> Appointments are not required, but feel free to reserve a seat online &ndash; <a href="https://filsonhistorical.org/collections/how-to-research/#inhouse" target="_blank" rel="noopener">learn more here</a>. We also provide remote research services; please complete our <a href="https://filsonhistorical.org/collections/how-to-research/#fromhome" target="_blank" rel="noopener">research request form online here</a>. Research services will restart on January 19, 2027.</p>
            </div>
          </div>
        </section>
        <footer class="site-footer">
          <div class="site-footer-top">
            <div class="footer-signup">
              <h3>Join the Filson's Email List</h3>
              <p>Enter your email and be among the first to know about Filson events and news!</p>
              <label class="footer-email-label" for="proto-email">Email <span style="opacity:0.85;">(Required)</span></label>
              <form class="footer-email-row" onsubmit="event.preventDefault(); window.showToast('Prototype only — form not submitted');">
                <input id="proto-email" type="email" placeholder="Enter your best email address">
                <button type="submit">Sign Up</button>
              </form>
            </div>
            <div class="footer-logo-col">
              <img src="https://filsonhistorical.org/wp-content/uploads/Filson_Logo-Final_White.png" alt="The Filson Historical Society" onerror="this.style.display='none'">
            </div>
            <div class="footer-bbb-col">
              <img src="https://filsonhistorical.org/wp-content/uploads/Accredited-CharitySeals-USA_PMS7469-Horizontal-7540x2747-63f0ccc-300x140.png" alt="BBB Accredited Charity" onerror="this.style.display='none'">
            </div>
          </div>
          <div class="site-footer-bottom">
            <div>
              &copy; The Filson Historical Society 2026. All Rights Reserved. &nbsp;&middot;&nbsp;
              <a href="https://filsonhistorical.org/sitemap/" target="_blank" rel="noopener">Sitemap</a> &nbsp;&middot;&nbsp;
              <a href="index.html">Prototype Hub</a> &nbsp;&middot;&nbsp;
              <a href="automation-blueprint.html">Automation &amp; Pods Plan</a>
            </div>
            ${SOCIAL_SVGS}
          </div>
        </footer>
      `;
    }
  };

  window.getSampleById = function (id) {
    const samples = (window.FILSON_DATA && window.FILSON_DATA.samples) || [];
    if (!id) return samples[1] || samples[0];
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
      <div class="toolbar-panel" style="margin-bottom:18px; padding:11px 16px;">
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
