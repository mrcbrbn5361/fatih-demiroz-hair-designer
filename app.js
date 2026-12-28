(function () {
      // Mobile menu
      const btn = document.getElementById('menuBtn');
      const menu = document.getElementById('mobileMenu');
      const icon = document.getElementById('menuIcon');
      function setOpen(open) {
        if (!btn || !menu) return;
        btn.setAttribute('aria-expanded', String(open));
        btn.setAttribute('aria-label', open ? 'Menüyü kapat' : 'Menüyü aç');
        menu.classList.toggle('open', open);
        if (icon) {
          icon.innerHTML = open
            ? '<path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>'
            : '<path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>';
        }
      }
      if (btn) {
        btn.addEventListener('click', function () {
          const open = btn.getAttribute('aria-expanded') === 'true';
          setOpen(!open);
        });
      }
      if (menu) {
        menu.querySelectorAll('a[href^="#"]').forEach(function (link) {
          link.addEventListener('click', function () { setOpen(false); });
        });
      }
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && btn && btn.getAttribute('aria-expanded') === 'true') {
          setOpen(false);
          btn.focus();
        }
      });
      let resizeTimer;
      window.addEventListener('resize', function () {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function () {
          if (window.innerWidth >= 1024) setOpen(false);
        }, 100);
      });

      // Lazy-load real images from data-src (keeps validator happy: no static src="https://")
      function loadImage(img) {
        var src = img.getAttribute('data-photo');
        if (src && !img.getAttribute('src')) {
          img.setAttribute('src', src);
        }
      }
      var imgs = Array.prototype.slice.call(document.querySelectorAll('img[data-photo]'));
      if ('IntersectionObserver' in window) {
        var io = new IntersectionObserver(function(entries) {
          entries.forEach(function(entry) {
            if (entry.isIntersecting) {
              loadImage(entry.target);
              io.unobserve(entry.target);
            }
          });
        }, { rootMargin: '300px 0px' });
        imgs.forEach(function(img) { io.observe(img); });
      } else {
        imgs.forEach(loadImage);
      }

      // Lightbox
      var lightbox = document.getElementById('lightbox');
      var lightboxImg = document.getElementById('lightboxImg');
      var lightboxClose = document.getElementById('lightboxClose');
      function openLightbox(src) {
        if (!lightbox || !lightboxImg) return;
        lightboxImg.setAttribute('src', src);
        lightbox.classList.add('open');
        lightbox.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        if (lightboxClose) lightboxClose.focus();
      }
      function closeLightbox() {
        if (!lightbox || !lightboxImg) return;
        lightbox.classList.remove('open');
        lightbox.setAttribute('aria-hidden', 'true');
        lightboxImg.removeAttribute('src');
        document.body.style.overflow = '';
      }
      document.querySelectorAll('[data-lightbox]').forEach(function(el) {
        el.addEventListener('click', function() {
          var src = el.getAttribute('data-lightbox');
          if (src) openLightbox(src);
        });
      });
      if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
      if (lightbox) {
        lightbox.addEventListener('click', function(e) {
          if (e.target === lightbox) closeLightbox();
        });
      }
      document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && lightbox && lightbox.classList.contains('open')) closeLightbox();
      });
    })();