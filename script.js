/* =========================================================
   V5 PREMIUM — Keynote — navegación + escalado + panel de guion
   ========================================================= */

(() => {
  'use strict';

  // ---------- Guion (texto exacto, con partes para la slide 9) ----------
  const GUION = [
    { // Slide 1 (0)
      label: 'Apertura',
      html: `<p>Quiero plantear esta charla desde una pregunta que, en el fondo, no es tecnológica, sino profundamente humana: si la inteligencia artificial puede ayudarnos, paradójicamente, <em>a ser más humanos</em>.</p>
<p>No vengo a hablar solo de una herramienta, ni de una aplicación concreta, ni de una promesa futurista. Quiero proponer una visión sobre tecnología, inclusión y propósito en la organización.</p>`
    },
    { // Slide 2 (1)
      label: 'Cita · William Gibson',
      html: `<p>Esta frase de William Gibson me parece una gran puerta de entrada. Porque quizá eso es exactamente lo que nos pasa con la inteligencia artificial. <em>El futuro ya está aquí, pero no está llegando de manera justa</em>, ni con el mismo sentido, ni en todas partes.</p>
<p>Y ahí las entidades volvemos a ser claves. Igual que hace décadas fuimos decisivas para abrir camino y hacer que las personas con discapacidad formasen parte activa de la sociedad, hoy también podemos ser parte de cómo este futuro se distribuye mejor, con más justicia y con más inclusión.</p>
<p class="guion__transition">La pregunta no es si la IA va a pensar por nosotros. La pregunta es <em>qué puede liberar en nosotros</em>. Y yo creo que ahí hay tres cambios muy concretos: puede devolver humanidad a la relación, aflojar la rigidez de las estructuras y ayudarnos a relacionar mejor el conocimiento.</p>`
    },
    { // Slide 3 (2)
      label: 'Acto I — La relación',
      html: `<p>Y el primer cambio, para mí, es este: quizá la IA no sea importante solo por lo que hace con las máquinas, sino por <em>lo que puede devolvernos en la relación con las personas</em>.</p>`
    },
    { // Slide 4 (3)
      label: 'Mediación · antes y ahora',
      html: `<p>Aquí creo que está una de las paradojas más importantes. Durante años pensamos que el problema era cómo relacionarnos con la máquina. Pero en realidad, muchas veces, el problema era otro: <em>que para poder trabajar con máquinas acabamos relacionándonos con las personas a través del formulario, la casilla y la categoría</em>.</p>
<p>Les pedíamos que se tradujeran demasiado pronto. Que entraran en un idioma que no era el suyo.</p>
<p>Lo que empieza a cambiar ahora es la posibilidad de invertir esa lógica: que la máquina entienda mejor para que nosotros podamos volver a estar más presentes en la relación.</p>`
    },
    { // Slide 5 (4)
      label: 'Acto II — La estructura',
      html: `<p>Si cambia la relación con la máquina, también puede cambiar algo todavía más profundo: <em>la forma en que organizamos la realidad</em>.</p>
<p>Durante años hemos construido sistemas que exigían estructura desde el principio. Pero la vida no empieza estructurada. La vida empieza siendo observación, matiz, relato, duda, contexto.</p>
<p>Y quizá ahora podemos permitirnos otro orden: primero la vida, después la estructura.</p>`
    },
    { // Slide 6 (5)
      label: 'Estructura · antes y ahora',
      html: `<p>Ese era precisamente uno de los grandes problemas: necesitábamos saber el problema antes de haber pasado realmente por la experiencia. Pedíamos estructura demasiado pronto.</p>
<p>Y cuando estructuras demasiado pronto, también <em>simplificas demasiado pronto</em>: decides desde el inicio qué cuenta y qué no, qué cabe y qué queda fuera.</p>
<p>Lo que empieza a cambiar ahora es la posibilidad de recorrer otro camino: primero relato, contexto, observación y comprensión; después, una estructura útil, flexible y cambiante. No renunciar a la estructura, sino hacer que llegue cuando ya está al servicio de la realidad.</p>`
    },
    { // Slide 7 (6)
      label: 'Acto III — El conocimiento',
      html: `<p>Hay un tercer cambio que me parece decisivo. Durante años hemos acumulado información, pero <em>acumular no es comprender</em>.</p>
<p>Comprender mejor exige relacionar mejor: una observación con un contexto, una necesidad con una oportunidad, una experiencia con otros conocimientos disponibles. Y ahí la IA puede ayudarnos no solo a responder, sino a conectar mejor la realidad.</p>`
    },
    { // Slide 8 (7)
      label: 'Conocimiento · antes y ahora',
      html: `<p>Durante mucho tiempo hemos hecho un gran esfuerzo por registrar, y eso ha generado datos e información. Pero muchas veces era una información rígida, dirigida y seleccionada desde el principio, <em>pensada para conservar más que para descubrir</em>.</p>
<p>Así cuesta que aparezca conocimiento real. El conocimiento útil surge cuando esa información deja de quedarse dentro, se relaciona con el exterior y abre conexiones nuevas.</p>
<p>Y eso no solo genera mejores propuestas; también puede impactar en la forma en que la comunidad percibe a las personas con discapacidad: no como realidades aisladas o encerradas en un sistema, sino como <em>personas presentes, activas y vinculadas a oportunidades reales</em> en la vida social.</p>`
    },
    { // Slide 9 (8) - PARTE 1
      label: 'Acto Final — El Modelo',
      html: `<p>Aquí llegamos al acto final. Cuando hablamos de Inteligencia Artificial, solemos poner todo el foco en el modelo que usamos.</p>
<p>Pensamos en si será ChatGPT, si será Gemini, si será Claude, o si construiremos algo propio.</p>
<p>Y sí, el modelo importa. Pero no es lo único. <em>El modelo solo procesa.</em></p>
<p class="guion__transition">Pulsa siguiente para ver qué es lo que realmente le da sentido.</p>`
    },
    { // Slide 9 (8) - PARTE 2
      label: 'Acto Final — El Ecosistema',
      html: `<p>Lo decisivo no es solo el modelo, sino <em>el ecosistema que construimos alrededor</em>.</p>
<p>El modelo procesa, pero el ecosistema orienta. Depende de nosotros.</p>
<p>Depende de la <strong>Relación</strong>, de cómo preservamos el <strong>Conocimiento</strong> y el contexto, del <strong>Propósito</strong> ético y la comunidad, de las <strong>Estructuras</strong> flexibles que permitimos.</p>
<p>Y sobre todo, de la <strong>Organización</strong>. Porque esto nos obligará a <em>reconstruir aplicaciones, procesos y sistemas</em> desde otra lógica, no solo a añadir IA encima.</p>
<p>Esa es la verdadera <em>IA Esment</em>: una capacidad organizativa propia, integrada en nuestra visión.</p>`
    },
    { // Slide 10 (9)
      label: 'Cierre',
      html: `<p>Quizá de eso iba esta conversación. No de poner más tecnología en nuestras organizaciones, sino de ver si somos capaces de usarla para <em>liberar rigidez, generar inteligencia útil y devolver dirección</em> a lo que hacemos.</p>
<p>Si este camino tiene sentido, quizá no sea para hacer organizaciones más tecnológicas, sino para hacerlas más humanas y más orientadas a su propósito.</p>
<p>Gracias.</p>`
    }
  ];

  // ---------- DOM refs ----------
  const stage     = document.getElementById('stage');
  const slides    = Array.from(document.querySelectorAll('.slide'));
  const total     = slides.length;
  const counterC  = document.getElementById('counterCurrent');
  const counterT  = document.getElementById('counterTotal');
  const prevBtn   = document.getElementById('prevBtn');
  const nextBtn   = document.getElementById('nextBtn');
  const guionBtn  = document.getElementById('guionBtn');
  const guionPnl  = document.getElementById('guionPanel');
  const guionBody = document.getElementById('guionBody');
  const guionNum  = document.getElementById('guionSlideNum');
  const guionLbl  = document.getElementById('guionSlideLabel');
  const guionClz  = document.getElementById('guionClose');
  const chrome    = document.querySelector('.chrome');

  // ---------- State ----------
  let current = 0;
  let isPart2 = false; // Estado especial para la Slide 9

  counterT.textContent = String(total).padStart(2, '0');

  // ---------- Escalado 16:9 ----------
  const SLIDE_W = 1920;
  const SLIDE_H = 1080;

  function fitStage() {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const scale = Math.min(vw / SLIDE_W, vh / SLIDE_H);
    slides.forEach((sl, i) => {
      sl.style.setProperty('--scale', scale);
      sl.style.left = '50%';
      sl.style.top  = '50%';
    });
  }

  // ---------- Navegación ----------
  function goTo(i, fromPrev = false) {
    current = Math.max(0, Math.min(total - 1, i));
    
    // Lógica especial Slide 9 (index 8)
    if (current === 8) {
      // Si venimos de la slide 10 (retrocediendo), mostramos la Parte 2.
      // Si venimos de la slide 8 (avanzando) o de salto directo, empezamos en Parte 1.
      isPart2 = fromPrev ? true : false;
    } else {
      isPart2 = false;
    }

    applyVisualState();
  }

  function applyVisualState() {
    slides.forEach((sl, idx) => {
      sl.classList.toggle('is-current', idx === current);
      sl.classList.toggle('is-prev', idx < current);
      sl.classList.toggle('is-next', idx > current);

      // Clase para la Slide 9
      if (idx === 8) {
        sl.classList.toggle('is-part-2', isPart2);
      }
    });

    counterC.textContent = String(current + 1).padStart(2, '0');
    updateGuion();
    fitStage();
  }

  function next() {
    // Interacción en 2 partes para la Slide 9
    if (current === 8 && !isPart2) {
      isPart2 = true;
      applyVisualState();
      return;
    }
    
    if (current < total - 1) {
      goTo(current + 1, false);
    }
  }

  function prev() {
    // Interacción en 2 partes para la Slide 9
    // Si estamos en Parte 2, retrocedemos a Parte 1.
    // Si no, la lógica de goTo(current=8, fromPrev=true) se encarga de dejarla en Parte 2 si venimos de la 10.
    if (current === 8 && isPart2) {
      isPart2 = false;
      applyVisualState();
      return;
    }

    if (current > 0) {
      goTo(current - 1, true);
    }
  }

  // ---------- Panel Guion ----------
  function updateGuion() {
    // Índice base para el array GUION
    let guionIndex = current;
    
    // Si estamos en Slide 9 (idx 8), el guion tiene dos entradas (8 y 9).
    // Por tanto, la Slide 10 (idx 9) usará la entrada 10.
    if (current === 8) {
      guionIndex = isPart2 ? 9 : 8;
    } else if (current > 8) {
      guionIndex = current + 1;
    }

    const g = GUION[guionIndex] || { label: '', html: '' };
    guionBody.innerHTML = g.html;
    guionLbl.textContent = g.label;
    
    // Mostrar si es Parte 1 o 2 en el contador del guion
    let slideDisplay = String(current + 1).padStart(2, '0');
    if (current === 8) {
      slideDisplay += isPart2 ? 'b' : 'a';
    }
    guionNum.textContent = `${slideDisplay} / ${String(total).padStart(2, '0')}`;
    
    guionBody.scrollTop = 0;
  }

  function toggleGuion(force) {
    const open = typeof force === 'boolean' ? force : !guionPnl.classList.contains('is-open');
    guionPnl.classList.toggle('is-open', open);
    guionPnl.setAttribute('aria-hidden', open ? 'false' : 'true');
    guionBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    chrome.classList.toggle('is-guion-open', open);
  }

  // ---------- Eventos ----------
  prevBtn.addEventListener('click', prev);
  nextBtn.addEventListener('click', next);
  guionBtn.addEventListener('click', () => toggleGuion());
  guionClz.addEventListener('click', () => toggleGuion(false));

  window.addEventListener('keydown', (e) => {
    const tag = (e.target && e.target.tagName) || '';
    if (/INPUT|TEXTAREA|SELECT/.test(tag)) return;

    switch (e.key) {
      case 'ArrowRight':
      case 'PageDown':
      case ' ':
        e.preventDefault(); next(); break;
      case 'ArrowLeft':
      case 'PageUp':
        e.preventDefault(); prev(); break;
      case 'Home':
        e.preventDefault(); goTo(0); break;
      case 'End':
        e.preventDefault(); goTo(total - 1); break;
      case 'n':
      case 'N':
        e.preventDefault(); toggleGuion(); break;
      case 'Escape':
        if (guionPnl.classList.contains('is-open')) toggleGuion(false);
        break;
      default:
        if (/^[1-9]$/.test(e.key)) {
          const idx = parseInt(e.key, 10) - 1;
          if (idx < total) goTo(idx);
        } else if (e.key === '0') {
          if (total >= 10) goTo(9);
        }
    }
  });

  window.addEventListener('resize', fitStage);

  // ---------- Init ----------
  goTo(0);
  document.fonts && document.fonts.ready.then(fitStage);
})();
