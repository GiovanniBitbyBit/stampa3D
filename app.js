(function () {
  'use strict';

  const cfg = window.SITE_CONFIG;
  if (!cfg) return;

  // 1. Live Service Status
  const preset = cfg.statusPresets[cfg.serviceStatus] || cfg.statusPresets.active;
  const statusPill = document.getElementById('status-pill');
  const statusLabel = document.getElementById('status-label');
  const statusDetail = document.getElementById('status-detail');

  if (statusPill && preset) {
    statusPill.setAttribute('data-dot', preset.dot);
    statusLabel.textContent = preset.label;
    statusDetail.textContent = preset.detail;
  }

  // 2. Contacts wiring
  const { whatsappNumber, whatsappMessage, email, emailSubject } = cfg.contacts;
  const waHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;
  const mailHref = `mailto:${email}?subject=${encodeURIComponent(emailSubject)}`;

  document.querySelectorAll('.js-wa-link').forEach((el) => { el.href = waHref; });
  document.querySelectorAll('.js-email-link').forEach((el) => { el.href = mailHref; });

  // 3. Render ready & on-request filaments
  const readyContainer = document.getElementById('ready-filaments');
  if (readyContainer && Array.isArray(cfg.filaments.ready)) {
    readyContainer.innerHTML = '';
    cfg.filaments.ready.forEach((f) => {
      const card = document.createElement('div');
      card.className = 'filament-item';

      const badge = document.createElement('div');
      badge.className = 'mat-badge';
      badge.textContent = f.code;

      const body = document.createElement('div');
      const top = document.createElement('div');
      top.className = 'filament-top';

      const name = document.createElement('span');
      name.className = 'filament-name';
      name.textContent = f.name;

      const swatch = document.createElement('span');
      swatch.className = 'swatch-chip';
      const dot = document.createElement('span');
      dot.className = 'swatch-dot';
      dot.style.backgroundColor = f.swatch;
      const colorTxt = document.createElement('span');
      colorTxt.textContent = f.colorName;
      swatch.append(dot, colorTxt);

      top.append(name, swatch);

      const note = document.createElement('p');
      note.className = 'filament-note';
      note.textContent = f.note;

      body.append(top, note);
      card.append(badge, body);
      readyContainer.appendChild(card);
    });
  }

  const reqContainer = document.getElementById('request-filaments');
  if (reqContainer && Array.isArray(cfg.filaments.onRequest)) {
    reqContainer.innerHTML = '';
    cfg.filaments.onRequest.forEach((r) => {
      const item = document.createElement('div');
      item.className = 'request-item';

      const code = document.createElement('div');
      code.className = 'mat-badge mat-badge-outline';
      code.textContent = r.code;

      const txt = document.createElement('div');
      const strong = document.createElement('strong');
      strong.textContent = r.name;
      const p = document.createElement('p');
      p.textContent = r.detail;

      txt.append(strong, p);
      item.append(code, txt);
      reqContainer.appendChild(item);
    });
  }

  // 4. Pricing minimum order & payment methods
  const minVal = document.getElementById('min-order-val');
  if (minVal && cfg.pricing.minimumOrder) {
    minVal.textContent = cfg.pricing.minimumOrder;
  }

  const payText = document.getElementById('payment-text');
  if (payText && Array.isArray(cfg.pricing.payments)) {
    payText.textContent = cfg.pricing.payments.join(' · ');
  }

  // 5. Gallery cards + Lightbox
  const galleryGrid = document.getElementById('gallery-grid');
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightbox-img');
  const lbTag = document.getElementById('lightbox-tag');
  const lbTitle = document.getElementById('lightbox-title');
  const lbText = document.getElementById('lightbox-text');
  const lbClose = document.getElementById('lightbox-close');
  const lbBackdrop = document.getElementById('lightbox-backdrop');

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    lbImg.src = '';
    document.body.style.overflow = '';
  }

  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lbBackdrop) lbBackdrop.addEventListener('click', closeLightbox);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox && !lightbox.hidden) closeLightbox();
  });

  if (galleryGrid && Array.isArray(cfg.gallery)) {
    galleryGrid.innerHTML = '';
    cfg.gallery.forEach((item, idx) => {
      const card = document.createElement('article');
      card.className = 'gallery-card';

      const media = document.createElement('div');
      media.className = 'gallery-media';

      if (item.src && item.src.trim() !== '') {
        card.classList.add('is-clickable');
        card.tabIndex = 0;
        card.setAttribute('role', 'button');
        card.setAttribute('aria-label', `Ingrandisci foto: ${item.title}`);

        const img = document.createElement('img');
        img.src = item.src;
        img.alt = `${item.title} — ${item.tag}`;
        img.loading = 'lazy';
        media.appendChild(img);

        const open = () => {
          lbImg.src = item.src;
          lbImg.alt = item.title;
          lbTag.textContent = item.tag;
          lbTitle.textContent = item.title;
          lbText.textContent = item.caption;
          lightbox.hidden = false;
          document.body.style.overflow = 'hidden';
        };
        card.addEventListener('click', open);
        card.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            open();
          }
        });
      } else {
        const ph = document.createElement('div');
        ph.className = 'gallery-placeholder';
        const code = document.createElement('span');
        code.className = 'gallery-placeholder-code';
        code.textContent = `CAMPIONE 0${idx + 1} · FOTO IN ARRIVO`;
        const p = document.createElement('p');
        p.textContent = `Aggiungi il percorso foto in config.js`;
        ph.append(code, p);
        media.appendChild(ph);
      }

      const body = document.createElement('div');
      body.className = 'gallery-body';
      const tag = document.createElement('span');
      tag.className = 'gallery-tag';
      tag.textContent = item.tag;
      const h3 = document.createElement('h3');
      h3.textContent = item.title;
      const cap = document.createElement('p');
      cap.textContent = item.caption;

      body.append(tag, h3, cap);
      card.append(media, body);
      galleryGrid.appendChild(card);
    });
  }
})();
