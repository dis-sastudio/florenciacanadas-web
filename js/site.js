/* Florencia Cañadas Accessories — comportamiento común */
(function () {
  var WA = 'https://wa.me/593992527683';
  var IG = 'https://www.instagram.com/florencia.canadas';
  var waIcon = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z"/></svg>';

  // Año en el pie
  var y = document.getElementById('y');
  if (y) y.textContent = new Date().getFullYear();

  // Menú móvil a pantalla completa
  var menu = document.createElement('div');
  menu.className = 'menu';
  menu.id = 'menu';
  menu.setAttribute('role', 'dialog');
  menu.setAttribute('aria-modal', 'true');
  menu.setAttribute('aria-label', 'Menú');
  menu.innerHTML =
    '<div class="mtop"><a href="/"><img src="/img/logo-blanco.png" alt="Florencia Cañadas Accessories"></a>' +
    '<button class="circle menu-close" aria-label="Cerrar menú" style="background:transparent;color:#fff;cursor:pointer;font-size:22px;font-weight:200">×</button></div>' +
    '<nav aria-label="Menú móvil"><a href="/#florencia">Florencia</a><a href="/coleccion/">Colecciones</a><a href="/#oficio">El oficio</a><a href="/#pedido">Pedido</a><a href="/#contacto">Contacto</a></nav>' +
    '<div class="mcta"><a class="mbtn gold" href="' + WA + '?text=' + encodeURIComponent('Hola, quiero pedir un accesorio') + '" target="_blank" rel="noopener">' + waIcon + 'Pedir por WhatsApp</a>' +
    '<a class="mbtn line" href="' + IG + '" target="_blank" rel="noopener">Instagram</a>' +
    '<a class="credit" href="https://sastudio.ec/?utm_source=florenciacanadas.com&amp;utm_medium=referral&amp;utm_campaign=credito" target="_blank" rel="noopener" aria-label="Desarrollado por Sa Studio"><span>Desarrollado por</span><img src="/img/sa-studio-blanco.svg" alt="Sa Studio" width="44" height="26"></a></div>';
  document.body.appendChild(menu);
  var openers = document.querySelectorAll('.menu-btn');
  function setMenu(open) {
    menu.classList.toggle('open', open);
    document.body.classList.toggle('locked', open);
    openers.forEach(function (b) { b.setAttribute('aria-expanded', open ? 'true' : 'false'); });
    if (open) { var c = menu.querySelector('.menu-close'); if (c) c.focus(); }
  }
  openers.forEach(function (b) { b.addEventListener('click', function () { setMenu(true); }); });
  menu.querySelector('.menu-close').addEventListener('click', function () { setMenu(false); });
  menu.querySelectorAll('nav a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });

  // Apariciones al hacer scroll + parallax
  if (!('IntersectionObserver' in window)) return;
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var reveals = document.querySelectorAll('[data-reveal]');
  if (reveals.length) {
    document.body.classList.add('armed');
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { io.observe(el); });
  }
  var px = [].slice.call(document.querySelectorAll('[data-parallax]')), raf = 0;
  if (!px.length) return;
  function tick() {
    raf = 0;
    var vh = innerHeight || 800;
    px.forEach(function (el) {
      var b = el.parentElement.getBoundingClientRect();
      if (b.bottom < -200 || b.top > vh + 200) return;
      var s = parseFloat(el.getAttribute('data-parallax')) || 0.1, m = b.height * 0.1;
      var d = Math.max(-m, Math.min(m, (b.top + b.height / 2 - vh / 2) * -s));
      el.style.transform = 'translate3d(0,' + d.toFixed(1) + 'px,0)';
    });
  }
  function on() { if (!raf) raf = requestAnimationFrame(tick); }
  addEventListener('scroll', on, { passive: true });
  addEventListener('resize', on);
  tick();
})();
