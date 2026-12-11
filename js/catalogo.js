/* Catálogo de accesorios. Para añadir o cambiar un accesorio, edita esta lista.
   slug: identificador en la URL (/producto/?p=slug) · img: archivo en /img · pos: encuadre de la foto
   col: colección (binchas, prendedores, lapel, pulseras, multiusos)
   type: opción de filtro dentro de su colección (ver "types" de cada colección)
   sizes: tallas disponibles (L, M, S, XL) */
window.FC = {
  WA: 'https://wa.me/593992527683',
  IG: 'https://www.instagram.com/florencia.canadas',
  // Correo que recibe el formulario de pedido. Vacío: el formulario abre WhatsApp con el pedido escrito.
  FORM_EMAIL: '',
  SIZES: ['L', 'M', 'S', 'XL'],
  colecciones: {
    binchas: {
      title: 'Binchas', tab: 'Binchas', short: 'Binchas', cover: 'bincha-roja', coverPos: '50% 30%',
      filter: 'Tipo', types: ['Binchas', 'Diademas'],
      intro: 'Confeccionadas a mano para toda edad, acompañan el cabello con distinción en el día a día o en ocasiones especiales: sueltos, recogidos o trenzas.',
      desc: 'Flor de cuero trabajada a mano. Acompaña el cabello con distinción en distintos peinados, sueltos, recogidos o trenzas, y se adapta a un aire casual o a un estilismo más formal.',
      material: 'Cuero', detalle: 'Cristales',
      gallery: ['flores-mesa', 'flores-yute', 'caja-petroleo']
    },
    prendedores: {
      title: 'Prendedores', tab: 'Prendedores', short: 'Prendedores', cover: 'flores-cuero', coverPos: '40% 55%',
      filter: 'Tipo', types: ['Individual', 'Sets'],
      intro: 'Accesorios de autor para aportar carácter y distinción inmediata sobre la prenda: un acento sutil en el día a día o el protagonista de un look formal.',
      desc: 'Flor de cuero trabajada a mano, con centro de piedra natural. Aporta carácter y distinción inmediata a la prenda, del día a día a un look más formal.',
      material: 'Cuero', detalle: 'Piedra natural',
      gallery: ['flores-cuero', 'caja-regalo', 'flores-piedra']
    },
    lapel: {
      title: 'Lapel pins', tab: 'Lapel pins', short: 'Lapel pins', cover: 'linea-masculina', coverPos: '50% 30%',
      filter: 'Tipo', types: ['Individual', 'Sets'],
      intro: 'Accesorios de autor para solapas y estilismos masculinos, con elegancia y presencia, en conjuntos formales o combinaciones más relajadas.',
      desc: 'Lapel pin de cuero trabajado a mano. Un detalle distintivo y versátil para la solapa, tanto en conjuntos formales como en combinaciones relajadas y contemporáneas.',
      material: 'Cuero', detalle: 'Piedra natural',
      gallery: ['lapel-traje', 'linea-masculina', 'caja-regalo']
    },
    pulseras: {
      title: 'Pulseras', tab: 'Pulseras / brazaletes', short: 'Pulseras', cover: 'pulseras', coverPos: '50% 50%',
      filter: 'Línea', types: ['Mujer', 'Hombre', 'Matching'],
      intro: 'Elaboradas a mano únicamente con piedras semipreciosas seleccionadas y apliques en plata, para looks casuales o formales. Para ella, para él y en pareja.',
      desc: 'Elaborada a mano con piedras semipreciosas seleccionadas y apliques en plata. Equilibra la textura natural de las piedras con el brillo refinado de la plata.',
      material: 'Piedras semipreciosas', detalle: 'Apliques en plata',
      gallery: ['pulseras', 'caja-petroleo', 'pulsera-coral']
    },
    multiusos: {
      title: 'Multiusos', tab: 'Multiusos', short: 'Multiusos', cover: 'flores-lino', coverPos: '50% 50%',
      filter: '', types: [],
      intro: 'De diseño versátil: como pulsera, gargantilla, tobillera, en la cintura o sujetando el cabello, según tu look y tu personalidad.',
      desc: 'Accesorio de diseño versátil hecho a mano. Puede lucirse como pulsera, gargantilla, tobillera, en la cintura, sujetando el cabello u otras formas que surjan según el look.',
      material: 'Cuero', detalle: 'Cristales',
      gallery: ['flores-lino', 'flores-mesa', 'flores-yute']
    }
  },
  // Colecciones virtuales: reúnen accesorios de varias colecciones (enlaces del mosaico del inicio)
  lineas: {
    femenina: {
      title: 'Línea femenina', cover: 'hero-bincha', coverPos: '45% 30%', filter: 'Colección',
      intro: 'Binchas, diademas, prendedores, multiusos y pulseras hechos a mano, para llevar en clave chic o elevar a un look glam.',
      has: function (p) { return p.col === 'binchas' || p.col === 'prendedores' || p.col === 'multiusos' || (p.col === 'pulseras' && p.type !== 'Hombre'); }
    },
    masculina: {
      title: 'Línea masculina', cover: 'lapel-petroleo', coverPos: '50% 30%', filter: 'Colección',
      intro: 'Lapel pins de cuero y brazaletes de piedras semipreciosas con apliques en plata: solidez, carácter y elegancia atemporal.',
      has: function (p) { return p.col === 'lapel' || (p.col === 'pulseras' && p.type !== 'Mujer'); }
    }
  },
  piezas: [
    { slug: 'bincha-flor-roja', col: 'binchas', name: 'Bincha flor · roja', img: 'bincha-roja', pos: '40% 30%', type: 'Binchas', sizes: ['L', 'M'] },
    { slug: 'bincha-flor-arena', col: 'binchas', name: 'Bincha flor · arena', img: 'hero-bincha', pos: '55% 35%', type: 'Binchas', sizes: ['L', 'M', 'S', 'XL'] },
    { slug: 'bincha-flor-esmeralda', col: 'binchas', name: 'Bincha flor · esmeralda', img: 'flores-piedra', pos: '48% 55%', type: 'Binchas', sizes: ['L', 'M'] },
    { slug: 'bincha-flor-camel', col: 'binchas', name: 'Bincha flor · camel', img: 'flores-mesa', pos: '50% 30%', type: 'Binchas', sizes: ['M', 'S'] },
    { slug: 'bincha-lazo-vino', col: 'binchas', name: 'Diadema con lazo · vino', img: 'diadema-lazo', pos: '40% 40%', type: 'Diademas', sizes: ['L', 'M', 'XL'] },
    { slug: 'bincha-nina-rosa', col: 'binchas', name: 'Bincha niña · rosa', img: 'flores-yute', pos: '80% 40%', type: 'Binchas', sizes: ['S'] },

    { slug: 'prendedor-flor-esmeralda', col: 'prendedores', name: 'Prendedor flor · esmeralda', img: 'flores-cuero', pos: '28% 60%', type: 'Individual', sizes: ['L', 'XL'] },
    { slug: 'prendedor-flor-camel', col: 'prendedores', name: 'Prendedor flor · camel', img: 'flores-piedra', pos: '28% 30%', type: 'Individual', sizes: ['M', 'S'] },
    { slug: 'prendedor-caja-petroleo', col: 'prendedores', name: 'Set prendedor + pulsera · petróleo', img: 'caja-regalo', pos: '35% 50%', type: 'Sets', sizes: ['L', 'M'] },

    { slug: 'lapel-pin-fucsia', col: 'lapel', name: 'Lapel pin · fucsia', img: 'lapel-traje', pos: '68% 35%', type: 'Individual', sizes: ['M'] },
    { slug: 'lapel-pin-petroleo', col: 'lapel', name: 'Lapel pin · petróleo', img: 'lapel-petroleo', pos: '50% 30%', type: 'Individual', sizes: ['M', 'S'] },
    { slug: 'lapel-pin-mostaza', col: 'lapel', name: 'Set lapel pin + pulsera · mostaza', img: 'linea-masculina', pos: '64% 30%', type: 'Sets', sizes: ['M', 'L', 'XL'] },

    { slug: 'pulsera-onix', col: 'pulseras', name: 'Pulsera · ónix', img: 'pulsera-onix', pos: '46% 50%', type: 'Hombre', sizes: ['L', 'M', 'XL'] },
    { slug: 'pulsera-coral-rojo', col: 'pulseras', name: 'Pulsera · coral rojo', img: 'pulsera-coral', pos: '45% 60%', type: 'Hombre', sizes: ['M', 'L'] },
    { slug: 'pulsera-ojo-de-tigre', col: 'pulseras', name: 'Pulseras matching · ojo de tigre', img: 'caja-petroleo', pos: '52% 60%', type: 'Matching', sizes: ['M', 'L'] },
    { slug: 'pulsera-jade', col: 'pulseras', name: 'Pulsera · jade', img: 'pulseras', pos: '22% 55%', type: 'Mujer', sizes: ['S', 'M'] },
    { slug: 'pulsera-agata', col: 'pulseras', name: 'Pulsera · ágata', img: 'pulseras', pos: '74% 55%', type: 'Mujer', sizes: ['S', 'M', 'L'] },
    { slug: 'pulsera-obsidiana', col: 'pulseras', name: 'Pulsera · obsidiana', img: 'lapel-petroleo', pos: '52% 75%', type: 'Hombre', sizes: ['L', 'XL'] },

    { slug: 'multiuso-flor-esmeralda', col: 'multiusos', name: 'Multiuso flor · esmeralda', img: 'flores-lino', pos: '35% 50%', type: '', sizes: ['M', 'L'] },
    { slug: 'multiuso-flor-chocolate', col: 'multiusos', name: 'Multiuso flor · chocolate', img: 'flores-mesa', pos: '75% 55%', type: '', sizes: ['S', 'M'] },
    { slug: 'multiuso-flor-camel', col: 'multiusos', name: 'Multiuso flor · camel', img: 'flores-yute', pos: '30% 45%', type: '', sizes: ['M', 'L', 'XL'] }
  ],
  img: function (n) { return '/img/' + n + '.webp'; },
  wa: function (msg) { return this.WA + '?text=' + encodeURIComponent(msg); },
  esc: function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
};
