/* KPISecure, landing. GSAP + ScrollTrigger (locales, en js/vendor).
   Sin JavaScript o con movimiento reducido, la página se lee completa. */
(function () {
  'use strict';
  var raiz = document.documentElement;
  var hayGsap = !!(window.gsap && window.ScrollTrigger);
  if (!hayGsap) raiz.classList.remove('mov');
  var mov = raiz.classList.contains('mov');
  var limita = function (v) { return Math.max(0, Math.min(1, v)); };

  /* ---------- Escena: 60 puntos, cada uno es una persona ---------- */
  var lienzo = document.querySelector('.escena canvas');
  var ctx = lienzo.getContext('2d');
  var pasos = [].slice.call(document.querySelectorAll('.pasos li'));
  var FUENTE = 'Commissioner, system-ui, sans-serif';
  var TONO = [[84, 144, 222], [122, 172, 235], [160, 200, 245], [208, 229, 252], [255, 255, 255]];
  // personas por nivel (de sin riesgo a muy alto) en cada área
  var AREAS = [
    { n: 'Operaciones', niveles: [1, 3, 8, 11, 5], grupo: 3, texto: 'Alto' },
    { n: 'Comercial', niveles: [2, 5, 7, 2, 1], grupo: 2, texto: 'Medio' },
    { n: 'Administrativo', niveles: [3, 5, 3, 1, 0], grupo: 1, texto: 'Bajo' },
    { n: 'Gerencia', niveles: [0, 0, 1, 1, 1], grupo: -1, texto: 'Oculto: menos de 4 personas' }
  ];
  var NIVELES = ['Sin riesgo', 'Bajo', 'Medio', 'Alto', 'Muy alto'];
  var SESIONES = ['Lunes, 8 a. m.', 'Lunes, 2 p. m.', 'Martes, 8 a. m.', 'Martes, 2 p. m.'];

  var gente = [];
  AREAS.forEach(function (a, ia) {
    var k = 0;
    a.niveles.forEach(function (c, nivel) { for (var j = 0; j < c; j++) gente.push({ area: ia, enArea: k++, nivel: nivel }); });
  });
  // orden mezclado y siempre igual, para que las áreas no se adivinen al principio
  var orden = gente.map(function (_, i) { return i; }).sort(function (a, b) { return (a * 37 % 61) - (b * 37 % 61); });
  orden.forEach(function (id, pos) { gente[id].pos = pos; });
  var enNivel = [0, 0, 0, 0, 0];
  gente.slice().sort(function (a, b) { return a.pos - b.pos; }).forEach(function (g) { g.enNivel = enNivel[g.nivel]++; });

  var W = 0, H = 0, letra = 14, capas = [], rotulos = [];

  function calcula() {
    var caja = lienzo.getBoundingClientRect();
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = caja.width; H = caja.height;
    lienzo.width = Math.round(W * dpr); lienzo.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    letra = Math.max(13, Math.min(19, W / 40));
    var blanco = TONO[4], angosto = W < 520;
    capas = [[], [], [], []]; rotulos = [[], [], [], []];

    // 1. sesiones: cuatro bloques de 15
    var bw = W / 2, bh = H / 2, paso1 = Math.min(bw * .84 / 5, (bh - letra * 2.6) / 3), d1 = paso1 * .8, alto1 = letra * 2 + paso1 * 2 + d1, y1 = [0, Math.min(H - alto1, alto1 * 1.35)];
    SESIONES.forEach(function (s, i) { rotulos[0].push({ t: s, x: (i % 2) * bw, y: y1[Math.floor(i / 2)] + letra, peso: 650 }); });
    // 2. hojas: 10 x 6 (o 6 x 10 en pantallas angostas)
    var c2 = W / H > 1.05 ? 10 : (W / H > .75 ? 8 : 6), f2 = Math.ceil(60 / c2);
    var hh = Math.min(H / f2 * .86, W / c2 * .8 * 1.36), hw = hh / 1.36, px = (W - hw) / (c2 - 1), py = (H - hh) / (f2 - 1);
    // 3. niveles: cinco columnas que crecen desde abajo
    var cw = W / 5, base = H - letra * 2.1, porFila = 2, filas = Math.ceil(Math.max.apply(null, enNivel) / porFila);
    var paso3 = Math.min(cw * .86 / porFila, base / filas), d3 = paso3 * .82;
    NIVELES.forEach(function (n, i) { rotulos[2].push({ t: n, x: i * cw, y: H - letra * .5, peso: 650, chico: angosto }); });
    // 4. áreas: una franja por grupo
    var c4 = 14, fh = H / 4.55, paso4 = Math.min(W / c4, (fh - letra * 2.5) / 2 * 1.02), d4 = paso4 * .8;
    var tops = [0, fh * 1.25, fh * 2.45, fh * 3.55];
    AREAS.forEach(function (a, i) {
      rotulos[3].push({ t: a.n, x: 0, y: tops[i] + letra * 1.1, peso: 750, grande: true });
      rotulos[3].push({ t: a.texto, x: Math.min(W, paso4 * c4), y: tops[i] + letra * 1.1, peso: 500, der: true });
    });

    gente.forEach(function (g) {
      var s = g.pos % 4, k = Math.floor(g.pos / 4);
      capas[0].push({ x: (s % 2) * bw + (k % 5) * paso1 + d1 / 2, y: y1[Math.floor(s / 2)] + letra * 2 + Math.floor(k / 5) * paso1 + d1 / 2, w: d1, h: d1, r: d1 / 2, c: blanco, hoja: 0, vacio: 0 });
      capas[1].push({ x: (g.pos % c2) * px + hw / 2, y: Math.floor(g.pos / c2) * py + hh / 2, w: hw, h: hh, r: 2.5, c: blanco, hoja: 1, vacio: 0 });
      capas[2].push({ x: g.nivel * cw + (g.enNivel % porFila) * paso3 + d3 / 2, y: base - letra * .4 - Math.floor(g.enNivel / porFila) * paso3 - d3 / 2, w: d3, h: d3, r: d3 / 2, c: TONO[g.nivel], hoja: 0, vacio: 0 });
      var a = AREAS[g.area];
      capas[3].push({ x: (g.enArea % c4) * paso4 + d4 / 2, y: tops[g.area] + letra * 1.9 + Math.floor(g.enArea / c4) * paso4 + d4 / 2, w: d4, h: d4, r: d4 / 2, c: a.grupo < 0 ? TONO[1] : TONO[a.grupo], hoja: 0, vacio: a.grupo < 0 ? 1 : 0 });
    });
  }

  function suave(t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function mezcla(a, b, t) { return a + (b - a) * t; }

  function dibuja(p) {
    ctx.clearRect(0, 0, W, H);
    var i0 = Math.min(2, Math.floor(p)), t = p - i0, A = capas[i0], B = capas[i0 + 1];
    gente.forEach(function (g, i) {
      var tt = suave(limita(t * 1.5 - .5 * g.pos / 60)), a = A[i], b = B[i];
      var x = mezcla(a.x, b.x, tt), y = mezcla(a.y, b.y, tt), w = mezcla(a.w, b.w, tt), h = mezcla(a.h, b.h, tt);
      var r = Math.min(mezcla(a.r, b.r, tt), w / 2, h / 2), hoja = mezcla(a.hoja, b.hoja, tt), vacio = mezcla(a.vacio, b.vacio, tt);
      var c = 'rgb(' + [0, 1, 2].map(function (k) { return Math.round(mezcla(a.c[k], b.c[k], tt)); }).join() + ')';
      ctx.beginPath(); ctx.roundRect(x - w / 2, y - h / 2, w, h, r);
      if (vacio < 1) { ctx.globalAlpha = 1 - vacio; ctx.fillStyle = c; ctx.fill(); }
      if (vacio > 0) { ctx.globalAlpha = vacio; ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.6; ctx.setLineDash([4, 4]); ctx.stroke(); ctx.setLineDash([]); }
      if (hoja > .5) {
        ctx.globalAlpha = (hoja - .5) * 2;
        for (var f = 0; f < 5; f++) for (var q = 0; q < 5; q++) {
          ctx.beginPath(); ctx.arc(x - w * .32 + q * w * .16, y - h * .3 + f * h * .15, w * .048, 0, 7);
          var marcada = (g.pos * 7 + f * 3 + f * g.pos) % 5 === q;
          ctx.fillStyle = marcada ? '#175FC8' : '#C9DFF5'; ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    });
    ctx.fillStyle = '#fff'; ctx.textBaseline = 'alphabetic';
    rotulos.forEach(function (grupo, e) {
      var alfa = limita(1 - Math.abs(p - e) * 4);
      if (!alfa) return;
      ctx.globalAlpha = alfa;
      grupo.forEach(function (r) {
        ctx.font = r.peso + ' ' + (r.chico ? 11.5 : r.grande ? letra * 1.2 : letra) + 'px ' + FUENTE;
        ctx.textAlign = r.der ? 'right' : 'left';
        ctx.fillText(r.t, r.x, r.y);
      });
      ctx.globalAlpha = 1;
    });
  }

  // Cada etapa se queda quieta un rato antes de pasar a la siguiente
  function etapa(v) { var s = Math.min(v * 3.4, 3), i = Math.min(2, Math.floor(s)); return i + limita((s - i - .3) / .7); }
  var estado = { v: mov ? 0 : 1 }, activo = 0;
  function pinta() {
    var p = etapa(estado.v), n = Math.round(p);
    dibuja(p);
    if (n !== activo) { pasos[activo].classList.remove('activo'); pasos[n].classList.add('activo'); activo = n; }
  }
  function rehace() { calcula(); pinta(); }
  (document.fonts ? document.fonts.load('650 16px Commissioner').catch(function () {}) : Promise.resolve()).then(rehace);
  new ResizeObserver(rehace).observe(lienzo);

  if (mov) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.to(estado, { v: 1, ease: 'none', onUpdate: pinta, scrollTrigger: { trigger: '.proceso', start: 'top top', end: 'bottom bottom', scrub: .4 } });

    /* ---------- Hero: el esfero llena la hoja ---------- */
    var marcas = gsap.utils.toArray('.hoja-marcas path'), esfero = document.querySelector('.esfero');
    var tl = gsap.timeline({ delay: .35 });
    marcas.forEach(function (m, i) {
      var largo = m.getTotalLength(), avance = { t: 0 };
      gsap.set(m, { strokeDasharray: largo, strokeDashoffset: largo, autoAlpha: 0 });
      var x = +m.dataset.x, y = +m.dataset.y;
      if (i === 0) gsap.set(esfero, { attr: { transform: 'translate(' + (x + 150) + ' ' + (y - 130) + ')' } });
      tl.to(esfero, { attr: { transform: 'translate(' + (x - 8) + ' ' + y + ')' }, duration: i ? .2 : .6, ease: 'power2.inOut' })
        .set(m, { autoAlpha: 1 })
        .to(avance, {
          t: 1, duration: .24, ease: 'none', onUpdate: function () {
            var q = m.getPointAtLength(largo * avance.t);
            m.style.strokeDashoffset = largo * (1 - avance.t);
            esfero.setAttribute('transform', 'translate(' + q.x + ' ' + q.y + ')');
          }
        });
    });
    gsap.to('.hoja', { yPercent: -9, rotation: -1.5, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: .4 } });

    /* ---------- Confidencialidad: se tacha al leer ---------- */
    gsap.fromTo('.tacha', { '--t': 0 }, { '--t': 1, ease: 'none', stagger: .6, scrollTrigger: { trigger: '.acta', start: 'top 72%', end: 'top 22%', scrub: .4 } });

    /* ---------- Pliegos: el de abajo se aleja cuando llega el siguiente ---------- */
    gsap.matchMedia().add('(min-width: 900px) and (min-height: 700px)', function () {
      var pliegos = gsap.utils.toArray('.pliego');
      pliegos.slice(0, -1).forEach(function (p, i) {
        gsap.to(p, { scale: .94 + i * .015, ease: 'none', scrollTrigger: { trigger: pliegos[i + 1], start: 'top bottom', end: 'top 120px', scrub: true } });
      });
      gsap.from('.firma path', { strokeDasharray: 700, strokeDashoffset: 700, duration: 1.6, ease: 'power1.inOut', scrollTrigger: { trigger: '.firma', start: 'top 85%' } });
    });
  }

  /* ---------- Formulario: aún sin destino. No simula un envío exitoso. ---------- */
  var form = document.getElementById('form-lead'), aviso = document.getElementById('aviso-form');
  function revisa(campo) {
    var control = campo.querySelector('input'), bien = control.checkValidity();
    campo.classList.toggle('mal', !bien);
    campo.querySelectorAll('input').forEach(function (c) { c.setAttribute('aria-invalid', String(!bien)); });
    return bien;
  }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var malos = [].slice.call(form.querySelectorAll('.campo')).filter(function (c) { return !revisa(c); });
    aviso.hidden = malos.length > 0;
    if (malos.length) { malos[0].querySelector('input').focus(); return; }
    aviso.textContent = 'Formulario aún sin conectar: falta enlazarlo con el CRM. No se envió ningún dato.';
  });
  form.addEventListener('input', function (e) { var c = e.target.closest('.campo.mal'); if (c) revisa(c); });
})();
