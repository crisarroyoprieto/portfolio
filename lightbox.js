/* Click or press Enter on a content image to see it larger. Esc, the Close button or a click outside closes it. */
(function () {
  var main = document.getElementById('main');
  if (!main || !window.HTMLDialogElement) return;
  var dlg = document.createElement('dialog');
  dlg.className = 'lightbox';
  dlg.setAttribute('aria-label', 'Enlarged image');
  dlg.innerHTML = '<button type="button" class="lightbox-close">Close <span aria-hidden="true">×</span></button><div class="lightbox-body"><img alt=""></div>';
  document.body.appendChild(dlg);
  var big = dlg.querySelector('img');
  function open(src, alt) {
    big.src = src; big.alt = alt || '';
    dlg.showModal();
    dlg.querySelector('.lightbox-close').focus();
  }
  dlg.querySelector('.lightbox-close').addEventListener('click', function () { dlg.close(); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg || e.target.classList.contains('lightbox-body')) dlg.close(); });
  dlg.addEventListener('close', function () { big.removeAttribute('src'); big.classList.remove('full'); big.style.width = ''; });
  /* Second click or tap on the enlarged image: show it at full size, then back to fit */
  big.addEventListener('click', function (e) {
    e.stopPropagation();
    var fit = big.getBoundingClientRect().width;
    var full = big.classList.toggle('full');
    big.style.width = full ? Math.round(Math.max(big.naturalWidth / 2, fit * 2)) + 'px' : '';
    big.setAttribute('aria-label', full ? 'Shown at full size. Select again to fit the screen.' : '');
  });

  main.querySelectorAll('img').forEach(function (img) {
    var link = img.closest('a');
    if (link && !link.classList.contains('zoom')) return;           /* image inside a normal link: keep the link */
    if (img.closest('.logos, .hero-art, .wallets') || img.classList.contains('hero-art') || img.classList.contains('wallets')) return;
    if (img.getAttribute('alt') === '') return;                     /* decorative images */
    var w = parseInt(img.getAttribute('width') || '0', 10);
    if (w && w < 400) return;                                        /* icons, avatars and dividers */
    var label = 'Enlarge image' + (img.alt ? ': ' + img.alt : '');
    if (link) {
      link.setAttribute('aria-label', label);
      link.addEventListener('click', function (e) { e.preventDefault(); open(link.getAttribute('href'), img.alt); });
      return;
    }
    img.classList.add('zoomable');
    img.setAttribute('tabindex', '0');
    img.setAttribute('role', 'button');
    img.setAttribute('aria-label', label);
    img.addEventListener('click', function () { open(img.currentSrc || img.src, img.alt); });
    img.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(img.currentSrc || img.src, img.alt); }
    });
  });
})();
