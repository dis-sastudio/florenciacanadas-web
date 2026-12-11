/* Formulario de pedido: colección → accesorio → talla.
   Si FC.FORM_EMAIL tiene un correo, el pedido se envía a ese correo (FormSubmit).
   Si está vacío, se abre WhatsApp con el pedido ya escrito. */
(function () {
  var F = window.FC, form = document.getElementById('orderForm');
  if (!F || !form) return;
  var $ = function (id) { return document.getElementById(id); };
  var fCol = $('fCol'), fAcc = $('fAcc'), fSize = $('fSize'), btn = $('fBtn'), msg = $('fMsg');
  var ADVICE = 'Aún no sé, quiero asesoría';

  function opt(sel, value, label) {
    var o = document.createElement('option'); o.value = value; o.textContent = label || value; sel.appendChild(o);
  }
  function fillCols() {
    opt(fCol, '', 'Elige una colección');
    Object.keys(F.colecciones).forEach(function (k) { opt(fCol, k, F.colecciones[k].title); });
  }
  function fillAcc() {
    fAcc.innerHTML = '';
    var k = fCol.value;
    if (!k) { opt(fAcc, '', 'Primero elige la colección'); fAcc.disabled = true; fillSizes(); return; }
    fAcc.disabled = false;
    opt(fAcc, '', 'Elige un accesorio');
    F.piezas.filter(function (p) { return p.col === k; }).forEach(function (p) { opt(fAcc, p.slug, p.name); });
    opt(fAcc, ADVICE);
    fillSizes();
  }
  function fillSizes() {
    var prev = fSize.value, p = F.piezas.filter(function (x) { return x.slug === fAcc.value; })[0];
    fSize.innerHTML = '';
    opt(fSize, '', 'Elige tu talla');
    (p ? p.sizes : F.SIZES).forEach(function (z) { opt(fSize, z); });
    opt(fSize, 'No sé mi talla');
    if (prev && [].some.call(fSize.options, function (o) { return o.value === prev; })) fSize.value = prev;
  }
  fillCols(); fillAcc();
  fCol.addEventListener('change', fillAcc);
  fAcc.addEventListener('change', fillSizes);

  // Abre una colección desde la URL: /?c=binchas#pedido
  var q = new URLSearchParams(location.search);
  if (F.colecciones[q.get('c')]) { fCol.value = q.get('c'); fillAcc(); }

  function say(t, bad) { msg.textContent = t; msg.classList.toggle('bad', !!bad); }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (form._honey.value) return;
    if (!form.checkValidity()) {
      var first = form.querySelector(':invalid');
      say('Completa ' + (first && first.closest('label') ? first.closest('label').querySelector('span').firstChild.textContent.trim().toLowerCase() : 'los campos marcados') + ' para enviar tu pedido.', true);
      if (first) first.focus();
      return;
    }
    var d = new FormData(form);
    var acc = fAcc.options[fAcc.selectedIndex].textContent;
    var col = F.colecciones[d.get('coleccion')].title;
    var data = {
      'Colección': col, 'Accesorio': acc, 'Talla': d.get('talla'),
      'Color o detalle': d.get('color') || '—', 'Nombre': d.get('nombre'), 'WhatsApp o teléfono': d.get('telefono'),
      'Correo': d.get('email') || '—', 'Ciudad y país': d.get('ciudad') || '—', 'Mensaje': d.get('mensaje') || '—'
    };

    if (!F.FORM_EMAIL) {
      var lines = ['Hola, quiero hacer este pedido:'];
      Object.keys(data).forEach(function (k) { if (data[k] !== '—') lines.push(k + ': ' + data[k]); });
      window.open(F.wa(lines.join('\n')), '_blank', 'noopener');
      say('Te llevamos a WhatsApp con tu pedido listo para enviar.');
      return;
    }

    btn.disabled = true; say('Enviando tu pedido…');
    var body = Object.assign({ _subject: 'Pedido web: ' + acc + ' (' + col + ')', _template: 'table', _captcha: 'false' }, data);
    if (d.get('email')) body._replyto = d.get('email');
    fetch('https://formsubmit.co/ajax/' + encodeURIComponent(F.FORM_EMAIL), {
      method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, body: JSON.stringify(body)
    }).then(function (r) { return r.json(); }).then(function (r) {
      if (String(r.success) !== 'true') throw new Error('envío');
      form.reset(); fillAcc();
      say('¡Gracias! Recibimos tu pedido y te escribiremos muy pronto.');
    }).catch(function () {
      say('No pudimos enviar el formulario. Escríbenos por WhatsApp y te atendemos enseguida.', true);
    }).then(function () { btn.disabled = false; });
  });
})();
