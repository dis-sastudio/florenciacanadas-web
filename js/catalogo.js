/* Catálogo de piezas. Para añadir o cambiar una pieza, edita esta lista.
   slug: identificador en la URL (/producto/?p=slug) · img: archivo en /img · pos: encuadre de la foto
   line: Glam o Chic · sizes: tallas disponibles (L, M, S) */
window.FC = {
  WA: 'https://wa.me/593992527683',
  IG: 'https://www.instagram.com/florencia.canadas',
  colecciones: {
    binchas: {
      title: 'Binchas', tab: 'Binchas', short: 'Binchas', cover: 'bincha-roja', coverPos: '50% 30%',
      intro: 'Para acompañar el peinado con naturalidad y distinción, a diario o en ocasiones especiales. También en versión niña, en pareja o al final de una trenza.',
      desc: 'Flor de cuero trabajada a mano, con centro de cristales. Pensada para acompañar el peinado con naturalidad y distinción: a un lado del cabello, al final de una trenza o junto a un moño.',
      material: 'Cuero', detalle: 'Cristales',
      gallery: ['flores-mesa', 'flores-yute', 'caja-petroleo']
    },
    prendedores: {
      title: 'Prendedores', tab: 'Prendedores / lapel pins', short: 'Prendedores', cover: 'linea-masculina', coverPos: '50% 30%',
      intro: 'Accesorios de autor para aportar carácter y distinción inmediata sobre la prenda. Incluye los lapel pins de la línea masculina.',
      desc: 'Flor de cuero trabajada a mano, con centro de piedra natural. Aporta carácter y distinción inmediata a la solapa, el abrigo o el vestido.',
      material: 'Cuero', detalle: 'Piedra natural',
      gallery: ['flores-cuero', 'caja-regalo', 'lapel-traje']
    },
    pulseras: {
      title: 'Pulseras', tab: 'Pulseras / brazaletes', short: 'Pulseras', cover: 'pulseras', coverPos: '50% 50%',
      intro: 'Elaboradas a mano con piedras semipreciosas seleccionadas y apliques en plata, en línea femenina y masculina.',
      desc: 'Pulsera elaborada a mano con piedras semipreciosas seleccionadas por su carácter y color, y apliques en plata.',
      material: 'Piedras semipreciosas', detalle: 'Apliques en plata',
      gallery: ['pulseras', 'caja-petroleo', 'pulsera-coral']
    }
  },
  // Colección virtual: reúne las piezas marcadas con him: true
  masculina: {
    title: 'Línea masculina', tab: 'Línea masculina', short: 'Para él', cover: 'lapel-petroleo', coverPos: '50% 30%',
    intro: 'Lapel pins de cuero y pulseras de piedras semipreciosas con apliques en plata, pensados para él: carácter y distinción sobre el traje o a diario.'
  },
  piezas: [
    { slug: 'bincha-flor-roja', col: 'binchas', name: 'Bincha flor · roja', img: 'bincha-roja', pos: '40% 30%', line: 'Glam', sizes: ['L', 'M'] },
    { slug: 'bincha-flor-arena', col: 'binchas', name: 'Bincha flor · arena', img: 'hero-bincha', pos: '55% 35%', line: 'Chic', sizes: ['L', 'M', 'S'] },
    { slug: 'bincha-flor-esmeralda', col: 'binchas', name: 'Bincha flor · esmeralda', img: 'flores-piedra', pos: '48% 55%', line: 'Glam', sizes: ['L', 'M'] },
    { slug: 'bincha-flor-camel', col: 'binchas', name: 'Bincha flor · camel', img: 'flores-mesa', pos: '50% 30%', line: 'Chic', sizes: ['M', 'S'] },
    { slug: 'bincha-lazo-vino', col: 'binchas', name: 'Bincha con lazo · vino', img: 'diadema-lazo', pos: '40% 40%', line: 'Glam', sizes: ['L'] },
    { slug: 'bincha-nina-rosa', col: 'binchas', name: 'Bincha niña · rosa', img: 'flores-yute', pos: '80% 40%', line: 'Chic', sizes: ['S'] },

    { slug: 'lapel-pin-fucsia', col: 'prendedores', name: 'Lapel pin · fucsia', img: 'lapel-traje', pos: '68% 35%', line: 'Glam', sizes: ['M'] , him: true },
    { slug: 'lapel-pin-petroleo', col: 'prendedores', name: 'Lapel pin · petróleo', img: 'lapel-petroleo', pos: '50% 30%', line: 'Chic', sizes: ['M', 'S'] , him: true },
    { slug: 'lapel-pin-mostaza', col: 'prendedores', name: 'Lapel pin · mostaza', img: 'linea-masculina', pos: '64% 30%', line: 'Chic', sizes: ['M'] , him: true },
    { slug: 'prendedor-caja-petroleo', col: 'prendedores', name: 'Prendedor en caja · petróleo', img: 'caja-regalo', pos: '35% 50%', line: 'Glam', sizes: ['L', 'M'] , him: true },
    { slug: 'prendedor-flor-esmeralda', col: 'prendedores', name: 'Prendedor flor · esmeralda', img: 'flores-cuero', pos: '28% 60%', line: 'Glam', sizes: ['L'] },
    { slug: 'prendedor-flor-camel', col: 'prendedores', name: 'Prendedor flor · camel', img: 'flores-piedra', pos: '28% 30%', line: 'Chic', sizes: ['M', 'S'] },

    { slug: 'pulsera-onix', col: 'pulseras', name: 'Pulsera · ónix', img: 'pulsera-onix', pos: '46% 50%', line: 'Glam', sizes: ['L', 'M'] , him: true },
    { slug: 'pulsera-coral-rojo', col: 'pulseras', name: 'Pulsera · coral rojo', img: 'pulsera-coral', pos: '45% 60%', line: 'Chic', sizes: ['M', 'S'] , him: true },
    { slug: 'pulsera-ojo-de-tigre', col: 'pulseras', name: 'Pulsera · ojo de tigre', img: 'caja-petroleo', pos: '52% 60%', line: 'Chic', sizes: ['L', 'M'] , him: true },
    { slug: 'pulsera-jade', col: 'pulseras', name: 'Pulsera · jade', img: 'pulseras', pos: '22% 55%', line: 'Glam', sizes: ['M'] },
    { slug: 'pulsera-agata', col: 'pulseras', name: 'Pulsera · ágata', img: 'pulseras', pos: '74% 55%', line: 'Chic', sizes: ['L', 'M', 'S'] },
    { slug: 'pulsera-obsidiana', col: 'pulseras', name: 'Pulsera · obsidiana', img: 'lapel-petroleo', pos: '52% 75%', line: 'Glam', sizes: ['L'] , him: true }
  ],
  img: function (n) { return '/img/' + n + '.webp'; },
  wa: function (msg) { return this.WA + '?text=' + encodeURIComponent(msg); },
  esc: function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
};
