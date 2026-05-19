import { useState, useEffect, useRef, useCallback } from "react";

// ─── ESTILOS ────────────────────────────────────────────────────────────────

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --ink: #12192b;
    --bg: #f2f4f8;
    --white: #ffffff;
    --cream: #eaecf4;
    --blue: #2a5cb8;
    --blue-light: #d6e4f7;
    --blue-dark: #193a7a;
    --blue-mid: #3d6fd1;
    --green: #1a6640;
    --green-light: #d1ead9;
    --red: #8b2020;
    --red-light: #fae0e0;
    --amber: #8b5e00;
    --amber-light: #fef3d0;
    --border: #c8d0e8;
    --muted: #5a6680;
    --shadow-sm: 0 1px 3px rgba(18,25,43,0.10);
    --shadow: 0 2px 8px rgba(18,25,43,0.12);
  }

  body {
    background: var(--bg);
    color: var(--ink);
    font-family: 'Atkinson Hyperlegible', Arial, sans-serif;
    font-size: 16px;
    line-height: 1.65;
  }

  .app { max-width: 880px; margin: 0 auto; padding: 24px 16px 100px; }

  /* ── BIENVENIDA ── */
  .welcome { text-align: center; padding: 40px 16px 32px; }
  .welcome-icon { font-size: 52px; margin-bottom: 12px; }
  .welcome h1 { font-size: 1.9rem; font-weight: 700; color: var(--blue-dark); line-height: 1.2; margin-bottom: 6px; }
  .welcome-sub { font-size: 0.88rem; font-weight: 700; color: var(--blue); letter-spacing: 0.1em; text-transform: uppercase; margin-bottom: 32px; }
  .welcome-card { background: var(--white); border: 2px solid var(--border); border-radius: 10px; padding: 24px; text-align: left; margin-bottom: 28px; box-shadow: var(--shadow-sm); }
  .welcome-card h3 { font-size: 0.95rem; font-weight: 700; color: var(--blue-dark); margin-bottom: 16px; }
  .exam-table { width: 100%; border-collapse: collapse; font-size: 0.86rem; }
  .exam-table th { background: var(--blue); color: white; padding: 9px 12px; text-align: left; font-weight: 700; }
  .exam-table td { padding: 9px 12px; border-bottom: 1px solid var(--border); vertical-align: top; line-height: 1.5; }
  .exam-table tr:last-child td { border-bottom: none; }
  .exam-table tr:nth-child(even) td { background: var(--cream); }
  .start-btn { background: var(--blue); color: white; border: none; padding: 15px 48px; font-family: 'Atkinson Hyperlegible', Arial, sans-serif; font-size: 1rem; font-weight: 700; border-radius: 8px; cursor: pointer; letter-spacing: 0.03em; transition: background 0.2s, transform 0.1s; }
  .start-btn:hover { background: var(--blue-dark); transform: translateY(-1px); }
  .start-btn:active { transform: translateY(0); }

  /* ── TIMER ── */
  .timer-bar { position: sticky; top: 0; z-index: 100; background: var(--white); border-bottom: 2px solid var(--border); padding: 10px 18px; display: flex; align-items: center; gap: 14px; box-shadow: var(--shadow); }
  .timer-clock { font-size: 1.45rem; font-weight: 700; min-width: 70px; color: var(--blue-dark); font-variant-numeric: tabular-nums; }
  .timer-clock.urgent { color: var(--red); }
  .timer-track { flex: 1; height: 8px; background: var(--cream); border-radius: 4px; overflow: hidden; border: 1px solid var(--border); }
  .timer-fill { height: 100%; border-radius: 4px; transition: width 1s linear, background 1s; }
  .timer-btn { background: var(--cream); border: 1px solid var(--border); padding: 5px 14px; border-radius: 5px; font-family: 'Atkinson Hyperlegible', Arial, sans-serif; font-size: 0.8rem; font-weight: 700; cursor: pointer; color: var(--ink); transition: all 0.15s; }
  .timer-btn:hover { background: var(--blue-light); border-color: var(--blue); }
  .timer-label { font-size: 0.75rem; color: var(--muted); font-weight: 700; }

  /* ── SECCIONES ── */
  .section { background: var(--white); border: 2px solid var(--border); border-radius: 10px; margin-bottom: 24px; overflow: hidden; box-shadow: var(--shadow-sm); }
  .section-hd { background: var(--blue); padding: 14px 20px; display: flex; align-items: center; gap: 12px; }
  .section-num { font-size: 1.5rem; font-weight: 700; color: rgba(255,255,255,0.45); line-height: 1; }
  .section-title { font-size: 1rem; font-weight: 700; color: white; }
  .section-pts { margin-left: auto; font-size: 0.78rem; font-weight: 700; color: rgba(255,255,255,0.9); background: rgba(255,255,255,0.18); padding: 3px 10px; border-radius: 20px; white-space: nowrap; }
  .section-body { padding: 20px; }

  /* ── AUDICIONES ── */
  .hint-text { font-size: 0.85rem; color: var(--muted); margin-bottom: 16px; font-weight: 400; }
  .audio-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 20px; }
  @media(max-width:580px){ .audio-grid { grid-template-columns: 1fr; } }
  .audio-card { background: var(--cream); border: 2px solid var(--border); border-radius: 8px; overflow: hidden; transition: border-color 0.15s; }
  .audio-card.selected { border-color: var(--blue); }
  .audio-label { padding: 9px 12px; font-size: 0.9rem; font-weight: 700; color: var(--blue-dark); background: var(--blue-light); border-bottom: 1px solid var(--border); display: flex; align-items: center; gap: 10px; cursor: pointer; }
  .audio-label input[type=checkbox] { width: 18px; height: 18px; accent-color: var(--blue); cursor: pointer; flex-shrink: 0; }
  .audio-link-wrap { padding: 10px 12px; }
  .yt-link-btn { display: inline-block; background: #cc0000; color: white; font-family: 'Atkinson Hyperlegible', Arial, sans-serif; font-size: 0.88rem; font-weight: 700; padding: 9px 18px; border-radius: 6px; text-decoration: none; transition: background 0.15s; }
  .yt-link-btn:hover { background: #aa0000; }
  .audio-note { font-size: 0.72rem; color: var(--muted); padding: 0 10px 8px; }
  .audio-panel { margin-top: 4px; padding: 16px; background: var(--cream); border: 2px solid var(--border); border-radius: 8px; }
  .audio-panel-title { font-size: 0.93rem; font-weight: 700; color: var(--blue-dark); margin-bottom: 12px; }
  .palabras-hint { font-size: 0.8rem; font-weight: 700; color: var(--blue); margin-bottom: 10px; }
  .palabras-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 8px; margin-bottom: 14px; }
  @media(max-width:480px){ .palabras-grid { grid-template-columns: repeat(2,1fr); } }
  .pal-btn { padding: 9px 6px; border: 2px solid var(--border); border-radius: 6px; background: white; font-family: 'Atkinson Hyperlegible', Arial, sans-serif; font-size: 0.83rem; cursor: pointer; transition: all 0.15s; text-align: center; line-height: 1.3; color: var(--ink); }
  .pal-btn:hover:not(.pal-disabled) { border-color: var(--blue); background: var(--blue-light); }
  .pal-btn.pal-sel { background: var(--green); color: white; border-color: var(--green); font-weight: 700; }
  .pal-btn.pal-disabled { opacity: 0.35; cursor: not-allowed; }

  /* ── TEXTAREA ── */
  textarea {
    display: block; width: 100%;
    background: white; border: 2px solid var(--border); border-radius: 6px;
    padding: 10px 13px;
    font-family: 'Atkinson Hyperlegible', Arial, sans-serif;
    font-size: 0.93rem; line-height: 1.7; color: var(--ink);
    resize: vertical; min-height: 108px;
  }
  textarea:focus { outline: none; border-color: var(--blue); box-shadow: 0 0 0 3px var(--blue-light); }
  textarea::placeholder { color: #9aaac0; }
  .char-count { font-size: 0.72rem; color: var(--muted); text-align: right; margin-top: 4px; }
  .field-label { font-size: 0.8rem; font-weight: 700; color: var(--blue); display: block; margin-bottom: 6px; }

  /* ── TEST ── */
  .test-q { margin-bottom: 22px; }
  .test-q-text { font-size: 0.95rem; font-weight: 700; color: var(--ink); margin-bottom: 10px; }
  .test-q-num { color: var(--blue); }
  .opciones { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
  @media(max-width:480px){ .opciones { grid-template-columns: 1fr; } }
  .op-btn { padding: 10px 14px; border: 2px solid var(--border); border-radius: 6px; background: white; text-align: left; font-family: 'Atkinson Hyperlegible', Arial, sans-serif; font-size: 0.87rem; cursor: pointer; transition: all 0.15s; display: flex; align-items: flex-start; gap: 10px; color: var(--ink); }
  .op-btn:hover:not(.op-sel) { border-color: var(--blue); background: var(--blue-light); }
  .op-btn.op-sel { background: var(--blue); color: white; border-color: var(--blue-dark); font-weight: 700; }
  .op-letter { font-weight: 700; font-size: 0.85rem; opacity: 0.65; min-width: 18px; flex-shrink: 0; margin-top: 1px; }
  .op-btn.op-sel .op-letter { opacity: 0.85; }
  .divider { border: none; border-top: 2px solid var(--border); margin: 20px 0; }

  /* ── TERMINOS ── */
  .terminos-counter { font-size: 0.83rem; font-weight: 700; color: var(--blue); margin-bottom: 14px; background: var(--blue-light); display: inline-block; padding: 4px 14px; border-radius: 20px; }
  .termino-item { border: 2px solid var(--border); border-radius: 8px; margin-bottom: 10px; overflow: hidden; transition: border-color 0.15s; }
  .termino-item.selected { border-color: var(--blue); }
  .termino-hd { padding: 12px 14px; background: var(--cream); display: flex; align-items: center; gap: 12px; cursor: pointer; transition: background 0.15s; }
  .termino-hd:hover { background: var(--blue-light); }
  .termino-hd input[type=checkbox] { width: 18px; height: 18px; accent-color: var(--blue); flex-shrink: 0; }
  .termino-name { font-size: 0.95rem; font-weight: 700; color: var(--ink); }
  .termino-body { padding: 14px; border-top: 2px solid var(--border); background: white; }
  .termino-hint { font-size: 0.8rem; font-weight: 700; color: var(--blue); margin-bottom: 8px; }

  /* ── TEMA ── */
  .tema-opts { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 16px; }
  @media(max-width:540px){ .tema-opts { grid-template-columns: 1fr; } }
  .tema-card { border: 2px solid var(--border); border-radius: 8px; overflow: hidden; cursor: pointer; transition: border-color 0.15s, box-shadow 0.15s; }
  .tema-card:hover { border-color: var(--blue-mid); }
  .tema-card.sel { border-color: var(--blue); box-shadow: 0 0 0 3px var(--blue-light); }
  .tema-card-hd { padding: 11px 14px; background: var(--cream); border-bottom: 1px solid var(--border); display: flex; align-items: center; gap: 10px; font-size: 0.93rem; font-weight: 700; color: var(--blue-dark); }
  .tema-card.sel .tema-card-hd { background: var(--blue-light); }
  .tema-card-hd input[type=radio] { accent-color: var(--blue); width: 16px; height: 16px; flex-shrink: 0; }
  .tema-card-body { padding: 12px 14px; font-size: 0.86rem; line-height: 1.6; }
  .tema-card-body .t-title { font-weight: 700; display: block; margin-bottom: 8px; color: var(--ink); }
  .tema-card-body .t-img { background: var(--cream); border-left: 3px solid var(--blue); padding: 6px 10px; border-radius: 0 4px 4px 0; font-size: 0.82rem; color: var(--muted); margin-bottom: 8px; display: block; }
  .tema-card-body .t-ep-label { font-size: 0.78rem; font-weight: 700; color: var(--blue); display: block; margin-bottom: 5px; }
  .epigrafes { list-style: none; }
  .epigrafes li { padding: 3px 0 3px 14px; position: relative; font-size: 0.83rem; color: #4a5570; }
  .epigrafes li::before { content: '·'; position: absolute; left: 3px; color: var(--blue); font-weight: 700; }
  .tema-write { margin-top: 16px; }

  /* ── ENVIAR ── */
  .submit-wrap { text-align: center; padding: 28px 0 8px; }
  .submit-btn { background: var(--green); color: white; border: none; padding: 15px 52px; font-family: 'Atkinson Hyperlegible', Arial, sans-serif; font-size: 1rem; font-weight: 700; border-radius: 8px; cursor: pointer; transition: opacity 0.2s, transform 0.1s; }
  .submit-btn:hover { opacity: 0.88; transform: translateY(-1px); }
  .submit-btn:active { transform: translateY(0); }

  /* ── INFORME ── */
  .informe-wrap { background: var(--white); border: 2px solid var(--border); border-radius: 10px; overflow: hidden; box-shadow: var(--shadow); }
  .informe-hd { background: var(--blue-dark); color: white; padding: 26px 28px 20px; }
  .informe-hd h2 { font-size: 1.45rem; font-weight: 700; margin-bottom: 4px; }
  .informe-hd p { opacity: 0.72; font-size: 0.87rem; }
  .scores-grid { display: grid; grid-template-columns: repeat(4,1fr); gap: 1px; background: var(--border); margin: 20px; border-radius: 8px; overflow: hidden; border: 2px solid var(--border); }
  @media(max-width:540px){ .scores-grid { grid-template-columns: repeat(2,1fr); } }
  .score-cell { background: white; padding: 14px 10px; text-align: center; }
  .score-label { font-size: 0.68rem; color: var(--muted); text-transform: uppercase; letter-spacing: 0.09em; margin-bottom: 4px; font-weight: 700; }
  .score-val { font-size: 1.9rem; color: var(--ink); font-weight: 700; line-height: 1; }
  .score-max { font-size: 0.72rem; color: #999; margin-top: 2px; }
  .score-total { background: var(--blue); }
  .score-total .score-label, .score-total .score-max { color: rgba(255,255,255,0.72); }
  .score-total .score-val { color: white; }
  .informe-body { padding: 0 20px 20px; }
  .inf-section { margin-bottom: 14px; padding: 16px; background: var(--cream); border: 2px solid var(--border); border-radius: 8px; border-left: 4px solid var(--blue); }
  .inf-section h4 { font-size: 0.82rem; font-weight: 700; color: var(--blue-dark); margin-bottom: 8px; text-transform: uppercase; letter-spacing: 0.07em; }
  .inf-section p { font-size: 0.91rem; line-height: 1.8; color: var(--ink); }
  .loading-inf { text-align: center; padding: 36px; color: var(--blue); font-weight: 700; }
  .loading-dots::after { content: '.'; animation: dots 1.5s infinite; }
  @keyframes dots { 0%,20%{content:'.'} 40%{content:'..'} 60%,100%{content:'...'} }
  .informe-actions { padding: 0 20px 24px; display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; }
  .act-btn { padding: 11px 28px; border-radius: 7px; font-family: 'Atkinson Hyperlegible', Arial, sans-serif; font-size: 0.93rem; font-weight: 700; cursor: pointer; transition: all 0.15s; }
  .act-btn.primary { background: var(--blue); color: white; border: none; }
  .act-btn.primary:hover { background: var(--blue-dark); }
  .act-btn.secondary { background: white; color: var(--ink); border: 2px solid var(--border); }
  .act-btn.secondary:hover { background: var(--cream); }
  .act-btn.pdf-btn { background: var(--red); color: white; border: none; }
  .act-btn.pdf-btn:hover { opacity: 0.88; }

  /* ── PRINT ── */
  @media print {
    .timer-bar, .submit-wrap, .informe-actions, .audio-iframe-wrap { display: none !important; }
    body { background: white; }
    .app { max-width: 100%; padding: 0; }
    .section, .informe-wrap { box-shadow: none; border: 1px solid #ccc; page-break-inside: avoid; }
  }
`;

// ─── AUDICIONES ─────────────────────────────────────────────────────────────

const AUDICIONES = [
  // ── U3 EDAD MEDIA ──
  {
    id: "Introito – Misa de Navidad",
    ytId: "sp-fWQxbtq0",
    periodo: "Edad Media",
    palabras: [
      { texto: "Canto gregoriano", correcta: true },
      { texto: "Monodica", correcta: true },
      { texto: "Ritmo libre", correcta: true },
      { texto: "Polifonica", correcta: false },
      { texto: "Bajo continuo", correcta: false },
      { texto: "Opera", correcta: false },
      { texto: "Dodecafonismo", correcta: false },
      { texto: "Big band", correcta: false },
      { texto: "Lied", correcta: false },
    ],
    respuestaModelo: `Obra perteneciente al canto gregoriano medieval, concretamente al Propio de la Misa del dia de Navidad (Introito). Se trata de una melodia monodica en latin, interpretada sin acompanamiento instrumental. El ritmo es libre y depende del texto liturgico, sin pulso marcado ni compas regular. El diseno melodico es principalmente neumatico, con movimiento por grados conjuntos y modos eclesiasticos. Su caracter solemne y meditativo refleja la funcion religiosa de la musica en la Edad Media. La notacion aparece en forma de neumas sobre tetragrama.`
  },
  {
    id: "Gradual – Misa de Navidad (Viderunt Omnes)",
    ytId: "EN73kO2_PZA",
    periodo: "Edad Media",
    palabras: [
      { texto: "Canto gregoriano", correcta: true },
      { texto: "Melismatico", correcta: true },
      { texto: "Monodico", correcta: true },
      { texto: "Polifonico", correcta: false },
      { texto: "Barroco", correcta: false },
      { texto: "Jazz", correcta: false },
      { texto: "Aria", correcta: false },
      { texto: "Serialismo", correcta: false },
      { texto: "Organum", correcta: false },
    ],
    respuestaModelo: `Fragmento gregoriano perteneciente al Propio de la Misa de Navidad, concretamente el Gradual Viderunt Omnes. A diferencia del Introito, el Gradual es la pieza gregoriana mas elaborada y virtuosa: destaca por sus abundantes melismas, con largas series de notas sobre una sola silaba, lo que le confiere un caracter mas ornamentado y contemplativo. La textura es monodica, el canto en latin y el ritmo libre, ligado al texto. Refleja la distincion entre los distintos grados de ornamentacion del repertorio gregoriano: silabico, neumatico y melismatico.`
  },
  {
    id: "Santa Maria Strela do dia – Alfonso X",
    ytId: "0x9tX_AyFT0",
    periodo: "Edad Media",
    palabras: [
      { texto: "Cantiga", correcta: true },
      { texto: "Alfonso X el Sabio", correcta: true },
      { texto: "Monodica", correcta: true },
      { texto: "Polifonica", correcta: false },
      { texto: "Fuga", correcta: false },
      { texto: "Bajo continuo", correcta: false },
      { texto: "Organum", correcta: false },
      { texto: "Dodecafonismo", correcta: false },
      { texto: "Big band", correcta: false },
    ],
    respuestaModelo: `Cantiga medieval del siglo XIII vinculada a Alfonso X el Sabio. Presenta una melodia monodica en galaicoportugues con ritmo mas regular y marcado que el gregoriano. La estructura estrofica con estribillo facilita la memorizacion y participacion. Se aprecia influencia de la musica trovadoresca y posible acompanamiento instrumental. Refleja la union entre musica religiosa y cultura cortesana medieval, siendo las Cantigas de Santa Maria una de las fuentes mas importantes de la musica medieval hispanica.`
  },
  {
    id: "Sederunt Principes – Perotin",
    ytId: "EMyWnCf2Anc",
    periodo: "Edad Media",
    palabras: [
      { texto: "Organum quadruplum", correcta: true },
      { texto: "Ars Antiqua", correcta: true },
      { texto: "Escuela de Notre Dame", correcta: true },
      { texto: "Canto gregoriano", correcta: false },
      { texto: "Clasicismo", correcta: false },
      { texto: "Jazz", correcta: false },
      { texto: "Lied", correcta: false },
      { texto: "Serialismo", correcta: false },
      { texto: "Big band", correcta: false },
    ],
    respuestaModelo: `Obra perteneciente a la Escuela de Notre Dame y ejemplo de organum quadruplum compuesto por Perotin. Presenta textura polifonica a cuatro voces (tenor, duplum, triplum y quadruplum) sobre un canto gregoriano usado como cantus firmus en notas largas. Las voces superiores realizan largos melismas y utilizan ritmos modales. La sonoridad resulta densa y monumental, adecuada para grandes catedrales. Refleja el nacimiento de la polifonia medieval y el Ars Antiqua en el siglo XII.`
  },
  // ── U4 RENACIMIENTO ──
  {
    id: "Ave Maria – Josquin des Prez",
    ytId: "FNbIyFlvxlk",
    periodo: "Renacimiento",
    palabras: [
      { texto: "Motete", correcta: true },
      { texto: "Contrapunto imitativo", correcta: true },
      { texto: "Renacimiento", correcta: true },
      { texto: "Bajo continuo", correcta: false },
      { texto: "Aria da capo", correcta: false },
      { texto: "Jazz", correcta: false },
      { texto: "Dodecafonismo", correcta: false },
      { texto: "Big band", correcta: false },
      { texto: "Serialismo", correcta: false },
    ],
    respuestaModelo: `Motete religioso renacentista compuesto por Josquin des Prez, maximo representante de la Escuela Franco-Flamenca. Presenta textura polifonica e imitativa: las voces entran por pares sucesivos repitiendo el mismo motivo, tecnica caracteristica de Josquin. El texto en latin se entiende con claridad gracias al tratamiento equilibrado de las voces. La musica busca equilibrio, claridad y belleza sonora. Refleja el humanismo musical renacentista y la perfeccion del contrapunto imitativo flamenco.`
  },
  {
    id: "O vos omnes – Tomas Luis de Victoria",
    ytId: "pX8BUfe8fnQ",
    periodo: "Renacimiento",
    palabras: [
      { texto: "Motete", correcta: true },
      { texto: "Polifonia", correcta: true },
      { texto: "Contrarreforma", correcta: true },
      { texto: "Bajo continuo", correcta: false },
      { texto: "Aria", correcta: false },
      { texto: "Jazz", correcta: false },
      { texto: "Dodecafonismo", correcta: false },
      { texto: "Big band", correcta: false },
      { texto: "Lied", correcta: false },
    ],
    respuestaModelo: `Motete religioso del Renacimiento espanol compuesto por Tomas Luis de Victoria. Utiliza contrapunto imitativo y una polifonia equilibrada entre las cuatro voces mixtas sin acompanamiento instrumental. Destaca la expresividad conseguida mediante disonancias y cambios de intensidad. La obra mantiene un caracter espiritual y recogido propio de la musica de la Contrarreforma siguiendo las directrices del Concilio de Trento y el estilo de su maestro Palestrina. Refleja la importancia de la musica sacra espanola en el siglo XVI.`
  },
  {
    id: "Tan buen ganadico – Juan del Encina",
    ytId: "sKt9hGOr2eU",
    periodo: "Renacimiento",
    palabras: [
      { texto: "Villancico", correcta: true },
      { texto: "Homofonia", correcta: true },
      { texto: "Musica profana", correcta: true },
      { texto: "Motete", correcta: false },
      { texto: "Bajo continuo", correcta: false },
      { texto: "Jazz", correcta: false },
      { texto: "Dodecafonismo", correcta: false },
      { texto: "Big band", correcta: false },
      { texto: "Aria", correcta: false },
    ],
    respuestaModelo: `Villancico renacentista de caracter profano compuesto por Juan del Encina. Presenta melodia sencilla, ritmo regular y textura principalmente homofonica, facilitando la comprension del texto en castellano. El lenguaje musical es cercano a la musica popular y cortesana de la epoca. La obra tiene caracter ligero y danzable. Refleja el desarrollo de la musica profana en lengua vernacula durante el Renacimiento hispano y el genero del villancico, con su estructura de estribillo y copla.`
  },
  {
    id: "Ecco mormorar l'onde – Monteverdi",
    ytId: "YUgIJ212IVg",
    periodo: "Renacimiento",
    palabras: [
      { texto: "Madrigal", correcta: true },
      { texto: "Madrigalismos", correcta: true },
      { texto: "Polifonia", correcta: true },
      { texto: "Bajo continuo", correcta: false },
      { texto: "Aria", correcta: false },
      { texto: "Jazz", correcta: false },
      { texto: "Dodecafonismo", correcta: false },
      { texto: "Big band", correcta: false },
      { texto: "Canto gregoriano", correcta: false },
    ],
    respuestaModelo: `Madrigal renacentista tardio de Monteverdi. Presenta textura polifonica y uso de madrigalismos, es decir, recursos musicales que describen el texto poetico: las voces imitan sonidos de las olas mediante entradas imitativas y movimientos ondulantes. La obra busca una mayor expresividad emocional vinculando musica y poesia. Refleja la transicion del Renacimiento al Barroco y el madrigal como forma profana por excelencia del Renacimiento italiano.`
  },
  {
    id: "Belle qui tiens ma vie – Arbeau",
    ytId: "39yx7-HhHe8",
    periodo: "Renacimiento",
    palabras: [
      { texto: "Pavana", correcta: true },
      { texto: "Danza cortesana", correcta: true },
      { texto: "Compas binario", correcta: true },
      { texto: "Fuga", correcta: false },
      { texto: "Bajo continuo", correcta: false },
      { texto: "Jazz", correcta: false },
      { texto: "Dodecafonismo", correcta: false },
      { texto: "Big band", correcta: false },
      { texto: "Madrigal", correcta: false },
    ],
    respuestaModelo: `Pavana renacentista francesa vinculada a la danza cortesana, recogida en el tratado Orchesographie de Toinot Arbeau. Utiliza ritmo binario pausado y melodias elegantes y simetricas. La textura es sencilla y predominantemente homofonica. El caracter es refinado y ceremonial, adecuado para el baile noble. Refleja la importancia de la danza en las cortes renacentistas y el papel de los tratados de danza como fuente para conocer la practica coreografica del siglo XVI.`
  },
  // ── U5 BARROCO ──
  {
    id: "El Verano – Vivaldi",
    ytId: "cFldyuzX-E4",
    periodo: "Barroco",
    palabras: [
      { texto: "Concerto", correcta: true },
      { texto: "Bajo continuo", correcta: true },
      { texto: "Musica descriptiva", correcta: true },
      { texto: "Fuga", correcta: false },
      { texto: "Opera", correcta: false },
      { texto: "Jazz", correcta: false },
      { texto: "Dodecafonismo", correcta: false },
      { texto: "Big band", correcta: false },
      { texto: "Lied", correcta: false },
    ],
    respuestaModelo: `Tercer movimiento del concerto El Verano de Las Cuatro Estaciones de Vivaldi, ejemplo de musica programatica barroca. Se aprecia el contraste entre el violin solista y la orquesta (ripieno), caracteristico del concerto solistico con forma de ritornello. El ritmo es muy rapido y continuo, describiendo musicalmente una tormenta de verano. Destaca el virtuosismo extremo del violin y el uso constante del bajo continuo. Refleja el gusto barroco por el contraste, el dramatismo y la musica descriptiva.`
  },
  {
    id: "Toccata y Fuga en Re menor – Bach",
    ytId: "bOWi8tOf5FA",
    periodo: "Barroco",
    palabras: [
      { texto: "Organo", correcta: true },
      { texto: "Barroco", correcta: true },
      { texto: "Fuga", correcta: true },
      { texto: "Violin", correcta: false },
      { texto: "Jazz", correcta: false },
      { texto: "Dodecafonismo", correcta: false },
      { texto: "Big band", correcta: false },
      { texto: "Lied", correcta: false },
      { texto: "Opera", correcta: false },
    ],
    respuestaModelo: `Obra barroca para organo de tubos compuesta por Bach en el contexto de la musica luterana alemana. La tocata presenta caracter libre, improvisatorio y virtuoso, con grandes arpegios y escalas descendentes. La fuga utiliza contrapunto imitativo riguroso: un sujeto es presentado, respondido a la quinta e imitado sucesivamente por las voces. La textura polifonica es compleja y los contrastes dinamicos muy marcados. Refleja la perfeccion tecnica y espiritual del Barroco aleman.`
  },
  {
    id: "Erbarme dich – Pasion segun San Mateo – Bach",
    ytId: "dHCEEujUNKk",
    periodo: "Barroco",
    palabras: [
      { texto: "Aria", correcta: true },
      { texto: "Teoria de los afectos", correcta: true },
      { texto: "Bajo continuo", correcta: true },
      { texto: "Jazz", correcta: false },
      { texto: "Dodecafonismo", correcta: false },
      { texto: "Big band", correcta: false },
      { texto: "Lied", correcta: false },
      { texto: "Pavana", correcta: false },
      { texto: "Villancico", correcta: false },
    ],
    respuestaModelo: `Aria barroca de caracter religioso perteneciente a la Pasion segun San Mateo de Bach. La voz solista dialoga con el violin en una melodia muy expresiva y ornamentada. El acompanamiento utiliza bajo continuo y ritmo lento, reforzando el sentimiento de dolor y recogimiento. Bach emplea cromatismos y recursos propios de la teoria de los afectos: el modo menor, los descensos melodicos y las disonancias expresan el sufrimiento y el arrepentimiento. Refleja la profundidad emocional de la musica barroca religiosa.`
  },
  {
    id: "Aleluya – El Mesias – Haendel",
    ytId: "IUZEtVbJT5c",
    periodo: "Barroco",
    palabras: [
      { texto: "Oratorio", correcta: true },
      { texto: "Coro", correcta: true },
      { texto: "Barroco", correcta: true },
      { texto: "Jazz", correcta: false },
      { texto: "Dodecafonismo", correcta: false },
      { texto: "Big band", correcta: false },
      { texto: "Lied", correcta: false },
      { texto: "Pavana", correcta: false },
      { texto: "Aria da capo", correcta: false },
    ],
    respuestaModelo: `Coro perteneciente al oratorio barroco El Mesias de Haendel. Alterna pasajes homofonicos con otros contrapuntisticos, creando gran brillantez sonora. La orquesta y el bajo continuo acompanan al coro reforzando el caracter triunfal. Se utilizan contrastes dinamicos y repeticiones del texto para aumentar la intensidad. Refleja la monumentalidad de la musica barroca inglesa y el genero del oratorio como alternativa religiosa a la opera, sin escenificacion.`
  },
  {
    id: "Canarios – Gaspar Sanz",
    ytId: "BC7JNE8TdmY",
    periodo: "Barroco",
    palabras: [
      { texto: "Guitarra barroca", correcta: true },
      { texto: "Danza", correcta: true },
      { texto: "Barroco espanol", correcta: true },
      { texto: "Jazz", correcta: false },
      { texto: "Dodecafonismo", correcta: false },
      { texto: "Big band", correcta: false },
      { texto: "Lied", correcta: false },
      { texto: "Oratorio", correcta: false },
      { texto: "Fuga", correcta: false },
    ],
    respuestaModelo: `Pieza instrumental barroca espanola para guitarra compuesta por Gaspar Sanz. Presenta ritmo vivo y repetitivo relacionado con una danza popular de origen canario. Se utilizan rasgueados, variaciones y un acompanamiento basado en patrones repetitivos sobre ostinato armonico. El caracter es alegre y danzable. Refleja la influencia de la musica popular en el Barroco espanol y la importancia de la guitarra como instrumento nacional en el siglo XVII.`
  },
  {
    id: "Lamento de Orfeo – L'Orfeo – Monteverdi",
    ytId: "b2y4oIRn-3g",
    periodo: "Barroco",
    palabras: [
      { texto: "Opera", correcta: true },
      { texto: "Monodia acompanada", correcta: true },
      { texto: "Bajo continuo", correcta: true },
      { texto: "Jazz", correcta: false },
      { texto: "Dodecafonismo", correcta: false },
      { texto: "Big band", correcta: false },
      { texto: "Lied", correcta: false },
      { texto: "Coral luterano", correcta: false },
      { texto: "Organum", correcta: false },
    ],
    respuestaModelo: `Fragmento perteneciente a una de las primeras operas barrocas, L'Orfeo de Monteverdi. Utiliza monodia acompanada y bajo continuo para destacar la expresividad del texto. La melodia vocal es muy dramatica y flexible, adaptandose a las emociones del personaje. La musica busca conmover al oyente mediante contrastes expresivos y cromatismos. Refleja el nacimiento de la opera en el Barroco y los principios de la Camerata Bardi: subordinar la musica al texto y expresar las emociones de forma natural.`
  },
  // ── U6 CLASICISMO ──
  {
    id: "Sinfonia n40 – Mozart",
    ytId: "yxYMzLgDWOs",
    periodo: "Clasicismo",
    palabras: [
      { texto: "Forma sonata", correcta: true },
      { texto: "Sinfonia clasica", correcta: true },
      { texto: "Orquesta clasica", correcta: true },
      { texto: "Bajo continuo", correcta: false },
      { texto: "Jazz", correcta: false },
      { texto: "Dodecafonismo", correcta: false },
      { texto: "Big band", correcta: false },
      { texto: "Lied", correcta: false },
      { texto: "Organum", correcta: false },
    ],
    respuestaModelo: `Primera sinfonia en sol menor de Mozart, obra representativa del Clasicismo vienes. El primer tema, agitado y sincopado, contrasta con el segundo, mas lirico, siguiendo la forma sonata (exposicion, desarrollo, reexposicion). La orquesta clasica mantiene equilibrio entre cuerdas y vientos. Aunque respeta la claridad formal y las frases simetricas del Clasicismo, el tono menor aporta un dramatismo inusual. Refleja la profundidad expresiva que Mozart alcanzo dentro del ideal clasico de equilibrio y proporcion.`
  },
  {
    id: "Che faro senza Euridice – Gluck",
    ytId: "Z8dIevs0VlU",
    periodo: "Clasicismo",
    palabras: [
      { texto: "Reforma operistica", correcta: true },
      { texto: "Clasicismo", correcta: true },
      { texto: "Aria", correcta: true },
      { texto: "Bajo continuo", correcta: false },
      { texto: "Jazz", correcta: false },
      { texto: "Dodecafonismo", correcta: false },
      { texto: "Big band", correcta: false },
      { texto: "Fuga", correcta: false },
      { texto: "Organum", correcta: false },
    ],
    respuestaModelo: `Aria perteneciente a Orfeo y Euridice de Gluck, obra emblematica de la reforma operistica. La melodia es sencilla y expresiva, evitando el exceso de ornamentacion barroca. La orquesta acompana discretamente para dar importancia al texto y a la emocion. El ritmo es regular y el caracter melancolico. Refleja los ideales de naturalidad, claridad y expresion dramatica autentica del Clasicismo, y la reforma de Gluck que subordina el virtuosismo a la expresion emocional.`
  },
  {
    id: "Der Holle Rache – La Flauta Magica – Mozart",
    ytId: "YuBeBjqKSGQ",
    periodo: "Clasicismo",
    palabras: [
      { texto: "Opera", correcta: true },
      { texto: "Coloratura", correcta: true },
      { texto: "Clasicismo", correcta: true },
      { texto: "Bajo continuo", correcta: false },
      { texto: "Jazz", correcta: false },
      { texto: "Dodecafonismo", correcta: false },
      { texto: "Big band", correcta: false },
      { texto: "Fuga", correcta: false },
      { texto: "Organum", correcta: false },
    ],
    respuestaModelo: `Aria de gran virtuosismo vocal de la Reina de la Noche perteneciente a La Flauta Magica de Mozart, singspiel del Clasicismo. La soprano realiza notas muy agudas y rapidas coloraturas, demostrando gran dificultad tecnica. La orquesta refuerza el dramatismo y la tension emocional. A pesar del virtuosismo, la estructura mantiene claridad clasica con frases simetricas. Refleja la importancia de la opera en el Clasicismo y la variedad de registros expresivos que Mozart dominaba.`
  },
  {
    id: "Fandango – Quinteto con guitarra – Boccherini",
    ytId: "IgEaS_d6qUE",
    periodo: "Clasicismo",
    palabras: [
      { texto: "Musica de camara", correcta: true },
      { texto: "Clasicismo", correcta: true },
      { texto: "Elementos populares espanoles", correcta: true },
      { texto: "Bajo continuo", correcta: false },
      { texto: "Jazz", correcta: false },
      { texto: "Dodecafonismo", correcta: false },
      { texto: "Big band", correcta: false },
      { texto: "Fuga", correcta: false },
      { texto: "Organum", correcta: false },
    ],
    respuestaModelo: `Obra cameristica del Clasicismo con influencia de la musica espanola compuesta por Boccherini. Presenta ritmo vivo y marcado, adecuado para la danza del fandango, con protagonismo de la guitarra y uso de castanuelas. La textura es clara y equilibrada, tipica del estilo clasico. Refleja la incorporacion de elementos populares y folkloricos a la musica culta y la importancia de la musica de camara en el Clasicismo, con el quinteto como agrupacion caracteristica.`
  },
  {
    id: "Quinta Sinfonia – Beethoven",
    ytId: "SSypujlLlNI",
    periodo: "Clasicismo",
    palabras: [
      { texto: "Sinfonia", correcta: true },
      { texto: "Forma sonata", correcta: true },
      { texto: "Transicion al Romanticismo", correcta: true },
      { texto: "Bajo continuo", correcta: false },
      { texto: "Jazz", correcta: false },
      { texto: "Dodecafonismo", correcta: false },
      { texto: "Big band", correcta: false },
      { texto: "Lied", correcta: false },
      { texto: "Organum", correcta: false },
    ],
    respuestaModelo: `Sinfonia de transicion entre Clasicismo y Romanticismo. El famoso motivo inicial de cuatro notas (tres cortas y una larga) se repite y transforma continuamente, dando unidad tematica a la obra. La orquesta utiliza fuertes contrastes dinamicos y gran intensidad ritmica. Aunque mantiene la forma sonata, la expresividad es mucho mas dramatica que en Haydn o Mozart. Refleja el nuevo lenguaje heroico de Beethoven y su papel como puente entre los dos grandes periodos musicales.`
  },
  {
    id: "Claro de luna – Beethoven",
    ytId: "qCBFDmGvQpc",
    periodo: "Clasicismo",
    palabras: [
      { texto: "Sonata para piano", correcta: true },
      { texto: "Romanticismo temprano", correcta: true },
      { texto: "Melodia acompanada", correcta: true },
      { texto: "Bajo continuo", correcta: false },
      { texto: "Jazz", correcta: false },
      { texto: "Dodecafonismo", correcta: false },
      { texto: "Big band", correcta: false },
      { texto: "Fuga", correcta: false },
      { texto: "Organum", correcta: false },
    ],
    respuestaModelo: `Sonata para piano de caracter intimo y expresivo. Presenta una melodia lenta y cantabile sobre un acompanamiento arpegiado continuo en la mano izquierda. El ritmo es tranquilo y la dinamica suave, creando una atmosfera melancolica. La obra prioriza la expresion emocional frente al equilibrio clasico tradicional, con la textura de melodia acompanada caracteristica del Clasicismo. Anticipa rasgos del Romanticismo en su libertad expresiva e intimismo.`
  },
  // ── U7 ROMANTICISMO ──
  {
    id: "Ecco ridente – El Barbero de Sevilla – Rossini",
    ytId: "SIfz8fNQw0U",
    periodo: "Romanticismo",
    palabras: [
      { texto: "Bel canto", correcta: true },
      { texto: "Opera italiana", correcta: true },
      { texto: "Virtuosismo vocal", correcta: true },
      { texto: "Bajo continuo", correcta: false },
      { texto: "Jazz", correcta: false },
      { texto: "Dodecafonismo", correcta: false },
      { texto: "Big band", correcta: false },
      { texto: "Fuga", correcta: false },
      { texto: "Organum", correcta: false },
    ],
    respuestaModelo: `Aria de opera italiana perteneciente al estilo bel canto de Rossini. Presenta melodia brillante y ornamentada, pensada para el lucimiento vocal del tenor. La orquesta acompana con ligereza y ritmo dinamico. El caracter es elegante y expresivo, con ornamentos y cadenzas caracteristicos del bel canto. Refleja la importancia de la melodia y el virtuosismo en la opera romantica italiana y el papel de Rossini como maestro del genero en el primer tercio del siglo XIX.`
  },
  {
    id: "Marcha triunfal – Aida – Verdi",
    ytId: "HqNa9Cpa3L8",
    periodo: "Romanticismo",
    palabras: [
      { texto: "Opera romantica", correcta: true },
      { texto: "Orquesta romantica", correcta: true },
      { texto: "Gran espectaculo", correcta: true },
      { texto: "Bajo continuo", correcta: false },
      { texto: "Jazz", correcta: false },
      { texto: "Dodecafonismo", correcta: false },
      { texto: "Big band", correcta: false },
      { texto: "Fuga", correcta: false },
      { texto: "Canto gregoriano", correcta: false },
    ],
    respuestaModelo: `Fragmento operistico de gran espectacularidad perteneciente a Aida de Verdi. Utiliza una gran orquesta, coros y abundante presencia de metales y percusion, incluyendo las trompetas egipcias caracteristicas. El ritmo marcial y las fanfarrias crean un ambiente triunfal y ceremonial. La musica combina grandiosidad y lirismo. Refleja el gusto romantico por las grandes escenas operisticas y el Verdi de madurez, donde el drama musical alcanza su plenitud expresiva.`
  },
  {
    id: "Cabalgata de las Walkirias – Wagner",
    ytId: "PSuRJueqsQg",
    periodo: "Romanticismo",
    palabras: [
      { texto: "Leitmotiv", correcta: true },
      { texto: "Drama musical", correcta: true },
      { texto: "Romanticismo aleman", correcta: true },
      { texto: "Bajo continuo", correcta: false },
      { texto: "Jazz", correcta: false },
      { texto: "Dodecafonismo", correcta: false },
      { texto: "Big band", correcta: false },
      { texto: "Fuga", correcta: false },
      { texto: "Canto gregoriano", correcta: false },
    ],
    respuestaModelo: `Fragmento orquestal perteneciente al tercer acto de La Walkyria, segunda opera del ciclo El Anillo del Nibelungo de Wagner. Utiliza leitmotivs asociados a las Walkirias, que aparecen de forma recurrente construyendo el tejido narrativo. La orquesta adquiere protagonismo absoluto con gran potencia sonora, cromatismo armonico y ritmo insistente que transmite movimiento y tension epica. Refleja el concepto wagneriano de drama musical total y el Romanticismo aleman mas ambicioso.`
  },
  {
    id: "Habanera – Carmen – Bizet",
    ytId: "K2snTkaD64U",
    periodo: "Romanticismo",
    palabras: [
      { texto: "Opera francesa", correcta: true },
      { texto: "Ritmo de habanera", correcta: true },
      { texto: "Exotismo", correcta: true },
      { texto: "Bajo continuo", correcta: false },
      { texto: "Jazz", correcta: false },
      { texto: "Dodecafonismo", correcta: false },
      { texto: "Big band", correcta: false },
      { texto: "Fuga", correcta: false },
      { texto: "Canto gregoriano", correcta: false },
    ],
    respuestaModelo: `Aria de opera francesa de Bizet inspirada en ritmos espanoles. Utiliza el ritmo caracteristico de habanera (negra con puntillo, corchea, dos negras) y una melodia sensual y repetitiva. La orquesta acompana reforzando el caracter seductor del personaje de Carmen. La musica tiene un marcado caracter exotico y teatral, con elementos de musica popular espanola. Refleja el interes romantico por lo popular y lo exotico y el verismo avant la lettre de Bizet.`
  },
  {
    id: "Habanera – La Verbena de la Paloma – Breton",
    ytId: "b7mhovNK0VI",
    periodo: "Romanticismo",
    palabras: [
      { texto: "Zarzuela", correcta: true },
      { texto: "Musica espanola", correcta: true },
      { texto: "Ritmo de habanera", correcta: true },
      { texto: "Bajo continuo", correcta: false },
      { texto: "Jazz", correcta: false },
      { texto: "Dodecafonismo", correcta: false },
      { texto: "Big band", correcta: false },
      { texto: "Fuga", correcta: false },
      { texto: "Canto gregoriano", correcta: false },
    ],
    respuestaModelo: `Fragmento de zarzuela espanola de finales del siglo XIX compuesto por Tomas Breton. Presenta melodias sencillas y pegadizas con ritmo de habanera. La orquesta es ligera y el ambiente musical refleja escenas populares madrilenas. El lenguaje es cercano y facilmente reconocible para el publico. Refleja el auge del teatro lirico espanol y el genero de la zarzuela como expresion de la identidad musical nacional en el siglo XIX.`
  },
  {
    id: "Margarita en la rueca – Schubert",
    ytId: "E3__ZHi8htc",
    periodo: "Romanticismo",
    palabras: [
      { texto: "Lied", correcta: true },
      { texto: "Romanticismo", correcta: true },
      { texto: "Voz y piano", correcta: true },
      { texto: "Bajo continuo", correcta: false },
      { texto: "Jazz", correcta: false },
      { texto: "Dodecafonismo", correcta: false },
      { texto: "Big band", correcta: false },
      { texto: "Fuga", correcta: false },
      { texto: "Canto gregoriano", correcta: false },
    ],
    respuestaModelo: `Lied romantico para voz y piano sobre un texto del Fausto de Goethe, compuesto por Schubert. El piano realiza figuras repetitivas que imitan el movimiento de la rueca, creando un ostinato expresivo. La melodia vocal expresa angustia y emocion mediante cambios dinamicos y modulaciones. Existe una gran union entre poesia y musica. Refleja la importancia del Lied en el Romanticismo aleman y la capacidad de Schubert para traducir el texto poetico en musica emocional.`
  },
  {
    id: "Nocturno op. 9 n2 – Chopin",
    ytId: "EvNsPyp5O2I",
    periodo: "Romanticismo",
    palabras: [
      { texto: "Musica para piano", correcta: true },
      { texto: "Romanticismo", correcta: true },
      { texto: "Rubato", correcta: true },
      { texto: "Bajo continuo", correcta: false },
      { texto: "Jazz", correcta: false },
      { texto: "Dodecafonismo", correcta: false },
      { texto: "Big band", correcta: false },
      { texto: "Fuga", correcta: false },
      { texto: "Canto gregoriano", correcta: false },
    ],
    respuestaModelo: `Obra romantica para piano de gran lirismo compuesta por Chopin. La melodia es muy expresiva y ornamentada, acompanada por arpegios suaves en la mano izquierda. Se utiliza rubato, dando flexibilidad al ritmo y libertad expresiva al interprete. El caracter es intimo y melancolico. Refleja la importancia del piano en la musica romantica y el genero del nocturno como espacio de intimidad y lirismo que Chopin llevo a su maxima expresion.`
  },
  {
    id: "Marcha hacia la ejecucion – Sinfonia Fantastica – Berlioz",
    ytId: "QljddkTHmKQ",
    periodo: "Romanticismo",
    palabras: [
      { texto: "Sinfonia programatica", correcta: true },
      { texto: "Romanticismo", correcta: true },
      { texto: "Orquesta romantica", correcta: true },
      { texto: "Bajo continuo", correcta: false },
      { texto: "Jazz", correcta: false },
      { texto: "Dodecafonismo", correcta: false },
      { texto: "Big band", correcta: false },
      { texto: "Fuga", correcta: false },
      { texto: "Canto gregoriano", correcta: false },
    ],
    respuestaModelo: `Movimiento perteneciente a la Sinfonia Fantastica de Berlioz, ejemplo de sinfonia programatica romantica. La musica describe una escena narrativa concreta (el artista camino al cadalso) mediante ritmos marcados de marcha y gran riqueza orquestal. Se utilizan contrastes dinamicos y efectos timbiricos muy llamativos, incluyendo la guillotina musical final. La orquesta adquiere gran protagonismo expresivo. Refleja la imaginacion y libertad del Romanticismo y el papel de Berlioz como innovador orquestal.`
  },
  {
    id: "Marcha – El Cascanueces – Chaikovski",
    ytId: "lfCSlE2tQco",
    periodo: "Romanticismo",
    palabras: [
      { texto: "Ballet romantico", correcta: true },
      { texto: "Musica rusa", correcta: true },
      { texto: "Orquesta romantica", correcta: true },
      { texto: "Bajo continuo", correcta: false },
      { texto: "Jazz", correcta: false },
      { texto: "Dodecafonismo", correcta: false },
      { texto: "Big band", correcta: false },
      { texto: "Fuga", correcta: false },
      { texto: "Canto gregoriano", correcta: false },
    ],
    respuestaModelo: `Danza orquestal perteneciente al ballet El Cascanueces de Chaikovski. Presenta ritmo marcado y melodias sencillas y festivas con abundante percusion y contrastes dinamicos que refuerzan el caracter coreografico y narrativo. El lenguaje musical es brillante y colorista, con instrumentacion rica. Refleja la importancia del ballet en la musica romantica rusa y la colaboracion entre Chaikovski y el coreografo Marius Petipa en la creacion del ballet clasico academico.`
  },
  {
    id: "Vals de las flores – El Cascanueces – Chaikovski",
    ytId: "3kheVh3jThs",
    periodo: "Romanticismo",
    palabras: [
      { texto: "Ballet romantico", correcta: true },
      { texto: "Compas ternario", correcta: true },
      { texto: "Musica rusa", correcta: true },
      { texto: "Bajo continuo", correcta: false },
      { texto: "Jazz", correcta: false },
      { texto: "Dodecafonismo", correcta: false },
      { texto: "Big band", correcta: false },
      { texto: "Fuga", correcta: false },
      { texto: "Canto gregoriano", correcta: false },
    ],
    respuestaModelo: `Fragmento de ballet escrito en compas ternario tipico del vals. Presenta melodias amplias y elegantes junto a una rica orquestacion con protagonismo de la cuerda y el arpa. El ritmo fluido favorece el movimiento de la danza. La musica crea una atmosfera refinada y fantastica. Refleja el esplendor del ballet romantico ruso y la maestria de Chaikovski para componer musica de caracter coreografico con gran calidad sinfonico.`
  },
  {
    id: "Das Jahr September – Fanny Mendelssohn",
    ytId: "D-d1TckRTIw",
    periodo: "Romanticismo",
    palabras: [
      { texto: "Musica para piano", correcta: true },
      { texto: "Romanticismo", correcta: true },
      { texto: "Musica descriptiva", correcta: true },
      { texto: "Bajo continuo", correcta: false },
      { texto: "Jazz", correcta: false },
      { texto: "Dodecafonismo", correcta: false },
      { texto: "Big band", correcta: false },
      { texto: "Fuga", correcta: false },
      { texto: "Canto gregoriano", correcta: false },
    ],
    respuestaModelo: `Pieza para piano perteneciente al ciclo Das Jahr (El Ano) de Fanny Mendelssohn Hensel, compositora alemana del Romanticismo frecuentemente ignorada por las convenciones de la epoca. September evoca el otono con un caracter meditativo y melancolico, mediante melodias expresivas, cambios armonicos sutiles y una dinamica intima. El piano adquiere protagonismo narrativo y subjetivo. Refleja el lenguaje pianistico romantico y la importancia de las mujeres compositoras en el siglo XIX.`
  },
  // ── U8 SIGLO XX ──
  {
    id: "Gymnopedie n1 – Satie",
    ytId: "TL0xzp4zzBE",
    periodo: "Siglo XX",
    palabras: [
      { texto: "Impresionismo", correcta: true },
      { texto: "Piano", correcta: true },
      { texto: "Armonia estatica", correcta: true },
      { texto: "Jazz", correcta: false },
      { texto: "Dodecafonismo", correcta: false },
      { texto: "Big band", correcta: false },
      { texto: "Fuga", correcta: false },
      { texto: "Canto gregoriano", correcta: false },
      { texto: "Organum", correcta: false },
    ],
    respuestaModelo: `Obra para piano de finales del siglo XIX que anticipa el impresionismo y las vanguardias. Presenta melodia sencilla, tempo lento y armonias estaticas y ambiguas. La textura es clara y la dinamica suave, creando una atmosfera contemplativa y misteriosa. Se evita el virtuosismo romantico tradicional. Refleja una musica basada en la sugerencia y la simplicidad, y la influencia de Satie como precursor del impresionismo y de la musica minimalista del siglo XX.`
  },
  {
    id: "Preludio a la siesta de un fauno – Debussy",
    ytId: "Y9iDOt2WbjY",
    periodo: "Siglo XX",
    palabras: [
      { texto: "Impresionismo", correcta: true },
      { texto: "Orquesta", correcta: true },
      { texto: "Escala de tonos enteros", correcta: true },
      { texto: "Jazz", correcta: false },
      { texto: "Dodecafonismo", correcta: false },
      { texto: "Big band", correcta: false },
      { texto: "Fuga", correcta: false },
      { texto: "Canto gregoriano", correcta: false },
      { texto: "Organum", correcta: false },
    ],
    respuestaModelo: `Obra impresionista para orquesta compuesta por Debussy. Utiliza timbres delicados, armonias ambiguas y escalas modales y cromaticas. La musica no sigue un desarrollo tradicional, sino que crea atmosferas sonoras sugerentes. Destaca el famoso solo inicial de flauta, de gran expresividad. Refleja la importancia del color orquestal y la sugerencia poetica en el impresionismo frances, alejandose de los esquemas formales y armonicos de la musica romantica precedente.`
  },
  {
    id: "Nacht – Pierrot lunaire – Schonberg",
    ytId: "1gafF5sbnB0",
    periodo: "Siglo XX",
    palabras: [
      { texto: "Expresionismo", correcta: true },
      { texto: "Atonalismo", correcta: true },
      { texto: "Sprechgesang", correcta: true },
      { texto: "Jazz", correcta: false },
      { texto: "Big band", correcta: false },
      { texto: "Fuga", correcta: false },
      { texto: "Canto gregoriano", correcta: false },
      { texto: "Organum", correcta: false },
      { texto: "Bajo continuo", correcta: false },
    ],
    respuestaModelo: `Obra expresionista perteneciente a la Segunda Escuela de Viena compuesta por Schonberg. Utiliza atonalismo y la tecnica vocal del Sprechgesang, entre canto y habla. La musica presenta disonancias, contrastes bruscos y gran tension psicologica. La instrumentacion es reducida pero muy variada timbricamente. Refleja la ruptura con la tonalidad tradicional y el expresionismo musical como medio para explorar los estados psicologicos mas extremos.`
  },
  {
    id: "So What – Miles Davis",
    ytId: "ylXk1LBvIqU",
    periodo: "Siglo XX",
    palabras: [
      { texto: "Jazz modal", correcta: true },
      { texto: "Improvisacion", correcta: true },
      { texto: "Pequena formacion", correcta: true },
      { texto: "Big band", correcta: false },
      { texto: "Dodecafonismo", correcta: false },
      { texto: "Fuga", correcta: false },
      { texto: "Canto gregoriano", correcta: false },
      { texto: "Organum", correcta: false },
      { texto: "Bajo continuo", correcta: false },
    ],
    respuestaModelo: `Tema representativo del jazz modal de Miles Davis perteneciente al album Kind of Blue. La improvisacion tiene gran importancia y se basa en escalas modales mas que en cambios armonicos complejos. El ritmo es relajado y la textura flexible. Los instrumentos dialogan libremente dentro de un quinteto. Refleja la evolucion del jazz en el siglo XX hacia formas mas libres y meditativas, alejandose del bebop hacia el jazz modal e impresionista.`
  },
  {
    id: "Sing Sing Sing – Benny Goodman",
    ytId: "6VHt4hazMG0",
    periodo: "Siglo XX",
    palabras: [
      { texto: "Jazz-Swing", correcta: true },
      { texto: "Big band", correcta: true },
      { texto: "Improvisacion", correcta: true },
      { texto: "Dodecafonismo", correcta: false },
      { texto: "Fuga", correcta: false },
      { texto: "Canto gregoriano", correcta: false },
      { texto: "Organum", correcta: false },
      { texto: "Bajo continuo", correcta: false },
      { texto: "Organo", correcta: false },
    ],
    respuestaModelo: `Obra representativa del jazz-swing interpretada por la big band de Benny Goodman. Destacan el ritmo muy marcado, la bateria y los solos improvisados, especialmente el de clarinete. La seccion de metales y maderas crea un sonido brillante y bailable. La musica tiene gran energia y caracter festivo. Refleja la popularidad del swing en los anos treinta como musica de baile y entretenimiento masivo en Estados Unidos.`
  },
  {
    id: "Let it Be – The Beatles",
    ytId: "CGj85pVzRJs",
    periodo: "Siglo XX",
    palabras: [
      { texto: "Pop-rock", correcta: true },
      { texto: "Musica popular urbana", correcta: true },
      { texto: "Estructura versoestribillo", correcta: true },
      { texto: "Dodecafonismo", correcta: false },
      { texto: "Fuga", correcta: false },
      { texto: "Canto gregoriano", correcta: false },
      { texto: "Big band", correcta: false },
      { texto: "Bajo continuo", correcta: false },
      { texto: "Organum", correcta: false },
    ],
    respuestaModelo: `Cancion de pop-rock de los Beatles con estructura sencilla de estrofas y estribillo. Presenta melodia clara y acompanamiento de guitarra, piano y bateria. La armonia es tonal y accesible, favoreciendo la difusion popular masiva. El caracter es emotivo y cercano. Refleja la importancia de la musica popular urbana del siglo XX y el papel de los Beatles como grupo mas influyente de la historia del pop-rock y la cultura juvenil de los anos sesenta.`
  },
  {
    id: "Star Wars – John Williams",
    ytId: "54hoKbTWon4",
    periodo: "Siglo XX",
    palabras: [
      { texto: "Banda sonora", correcta: true },
      { texto: "Leitmotiv", correcta: true },
      { texto: "Orquesta sinfonicaа", correcta: true },
      { texto: "Dodecafonismo", correcta: false },
      { texto: "Fuga", correcta: false },
      { texto: "Canto gregoriano", correcta: false },
      { texto: "Big band", correcta: false },
      { texto: "Bajo continuo", correcta: false },
      { texto: "Jazz modal", correcta: false },
    ],
    respuestaModelo: `Banda sonora cinematografica de Star Wars escrita por John Williams para gran orquesta sinfoica. Utiliza leitmotivs asociados a personajes y situaciones, siguiendo la tradicion wagneriana. La musica posee gran fuerza melodica y caracter epico. La orquestacion es brillante y muy descriptiva. Refleja la recuperacion del sinfonismo romantico en la musica de cine del siglo XX y la funcion narrativa y emotiva de la musica cinematografica.`
  },
  {
    id: "A la par – Tania Leon",
    ytId: "_rHxAhctFn0",
    periodo: "Siglo XX",
    palabras: [
      { texto: "Musica contemporanea", correcta: true },
      { texto: "Polirritimia", correcta: true },
      { texto: "Influencia afrocaribeña", correcta: true },
      { texto: "Dodecafonismo", correcta: false },
      { texto: "Fuga", correcta: false },
      { texto: "Canto gregoriano", correcta: false },
      { texto: "Big band", correcta: false },
      { texto: "Bajo continuo", correcta: false },
      { texto: "Organum", correcta: false },
    ],
    respuestaModelo: `Obra de la compositora cubano-americana Tania Leon, figura destacada de la musica contemporanea. Combina elementos de la tradicion afrocaribeña con un lenguaje musical de vanguardia: ritmos complejos, poliritmia, gran variedad timbrica y contrastes sonoros muy marcados. La musica experimenta con nuevas texturas e instrumentaciones alejandose de los esquemas tonales tradicionales. Refleja la diversidad estilistica de la musica del siglo XXI y la incorporacion de identidades culturales no europeas al repertorio culto contemporaneo.`
  },
  {
    id: "Danza de la molinera – El sombrero de tres picos – Falla",
    ytId: "9FMhzVB1OBg",
    periodo: "Siglo XX",
    palabras: [
      { texto: "Nacionalismo espanol", correcta: true },
      { texto: "Ballet", correcta: true },
      { texto: "Ritmos populares espanoles", correcta: true },
      { texto: "Dodecafonismo", correcta: false },
      { texto: "Fuga", correcta: false },
      { texto: "Canto gregoriano", correcta: false },
      { texto: "Big band", correcta: false },
      { texto: "Bajo continuo", correcta: false },
      { texto: "Jazz modal", correcta: false },
    ],
    respuestaModelo: `Fragmento de ballet nacionalista espanol compuesto por Manuel de Falla. Utiliza ritmos inspirados en el flamenco y melodias de caracter popular. La orquesta presenta gran riqueza timbrica y fuerte impulso ritmico, con influencias del impresionismo frances. La musica combina elementos folkloricos e impresionistas de forma muy personal. Refleja el nacionalismo musical espanol del siglo XX y el papel de Falla como maxima figura de la musica espanola de vanguardia.`
  },
  {
    id: "Danza de los adolescentes – La consagracion – Stravinsky",
    ytId: "4lPUIKjZ_zA",
    periodo: "Siglo XX",
    palabras: [
      { texto: "Vanguardia", correcta: true },
      { texto: "Polirritimia", correcta: true },
      { texto: "Disonancia", correcta: true },
      { texto: "Dodecafonismo", correcta: false },
      { texto: "Fuga", correcta: false },
      { texto: "Canto gregoriano", correcta: false },
      { texto: "Big band", correcta: false },
      { texto: "Bajo continuo", correcta: false },
      { texto: "Jazz modal", correcta: false },
    ],
    respuestaModelo: `Fragmento revolucionario de ballet perteneciente a La consagracion de la primavera de Stravinsky, obra emblematica de las vanguardias musicales del siglo XX. Destacan los ritmos irregulares, los acentos violentos y las fuertes disonancias. La orquesta utiliza timbres muy agresivos y gran densidad sonora. La musica rompe con las normas tradicionales de melodia y armonia. Refleja la innovacion radical de la musica del siglo XX y el escandalo que provoco su estreno en Paris en 1913.`
  },
];


// Seleccion aleatoria de 4 audiciones (el alumno elige 2)
function seleccionarAudiciones() {
  const shuffled = [...AUDICIONES].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, 4);
}

// ─── BANCO TEST ──────────────────────────────────────────────────────────────

const BANCO_TEST = [
  // U2 Antigüedad
  { p: "¿Que designaba el termino griego 'mousike'?", ops: ["Solo la musica instrumental", "El arte de las Musas: musica, poesia y danza como unidad", "La ciencia del calculo de intervalos", "Las composiciones dedicadas a Apolo"], c: 1, u: 2 },
  { p: "La heterofonía en la musica griega consistia en...", ops: ["Dos voces independientes en contrapunto", "Los instrumentos anadiendo pequenos adornos improvisados a la melodia principal", "La alternancia de coros", "Un sistema de notacion ritmica"], c: 1, u: 2 },
  { p: "El Epitafio de Seikilos (s. I a.C.) es significativo porque...", ops: ["Es la primera opera de la historia", "Es la composicion musical mas antigua conservada de forma completa", "Es el primer ejemplo de polifonia occidental", "Es un himno gregoriano del s. VI"], c: 1, u: 2 },
  { p: "Segun la Teoria del Ethos griega, ¿que efecto tenia la musica?", ops: ["Ningun efecto sobre las personas", "La musica era capaz de modificar las conductas y el caracter de las personas", "Solo debia usarse para entretenimiento", "Su unica funcion era religiosa"], c: 1, u: 2 },
  { p: "En el teatro griego, el coro se colocaba en...", ops: ["El escenario elevado (skene)", "La orchestra, espacio circular frente al escenario", "Las gradas entre el publico", "Detras del telón"], c: 1, u: 2 },
  { p: "¿Que instrumento de viento era propio del culto a Dionisio?", ops: ["La lira", "La citara", "El aulos", "La siringa"], c: 2, u: 2 },
  { p: "Pitagoras relaciono la musica con...", ops: ["La danza y la poesia epica", "Las proporciones matematicas y la armonia de las esferas", "El sistema modal de ocho escalas", "La notacion alfabetica griega"], c: 1, u: 2 },
  // U3 Edad Media
  { p: "¿Que es el Ars Nova?", ops: ["El primer tratado de canto gregoriano", "Un periodo del s. XIV que introduce el ritmo mensurado y supera el Ars Antiqua", "La primera escuela de polifonia en Paris", "Un tipo de organum a tres voces"], c: 1, u: 3 },
  { p: "Los goliardos eran...", ops: ["Monjes copistas de partituras gregorianas", "Clerigos vagabundos que cantaban al vino, las mujeres y la satira en latin", "Danzarines de las cortes medievales", "Constructores de instrumentos de cuerda"], c: 1, u: 3 },
  { p: "El organum es...", ops: ["Un instrumento de teclado medieval", "La primera forma de polifonia que anade una voz a la melodia gregoriana", "Un tipo de danza de la Baja Edad Media", "Un genero de cancion trovadoresca"], c: 1, u: 3 },
  { p: "Las Cantigas de Santa Maria fueron recopiladas bajo el reinado de...", ops: ["Carlos I de Espana", "Alfonso X el Sabio", "Fernando III el Santo", "Felipe II"], c: 1, u: 3 },
  { p: "Guido d'Arezzo es conocido fundamentalmente por...", ops: ["Componer la primera misa polifonica completa", "Inventar el tetragrama y el sistema de solmizacion de las notas", "Escribir el tratado del Ars Nova", "Fundar la Escuela de Notre Dame"], c: 1, u: 3 },
  { p: "En la Escuela de Notre Dame, Leonin destaca por...", ops: ["Componer el primer organum a 4 voces", "Ser autor del Magnus Liber Organi y los primeros organa a 2 voces conservados", "Inventar el motete isorritmico", "Escribir la Misa de Notre Dame"], c: 1, u: 3 },
  { p: "¿Cual era la diferencia principal entre el juglar y el trovador?", ops: ["El juglar componía y el trovador solo interpretaba", "El trovador era poeta-musico culto que componia sus obras; el juglar era interprete ambulante de clase baja", "El trovador actuaba en plazas y el juglar en cortes", "No existia ninguna diferencia real entre ambos"], c: 1, u: 3 },
  { p: "La Danza de la Muerte medieval...", ops: ["Era una danza de corte con musica de clavecin", "Era una representacion en entierros que mostraba la muerte como igualadora de clases", "Era un baile popular en bodas y festividades", "Era una forma musical derivada del organum"], c: 1, u: 3 },
  // U4 Renacimiento
  { p: "Fabrizio Caroso fue un importante maestro de danza italiano perteneciente al...", ops: ["Renacimiento", "Barroco", "Clasicismo", "Romanticismo"], c: 0, u: 4 },
  { p: "El madrigal es una forma de musica...", ops: ["Religiosa en latin", "Religiosa en lengua vernacula", "Profana en latin", "Profana en lengua vernacula italiana"], c: 3, u: 4 },
  { p: "¿Que es la tablatura?", ops: ["Un sistema de notacion que indica directamente donde colocar los dedos en el instrumento", "Un tipo de danza renacentista", "Un libro de teoria musical", "Una forma de escritura coral polifonica"], c: 0, u: 4 },
  { p: "El coral luterano surge como consecuencia de...", ops: ["La Contrarreforma catolica", "La Reforma protestante de Martin Lutero", "El Concilio de Trento", "La expansion del madrigal italiano"], c: 1, u: 4 },
  { p: "Maddalena Casulana fue destacable porque...", ops: ["Fue la primera mujer en publicar un libro de madrigales impreso", "Compuso la primera opera italiana", "Fue maestra de capilla en la catedral de Sevilla", "Invento la tablatura para vihuela"], c: 0, u: 4 },
  { p: "¿Que instrumento de cuerda punteada era caracteristico del Renacimiento espanol?", ops: ["Clavicembalo", "Vihuela", "Viola da gamba", "Citara"], c: 1, u: 4 },
  { p: "La Escuela Franco-Flamenca es fundamental porque...", ops: ["Creo el canto gregoriano", "Sento las bases del desarrollo del contrapunto y lo difundio por toda Europa", "Invento la opera", "Desarrollo el sistema temperado"], c: 1, u: 4 },
  { p: "¿Que aporto el Concilio de Trento a la musica religiosa?", ops: ["Elimino la polifonia completamente", "Introdujo el coral luterano en la liturgia", "Impuso mayor sobriedad, claridad del texto y uniformidad liturgica", "Autorizo el uso de instrumentos populares en la misa"], c: 2, u: 4 },
  // U5 Barroco
  { p: "La Teoria de los Afectos barroca defiende que...", ops: ["La musica solo puede expresar alegria", "La musica puede despertar emociones concretas mediante el uso controlado de los elementos musicales", "La musica no debe expresar emociones", "Solo la musica vocal puede transmitir sentimientos"], c: 1, u: 5 },
  { p: "¿En que periodo alcanza el clavicembalo su maximo apogeo?", ops: ["Renacimiento", "Barroco", "Clasicismo", "Romanticismo"], c: 1, u: 5 },
  { p: "El bajo continuo es un procedimiento tipico del Barroco que consiste en...", ops: ["Una voz de bajo que improvisa acordes a partir de indicaciones numericas escritas", "Un instrumento de percusion grave", "Una tecnica de contrapunto a cuatro voces", "El registro mas grave del organo"], c: 0, u: 5 },
  { p: "La opera nace en Florencia hacia 1600 en el seno de...", ops: ["La Academia Real de Danza", "La Camerata Bardi, grupo de artistas e intelectuales humanistas", "El Concilio de Trento", "La Escuela de Notre Dame"], c: 1, u: 5 },
  { p: "El oratorio se diferencia de la opera principalmente en que...", ops: ["Usa solo instrumentos de cuerda", "No tiene escenografia, vestuario ni accion dramatica en escena", "Se compone solo para una voz solista", "Se interpreta exclusivamente en Navidad"], c: 1, u: 5 },
  { p: "¿Que es la fuga en el Barroco?", ops: ["Una danza de origen frances", "Una forma de contrapunto donde un tema es presentado e imitado sucesivamente por varias voces", "Un tipo de aria operistica en tres partes", "Una tecnica de improvisacion sobre el bajo continuo"], c: 1, u: 5 },
  { p: "Barbara Strozzi destaca en el Barroco como...", ops: ["Primera mujer en componer una opera", "Compositora de cantatas y musica vocal de camara, la mujer que mas musica publico en el s. XVII", "Fundadora de la Academia Real de Danza", "Cantante de la corte de Luis XIV"], c: 1, u: 5 },
  { p: "Juan Hidalgo es conocido en la historia de la musica espanola por...", ops: ["Componer el primer oratorio en castellano", "Ser considerado el padre de la zarzuela y componer la primera opera espanola conservada", "Introducir la fuga en Espana", "Fundar la orquesta de la corte de Felipe II"], c: 1, u: 5 },
  { p: "El Ballet de Cour frances alcanza su maximo esplendor con...", ops: ["Carlos I de Inglaterra", "Luis XIV de Francia", "Felipe IV de Espana", "El emperador Carlos V"], c: 1, u: 5 },
  // U6 Clasicismo
  { p: "¿Que es el estilo galante en el Clasicismo?", ops: ["Un estilo de imitacion del Barroco tardio", "Un lenguaje musical nuevo que busca naturalidad, melodias cantabiles y rechaza la complejidad barroca", "Un genero de danza de la corte de Versalles", "Un tipo de opera seria italiana"], c: 1, u: 6 },
  { p: "La forma sonata clasica se estructura en...", ops: ["Tema, variaciones y coda", "Exposicion, Desarrollo y Reexposicion", "Introduccion, fuga y finale", "Preludio, allemande y giga"], c: 1, u: 6 },
  { p: "Joseph Haydn es considerado el padre de...", ops: ["La opera bufa y el singspiel", "La sinfonia clasica y el cuarteto de cuerda", "El poema sinfonico y la musica programatica", "La cantata y el oratorio protestante"], c: 1, u: 6 },
  { p: "La opera bufa se caracteriza por...", ops: ["Argumentos mitologicos y cantantes virtuosos castrati", "Personajes de clase media o popular, humor y situaciones cotidianas", "El uso exclusivo del recitativo sin arias", "Ser representada unicamente en alemania"], c: 1, u: 6 },
  { p: "¿Que es el bajo Alberti?", ops: ["Una tecnica de composicion para bajo continuo barroco", "Un acompanamiento pianistico en arpegio de acorde partido tipico del Clasicismo", "El nombre del registro grave del violonchelo", "Un tipo de cadencia armonica"], c: 1, u: 6 },
  { p: "Georges Noverre fue clave en el desarrollo del ballet porque...", ops: ["Introdujo las zapatillas de punta y el tutu romantico", "Publico las Cartas sobre la danza (1760) y definio el ballet de Accion o pantomima expresivo", "Fundo la Academia Real de Danza de Paris en 1661", "Coreografio los primeros ballets de Tchaikovsky"], c: 1, u: 6 },
  { p: "La Querella de los Bufones (Paris, 1752) enfrento a...", ops: ["Mozart y Haydn por el concepto de sinfonia", "Los defensores de la opera seria francesa y los de la opera bufa italiana", "Gluck y Rameau por la reforma operistica", "Los partidarios del contrapunto y los de la melodia acompanada"], c: 1, u: 6 },
  // U7 Romanticismo
  { p: "¿Que es el lied romantico?", ops: ["Una forma de musica religiosa coral", "Una cancion para voz y piano basada en un poema lirico", "Un tipo de pieza para orquesta de camara", "Una danza de salon en compas binario"], c: 1, u: 7 },
  { p: "¿Quien compuso mas de 600 lieder, incluyendo los ciclos La Bella Molinera y Viaje de Invierno?", ops: ["Robert Schumann", "Franz Liszt", "Franz Schubert", "Johannes Brahms"], c: 2, u: 7 },
  { p: "El concepto wagneriano de Gesamtkunstwerk hace referencia a...", ops: ["La gran orquesta sinfonica romantica", "La obra de arte total que funde musica, drama, poesia y escenografia", "El sistema de leitmotivs en la opera alemana", "El ciclo de canciones para voz sola"], c: 1, u: 7 },
  { p: "El leitmotiv en Wagner es...", ops: ["Un aria ornamentada del bel canto", "Un motivo musical recurrente asociado a un personaje, objeto o idea", "El titulo del ciclo de operas El Anillo del Nibelungo", "Un tipo de obertura operistica en tres partes"], c: 1, u: 7 },
  { p: "¿Cual es la aportacion principal de Berlioz a la musica romantica?", ops: ["Inventar el poema sinfonico en un solo movimiento", "Crear la Sinfonia Fantastica con programa literario y la idea fixe", "Desarrollar el dodecafonismo", "Componer la primera opera verista"], c: 1, u: 7 },
  { p: "El ballet romantico se caracteriza principalmente por...", ops: ["Argumentos basados en mitologia griega y bailarines masculinos protagonistas", "Argumentos fantasticos, zapatillas de punta y el protagonismo de la bailarina como ser eterico", "La supresion de la escenografia y el vestuario elaborado", "El regreso a las danzas de corte renacentistas"], c: 1, u: 7 },
  { p: "Clara Schumann destaco en el Romanticismo como...", ops: ["Primera compositora de ballet de la historia", "Pianista virtuosa y compositora, considerada la pianista mas admirada de su epoca", "Directora de la opera de Berlin", "Cantante de opera especializada en el bel canto"], c: 1, u: 7 },
  { p: "¿Que diferencia al verismo operistico del bel canto?", ops: ["El verismo usa solo cantantes castrati", "El verismo representa la vida cotidiana de personajes populares con realismo dramatico", "El verismo suprime la orquesta y usa solo piano", "El verismo vuelve a los argumentos mitologicos griegos"], c: 1, u: 7 },
  { p: "Marius Petipa colaboro con Chaikovski en...", ops: ["La Sylphide y Giselle", "El lago de los cisnes, La Bella Durmiente y El Cascanueces", "El Carnaval de los animales y el Bolero", "Los Ballets Rusos de Diaghilev en Paris"], c: 1, u: 7 },
  { p: "¿Que es el poema sinfonico?", ops: ["Una sinfonía en cuatro movimientos con texto cantado", "Una obra orquestal en un solo movimiento que evoca un tema literario o extramusical", "Una suite de danzas para orquesta de camara", "Una composicion para piano solo de caracter descriptivo"], c: 1, u: 7 },
  // U8 Siglo XX
  { p: "El impresionismo musical se caracteriza principalmente por...", ops: ["El uso de series de doce notas y atonalismo", "El uso del color sonoro, escalas de tonos enteros y armonias ambiguas para sugerir atmosferas", "La vuelta a las formas del Barroco y el Clasicismo", "El uso de ritmos sincopados de origen africano"], c: 1, u: 8 },
  { p: "¿Que es el Sprechgesang?", ops: ["Una tecnica de composicion dodecafonica", "Una tecnica vocal entre el canto y el habla usada por Schonberg en Pierrot Lunaire", "Un tipo de orquesta de camara del expresionismo", "Un estilo de improvisation del jazz modal"], c: 1, u: 8 },
  { p: "La musica concreta fue creada por Pierre Schaeffer en 1948 y consiste en...", ops: ["Componer solo para instrumentos acusticos sin electronica", "Usar sonidos del mundo real grabados en cinta y transformados electronicamente", "Aplicar la serie dodecafonica a todos los parametros musicales", "Componer musica tonal inspirada en cantos populares"], c: 1, u: 8 },
  { p: "¿Que es el dodecafonismo?", ops: ["Una tecnica de improvisacion del jazz bebop", "Un tecnica compositiva basada en una serie de los doce sonidos cromaticos", "Un estilo de composicion neoclasica del siglo XX", "Un genero de musica electronica de baile"], c: 1, u: 8 },
  { p: "¿Que coreografo fundo los Ballets Rusos y fue motor de la renovacion del ballet en el siglo XX?", ops: ["Marius Petipa", "Sergei Diaghilev", "Vaslav Nijinski", "George Balanchine"], c: 1, u: 8 },
  { p: "El neoclasicismo musical del siglo XX se caracteriza por...", ops: ["La vuelta a la tonalidad y a las formas del Barroco y Clasicismo como reaccion al Romanticismo", "La exploracion de escalas exoticas y ritmos irregulares", "El uso del Sprechgesang y el atonalismo libre", "La fusion de jazz y musica clasica en grandes formas sinfonicas"], c: 0, u: 8 },
  { p: "Manuel de Falla es la figura central del nacionalismo musical espanol del siglo XX. ¿Cuales son dos de sus obras mas importantes?", ops: ["La vida breve y El amor brujo", "El Concierto de Aranjuez y Iberia", "Goyescas y El sombrero de tres picos", "El retablo de Maese Pedro y la Sinfonia Fantastica"], c: 0, u: 8 },
  { p: "Tania Leon es una compositora destacada del siglo XX conocida por...", ops: ["Ser la primera mujer en dirigir la Orquesta Filarmonica de Berlin", "Su musica que funde elementos afrocaribeños con lenguajes de vanguardia", "Componer el primer ballet minimalista de la historia", "Desarrollar el jazz modal junto a Miles Davis"], c: 1, u: 8 },
];

// ─── BANCO TERMINOS ──────────────────────────────────────────────────────────

const BANCO_TERMINOS = [
  // U2
  { id: "mousike", nombre: "Mousike", u: 2, def: "Termino griego (mousiké) que designaba el arte regido por las Musas en su sentido mas amplio: no solo la musica, sino la union de poesia, musica y danza como disciplinas inseparables. Incluia tambien la educacion cultural general, pues formaba parte de la paideia (formacion global del ciudadano). Platon en La Republica la contrapone a la gumnastike (educacion fisica): 'La gimnasia es la educacion del cuerpo, y la mousike la educacion del alma'." },
  { id: "ethos", nombre: "Doctrina del Ethos", u: 2, def: "Teoria filosofica griega defendida especialmente por Platon y Aristoteles que sostenia que la musica es capaz de modificar las conductas de las personas: segun las melodias que escuches, tu forma de comportamiento variara. Cada modo griego estaba asociado a un ethos o sentimiento determinado (el dorico: sublime; el frigio: apasionado; el lidio: dolor y llanto; el mixolidio: pasional). Hoy tiene continuidad en la musicoterapia moderna." },
  { id: "epitafio_seikilos", nombre: "Epitafio de Seikilos", u: 2, def: "Cancion griega del s. I a.C. inscrita en una columna funeraria de marmol, que Seikilos habia mandado poner en la tumba de su esposa Euterpe. Considerada la composicion musical mas antigua conservada de forma completa con texto, melodia y notacion. Su letra invita a gozar de la vida efimera: 'Mientras vivas, brilla. No te aflijas por nada.' Usa notacion alfabetica griega." },
  { id: "lira", nombre: "Lira", u: 2, def: "Instrumento de cuerda pulsada de la Grecia antigua con caja de resonancia de caparazon de tortuga y cuernos de cabra, con siete cuerdas. Se atribuye su invencion a Hermes. Era el instrumento de Apollo y se asociaba a la racionalidad, la educacion y la poesia epica. Se usaba en el culto a Apolo, y en la paideia griega. Se oponia al aulos dionisiaco." },
  { id: "aulos", nombre: "Aulos", u: 2, def: "Instrumento de viento de doble lengueta de la Grecia antigua, compuesto por dos tubos que se tocaban en paralelo. Requeria mucho aire por lo que los interpretes usaban una mascara para enfocar el soplo. Pertenecia al culto de Dionisio y su sonido era considerado dulce y apasionado. Platon lo consideraba peligroso para la educacion por su caracter excitante, a diferencia de la lira." },
  { id: "pitagoras", nombre: "Pitagoras", u: 2, def: "Filosofo y matematico griego (s. VI a.C.) que relaciono la musica con las proporciones matematicas. Descubrio que los intervalos consonantes (octava, quinta, cuarta) corresponden a relaciones sencillas de longitud de cuerda (2:1, 3:2, 4:3) mediante el monocordio. Desarrollo la Teoria de las esferas: los cuerpos celestes producen musica en su movimiento que el hombre no puede escuchar por ser imperfecto." },
  { id: "dactilo", nombre: "Dactilo", u: 2, def: "Pie metrico de la poesia griega compuesto por una silaba larga seguida de dos breves (largo-corto-corto), equivalente musicamente a una negra seguida de dos corcheas. Es el pie fundamental del hexametro homerico. Los griegos representaban el ritmo mediante pies metricos (signos colocados sobre las letras que indicaban combinaciones de valores cortos y largos), vinculando indisolublemente ritmo poetico y musical." },
  // U3
  { id: "canto_gregoriano", nombre: "Canto gregoriano", u: 3, def: "Repertorio oficial de canto liturgico de la Iglesia Catolica Romana, cuya codificacion se atribuye al papa Gregorio I (s. VI). Es monodiceo, vocal a capella con voces masculinas, en latin, de ritmo libre determinado por el texto y melodia modal. La notacion evoluciono de los neumas al tetragrama de Guido d'Arezzo. Sus tipos segun ornamentacion son: silabico (una nota por silaba), neumatico (dos o tres notas) y melismatico (muchas notas por silaba)." },
  { id: "guido_arezzo", nombre: "Guido d'Arezzo", u: 3, def: "Monje benedictino (c. 992-1050), padre de la notacion musical moderna. Invento el tetragrama (cuatro lineas) para indicar la altura exacta de los sonidos; denomino las notas de la escala (ut, re, mi, fa, sol, la) a partir del Himno a San Juan Bautista cuyas frases comenzaban en cada nota; y desarrollo el sistema de solmizacion y la mano guidoniana como herramientas pedagogicas." },
  { id: "organum", nombre: "Organum", u: 3, def: "Primera forma de polifonia occidental, surgida hacia el s. IX, que consiste en anadir una voz (vox organalis) a la melodia gregoriana (vox principalis) a distancia de 4a, 5a u 8a (consonancias perfectas). Al principio se situaba por debajo, pero a partir del s. XII fue por encima. El Ars Antiqua desarrolla el organum en la Escuela de Notre Dame con Leonin (2 voces) y Perotin (4 voces)." },
  { id: "ars_antiqua", nombre: "Ars Antiqua", u: 3, def: "Periodo que abarca aproximadamente los siglos XII y XIII, centrado en la Escuela de Notre Dame de Paris. Sus figuras principales son Leonin (Magnus Liber Organi, organa a 2 voces) y Perotin (organa a 3 y 4 voces: Sederunt Principes, Viderunt omnes). Se caracteriza por el empleo del organum, el conductus y el motete primitivo, con organizacion ritmica basada en los modos ritmicos." },
  { id: "ars_nova", nombre: "Ars Nova", u: 3, def: "Corriente musical del s. XIV impulsada por el tratado 'Ars Nova' de Philippe de Vitry. Introduce el ritmo mensurado, el concepto de compas y nuevas subdivisiones ritmicas. Se caracteriza por: ritmo mensurado, utilizacion generalizada de la polifonia, aparicion de obras religiosas distintas al gregoriano, consolidacion del pentagrama y los valores de nota, y aparicion de autores reconocidos como Machaut (Misa de Notre Dame) y Landino." },
  { id: "trovador", nombre: "Trovador", u: 3, def: "Poeta-musico de la nobleza occitana (sur de Francia) de los siglos XII y XIII. Escribia tanto el texto como la musica en lengua vernacula (langue d'oc, zona de Provenza). Florecio en circulos aristocraticos. El primer trovador conocido es Guillermo IX de Aquitania. Sus generos: cansó (amor cortes), sirventes (satira moral o politica), alba (separacion al amanecer). Los troveros hacian lo mismo en el norte de Francia (langue d'oil)." },
  { id: "cantiga", nombre: "Cantiga", u: 3, def: "Cancion monodica medieval en gallego-portugues, de tematica religiosa (Cantigas de Santa Maria) o profana. Las Cantigas de Santa Maria, recopiladas bajo Alfonso X el Sabio en el s. XIII, son el corpus mas importante con mas de 400 piezas que narran milagros de la Virgen. Siguen el esquema del zejel andalusi: estribillo - estrofa - estribillo. Son una fuente fundamental de la musica medieval hispanica." },
  { id: "danza_muerte", nombre: "Danza de la Muerte", u: 3, def: "Genero artistico y literario medieval (Danse Macabre) que representa la muerte llevandose a personas de todos los estados sociales al son de una musica. Surgio posiblemente en Francia y tuvo auge tras episodios de crisis como la Peste Negra (s. XIV). Se realizaba en los entierros con un bailarin disfrazado de esqueleto que acompanaba al cortejo funebre. Tenia una funcion ejemplarizante: la muerte es igualatoria y nadie escapa a su llamada." },
  { id: "hexacordo", nombre: "Hexacordo", u: 3, def: "Escala de seis notas (ut-re-mi-fa-sol-la) usada en el sistema pedagogico de Guido d'Arezzo. Existian tres hexacordos: el natural (sobre do), el duro (sobre sol, con si natural) y el blando (sobre fa, con si bemol). La solmizacion permitia al cantor orientarse en la melodia identificando el semitono (siempre entre mi y fa). La mano guidoniana era el dispositivo mnemonico para ensenarlo." },
  { id: "juglar", nombre: "Juglar", u: 3, def: "Artista ambulante medieval que recorria castillos, plazas y ferias. A diferencia del trovador (que componia sus obras), el juglar era principalmente interprete de canciones ajenas. Actuaban como bailarines, cantantes, instrumentistas, acrobatas, mimos y narradores. De clase social baja y sin estudios musicales. Su vida vagabunda les permitio una enorme difusion de la musica popular medieval. Durante el s. XI se organizaron en cofradias precursoras de los gremios." },
  { id: "motete", nombre: "Motete", u: 3, def: "Forma vocal polifonica que surge en el s. XIII como derivado del organum. En el Ars Antiqua tenia tres voces con textos distintos (uno de ellos en latin gregoriano). En el Renacimiento evoluciona hacia una composicion sacra polifonica en latin de gran refinamiento contrapontistico, siendo la forma vocal religiosa por excelencia. Compositores como Josquin des Pres y Tomas Luis de Victoria lo elevaron a su maxima expresion." },
  { id: "virelai", nombre: "Virelai", u: 3, def: "Forma poetica y musical medieval francesa con estructura de estribillo y coplas, muy popular en el Ars Nova. Junto a la ballade y el rondeau forma las tres formes fixes de la lirica francesa medieval. Guillaume de Machaut es su cultivador mas destacado. Su estructura es ciclica: el estribillo inicial regresa al final de cada estrofa." },
  // U4
  { id: "madrigal", nombre: "Madrigal", u: 4, def: "Forma vocal profana polifonica del Renacimiento italiano, con texto en lengua vernacula (italiano) de contenido amoroso, mitoologico o pastoral. Es polifonico (4 o 5 voces), sin acompanamiento instrumental. Destaca por la pintura de palabras (word painting): representar musicalmente el significado de las palabras. Tres periodos: Arcadelt y Willaert; Orlando di Lasso y Gesualdo; Claudio Monteverdi (puente con el Barroco, 8 libros de madrigales)." },
  { id: "villancico", nombre: "Villancico", u: 4, def: "Forma vocal profana espanola del Renacimiento en lengua castellana. Su nombre viene de 'villano' (campesino) y trata temas populares en lenguaje estilizado, con influencia andalusi (zejel). Estructura: estribillo (3-4 versos) seguido de estrofa o copla (mudanza y vuelta al estribillo). Se recogan en Cancioneros (Cancionero Musical de Palacio, Upsala). Juan del Enzina es su compositor mas destacado." },
  { id: "vihuela", nombre: "Vihuela", u: 4, def: "Instrumento de cuerda punteada caracteristico del Renacimiento espanol, antecesora de la guitarra. Tenia seis ordenes dobles de cuerdas y era un instrumento elitista. Su notacion era la tablatura. Luis de Milan (El maestro, 1536) y Luis de Narvaez son sus compositores mas destacados. Se distingue de la guitarra (4 ordenes, de menor tamano, usada por las clases bajas). Fue sustituida progresivamente por la guitarra en el Barroco." },
  { id: "cancionero", nombre: "Cancionero", u: 4, def: "Coleccion de canciones polifonicas o monodicas en lengua vernacula, caracteristicas del Renacimiento hispanico. Los mas importantes son el Cancionero Musical de Palacio, el de Upsala, Medinaceli y Colombina. Recogen la musica profana de la corte espanola (villancicos, romances, ensaladas) y son fuente fundamental para conocer la musica del Renacimiento iberico. Derivan de los cantares de gesta y romances medievales." },
  { id: "tablatura", nombre: "Tablatura", u: 4, def: "Sistema de notacion instrumental del Renacimiento que indica directamente donde colocar los dedos (trastes, agujeros) en lugar de representar la altura sonora en pentagrama. Representaba el mastil del instrumento con sus cuerdas; los numeros indicaban el traste. En la parte superior se escribia la figura ritmica. Sistema sencillo que permitia iniciarse en un instrumento sin grandes conocimientos musicales. Se uso para laud, vihuela, guitarra y organo." },
  { id: "caroso", nombre: "Fabrizio Caroso", u: 4, def: "Maestro de danza y coreografo italiano del Renacimiento (c. 1526-c. 1605). Autor del Il Ballarino (1581) y Nobilta di dame (1600), dos de los tratados de danza mas completos del periodo. Incluyen coreografias detalladas, musica y reglas de comportamiento en el baile. Sus tratados son fuente primordial para la reconstruccion historica de la danza renacentista." },
  { id: "contrapunto_imit", nombre: "Contrapunto imitativo", u: 4, def: "Tecnica polifonica en la que una voz introduce un motivo o tema y las voces sucesivas lo repiten con cierto retardo, creando un efecto de eco o canon. Es caracteristica de la polifonia renacentista y alcanza su maximo desarrollo en la fuga barroca. Josquin des Pres y Palestrina son maestros en el contexto sacro. Sus variantes: aumentacion, retrogradacion, movimiento contrario." },
  { id: "coral_luterano", nombre: "Coral luterano", u: 4, def: "Himno religioso en lengua vernacula (aleman) introducido por Martin Lutero para favorecer la participacion de los fieles en el culto. De textura homofonica, ritmo claramente marcado, melodia sencilla y texto en aleman para ser facilmente recordado y cantado. Incluia a veces melodias profanas conocidas por todos. J. S. Bach los empleo en sus cantatas y pasiones como cantus firmus." },
  { id: "pavana_gallarda", nombre: "Pavana y Gallarda", u: 4, def: "Par de danzas renacentistas contrastantes. La Pavana es de origen espanol, compas binario, paso arrastrado, solemne y majestuosa, la danza mas importante. La Gallarda, ternaria y con paso saltado, animada y vigorosa, se bailaba despues de la pavana. Este contraste lento-rapido es el primer ejemplo de suite de danzas, precursor de la suite barroca." },
  { id: "maestro_capilla", nombre: "Maestro de capilla", u: 4, def: "Cargo musical mas importante de una institucion religiosa o cortesana en el Renacimiento y el Barroco. Reunia las funciones de organista, compositor y director de coro. Se encargaba de conseguir cantores, su formacion y el repertorio. En Espana ocuparon este cargo figuras como Tomas Luis de Victoria, Cristobal de Morales y Francisco Guerrero." },
  // U5
  { id: "teoria_afectos", nombre: "Teoria de los afectos", u: 5, def: "Doctrina estetica del Barroco (ca. 1600-1750) que defiende que la musica puede despertar emociones concretas en el oyente mediante el uso controlado de los elementos musicales. Se basa en el racionalismo de Descartes (Las pasiones del alma, 1649). Cada pieza o movimiento debe expresar una unica emocion: el modo menor = tristeza; rapido = energia; ascensos melodicos = tension; disonancias = dolor; trompeta = gloria." },
  { id: "bajo_continuo", nombre: "Bajo continuo", u: 5, def: "Procedimiento armonico tipico del Barroco (c. 1600-1750) consistente en una voz de bajo escrita con cifras (bajo cifrado) que el interprete (clave, laud, organo, teorba) realiza improvisando los acordes correspondientes. Proporciona la base armonica de la musica barroca y desaparece con el Clasicismo. Suponia un perfecto equilibrio entre las voces extremas (bajo-soprano)." },
  { id: "opera_barroca", nombre: "Opera", u: 5, def: "Obra para la escena en la que el canto, las partes instrumentales, la danza y la escenografia, unidos por el texto de un poema dramatico, constituyen un espectaculo. Nace en Florencia hacia 1600 en la Camerata Bardi. Sus partes: obertura (francesa: lento-rapido de Lully; napolitana: allegro-adagio-allegro de Scarlatti), recitativo (declamacion que avanza el guion con bajo continuo), aria (lucimiento del solista, forma da capo A-B-A'), coro." },
  { id: "oratorio", nombre: "Oratorio", u: 5, def: "Composicion para solistas, coro y orquesta sobre texto religioso, sin representacion escenica. Similar a la opera (arias, coros, recitativos, pasajes orquestales) pero con la figura de un narrador y siempre de temas religiosos. Surgio en Roma en el s. XVII. Haendel es su maximo representante con 32 oratorios (El Mesias, Judas Macabeo). Se diferencia de la opera en la ausencia de accion, vestuario y decorados." },
  { id: "cantata_barroca", nombre: "Cantata", u: 5, def: "De origen profano (evolucion del madrigal), se hace religiosa en Alemania y llega a su 'Edad de Oro' en el culto luterano. Usa como elemento unificador el coral luterano. De caracter lirico (no narrativo), formada por arias, recitativos, coros e intermedios instrumentales. Estructura similar al oratorio pero mas breve. J. S. Bach compuso 5 ciclos de 59 cantatas cada uno, conservandose 3 ciclos completos." },
  { id: "concerto", nombre: "Concerto", u: 5, def: "Forma orquestal barroca basada en el contraste (stile concertato) entre un grupo solista (concertino) y el conjunto orquestal (ripieno o tutti). Estructura: tres movimientos allegro-lento-allegro. El primer movimiento tiene forma de ritornello. Variantes: concierto orquestal (sin grupos contrastantes), concierto grosso (grosso vs. concertino), concierto solistico (orquesta vs. un solista). Vivaldi, Corelli y Bach son sus maximos representantes." },
  { id: "fuga_barroca", nombre: "Fuga", u: 5, def: "Forma de contrapunto de un solo movimiento donde un tema (sujeto) es presentado sucesivamente por varias voces (exposicion) y desarrollado mediante imitacion. Sus partes: exposicion (el sujeto aparece en todas las voces, alternando con la respuesta a la 5a y el contrasujeto), desarrollo o episodio, y conclusion o stretto (entradas solapadas). J. S. Bach la lleva a su maxima perfeccion en El Clave Bien Temperado." },
  { id: "zarzuela", nombre: "Zarzuela", u: 5, def: "Genero dramatico espanol que alterna partes cantadas con otras habladas en castellano. Debe su nombre al Palacio de la Zarzuela. Calderon de la Barca esta considerado su creador literario. Sus caracteristicas: cantados a solo, duo y coro en forma de coplas y estribillos; dialogos hablados a modo de recitativo; tematica amorosa y tragicomica en ambientes rusticos y pastoriles; personajes cotidianos. Juan Hidalgo es el padre musical de la zarzuela." },
  { id: "ballet_cour", nombre: "Ballet de Cour", u: 5, def: "Espectaculo de danza cortesana que alcanzo su maximo esplendor en la corte francesa de Luis XIV durante el s. XVII. Combinaba danza, musica, poesia y escenografia. Estaba constituido por numeros independientes ('intermedios') donde bailaban profesionales, hasta el final en que todos participaban. Luis XIV fundo en 1661 la Academia Real de la Danza. Con su desaparicion surgieron la Comedia-Ballet y la Opera-Ballet." },
  { id: "strozzi", nombre: "Barbara Strozzi", u: 5, def: "Cantante y compositora italiana (1619-1677), una de las compositoras mas prolificas del Barroco. Publico ocho colecciones de musica vocal (cantatas, arias, madrigales) y fue la mujer que mas musica publico en el s. XVII. Sus cantatas para voz y bajo continuo son una contribucion fundamental al desarrollo del genero." },
  { id: "caccini_f", nombre: "Francesca Caccini", u: 5, def: "Compositora, cantante y laudista italiana (1587-c. 1641). Compuso La liberazione di Ruggiero (1625), considerada la primera opera compuesta y representada en publico por una mujer. Hija del compositor Giulio Caccini, estuvo al servicio de los Medici en Florencia. Su obra vocal muestra un dominio sobresaliente del nuevo estilo monodico barroco." },
  // U6
  { id: "sonata_clasica", nombre: "Sonata clasica", u: 6, def: "Principal innovacion instrumental del Clasicismo. Formada por tres o cuatro movimientos: 1º Allegro (forma sonata: Exposicion-Desarrollo-Reexposicion); 2º Andante o Adagio (lento y cantabile); 3º Minueto o Scherzo (ternario); 4º Allegro vivo (rondo o forma sonata). La forma sonata (1er movimiento) presenta un conflicto melodico-armonico (dos temas en tonica y dominante), lo desarrolla y resuelve en la reexposicion. Se aplica tambien a la sinfonia, concierto y musica de camara." },
  { id: "sinfonia_clasica", nombre: "Sinfonia clasica", u: 6, def: "Gran forma orquestal del Clasicismo con origen en la Obertura Operistica del Barroco. Consolidada por la Escuela de Mannheim y la Primera Escuela de Viena (Haydn, Mozart, Beethoven). Cuatro movimientos: Allegro (forma sonata), Andante (lento), Minueto/Scherzo y Allegro vivo (rondo). Haydn compuso 104 sinfonias. La orquesta sinfonica clasica incluye cuerdas frotadas, viento madera, metal y percusion." },
  { id: "estilo_galante", nombre: "Estilo galante", u: 6, def: "Lenguaje musical nuevo del Preclasicismo que surge por oposicion al Barroco y desemboca directamente en el Clasicismo. Busca la naturalidad, melodias cantables y agradables, armonias sencillas en torno a tonica-dominante-subdominante, formas regulares y rechaza la complejidad del contrapunto barroco. Es la base del Clasicismo vienés de Haydn y Mozart." },
  { id: "bajo_alberti", nombre: "Bajo Alberti", u: 6, def: "Formula de acompanamiento pianistico caracteristica del Clasicismo que consiste en arpeggiar los acordes en la mano izquierda con el patron bajo-quinto-tercero-quinto de forma repetida y regular. Recibe el nombre del compositor italiano Domenico Alberti. Haydn, Mozart y el joven Beethoven lo emplean profusamente en sus sonatas y cuartetos. Proporciona un acompanamiento fluido y permite que la melodia de la mano derecha destaque con claridad." },
  { id: "opera_bufa", nombre: "Opera bufa", u: 6, def: "Genero dramatico nuevo surgido a finales del Barroco en Napoles, a partir de los intermezzi (pequenas representaciones en los entreactos de la opera seria). Caracteristicas: temas populares y cotidianos; personajes de clase media o criados; economia de medios (pequena orquesta); naturalidad del dialogo; partes habladas; frases musicales cortas con armonias sencillas. El modelo es La Serva Padrona de Pergolesi. Desencadeno la Querella de los Bufones en Paris (1752)." },
  { id: "noverre", nombre: "Georges Noverre", u: 6, def: "Coreografo y teorico de la danza frances (1727-1810), considerado el creador del Ballet moderno. Autor de las Cartas sobre la danza (1760). Definio el Ballet de Accion o Ballet-Pantomima: espectaculo de danza que combina danza y mimo con coreografia narrativa. Defendio tres tipos de danza: noble o seria, mixta o semi-seria, y grotesca. Con el, el ballet se independiza de la opera y se convierte en espectaculo propio." },
  { id: "haydn", nombre: "Joseph Haydn", u: 6, def: "Compositor austriaco (1732-1809), considerado el padre de la sinfonia y del cuarteto de cuerda clasicos. Paso gran parte de su vida al servicio de la familia Esterhazy. Compuso 104 sinfonias, 68 cuartetos de cuerda y grandes oratorios (La Creacion, Las Estaciones). Su influencia sobre Mozart y Beethoven fue decisiva para la consolidacion del estilo clasico vienes. Tambien se le considera padre del cuarteto de cuerda." },
  { id: "querella_bufones", nombre: "Querella de los Bufones", u: 6, def: "Polemica estetica desarrollada en Paris (1752) con motivo de la representacion de La Serva Padrona de Pergolesi. Enfrento a los defensores de la opera bufa italiana (burgesia, enciclopedistas Rousseau y Diderot, que apreciaban su naturalidad y expresion espontanea) contra los defensores de la opera seria francesa al estilo de Lully (aristocracia, Rameau). Se zanjo con la expulsion de la compania italiana pero la opera bufa siguio ganando popularidad." },
  // U7 Romanticismo
  { id: "lied", nombre: "Lied", u: 7, def: "Cancion para voz solista y piano caracteristica del Romanticismo aleman. El texto (generalmente un poema lirico de autores como Goethe, Heine o Schiller) se interpreta con acompanamiento pianistico que crea la atmosfera poetica. Tipos: estrofico (misma musica para cada estrofa), compuesto (musica diferente para cada seccion) y en forma de escena. Franz Schubert (mas de 600 lieder, ciclos Viaje de Invierno y La Bella Molinera) es su maximo representante. Robert y Clara Schumann, Brahms y Hugo Wolf lo cultivaron tambien." },
  { id: "poema_sinfonico", nombre: "Poema sinfonico", u: 7, def: "Forma orquestal del Romanticismo en un solo movimiento que ilustra o evoca un poema, cuadro, paisaje o idea extramusical. Pertenece a la musica programatica. Creado por Franz Liszt, quien compuso 13 poemas sinfonicos. Otros compositores: Smetana (Mi Patria), Strauss (Muerte y Transfiguracion), Sibelius (Finlandia). Se diferencia del poema sinfonico en que la musica sigue un programa narrativo sin estructura de sonata." },
  { id: "leitmotiv", nombre: "Leitmotiv", u: 7, def: "Motivo musical recurrente asociado a un personaje, objeto, emocion o idea en un drama musical. Fue desarrollado por Richard Wagner en sus operas del ciclo El Anillo del Nibelungo (1848-1874). El leitmotiv se transforma y evoluciona junto con el personaje o situacion que representa, dotando a la obra de coherencia interna. Su influencia se prolonga hasta la musica cinematografica actual (John Williams en Star Wars)." },
  { id: "drama_musical", nombre: "Drama musical", u: 7, def: "Concepto operistico de Richard Wagner que propone la 'obra de arte total' (Gesamtkunstwerk): fusion perfecta de musica, drama, escenografia, poesia y danza. Wagner escribia sus propios libretos. Caracteristicas: abandono del aria tradicional en favor de melodia continua (melodia infinita), orquesta protagonista (grande y variada), cromatismo armonico, uso sistematico del leitmotiv, coro integrado en la accion. Obras: Tristan e Isolda, El Anillo del Nibelungo, Parsifal." },
  { id: "bel_canto", nombre: "Bel canto", u: 7, def: "Estilo de canto operistico italiano caracterizado por el predominio de la belleza del sonido, la perfecta emision vocal, el virtuosismo y la ornamentacion. Predomino en la opera romantica italiana del primer tercio del siglo XIX con Rossini, Bellini y Donizetti. Sus caracteristicas son: melodia cantable y ornamentada, legato perfecto, agilidad tecnica en coloraturas, capacidad de expresion sutil. Se opone al estilo mas declamatorio y dramatico que impone Verdi en su madurez." },
  { id: "orquesta_romantica", nombre: "Orquesta romantica", u: 7, def: "Agrupacion orquestal ampliada en el Romanticismo respecto a la clasica. Incluye mayor numero de cuerdas, seccion de viento madera completa (flautin, flauta, oboe, corno ingles, clarinete, fagot, contrafagot), viento metal ampliado (trompas, trompetas, trombones, tuba), percusion variada (timbales, platillos, triangulo, arpa) y piano. El aumento de la orquesta permite mayor potencia, colorido y expresividad. Brahms, Wagner y Mahler la llevan a su maximo desarrollo." },
  { id: "ballet_romantico", nombre: "Ballet romantico", u: 7, def: "Espectaculo de danza que alcanza su auge en la primera mitad del siglo XIX. Caracteristicas: protagonismo femenino (la bailarina como ser eterico y sobrenatural), zapatillas de punta y tuto largo, argumentos fantasticos o exoticos, iluminacion de gas y efectos escenicos innovadores. Coreografos clave: Filippo Taglioni (La Sylphide) y Jean Coralli (Giselle). En su segunda etapa, el ballet academico ruso de Marius Petipa y Chaikovski (El lago de los cisnes, La Bella Durmiente, El Cascanueces) supone su culminacion." },
  { id: "nacionalismo", nombre: "Nacionalismo musical", u: 7, def: "Corriente estetica del Romanticismo tardio (segunda mitad s. XIX) que busca crear una musica de identidad nacional incorporando elementos folkloricos y populares: melodias, ritmos y escalas caracteristicas de cada pais, temas historicos y literarios nacionales, uso de idioma vernacular. Surge en paises sin gran tradicion musical clasica como reaccion al dominio germanico e italiano. Representantes: Smetana y Dvorak (Bohemia), Grieg (Noruega), Sibelius (Finlandia), Mussorgski y el Grupo de los Cinco (Rusia), Albeniz y Granados (Espana)." },
  { id: "sinfonismo_romantico", nombre: "Sinfonismo romantico", u: 7, def: "Desarrollo de la sinfonia en el Romanticismo con ampliacion de la orquesta, mayor libertad formal y contenidos expresivos mas intensos. Las sinfonias romanticas amplian la duracion, el desarrollo tematico y la densidad orquestal. Se distinguen dos tendencias: musica absoluta (Brahms, que parte de Beethoven sin programa extramusical) y musica programatica (Berlioz, Sinfonía Fantastica, con un programa literario detallado). Schubert, Schumann, Mendelssohn, Bruckner y Mahler son otros grandes sinfonistas." },
  { id: "clara_schumann", nombre: "Clara Schumann", u: 7, def: "Pianista y compositora alemana (1819-1896), una de las mas importantes del Romanticismo. Virtuosa del piano desde ninos, fue considerada la pianista mas grande de su epoca. Compuso un Concierto para piano, trios, lieder y musica de camara. Su vida estuvo marcada por su relacion con Robert Schumann y la amistad con Brahms. Fue pionera de la interpretacion historica (tocaba de memoria, presentaba obras en orden cronologico) y dedico su madurez a la edicion critica de la obra de su marido." },
  { id: "zarzuela_s19", nombre: "Zarzuela (s. XIX)", u: 7, def: "Genero lirico espanol que experimenta un gran renacimiento en el siglo XIX. Se consolida en dos subgeneros: la zarzuela grande (3 actos, similar a la opera, temas historicos o romanticos) y el genero chico o zarzuela chica (1 acto, costumbrismo, ambiente popular urbano, de gran exito de publico). Compositores destacados: Francisco Asenjo Barbieri (El barberillo de Lavapies), Tomas Breton (La Verbena de la Paloma) y Ruperto Chapi. Su auge coincide con el final del siglo XIX." },
  // U8 Siglo XX
  { id: "impresionismo", nombre: "Impresionismo musical", u: 8, def: "Corriente musical francesa de finales del XIX y principios del XX que busca sugerir atmosteras y sensaciones mediante el color sonoro mas que expresar estados emotivos directamente. Caracteristicas: escalas de tonos enteros y modos eclesiasticos, armonias de 7as y 9as sin resolver, melodias fragmentadas, ritmos libres y ambiguos, timbre como elemento principal, texturas difusas. Debussy (La catedral sumergida, Preludio a la siesta de un fauno) y Ravel (Bolero, Ma Mere l'Oye) son sus maximos representantes." },
  { id: "dodecafonismo", nombre: "Dodecafonismo", u: 8, def: "Tecnica compositiva creada por Arnold Schonberg hacia 1923 que organiza los doce sonidos de la escala cromatica en una serie (fila) que sirve de base a toda la obra. La serie puede usarse en su forma original, retrograda (de atras hacia adelante), invertida (con los intervalos al reves) y retrograda invertida. Todos los sonidos tienen igual importancia. Fue desarrollada por sus discipulos Alban Berg (Wozzeck) y Anton Webern. Base del serialismo integral de la posguerra." },
  { id: "atonalismo", nombre: "Atonalismo", u: 8, def: "Sistema musical que prescinde de la tonalidad tradicional, es decir, de la jerarquia entre notas y de la tension-resolucion armonica. Surgio en la Segunda Escuela de Viena (Schonberg, Berg, Webern) como evolucion del cromatismo extremo del Romanticismo tardio. El atonalismo libre (Schonberg, Pierrot Lunaire) precedio al dodecafonismo, que es el atonalismo organizado mediante la tecnica de la serie. Representa la ruptura mas radical con la tradicion musical occidental." },
  { id: "neoclasicismo", nombre: "Neoclasicismo musical", u: 8, def: "Corriente musical del siglo XX (c. 1920-1950) que reacciona contra el exceso romantico y vanguardista volviendo a formas, generos y procedimientos del pasado (Barroco y Clasicismo): contrapunto, claridad formal, economía de medios. Principales representantes: Stravinsky (Pulcinella, Sinfonia de los Salmos), Prokofiev y Hindemith. En Espana, el grupo de La Joven Espana. Se opone al expresionismo vienés y al impresionismo frances." },
  { id: "jazz", nombre: "Jazz", u: 8, def: "Genero musical surgido a principios del siglo XX en Nueva Orleans (EE.UU.) fruto de la fusion de musica africana (ritmo, improvisacion, call-and-response) y europea (armonia, instrumentos). Caracteristicas: importancia de la improvisacion, ritmo sincopado, uso del blues y del swing. Principales estilos: Dixieland (1900-1920), Swing y Big band (1930-1940), Bebop (1940), Cool Jazz y Jazz Modal (1950-1960), Jazz Fusion (1970). Figuras clave: Louis Armstrong, Duke Ellington, Miles Davis, John Coltrane." },
  { id: "musica_concreta", nombre: "Musica concreta", u: 8, def: "Tecnica electroacustica creada por Pierre Schaeffer en Paris en 1948 que utiliza sonidos del mundo real (concretos) grabados en cinta magnetica y posteriormente transformados electronicamente (filtracion, cambio de velocidad, inversion, mezcla). Se opone a la musica abstracta (sintetizada electronicamente). Junto con la musica electronica pura (Colonia, Stockhausen) da lugar a la musica electroacustica. Supone una ampliacion radical del concepto de 'instrumento musical'." },
  { id: "ballet_s20", nombre: "Ballet en el siglo XX", u: 8, def: "El ballet del siglo XX se caracteriza por la renovacion radical del lenguaje coreografico. Diaghilev y los Ballets Rusos (Paris, 1909-1929) fueron el motor del cambio, colaborando con Stravinsky (La consagracion de la primavera, El pajaro de fuego), Picasso y Matisse. El ballet moderno de Isadora Duncan rechaza las zapatillas de punta y busca la expresion natural. Martha Graham funda la danza moderna americana. Merce Cunningham introduce la danza posmoderna desvinculada de narrativa y musica." },
  { id: "musica_pop_rock", nombre: "Musica pop y rock", u: 8, def: "Generos de musica popular urbana surgidos en los anos cincuenta en EE.UU. a partir del blues, el gospel, el rhythm and blues y el country. El rock and roll (Chuck Berry, Elvis Presley) lleva estos elementos a una audiencia blanca y juvenil. El pop (popular) busca melodias pegadizas, estructura estrofa-estribillo y produccion accesible. Los Beatles (1960s) son la figura mas influyente del pop-rock mundial. Desde los 70, el rock se diversifica en multiples subgeneros (punk, heavy metal, indie)." },
  { id: "sprechgesang", nombre: "Sprechgesang", u: 8, def: "Tecnica vocal a medio camino entre el canto y el habla, creada por Arnold Schonberg y usada sistematicamente en Pierrot Lunaire (1912). El interprete sigue el ritmo exactamente escrito, pero en cuanto a la altura la voz la alcanza brevemente antes de caer o subir (a diferencia del canto, donde se mantiene). Crea un efecto dramatico e inquietante, expresivo del mundo psicologico del expresionismo. Fue un precedente del teatro musical contemporaneo." },
];

// ─── BANCO TEMAS ─────────────────────────────────────────────────────────────

const BANCO_TEMAS = [
  {
    u: 3,
    A: {
      titulo: "La musica religiosa en la Edad Media: el canto gregoriano y los inicios de la polifonia",
      epi: ["Canto gregoriano: origenes y funcion liturgica", "Caracteristicas del canto gregoriano y sus tipos", "La notacion musical medieval: de los neumas al tetragrama de Guido d'Arezzo", "Origenes y evolucion de la polifonia: Ars Antiqua y Ars Nova"],
      modelo: `En el ano 313, el Edicto de Milan reconocio la libertad de culto para los cristianos. Desde entonces la Iglesia fue acumulando un enorme poder politico y cultural, haciendo que todas las artes, incluida la musica, tuvieran como unica finalidad la alabanza a Dios y la transmision de la doctrina religiosa. La musica religiosa medieval sera vocal (la instrumental se considera distractora de los fieles) y monodica.

En el s. VI, ante la multitud de cantos practicados en las iglesias de Occidente, el papa Gregorio I realizo una labor de recopilacion y seleccion de cantinelas, elaborando un repertorio oficial llamado 'romano antiguo'. Carlo Magno contribuyo en el s. IX a su difusion por todo su imperio. Asi se formo el grueso del gregoriano actual. Sus caracteristicas son: es el canto oficial de la Iglesia Catolica Romana; liturgico en latin; vocal a capella con voces masculinas; monodiceo (todos cantan la misma melodia); ritmo libre determinado por el texto; melodia modal (ocho modos derivados de los griegos); composiciones anonimas por su 'origen divino'. Se clasifica segun la ornamentacion: silabico (una nota por silaba), neumatico (dos o tres notas), melismatico (muchas notas por silaba). Segun la interpretacion: salmodico o directo, responsorial (dos planos desiguales) y antifonal (dos coros equivalentes).

La notacion del gregoriano evoluciono desde los primeros neumas (signos sobre las silabas que indicaban si la melodia subia o bajaba) hasta la innovacion de Guido d'Arezzo (c. 992-1050), que invento el tetragrama, denomino las notas con el Himno a San Juan Bautista (ut, re, mi, fa, sol, la) y desarrollo la mano guidoniana. Este proceso de codificacion fue imprescindible para el nacimiento de la polifonia.

Hacia el s. IX surge el organum como embellecimiento liturgico: se anade una voz (vox organalis) a la melodia gregoriana (vox principalis) a distancia de 4a, 5a u 8a. El Ars Antiqua (ss. XII-XIII) lo desarrolla en la Escuela de Notre Dame: Leonin compone los primeros organa a 2 voces (Magnus Liber Organi) y Perotin crea organa a 3 y 4 voces (Sederunt Principes). El Ars Nova (s. XIV), impulsado por el tratado de Philippe de Vitry, introduce el ritmo mensurado, y culmina con Guillaume de Machaut (Misa de Notre Dame, primera misa polifonica completa).`
    },
    B: {
      titulo: "La musica profana en la Edad Media: trovadores, juglares y goliardos",
      img: "Imagen 1: miniatura medieval con trovadores actuando en una corte. Imagen 2: partitura de las Cantigas de Santa Maria con miniatura.",
      epi: ["El juglar y el trovador: diferencias y funcion social", "Formas y generos de la lirica trovadoresca", "La musica profana en la Peninsula Iberica: las Cantigas de Santa Maria", "La danza medieval y sus ambitos"],
      modelo: `La musica profana medieval se desarrollaba paralelamente a la religiosa pero fue a partir del s. XI, con la aparicion de las primeras universidades desvinculadas de la Iglesia, cuando comienza a tener mayor importancia. Sus caracteristicas: monodica al inicio, acompanada de instrumentos (laud, flauta, gaita, zanfona), interpretada en plazas y castillos, escrita en lenguas vernaculas (no en latin), y de tematica variada: amor cortes, hazanas caballerescas, satira y naturaleza.

Los testimonios mas antiguos de musica profana conservados son las canciones de los goliardos: clerigos que habian abandonado la vida religiosa y cantaban al vino, las mujeres y la satira en latin. Su coleccion mas importante es el Carmina Burana (finales del s. XIII). Por debajo de ellos en la escala social estaban los juglares: artistas ambulantes incultos, sin estudios musicales, interpretes de canciones de otros, que actuaban como bailarines, cantantes, acrobatas, mimos y prestidigitadores ante todo tipo de publicos. Su vida vagabunda les permitio difundir la musica medieval pero tambien introducir cambios por la transmision oral. En el s. XI se organizaron en cofradias profesionales.

Los trovadores eran poetas-musicos de origen noble que escribian tanto el texto como la musica en langue d'oc (sur del Loira). Sus generos: cansó (amor cortes), sirventes (satira), alba (separacion al amanecer). El primer trovador conocido es Guillermo IX de Aquitania. Se conservan unas 2600 poemas y 275 melodias de 42 trovadores. Los troveros hacian lo mismo en el norte de Francia (langue d'oil). En la Peninsula Iberica, la musica profana mas importante son las Cantigas de Santa Maria, recopiladas bajo Alfonso X el Sabio en el s. XIII: mas de 400 canciones monodicas en gallego-portugues que siguen el esquema del zejel andalusi (estribillo-estrofa-estribillo) y son la fuente mas importante de musica medieval hispanica.`
    }
  },
  {
    u: 4,
    A: {
      titulo: "La musica vocal en el Renacimiento: formas religiosas y profanas",
      epi: ["Contexto del Renacimiento y caracteristicas generales de su musica", "La musica religiosa: misa, motete y el papel de la Reforma y Contrarreforma", "La musica vocal profana: madrigal, villancico y chanson", "Mujeres compositoras en el Renacimiento"],
      modelo: `El Renacimiento (ss. XV-XVI) es un movimiento cultural que recupera los ideales de la Antiguedad clasica y promueve el humanismo, la razon y la observacion de la naturaleza. En musica, los compositores son personas reconocidas que gozan de posicion social gracias a los mecenas. Las caracteristicas generales de la musica renacentista son: utilizacion generalizada de la polifonia (homofonía y contrapunto imitativo), todas las voces tienen la misma importancia, el ritmo es medido y regular en torno a un pulso (tactus), el texto tiene importancia primordial, y se va abandonando el modalismo en favor de modos mas cercanos al mayor y menor actuales.

En musica religiosa, la Escuela Franco-Flamenca (Dufay, Ockeghem, Josquin des Pres, Orlando di Lasso) sento las bases del contrapunto imitativo y lo difundio por toda Europa. Las dos formas principales son la Misa (Ordinario: Kyrie, Gloria, Credo, Sanctus, Agnus Dei; Propio: textos variables) y el Motete (cancion polifonica de texto sagrado en latin, con tecnica contrapuntistica flamenca). La Reforma Protestante de Lutero (1517) critico la complicada polifonia e introdujo el Coral Luterano: cancion polifonica homofonica en aleman, sencilla y cantable por todos. La Contrarreforma (Concilio de Trento) impuso claridad del texto, sobriedad y uniformidad liturgica. La Escuela Romana (Palestrina) y la Espanola (Tomas Luis de Victoria, Morales, Guerrero) representan el ideal de musica sacra del Concilio.

En musica profana, el Madrigal italiano es la forma mas elaborada: polifonico (4-5 voces), texto en lengua vernacula, tecnica de pintura de palabras. Monteverdi compuso 8 libros de madrigales. En Espana, el Villancico (forma estrofica con estribillo, de influencia andalusi) recopilado en los Cancioneros (Palacio, Upsala) es la forma caracteristica; Juan del Enzina es su compositor mas destacado. Hay que senalar la importancia de Maddalena Casulana, primera mujer en publicar un libro de madrigales impreso en la historia de la musica occidental.`
    },
    B: {
      titulo: "La musica instrumental y la danza en el Renacimiento",
      img: "Imagen 1: consort de instrumentos renacentistas (vihuelas, laudes, flautas de pico). Imagen 2: portada del tratado Orchesographie de Thoinot Arbeau con parejas bailando.",
      epi: ["El desarrollo de la musica instrumental y sus causas", "Los instrumentos del Renacimiento: familias y clasificacion", "Las danzas cortesanas: tipos y caracteristicas", "Los tratados de danza y los maestros coreografos"],
      modelo: `A medida que avanza el Renacimiento, la musica instrumental gana protagonismo e independencia de la vocal. Su despegue se debe a varios factores: el enriquecimiento de la burguesia (que convierte la musica en signo de distincion social), los avances cientificos en construccion de instrumentos, el desarrollo de sistemas de notacion alternatives como la tablatura, y la imprenta que facilita la difusion de tratados.

Los instrumentos renacentistas se agrupaban en familias (consort) y se clasificaban en 'altos' (viento y percusion para exteriores) y 'bajos' (cuerda y viento madera para interiores). Los mas importantes: laúd (instrumento domestico por excelencia), vihuela (espanola, 6 ordenes dobles, uso elitista, antecesora de la guitarra), guitarra (4 ordenes, clases populares), flauta de pico y violas. En teclado: organo de iglesia, organo portativo, clavicordio (cuerdas percutidas) y clavecin (cuerdas pinzadas). Las formas instrumentales incluian: formas derivadas de modelos vocales (canzona, ricercare, tiento), formas improvisatorias (tocata, preludio, fantasia, glosa), variaciones/diferencias (sobre armonias de canciones populares, destacando Antonio de Cabezon) y musica para danza.

La danza renacentista goza de gran estima y se espera que todo hombre y mujer sean grandes bailarines. Se divide en danza alta (con saltos, popular) y danza baja (solemne, con paso arrastrado, para la nobleza). Las danzas mas importantes son la Pavana (binaria, solemne, de origen espanol) y la Gallarda (ternaria, con saltos, se baila tras la pavana), la Allemanda y la Gavota. Maestros de danza y tratados fundamentales: Domenico da Piacenza (primer maestro del Renacimiento), Fabrizio Caroso (Il Ballarino, 1581), Cesare Negri (Le gratie d'amore, 1602) y Thoinot Arbeau (Orchesographie, 1589, con musica incluida).`
    }
  },
  {
    u: 5,
    A: {
      titulo: "El nacimiento de la opera y el teatro musical en el Barroco",
      epi: ["La Camerata Bardi y los origenes de la opera en Florencia", "Las partes de la opera y su evolucion en Italia", "El teatro musical en Espana: la zarzuela", "La opera en Francia e Inglaterra"],
      modelo: `El Barroco (finales s. XVI-primera mitad s. XVIII) es un estilo caracterizado por la exageracion, la ornamentacion, el contraste y el dramatismo. Sus caracteristicas musicales esenciales son: uso del contraste (stile concertato), gusto por lo grandioso y ornamentado, melodias largas y fluidas, tratamiento de matices por terrazas, aparicion de la melodia acompanada (Seconda prattica) y del bajo continuo, tonalidad bimodal asentada (mayor/menor), ritmo mecanico y nacimiento de nuevas formas vocales e instrumentales.

La opera nace en Florencia hacia 1600 en la Camerata Bardi, donde intelectuales como Vincenzo Galilei buscaban recuperar el drama griego. El primer resultado fue el Eurídice de Peri y Caccini. Monteverdi evolucionara esta propuesta en su Orfeo (1607), donde asienta la obertura, arias y recitativos tal como los conocemos. La opera se estructura en: Obertura (francesa, de Lully: lento-rapido-lento; o napolitana, de Scarlatti: allegro-adagio-allegro), Recitativo (parte declamativa que avanza el guion, con bajo continuo), Aria (lucimiento del solista, forma da capo A-B-A'), y Coro (poco frecuente, caro). En Italia evolucionara por Roma, Venecia (Teatro San Cassiano, 1637, primer teatro publico de taquilla; aria da capo) y Napoles (opera seria, Alessandro Scarlatti).

En Espana surge la Zarzuela, genero dramatico que alterna partes cantadas con partes habladas en castellano. Calderon de la Barca es su creador literario y Juan Hidalgo su padre musical. Contiene: cantados a solo, duo y coro; dialogos hablados (como el recitativo); tematica amorosa y tragicomica; personajes cotidianos y elementos populares. En Francia, Lully crea la Tragedie Lyrique con 5 actos y obertura francesa. En Inglaterra, Henry Purcell compone Dido and Aeneas (1689), primera gran opera inglesa.`
    },
    B: {
      titulo: "La musica instrumental barroca: el concerto, la fuga y la suite",
      img: "Imagen 1: retrato de Antonio Vivaldi con su violin. Imagen 2: portada del Das Wohltemperierte Klavier (El Clave Bien Temperado) de J. S. Bach.",
      epi: ["La emancipacion de la musica instrumental en el Barroco", "El concerto: tipos y representantes", "La fuga: estructura y Bach", "La suite y otras formas instrumentales"],
      modelo: `La emancipacion de la musica instrumental que habia comenzado en el Renacimiento alcanza su culmen en el Barroco. El compositor dirigia su obra desde el clavecin o como primer violin. Las mujeres siguen teniendo escasa presencia, aunque cantantes como Francesca Caccini (primera opera escrita por una mujer) y Barbara Strozzi (compositora de cantatas, la que mas musica publico en el s. XVII) destacan.

El Concerto es la forma orquestal mas caracteristica del Barroco. Su nombre viene de 'concertare' (tocar varios juntos, pero tambien rivalizar). Tres movimientos: allegro-lento-allegro. El primer movimiento tiene forma de ritornello (similar a un rondo, el tema principal vuelve en distintas tonalidades entre los pasajes del solista). Variantes: concerto orquestal (sin grupos contrastantes), concerto grosso (grosso o ripieno vs. concertino de solistas) y concerto solistico (orquesta vs. un solista). Los creadores son compositores del norte de Italia (Corelli, Torelli). El mas celebre es Antonio Vivaldi (Las cuatro estaciones). En Alemania destacan Bach, Telemann y Haendel en Inglaterra.

La Fuga es la forma de contrapunto mas elaborada del Barroco. Nace del ricercare renacentista. Su estructura: Exposicion (el sujeto aparece en cada voz, alternando con la respuesta a la 5a y el contrasujeto), Desarrollo o divertimento (juega con material de la exposicion), Stretto o conclusion (las voces se superponen). J. S. Bach la lleva a su maxima perfeccion en El Clave Bien Temperado (48 preludios y fugas en todos los tonos) y El Arte de la Fuga.

La Suite es una coleccion de danzas contrastantes en el mismo tono. Estructura tipica: Allemande (4/4, moderada), Corrente (ternaria, rapida), Zarabanda (ternaria, lenta) y Giga (6/8, fugada). Haendel compuso suites orquestales celebres (Musica Acuatica, Musica para los fuegos artificiales).`
    }
  },
  {
    u: 6,
    A: {
      titulo: "La musica instrumental del Clasicismo: sinfonía y forma sonata",
      epi: ["Contexto ilustrado y caracteristicas generales de la musica clasica", "La forma sonata: estructura y principios", "La sinfonia clasica: evolucion y compositores", "La musica de camara y el concierto clasico"],
      modelo: `El Clasicismo musical (c. 1750-1815) esta ligado a la Ilustracion, que defiende la razon, el progreso y la busqueda de leyes universales. En musica esto se traduce en claridad, equilibrio, proporcion y sencillez. Sus caracteristicas son: la melodia pasa a ser el elemento principal (textura de melodia acompanada); el Bajo Alberti (acompanamiento arpegiado en la mano izquierda) sustituye al bajo continuo; ritmos naturales y variados frente al ritmo mecanico barroco; armonias sencillas en torno a tonica-dominante-subdominante; forma bastante fija; musica pura (sin condicionamiento exagerado del texto); y el crescendo y diminuendo como recursos dinamicos nuevos.

La forma sonata es la principal innovacion de la epoca. Organiza el primer movimiento de casi todas las formas clasicas. Estructura: Exposicion (dos temas contrastantes en tonica y dominante, separados por un puente de transicion), Desarrollo (elaboracion y modulacion de los temas, creando tension), Reexposicion (regreso de ambos temas en la tonica, resolucion del conflicto) y Coda opcional. Este esquema (presentacion de un conflicto melodico-armonico, intensificacion y resolucion) se aplica a la sinfonia, el concierto y las agrupaciones cameristicas.

La Sinfonia clasica tiene cuatro movimientos: 1º Allegro (forma sonata), 2º Andante o Adagio (lento y cantabile), 3º Minueto o Scherzo (ternario, con trío), 4º Allegro vivo (rondo, forma sonata o tema con variaciones). Haydn (104 sinfonias, padre de la sinfonia) y Mozart (con mayor lirismo y dramatismo armonico) son los grandes sinfonistas. Beethoven amplia la forma con mayor expresividad y libertad. La orquesta sinfonica clasica se consolida con cuerdas frotadas, viento madera, metal y percusion.

La Musica de Camara: el cuarteto de cuerda (2 violines, viola, violonchelo) utiliza tambien la forma sonata en el primer movimiento. El Concierto solistico tiene tres movimientos rapido-lento-rapido, y en el primero es caracteristica la Cadenza: pasaje virtuosistico donde el solista luce sus habilidades tecnicas.`
    },
    B: {
      titulo: "La opera en el Clasicismo: la reforma de Gluck y la opera bufa",
      img: "Imagen 1: escena de una representacion de opera bufa del s. XVIII con personajes comicos de clase popular. Imagen 2: retrato de Wolfgang Amadeus Mozart.",
      epi: ["La opera seria y sus convencionalismos en el Clasicismo", "La opera bufa y sus variantes nacionales", "La Querella de los Bufones (Paris, 1752)", "La reforma de la opera seria: Christoph Willibald Gluck"],
      modelo: `Durante el Clasicismo la opera se convierte en el mas fastuoso espectaculo de entretenimiento preferido por la nobleza. La Opera Seria, compuesta siempre al estilo italiano, estaba sometida a importantes convencionalismos: realizada en 3 actos, alternaba recitativos y arias; las arias (estrella de la obra) eran modificadas segun los caprichos de los divos castrati; los montajes eran espectaculares pero el contenido dramatico era debil, con argumentos mitologicos o historicos muy alejados de la realidad.

Paralelamente surge la Opera Bufa, cuyo origen esta en los intermezzi napolitanos (representaciones comicas en los entreactos de la opera seria). Su modelo es La Serva Padrona de Pergolesi. Caracteristicas: caracter popular, temas cotidianos, economia de medios (pequena orquesta), naturalidad del dialogo (a veces en dialecto), partes habladas, armonias sencillas. Sus variantes nacionales: Opera Buffa italiana (su punto algido en Mozart: Don Giovanni, Cosi fan tutte); Opera Comique francesa (temas sencillos, partes habladas, coros y ballets); Singspiel aleman (temas de fabulas, partes habladas en aleman: La Flauta Magica de Mozart); Tonadilla Escenica espanola (breves obras satiricas con canciones y partes habladas de caracter popular).

En 1752 estallo la Querella de los Bufones en Paris al representarse La Serva Padrona: los enciclopedistas (Rousseau, Diderot) defendian la opera bufa por su naturalidad y expresion espontanea; los tradicionalistas (Rameau) defendian la grande opera francesa de Lully. La compania italiana fue expulsada, pero la opera bufa siguio ganando popularidad.

Gluck propuso la reforma de la Opera Seria: vuelta a la tragedia con recursos sencillos sin adornos frivol os, importancia del coro como comentarista, inclusion del ballet, mayor protagonismo orquestal integrado con la accion, y apertura a un estilo internacional.`
    }
  },
  {
    u: 7,
    A: {
      titulo: "La opera en el Romanticismo: escuelas nacionales y Wagner",
      epi: ["La opera romantica italiana: Rossini, Bellini, Donizetti y Verdi", "La opera romantica alemana: Weber y el drama musical de Wagner", "El concepto de 'obra de arte total' y el leitmotiv", "La opera francesa y las escuelas nacionales"],
      modelo: `El Romanticismo (c. 1815-1900) convierte la opera en el espectaculo mas popular y fastuoso de la burguesia europea. Se distinguen tres grandes escuelas nacionales. La opera italiana domina el primer tercio del siglo con el bel canto: Rossini (El Barbero de Sevilla), Bellini (Norma) y Donizetti (Lucia di Lammermoor). Sus caracteristicas son las melodias ornamentadas, el virtuosismo vocal y el protagonismo del cantante. Verdi hereda este legado pero lo transforma: sus operas (Rigoletto, La Traviata, Aida, Otelo) tienen mayor dramatismo, verdad psicologica, mayor peso orquestal y libretos mas solidos. Impulso el Risorgimento italiano y sus iniciales VIVA VERDI se convirtieron en grito patriotico (Vittorio Emanuele Re D'Italia).

En Alemania, Carl Maria von Weber (Der Freischutz) inaugura el Romanticismo operstico con temas folkoricos y leyendas nacionales. Richard Wagner (1813-1883) lo lleva a su maxima expresion con el concepto de Gesamtkunstwerk o 'obra de arte total': fusion perfecta de musica, drama, poesia, escenografia y danza. Wagner escribia sus propios libretos, inspirados en la mitologia germanica. Sus reformas incluyen: abandono del aria y el recitativo en favor de la melodia continua (melodia infinita), orquesta amplisima y protagonista, cromatismo armonico extremo y uso sistematico del leitmotiv (motivo asociado a personajes, objetos e ideas). Sus principales obras son: La Walkyria y el ciclo El Anillo del Nibelungo, Tristan e Isolda (cromatismo extremo precursor de la atonalidad), Los maestros cantores y Parsifal. Construyo el teatro de Bayreuth para sus propias obras.

La opera francesa cultivo la Grand Opera (Meyerbeer) con grandes masas corales y efectos escenicos, y la Opera Lyrique mas intima (Gounod, Bizet con Carmen, que introduce el verismo y lo exotico espanol). En el ultimo tercio del siglo, el verismo italiano (Mascagni: Cavalleria rusticana; Leoncavallo: I Pagliacci; Puccini: La Boheme, Madama Butterfly) representa la vida cotidiana de personajes populares con realismo dramatico y lenguaje musical accesible.`
    },
    B: {
      titulo: "La musica instrumental romantica: sinfonia, musica de camara y piano",
      img: "Imagen 1: retrato de Franz Liszt tocando ante un grupo de musicos y aristodratas. Imagen 2: partitura autografa de la Sinfonia Fantastica de Berlioz con el programa literario.",
      epi: ["La sinfonia en el Romanticismo: musica absoluta y musica programatica", "El poema sinfonico y la musica programatica", "El piano como instrumento romantico por excelencia", "La musica de camara romantica: el cuarteto y el lied"],
      modelo: `La musica instrumental romantica hereda las formas clasicas y las transforma desde dentro. La sinfonia crece en dimension, plantilla orquestal y ambicion expresiva. Se distinguen dos tendencias: la musica absoluta, que no depende de ningun programa literario (Brahms, cuyas cuatro sinfonias parten del legado beethoveniano) y la musica programatica, que sigue un argumento extramusical. El maximo ejemplo es la Sinfonia Fantastica de Berlioz (1830), que narra la historia de un artista que, tras consumir opio por amor no correspondido, suena con su propia ejecucion. Cada movimiento tiene un titulo y un programa. Introduce la idea fixe (motivo recurrente ligado al objeto del amor). Schubert, Schumann, Mendelssohn, Bruckner y Mahler son otros grandes sinfonistas.

El Poema sinfonico es la aportacion romantica mas novedosa a la musica orquestal: obra en un solo movimiento que evoca un poema, cuadro, paisaje o idea. Creado por Franz Liszt (Los Preludios, Orfeo), lo cultivaron Smetana (Mi Patria, con Moldava), Saint-Saens, Dvorak y Richard Strauss (Don Juan, Muerte y Transfiguracion).

El piano es el instrumento romantico por excelencia: nueva mecanica de martillos, mayor resonancia, pedal de sustain y mayor extension de teclado permiten mayor expresividad. Formas especificas: balada, impromptu, estudio, nocturno, mazurka, vals. Chopin (profundamente polaco, poeta del piano) y Liszt (virtuoso absoluto, creador del recital solistico) son sus maximos representantes. Las mujeres tienen papel destacado: Clara Schumann (pianista-compositora) y Fanny Mendelssohn (Das Jahr). La musica de camara romantica destaca el lied (voz y piano) con Schubert, Schumann y Brahms, y el cuarteto de cuerda, que se cultiva con gran profundidad expresiva.`
    }
  },
  {
    u: 7,
    A: {
      titulo: "El lied y la musica vocal romantica",
      epi: ["Caracteristicas y tipos del lied aleman", "Franz Schubert y los grandes ciclos de lieder", "Otros compositores de lied: Schumann, Brahms, Wolf", "El papel de la mujer compositora en el Romanticismo"],
      modelo: `El lied (plural: lieder) es la cancion para voz y piano que alcanza su maxima expresion artistica en el Romanticismo aleman. Nace de la poesia lirica de autores como Goethe, Heine, Schiller o Muller, que los compositores ponen en musica buscando la fusion perfecta entre texto y melodia. El piano deja de ser simple acompanamiento para convertirse en interprete del ambiente poetico. Tipos de lied segun la estructura: estrofico (misma musica para cada estrofa: Der Lindenbaum de Schubert), variado (musica cambia en cada estrofa) y compuesto o en forma libre (estructura propia para cada seccion: Erlkonig de Schubert). El ciclo de lieder agrupa varias canciones relacionadas narrativa o tematicamente.

Franz Schubert (Viena, 1797-1828) es el padre del lied romantico y compuso mas de 600: La Bella Molinera (Die schone Mullerin, 1823) y Viaje de Invierno (Winterreise, 1828) son sus dos grandes ciclos narrativos. Sus lieder tienen melodias de gran naturalidad y belleza, modulaciones armonicas inesperadas y acompanamiento pianistico muy descriptivo. Robert Schumann (Dichterliebe, ciclo sobre poemas de Heine) eleva el papel del piano aun mas y escribe algunos de los lieder mas psicologicamente profundos. Johannes Brahms tiene un estilo mas clasico y sobrio. Hugo Wolf es el ultimo gran maestro del lied, con ciclos sobre textos de Morike, Goethe y poesia espanola e italiana traducida.

Las mujeres compositoras tuvieron presencia notable en el Romanticismo, aunque la sociedad burguesa restringio su actividad publica. Clara Schumann (1819-1896) fue la pianista mas admirada de su tiempo y compuso lieder, musica de camara y un concierto para piano. Fanny Mendelssohn Hensel (1805-1847), hermana de Felix, compuso mas de 400 obras (lieder, musica de camara, el ciclo Das Jahr para piano) pero durante su vida solo publico algunas con permiso de su hermano. Pauline Viardot fue otra figura destacada como cantante y compositora.`
    },
    B: {
      titulo: "El ballet y la danza en el Romanticismo",
      img: "Imagen 1: litografia del ballet La Sylphide (1832) con Marie Taglioni en zapatillas de punta. Imagen 2: escena del ballet El lago de los cisnes de Chaikovski.",
      epi: ["El ballet romantico: caracteristicas y renovacion estetica", "La bailarina romantica y la zapatilla de punta", "Los grandes coreografos y obras del Romanticismo", "El ballet academico ruso: Petipa y Chaikovski"],
      modelo: `El Romanticismo transforma radicalmente el ballet, que habia nacido en el Renacimiento y se habia codificado en el Barroco y el Clasicismo. El ballet romantico (c. 1830-1870) se caracteriza por la evasion de la realidad cotidiana hacia mundos fantasticos y sobrenaturales: hadas, silphes, ondinas y espiritus habitan los argumentos. La bailarina encarna un ser eterico, casi incorpóreo. La zapatilla de punta (o pointe) permite elevarse y crear la ilusion de no tocar el suelo. El tuto largo y vaporoso, los efectos de iluminacion de gas y la maquinaria escenica contribuyen a la atmosfera magica. El hombre queda relegado a un papel secundario de soporte.

Las dos obras emblematicas del ballet romantico son La Sylphide (Paris, 1832), coreografia de Filippo Taglioni para su hija Marie, quien fue la primera en bailar en punta de forma sistematica, y Giselle (Paris, 1841), coreografia de Jean Coralli con musica de Adolphe Adam. Giselle es el papel mas exigente del ballet romantico: en el primer acto, una joven aldeana; en el segundo acto, un espectro vengativo. Estas obras establecieron el canon del ballet clasico.

La segunda gran etapa es el ballet academico ruso, impulsado por la colaboracion entre el coreografo Marius Petipa y el compositor Piotr Ilyich Chaikovski. Tres obras definen esta etapa: El lago de los cisnes (1877, revision de 1895), La Bella Durmiente (1890) y El Cascanueces (1892). Petipa codifica la estructura del ballet clasico: gran pas de deux, variaciones solisticas, divertissements y escenas de conjunto. La musica de Chaikovski eleva la calidad sinfonico de la partitura de ballet a un nivel nunca antes alcanzado. Esta tradicion se convierte en la base sobre la que reformadores del siglo XX como Diaghilev y sus colaboradores reaccionaran.`
    }
  },
  {
    u: 8,
    A: {
      titulo: "Las vanguardias musicales en el siglo XX: expresionismo e impresionismo",
      epi: ["El impresionismo musical: Debussy y Ravel", "La ruptura con la tonalidad: el expresionismo y la Segunda Escuela de Viena", "El atonalismo libre y el dodecafonismo de Schonberg", "Berg y Webern: desarrollo del serialismo"],
      modelo: `El siglo XX supone la mayor crisis y renovacion del lenguaje musical desde el Renacimiento. El agotamiento del sistema tonal tras el cromatismo de Wagner y el Romanticismo tardio desemboca en dos grandes respuestas en la primera parte del siglo: el impresionismo frances y el expresionismo aleman-austriaco.

El impresionismo musical (Francia, c. 1890-1920) busca sugerir atmosteras y sensaciones mediante el color sonoro, sin argumento ni desarrollo dramatico. Claude Debussy (1862-1918) es su principal representante. Sus caracteristicas son: escalas de tonos enteros y modos medievales, acordes de septima y novena sin resolver, melodias fragmentadas y ritmos difusos, gran importancia del timbre. Obras fundamentales: Preludio a la siesta de un fauno (1894), La catedral sumergida, los Preludios para piano y el ballet Jeux. Maurice Ravel tiene un lenguaje mas ordenado y brillante (Bolero, La Valse, el Concierto en sol). Erik Satie, con sus Gymnopedies, anticipa el minimalismo y se distancia del romanticismo.

El expresionismo musical (Austria y Alemania, c. 1905-1930) refleja los miedos, angustias y pulsiones del inconsciente, buscando la expresion maxima de los estados psicologicos extremos. Arnold Schonberg (1874-1951) lidera la Segunda Escuela de Viena y desarrolla el atonalismo libre (Pierrot Lunaire, 1912, con Sprechgesang) y despues el dodecafonismo (c. 1923): tecnica que organiza los doce sonidos cromaticos en una serie fija que se usa en sus cuatro formas (original, retrograda, invertida y retrograda invertida). Alban Berg aplica el dodecafonismo con mayor lirismo y referencias tonales (opera Wozzeck, 1925). Anton Webern lo lleva a la maxima economia: obras muy breves, texturas puntillistas. Su influencia fue determinante en el serialismo integral de la posguerra.`
    },
    B: {
      titulo: "El jazz, la musica popular y la musica electronica en el siglo XX",
      img: "Imagen 1: sala de grabacion con equipos de musica concreta (magnetofono, cables, altavoces) en el estudio de Pierre Schaeffer, Paris, anos 50. Imagen 2: cartel de un concierto de jazz de la era del Swing.",
      epi: ["El jazz: origenes, estilos y figuras principales", "La musica popular urbana: pop y rock", "La musica electroacustica: musica concreta y musica electronica", "La danza en el siglo XX: del ballet moderno a la danza contemporanea"],
      modelo: `El siglo XX asiste a la aparicion y desarrollo de generos musicales de masas que transforman el paisaje sonoro mundial y diluyen la frontera entre musica culta y popular.

El jazz nace en Nueva Orleans a principios del siglo XX como fusion de musica africana (ritmo, improvisacion, call and response, blues) y europea (armonia funcional, instrumentos de viento y piano). Sus estilos evolucionan decada a decada: Dixieland y ragtime (1900-1920), swing y big band (1930-1940, Benny Goodman, Duke Ellington), bebop (1940, Charlie Parker, Dizzy Gillespie: mas rapido, mas complejo), cool jazz y jazz modal (1950-1960, Miles Davis: Kind of Blue), jazz fusion y jazz contemporaneo (1970-hoy). El jazz es la primera gran aportacion musical de Norteamerica a la cultura mundial y su influencia sobre la musica clasica del siglo XX (Ravel, Stravinsky, Gershwin) fue enorme.

La musica pop y rock surge en los anos cincuenta en EE.UU. a partir del blues, el gospel, el rhythm and blues y el country. El rock and roll (Chuck Berry, Elvis Presley) y el pop de los Beatles revolucionan la cultura juvenil de los sesenta. Desde los setenta el rock se fragmenta en multiples subgeneros (punk, heavy metal, new wave, indie).

La musica electroacustica nace en Paris en 1948 cuando Pierre Schaeffer crea la musica concreta usando sonidos del mundo real grabados en cinta y transformados electronicamente. Paralelamente, el estudio de Colonia (Karlheinz Stockhausen) desarrolla la musica electronica pura, sintetizada. Juntas dan lugar a la electroacustica. El sintetizador (Moog, 1964) democratiza la produccion electronica.

La danza del siglo XX vive una renovacion paralela. Los Ballets Rusos de Diaghilev (1909-1929) con Stravinsky, Picasso y Nijinski revolucionan el ballet clasico. Isadora Duncan rechaza las zapatillas de punta y propone la danza natural y expresiva. Martha Graham funda la danza moderna americana basada en la contraccion y la respiracion. Merce Cunningham desvincula la danza de la narrativa y la musica.`
    }
  },
  {
    u: 8,
    A: {
      titulo: "El neoclasicismo y el nacionalismo musical en el siglo XX",
      epi: ["El neoclasicismo: Stravinsky y la vuelta al orden", "El nacionalismo musical espanol: Falla, Albeniz y Granados", "La musica espanola de vanguardia y el Grupo de los Ocho", "Compositoras del siglo XX"],
      modelo: `Tras la explosion vanguardista de la primera decada del siglo XX, en los anos veinte surge el neoclasicismo como reaccion contra el exceso romantico y expresionista. El neoclasicismo musical vuelve a las formas, los generos y los procedimientos del Barroco y el Clasicismo: contrapunto, claridad formal, economia de medios, objetividad. Igor Stravinsky es su figura mas importante: tras sus ballets revolucionarios (El pajaro de fuego, Petrouchka, La consagracion de la primavera), adopta un lenguaje neoclasico a partir de Pulcinella (1920, sobre musica de Pergolesi). Sus obras neoclasicas incluyen la Sinfonia de los Salmos, la opera The Rake's Progress y el Octeto. En Francia, el grupo de Los Seis (Milhaud, Poulenc, Honegger) sigue una estetica antirromantica y urbana. En Espana, el Grupo de La Joven Espana.

El nacionalismo espanol del siglo XX tiene tres grandes figuras. Isaac Albeniz (1860-1909) crea una musica pianistica de caracter andaluz e hispanico (Iberia, suite de doce piezas) con tecnica de gran dificultad. Enrique Granados (1867-1916) compone las Goyescas, inspiradas en Goya y el Madrid popular. Manuel de Falla (1876-1946) es la figura mas internacional: colabora con Diaghilev para El sombrero de tres picos (ballet con ritmos de fandango y jota), compone El amor brujo (con influencia flamenca) y el Concerto para clavecin (neoclasicismo). En su segunda etapa, la cantata escenica La Atlantida queda inacabada.

Las compositoras del siglo XX superan progresivamente las barreras sociales. Sofia Gubaidulina (Rusia), Unsuk Chin (Corea), Kaija Saariaho (Finlandia) y Tania Leon (Cuba-EE.UU.) son figuras de primer orden de la musica contemporanea. En Espana, Pilar Jurado, Consuelo Diez y Elena Mendoza representan generaciones sucesivas de compositoras con plena presencia en la vida musical.`
    },
    B: {
      titulo: "La musica espanola en el siglo XX: del Nacionalismo a la Vanguardia",
      img: "Imagen 1: fotografia de Manuel de Falla con Diaghilev y Picasso durante el montaje de El sombrero de tres picos (1919). Imagen 2: partitura del Concierto de Aranjuez de Rodrigo.",
      epi: ["El Nacionalismo musical espanol y sus tres grandes figuras", "La Generacion del 27 y la musica espanola de preguerra", "Joaquin Rodrigo y el exilio interior", "La Generacion del 51 y la vanguardia espanola"],
      modelo: `La musica espanola del siglo XX atraviesa varias etapas marcadas tanto por la estetica musical internacional como por la turbulenta historia politica del pais. El Nacionalismo musical espanol tiene su base en Felipe Pedrell (1841-1922), quien propuso recuperar el folkore y la musica antigua hispanica como base de una musica nacional. Sus discipulos fueron los tres grandes del primer tercio del siglo: Albeniz, Granados y Falla.

Manuel de Falla (Cadiz, 1876-Argentina, 1946) es la figura central. Su primera etapa (impresionismo-nacionalismo): La vida breve, El amor brujo, El sombrero de tres picos, La Noche en los jardines de Espana. Su segunda etapa (neoclasicismo): Concerto para clavecin y camara (1926). La Atlantida, cantata escenica sobre el poema de Verdaguer, queda inacabada. Exiliado voluntariamente en Argentina a partir de 1939.

La Generacion del 27 en musica incluye a compositores como Ernesto Halffter, Rodolfo Halffter, Gustavo Pittaluga y Salvador Bacarisse, vinculados a la Republica y mayoritariamente exiliados tras la Guerra Civil. Joaquin Rodrigo (1901-1999), ciego desde los tres anos, se convierte en el compositor espanol mas interpretado del siglo XX. El Concierto de Aranjuez (1939) para guitarra y orquesta es su obra mas celebre: su segundo movimiento (Adagio) es mundialmente conocido. Rodrigo no se exilio y desarrollo su carrera en la Espana franquista.

La Generacion del 51 introduce la vanguardia internacional en Espana: Luis de Pablo, Cristobal Halffter, Ramon Barce. Conectan con el serialismo integral europeo (Darmstadt) y con las tecnicas electroacusticas. Joan Guinjoan y Tomas Marco representan generaciones posteriores de compositores espanoles de vanguardia con presencia internacional.`
    }
  },
  {
    u: 2,
    A: {
      titulo: "La musica y la danza en la Antigua Grecia",
      epi: ["Origenes de la musica y funcion de la danza en Grecia", "Caracteristicas de la musica griega: mousike, modos y notacion", "Teoria del Ethos y Pitagoras: musica y pensamiento griego", "La musica en el teatro griego: el papel del coro"],
      modelo: `Grecia es el punto de partida del conocimiento musical sistematizado. El termino griego mousiké designaba no solo la musica, sino el arte total de las Musas: poesia, canto, danza e interpretacion instrumental formaban una unidad inseparable. Era parte de la paideia (educacion global del ciudadano) y Platon la contrapone a la gumnastike: 'La gimnasia es la educacion del cuerpo, y la mousike la educacion del alma'.

Las caracteristicas de la musica griega son: es monodica (aunque se ejecute en grupo, todos cantan la misma melodia; los instrumentos acompanaban imitando la melodia del cantante con pequenos adornos improvisados: heterofonía); la notacion era alfabetica (las alturas se representaban con letras del alfabeto griego) y el ritmo se indicaba mediante pies metricos (signos sobre las letras que indicaban combinaciones de valores cortos y largos); el sistema musical se basa en los modos, escalas descendentes de ocho notas obtenidas uniendo dos tetracordos (las cuatro cuerdas de la lira), siendo los principales el dorico (sublime), el frigio (apasionado), el lidio (dolor y llanto) y el mixolidio (pasional).

La Teoria del Ethos (Platon, Aristoteles) defiende que la musica es capaz de modificar las conductas de las personas. Usaron esta teoria para educar a los jovenes segun conveniencia de la sociedad. Pitágoras relaciono la musica con las matematicas mediante el monocordio, demostrando que los intervalos consonantes (octava 2:1, quinta 3:2, cuarta 4:3) responden a proporciones numericas sencillas. Desarrollo la Teoria de las esferas: los cuerpos celestes producen en su movimiento las armonias mas perfectas, inaudibles para el hombre.

El teatro griego surgio en el s. VI a.C. a partir de rituales dedicados a Dionisio. El coro era fundamental: un grupo de cantores-danzantes (corentes) dirigidos por el corifeo, que cantaba himnos en la orchestra (espacio circular frente al escenario). El coro actuaba como narrador colectivo o 'voz de la conciencia'. La musica reforzaba la tension dramatica usando los modos griegos, y acompanaba las danzas del coro. El teatro alternaba partes habladas con partes semicantadas.`
    },
    B: {
      titulo: "La representacion de la musica y la danza en el arte de la Antiguedad",
      img: "Imagen 1: vaso griego con representacion de musicos tocando lira y aulos. Imagen 2: friso del Partenon con procesion de musicos.",
      epi: ["La iconografia musical como fuente de conocimiento de la musica antigua", "Los instrumentos musicales griegos y su funcion social y religiosa", "La danza en la Antigua Grecia: funcion y tipos", "La mitologia y la musica: Apolo, Orfeo y las Musas"],
      modelo: `El conocimiento de la musica en la Antiguedad clasica procede de tres tipos de fuentes: las arqueologicas (instrumentos conservados), las literarias (textos de Platon, Aristoteles, Homero) y la iconografia musical: las representaciones visuales de la musica en vasijas, frisos, esculturas y mosaicos. Esta iconografia permite conocer los instrumentos de la epoca, las practicas de interpretacion y el contexto social de la musica.

Los principales instrumentos griegos eran: en cuerda, la Lira (caja de resonancia de caparazon de tortuga, 7 cuerdas, asociada a Apolo y la racionalidad), la Citara (mas grande, caja plana, 7 cuerdas, tocada con plectrum) y el Barbiton (brazos largos, sonido grave, culto dionisiaco). En viento, el Aulos (dos tubos en paralelo, doble lengueta, dulce y apasionado, culto dionisiaco) y la Siringa o Flauta de Pan (tubos de diferente longitud, usada en ambientes pastoriles). En percusion: Crotalos (parecidos a castanuelas, ritmo en bailes), Kymbala (platillos de bronce) y el Tympanon (pandero de marco con sonajas).

La danza griega (orkhesis) no era solo entretenimiento sino una actividad ritual, social y educativa. Sus funciones: religiosa (rituales en honor a los dioses), teatral (el coro danzaba combinando gestos, pasos y formaciones en la orchestra), guerrera (la pyrrhica imitaba movimientos de combate) y social y festiva. Se realizaba en bodas, banquetes (simposios) y festividades. La formacion en danza (gymnopaidai) era materia fundamental en las escuelas.

La mitologia griega atribuia origen divino a la musica. Apolo (lira, dios de la musica y la poesia), Dionisio (aulos, danza, teatro), Pan (siringa), Orfeo (que encantaba a hombres y animales con su lira) y las Musas (divinidades inspiradoras de las artes) son las figuras miticas centrales. La tragedia misma tenia su origen en los ditirambos, canciones corales en honor a Dionisio.`
    }
  },
];

// ─── UTILIDADES ──────────────────────────────────────────────────────────────

function shuffle(arr) { return [...arr].sort(() => Math.random() - 0.5); }

// Categorias tematicas para evitar repeticion
function getTematica(titulo) {
  const t = titulo.toLowerCase();
  if (t.includes("danza") || t.includes("ballet") || t.includes("coreograf")) return "danza";
  if (t.includes("opera") || t.includes("zarzuela") || t.includes("teatro musical") || t.includes("vocal")) return "vocal_escenico";
  if (t.includes("instrumental") || t.includes("sinfon") || t.includes("piano") || t.includes("camara") || t.includes("lied") || t.includes("conciert")) return "instrumental";
  if (t.includes("grecia") || t.includes("antiguedad") || t.includes("representacion")) return "antiguedad";
  if (t.includes("gregorian") || t.includes("polifon") || t.includes("edad media") || t.includes("trovador")) return "medieval";
  if (t.includes("renacimiento")) return "renacimiento";
  if (t.includes("barroco")) return "barroco";
  if (t.includes("vanguardia") || t.includes("expresionismo") || t.includes("impresionismo") || t.includes("electronic") || t.includes("jazz") || t.includes("pop")) return "vanguardia_s20";
  if (t.includes("nacional") || t.includes("espanol") || t.includes("roman")) return "nacionalismo";
  return "otro";
}

function getPeriodo(u) {
  if (u <= 2) return "antiguedad";
  if (u === 3) return "medieval";
  if (u === 4) return "renacimiento";
  if (u === 5) return "barroco";
  if (u === 6) return "clasicismo";
  if (u === 7) return "romanticismo";
  return "s20";
}

function seleccionarTemas() {
  // Intentar hasta 50 veces encontrar un par valido
  for (let intento = 0; intento < 50; intento++) {
    const shuffled = shuffle(BANCO_TEMAS);
    const idxA = Math.floor(Math.random() * BANCO_TEMAS.length);
    const temaA_src = shuffled[0];
    let temaB_src = null;
    for (let i = 1; i < shuffled.length; i++) {
      const candidato = shuffled[i];
      const diferentePeriodo = getPeriodo(candidato.u) !== getPeriodo(temaA_src.u);
      const diferenteTematicaA = getTematica(temaA_src.A.titulo) !== getTematica(candidato.B ? candidato.B.titulo : candidato.A.titulo);
      // A y B deben ser de periodos distintos y tematica distinta entre si
      const tematicaA_A = getTematica(temaA_src.A.titulo);
      const tematicaA_B = getTematica(temaA_src.B.titulo);
      const tematicaB_A = getTematica(candidato.A.titulo);
      const tematicaB_B = getTematica(candidato.B.titulo);
      const periodoA = getPeriodo(temaA_src.u);
      const periodoB = getPeriodo(candidato.u);
      if (periodoA !== periodoB && tematicaA_A !== tematicaA_B) {
        temaB_src = candidato;
        break;
      }
    }
    if (temaB_src) {
      // Elegir aleatoriamente si usamos .A o .B de cada conjunto
      const usarA_deA = Math.random() < 0.5;
      const usarA_deB = Math.random() < 0.5;
      const temaA = usarA_deA ? temaA_src.A : temaA_src.B;
      const temaB = usarA_deB ? temaB_src.A : temaB_src.B;
      // Verificar que tematicaA != tematicaB
      if (getTematica(temaA.titulo) !== getTematica(temaB.titulo)) {
        return { A: temaA, B: temaB };
      }
    }
  }
  // Fallback: cualquier par de unidades distintas
  const shuffled = shuffle(BANCO_TEMAS);
  const tA = shuffled[0];
  const tB = shuffled.find(t => t.u !== tA.u) || shuffled[1];
  return { A: tA.A, B: tB.B };
}

function generarExamen() {
  const preguntas = shuffle(BANCO_TEST).slice(0, 5);
  const terminos = shuffle(BANCO_TERMINOS).slice(0, 8);
  const temas = seleccionarTemas();
  const audiciones = seleccionarAudiciones();
  return { preguntas, terminos, temas, audiciones };
}

// ─── HOOK TEMPORIZADOR ───────────────────────────────────────────────────────

function useTimer(total) {
  const [sec, setSec] = useState(total);
  const [running, setRunning] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    if (running && sec > 0) { ref.current = setInterval(() => setSec(s => s - 1), 1000); }
    else { clearInterval(ref.current); }
    return () => clearInterval(ref.current);
  }, [running, sec]);
  const fmt = s => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  const pct = sec / total;
  const color = sec < 600 ? "#8b2020" : sec < 1800 ? "#b87000" : "#1a6640";
  return {
    fmt: fmt(sec), pct, color, running, urgent: sec < 600,
    start: () => setRunning(true),
    pause: () => setRunning(false),
    stop: () => setRunning(false),
    reset: () => { setSec(total); setRunning(false); },
    toggle: () => setRunning(r => !r),
  };
}

// ─── COMPONENTE PRINCIPAL ────────────────────────────────────────────────────

export default function PAUApp() {
  const [pantalla, setPantalla] = useState("bienvenida");
  const timer = useTimer(5400);
  const [examen, setExamen] = useState(() => generarExamen());

  // Audicion
  const [audsEleg, setAudsEleg] = useState([]);
  const [audPals, setAudPals] = useState({});
  const [audComs, setAudComs] = useState({});
  // Test
  const [testResp, setTestResp] = useState({});
  // Terminos
  const [termsEleg, setTermsEleg] = useState([]);
  const [termsTxt, setTermsTxt] = useState({});
  // Tema
  const [temaEleg, setTemaEleg] = useState(null);
  const [temaTxt, setTemaTxt] = useState("");
  // Informe
  const [informe, setInforme] = useState(null);

  const iniciar = () => { setPantalla("examen"); timer.start(); };

  const toggleAud = id => {
    setAudsEleg(prev => {
      if (prev.includes(id)) return prev.filter(x => x !== id);
      if (prev.length >= 2) return prev;
      return [...prev, id];
    });
  };

  const togglePal = (audId, idx) => {
    setAudPals(prev => {
      const cur = prev[audId] || [];
      if (cur.includes(idx)) return { ...prev, [audId]: cur.filter(x => x !== idx) };
      if (cur.length >= 3) return prev;
      return { ...prev, [audId]: [...cur, idx] };
    });
  };

  const toggleTerm = id => {
    setTermsEleg(prev => {
      if (prev.includes(id)) return prev.filter(x => x !== id);
      if (prev.length >= 4) return prev;
      return [...prev, id];
    });
  };


  const generarInforme = () => {
    timer.stop();
    const audItems = audsEleg.map(id => {
      const aud = (examen.audiciones || AUDICIONES).find(a => a.id === id);
      if (!aud) return null;
      const sel = audPals[id] || [];
      const elegidas = sel.map(i => aud.palabras[i]);
      const aciertos = elegidas.filter(p => p && p.correcta).map(p => p.texto);
      const fallos = elegidas.filter(p => p && !p.correcta).map(p => p.texto);
      const correctas = aud.palabras.filter(p => p.correcta).map(p => p.texto);
      return { id, elegidas: elegidas.map(p => p ? p.texto : "?"), aciertos, fallos, correctas, comentario: (audComs[id] || "").trim(), respuestaModelo: aud.respuestaModelo };
    }).filter(Boolean);
    const testItems = examen.preguntas.map((q, i) => ({
      num: i + 1, pregunta: q.p,
      elegida: testResp[i] !== undefined ? q.ops[testResp[i]] : null,
      correcta: q.ops[q.c], ok: testResp[i] === q.c,
    }));
    const defItems = termsEleg.map(id => {
      const t = examen.terminos.find(x => x.id === id);
      if (!t) return null;
      return { nombre: t.nombre, respuesta: (termsTxt[id] || "").trim(), modelo: t.def };
    }).filter(Boolean);
    const temat = temaEleg ? examen.temas[temaEleg] : null;
    setInforme({ audItems, testItems, defItems, temat, temaEleg, temaTxt });
    setPantalla("informe");
  };

  const reiniciar = () => {
    setExamen(generarExamen());
    setAudsEleg([]); setAudPals({}); setAudComs({});
    setTestResp({}); setTermsEleg([]); setTermsTxt({});
    setTemaEleg(null); setTemaTxt(""); setInforme(null);
    setPantalla("bienvenida"); timer.reset();
  };

  const descargarInforme = () => {
    if (!informe) return;
    const fecha = new Date().toLocaleDateString("es-ES");
    const { audItems, testItems, defItems, temat, temaEleg: tEleg, temaTxt: tTxt } = informe;

    const audHtml = audItems.map(a => {
      const palsHtml = a.elegidas.map(pal => {
        const esOk = a.aciertos.includes(pal);
        return `<span style="padding:2px 8px;border-radius:4px;margin-right:6px;background:${esOk?"#d1ead9":"#fae0e0"};color:${esOk?"#1a6640":"#8b2020"};font-weight:700">${pal}</span>`;
      }).join("");
      return `<div class="bloque"><p style="font-weight:700;color:#193a7a;margin-bottom:8px">${a.id}</p>
        <p><strong>Palabras elegidas:</strong> ${palsHtml || "(ninguna)"}</p>
        <p style="margin-top:6px"><strong>Palabras correctas:</strong> ${a.correctas.join(", ")}</p>
        <p style="margin-top:6px"><strong>Tu comentario:</strong> ${a.comentario || "(sin comentario)"}</p>
        <div style="margin-top:10px;padding:10px 12px;background:#d6e4f7;border-left:4px solid #2a5cb8;border-radius:4px">
          <p style="font-size:0.75rem;font-weight:700;color:#193a7a;text-transform:uppercase;letter-spacing:0.06em;margin-bottom:6px">Comentario de referencia</p>
          <p>${a.respuestaModelo}</p>
        </div></div>`;
    }).join("");

    const testHtml = testItems.map(t => {
      const color = t.ok ? "#d1ead9" : t.elegida ? "#fae0e0" : "#fef3d0";
      const border = t.ok ? "#1a6640" : t.elegida ? "#8b2020" : "#8b5e00";
      const icon = t.ok ? "✓" : t.elegida ? "✗" : "—";
      const extra = !t.ok && t.elegida ? ` &mdash; Correcta: <strong>${t.correcta}</strong>` : !t.elegida ? ` Correcta: <strong>${t.correcta}</strong>` : "";
      return `<div style="padding:8px 12px;border-radius:6px;border-left:4px solid ${border};background:${color};margin-bottom:8px">
        <p><strong>${t.num}. ${t.pregunta}</strong></p>
        <p>${icon} ${t.elegida || "(sin respuesta)"}${extra}</p></div>`;
    }).join("");

    const defHtml = defItems.map(d => `<div class="bloque"><p style="font-weight:700;color:#193a7a;margin-bottom:6px">${d.nombre}</p>
      <p><strong>Tu definicion:</strong> ${d.respuesta || "(sin respuesta)"}</p>
      <div style="margin-top:8px;padding:10px 12px;background:#d6e4f7;border-left:4px solid #2a5cb8;border-radius:4px">
        <p style="font-size:0.75rem;font-weight:700;color:#193a7a;text-transform:uppercase;letter-spacing:0.06em;margin-bottom:6px">Definicion de referencia</p>
        <p>${d.modelo}</p>
      </div></div>`).join("");

    const temaHtml = tEleg && temat ? `<div class="bloque">
      <p style="font-weight:700;color:#193a7a;margin-bottom:8px">Opcion ${tEleg}: ${temat.titulo}</p>
      <p><strong>Tu desarrollo:</strong></p>
      <div style="margin-top:6px;padding:10px 12px;background:#f2f4f8;border-radius:4px;white-space:pre-wrap">${tTxt || "(sin texto)"}</div>
      <div style="margin-top:10px;padding:10px 12px;background:#d6e4f7;border-left:4px solid #2a5cb8;border-radius:4px">
        <p style="font-size:0.75rem;font-weight:700;color:#193a7a;text-transform:uppercase;letter-spacing:0.06em;margin-bottom:6px">Desarrollo de referencia</p>
        <p style="white-space:pre-wrap">${temat.modelo}</p>
      </div></div>` : "<p>No se eligio tema.</p>";

    const html = `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<title>Correccion PAU Historia de la Musica</title>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: Arial, sans-serif; font-size: 13px; line-height: 1.65; color: #12192b; padding: 32px 40px; max-width: 900px; margin: 0 auto; }
  h1 { font-size: 1.3rem; color: #193a7a; }
  h2 { font-size: 0.95rem; color: #2a5cb8; margin: 20px 0 10px; border-bottom: 2px solid #c8d0e8; padding-bottom: 4px; text-transform: uppercase; letter-spacing: 0.05em; }
  .cabecera { background: #193a7a; color: white; padding: 20px 24px; border-radius: 8px; margin-bottom: 20px; }
  .cabecera p { opacity: 0.75; font-size: 0.85rem; margin-top: 4px; }
  .bloque { background: #eaecf4; border: 1px solid #c8d0e8; border-radius: 6px; padding: 12px 14px; margin-bottom: 12px; font-size: 0.88rem; line-height: 1.75; }
  .pie { margin-top: 24px; font-size: 0.72rem; color: #999; text-align: center; border-top: 1px solid #e0e0e0; padding-top: 12px; }
  @media print { body { padding: 12px; } .bloque { break-inside: avoid; } }
</style>
</head>
<body>
<div class="cabecera">
  <h1>Correccion del simulacro PAU</h1>
  <p>Historia de la Musica y la Danza &middot; 2.&ordm; Bachillerato &middot; Comunidad de Madrid &middot; ${fecha}</p>
</div>
<h2>Seccion 1 — Audiciones</h2>
${audHtml || "<p>Sin respuesta</p>"}
<h2>Seccion 2a — Test</h2>
${testHtml}
<h2>Seccion 2b — Definiciones</h2>
${defHtml || "<p>Sin respuesta</p>"}
<h2>Seccion 3 — Tema</h2>
${temaHtml}
<div class="pie">
  Generado por el Simulacro PAU Historia de la Musica y la Danza &middot; ${fecha}<br>
  Para guardar como PDF: Archivo &rarr; Imprimir &rarr; Guardar como PDF (o Ctrl+P)
</div>
</body>
</html>`;

    const blob = new Blob([html], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "correccion-PAU-musica.html";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // Puntuacion automatica del test (unica seccion autocorregible)
  const testAciertos = examen ? examen.preguntas.filter((q, i) => testResp[i] === q.c).length : 0;

  return (
    <>
      <style>{css}</style>
      <div className="app">

        {/* ── BIENVENIDA ── */}
        {pantalla === "bienvenida" && (
          <div className="welcome">
            <div className="welcome-icon">♩</div>
            <h1>Simulacro PAU<br />Historia de la Musica y la Danza</h1>
            <p className="welcome-sub">2o Bachillerato · Comunidad de Madrid · Curso 2025-2026</p>
            <div className="welcome-card">
              <h3>Estructura del examen</h3>
              <table className="exam-table">
                <thead><tr><th>Seccion</th><th>Contenido</th><th>Puntos</th></tr></thead>
                <tbody>
                  <tr><td>1. Audiciones</td><td>4 audiciones, elige 2. Por cada una: 3 palabras clave (0,5 c/u) + comentario (0,5)</td><td>4 pts</td></tr>
                  <tr><td>2a. Test</td><td>5 preguntas de opcion multiple (a/b/c/d), 0,2 pts por respuesta correcta</td><td>1 pt</td></tr>
                  <tr><td>2b. Definiciones</td><td>8 terminos propuestos, elige 4 y definelos en max. 5 lineas</td><td>2 pts</td></tr>
                  <tr><td>3. Tema</td><td>Elige Opcion A (desarrollo) u Opcion B (comentario de imagen)</td><td>3 pts</td></tr>
                </tbody>
              </table>
            </div>
            <button className="start-btn" onClick={iniciar}>Comenzar examen</button>
          </div>
        )}

        {/* ── EXAMEN ── */}
        {pantalla === "examen" && (
          <>
            {/* Temporizador */}
            <div className="timer-bar">
              <span className={`timer-clock${timer.urgent ? " urgent" : ""}`}>{timer.fmt}</span>
              <div className="timer-track">
                <div className="timer-fill" style={{ width: `${timer.pct * 100}%`, background: timer.color }} />
              </div>
              <span className="timer-label">90 min</span>
              <button className="timer-btn" onClick={timer.toggle}>{timer.running ? "Pausar" : "Reanudar"}</button>
              <button className="timer-btn" onClick={timer.reset}>Reiniciar</button>
            </div>

            {/* S1 — Audiciones */}
            <div className="section">
              <div className="section-hd">
                <span className="section-num">1</span>
                <span className="section-title">Audiciones</span>
                <span className="section-pts">4 puntos</span>
              </div>
              <div className="section-body">
                <p className="hint-text">Escucha las cuatro audiciones y elige 2 para comentar. Marca el recuadro junto al titulo para seleccionarla.</p>
                <div className="audio-grid">
                  {examen.audiciones.map(aud => (
                    <div key={aud.id} className={`audio-card${audsEleg.includes(aud.id) ? " selected" : ""}`}>
                      <label className="audio-label">
                        <input type="checkbox" checked={audsEleg.includes(aud.id)} onChange={() => toggleAud(aud.id)} disabled={!audsEleg.includes(aud.id) && audsEleg.length >= 2} />
                        {aud.id}
                      </label>
                      <div className="audio-link-wrap">
                        <a href={`https://www.youtube.com/watch?v=${aud.ytId}`} target="_blank" rel="noopener noreferrer" className="yt-link-btn">
                          ▶ Escuchar en YouTube
                        </a>
                      </div>
                    </div>
                  ))}
                </div>

                {audsEleg.length === 0 && <p style={{ textAlign: "center", color: "var(--muted)", fontSize: "0.87rem" }}>Marca 2 audiciones para comenzar a responder.</p>}

                {audsEleg.map(id => {
                  const aud = (examen.audiciones || AUDICIONES).find(a => a.id === id);
                  if (!aud) return null;
                  const sel = audPals[id] || [];
                  return (
                    <div key={id} className="audio-panel">
                      <p className="audio-panel-title">Audicion: {id}</p>
                      <p className="palabras-hint">Selecciona exactamente 3 palabras que describan esta audicion ({sel.length}/3):</p>
                      <div className="palabras-grid">
                        {aud.palabras.map((p, i) => (
                          <button key={i} className={`pal-btn${sel.includes(i) ? " pal-sel" : ""}${!sel.includes(i) && sel.length >= 3 ? " pal-disabled" : ""}`} onClick={() => togglePal(id, i)}>{p.texto}</button>
                        ))}
                      </div>
                      <span className="field-label">Comenta brevemente las palabras elegidas y contextualiza la obra (aprox. 5 lineas):</span>
                      <textarea placeholder="Escribe aqui tu comentario de audicion..." value={audComs[id] || ""} onChange={e => setAudComs(prev => ({ ...prev, [id]: e.target.value }))} rows={5} />
                      <p className="char-count">{(audComs[id] || "").length} caracteres</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* S2a — Test */}
            <div className="section">
              <div className="section-hd">
                <span className="section-num">2a</span>
                <span className="section-title">Test de opcion multiple</span>
                <span className="section-pts">1 punto</span>
              </div>
              <div className="section-body">
                {examen.preguntas.map((q, qi) => (
                  <div key={qi} className="test-q">
                    <p className="test-q-text"><span className="test-q-num">{qi + 1}. </span>{q.p}</p>
                    <div className="opciones">
                      {q.ops.map((op, oi) => (
                        <button key={oi} className={`op-btn${testResp[qi] === oi ? " op-sel" : ""}`} onClick={() => setTestResp(prev => ({ ...prev, [qi]: oi }))}>
                          <span className="op-letter">{["a", "b", "c", "d"][oi]})</span>{op}
                        </button>
                      ))}
                    </div>
                    {qi < examen.preguntas.length - 1 && <hr className="divider" />}
                  </div>
                ))}
              </div>
            </div>

            {/* S2b — Definiciones */}
            <div className="section">
              <div className="section-hd">
                <span className="section-num">2b</span>
                <span className="section-title">Definiciones</span>
                <span className="section-pts">2 puntos</span>
              </div>
              <div className="section-body">
                <p className="terminos-counter">Elige 4 terminos para definir ({termsEleg.length}/4 seleccionados)</p>
                {examen.terminos.map(t => (
                  <div key={t.id} className={`termino-item${termsEleg.includes(t.id) ? " selected" : ""}`}>
                    <div className="termino-hd" onClick={() => toggleTerm(t.id)}>
                      <input type="checkbox" checked={termsEleg.includes(t.id)} onChange={() => toggleTerm(t.id)} disabled={!termsEleg.includes(t.id) && termsEleg.length >= 4} onClick={e => e.stopPropagation()} />
                      <span className="termino-name">{t.nombre}</span>
                    </div>
                    {termsEleg.includes(t.id) && (
                      <div className="termino-body">
                        <p className="termino-hint">Define o caracteriza este termino (max. 5 lineas):</p>
                        <textarea placeholder={`Definicion de '${t.nombre}'...`} value={termsTxt[t.id] || ""} onChange={e => setTermsTxt(prev => ({ ...prev, [t.id]: e.target.value }))} rows={4} />
                        <p className="char-count">{(termsTxt[t.id] || "").length} caracteres</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* S3 — Tema */}
            <div className="section">
              <div className="section-hd">
                <span className="section-num">3</span>
                <span className="section-title">Tema o comentario de imagen</span>
                <span className="section-pts">3 puntos</span>
              </div>
              <div className="section-body">
                <p className="hint-text">Elige una opcion y desarrolla un texto de aproximadamente una pagina. Apoyate en los epigrafes orientativos.</p>
                <div className="tema-opts">
                  {["A", "B"].map(op => {
                    const t = examen.temas[op];
                    return (
                      <div key={op} className={`tema-card${temaEleg === op ? " sel" : ""}`} onClick={() => setTemaEleg(op)}>
                        <div className="tema-card-hd">
                          <input type="radio" name="tema" checked={temaEleg === op} onChange={() => setTemaEleg(op)} />
                          Opcion {op}
                        </div>
                        <div className="tema-card-body">
                          <span className="t-title">{t.titulo}</span>
                          {op === "B" && t.img && <span className="t-img">{t.img}</span>}
                          <span className="t-ep-label">Epigrafes orientativos:</span>
                          <ul className="epigrafes">{t.epi.map((e, i) => <li key={i}>{e}</li>)}</ul>
                        </div>
                      </div>
                    );
                  })}
                </div>
                {temaEleg && (
                  <div className="tema-write">
                    <span className="field-label">Desarrolla aqui tu respuesta (aprox. 1 pagina):</span>
                    <textarea placeholder="Escribe tu desarrollo del tema..." value={temaTxt} onChange={e => setTemaTxt(e.target.value)} rows={16} />
                    <p className="char-count">{temaTxt.length} caracteres</p>
                  </div>
                )}
              </div>
            </div>

            <div className="submit-wrap">
              <button className="submit-btn" onClick={generarInforme}>Ver informe de correccion</button>
            </div>
          </>
        )}

        {/* ── INFORME ── */}
        {pantalla === "informe" && informe && (
          <div className="informe-wrap">
            <div className="informe-hd">
              <h2>Correccion del simulacro</h2>
              <p>Simulacro PAU Historia de la Musica y la Danza · Curso 2025-2026</p>
            </div>
            <div className="informe-body">

              {/* AUDICIONES */}
              <div className="inf-section">
                <h4>Seccion 1 — Audiciones</h4>
                {informe.audItems.length === 0 && <p style={{color:"var(--muted)"}}>No se comentaron audiciones.</p>}
                {informe.audItems.map((a, i) => (
                  <div key={i} style={{marginBottom:"18px"}}>
                    <p style={{fontWeight:700, color:"var(--blue-dark)", marginBottom:"6px"}}>{a.id}</p>
                    <p><span style={{fontWeight:700}}>Palabras elegidas:</span> {a.elegidas.length ? a.elegidas.map((pal, pi) => (
                      <span key={pi} style={{marginRight:"8px", padding:"2px 8px", borderRadius:"4px", background: a.aciertos.includes(pal) ? "var(--green-light)" : "var(--red-light)", color: a.aciertos.includes(pal) ? "var(--green)" : "var(--red)", fontWeight:700}}>{pal}</span>
                    )) : <span style={{color:"var(--muted)"}}>Ninguna</span>}</p>
                    <p style={{marginTop:"6px"}}><span style={{fontWeight:700}}>Palabras correctas:</span> {a.correctas.join(", ")}</p>
                    <p style={{marginTop:"6px"}}><span style={{fontWeight:700}}>Tu comentario:</span> {a.comentario || <span style={{color:"var(--muted)"}}>Sin comentario</span>}</p>
                    <div style={{marginTop:"10px", padding:"12px", background:"var(--blue-light)", borderRadius:"6px", borderLeft:"4px solid var(--blue)"}}>
                      <p style={{fontWeight:700, fontSize:"0.78rem", color:"var(--blue-dark)", marginBottom:"6px", textTransform:"uppercase", letterSpacing:"0.06em"}}>Comentario de referencia</p>
                      <p style={{fontSize:"0.88rem", lineHeight:1.75}}>{a.respuestaModelo}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* TEST */}
              <div className="inf-section">
                <h4>Seccion 2a — Test</h4>
                {informe.testItems.map((t, i) => (
                  <div key={i} style={{marginBottom:"12px", padding:"10px 12px", borderRadius:"6px", background: t.ok ? "var(--green-light)" : t.elegida ? "var(--red-light)" : "var(--amber-light)", borderLeft:`4px solid ${t.ok ? "var(--green)" : t.elegida ? "var(--red)" : "var(--amber)"}`}}>
                    <p style={{fontWeight:700, marginBottom:"4px"}}>{t.num}. {t.pregunta}</p>
                    {t.elegida
                      ? <p>{t.ok ? "✓ Correcta:" : "✗ Tu respuesta:"} <span style={{fontWeight:700}}>{t.elegida}</span>{!t.ok && <span> — Correcta: <span style={{fontWeight:700}}>{t.correcta}</span></span>}</p>
                      : <p style={{color:"var(--amber)"}}>Sin respuesta — Correcta: <span style={{fontWeight:700}}>{t.correcta}</span></p>
                    }
                  </div>
                ))}
              </div>

              {/* DEFINICIONES */}
              <div className="inf-section">
                <h4>Seccion 2b — Definiciones</h4>
                {informe.defItems.length === 0 && <p style={{color:"var(--muted)"}}>No se definieron terminos.</p>}
                {informe.defItems.map((d, i) => (
                  <div key={i} style={{marginBottom:"18px"}}>
                    <p style={{fontWeight:700, color:"var(--blue-dark)", marginBottom:"6px"}}>{d.nombre}</p>
                    <p><span style={{fontWeight:700}}>Tu definicion:</span> {d.respuesta || <span style={{color:"var(--muted)"}}>Sin respuesta</span>}</p>
                    <div style={{marginTop:"8px", padding:"12px", background:"var(--blue-light)", borderRadius:"6px", borderLeft:"4px solid var(--blue)"}}>
                      <p style={{fontWeight:700, fontSize:"0.78rem", color:"var(--blue-dark)", marginBottom:"6px", textTransform:"uppercase", letterSpacing:"0.06em"}}>Definicion de referencia</p>
                      <p style={{fontSize:"0.88rem", lineHeight:1.75}}>{d.modelo}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* TEMA */}
              <div className="inf-section">
                <h4>Seccion 3 — Tema</h4>
                {!informe.temaEleg
                  ? <p style={{color:"var(--muted)"}}>No se eligio ningun tema.</p>
                  : <>
                    <p style={{fontWeight:700, color:"var(--blue-dark)", marginBottom:"8px"}}>Opcion {informe.temaEleg}: {informe.temat.titulo}</p>
                    <p><span style={{fontWeight:700}}>Tu desarrollo:</span></p>
                    <div style={{marginTop:"6px", padding:"12px", background:"var(--cream)", borderRadius:"6px", whiteSpace:"pre-wrap", fontSize:"0.88rem", lineHeight:1.75}}>{informe.temaTxt || <span style={{color:"var(--muted)"}}>Sin texto</span>}</div>
                    <div style={{marginTop:"12px", padding:"12px", background:"var(--blue-light)", borderRadius:"6px", borderLeft:"4px solid var(--blue)"}}>
                      <p style={{fontWeight:700, fontSize:"0.78rem", color:"var(--blue-dark)", marginBottom:"6px", textTransform:"uppercase", letterSpacing:"0.06em"}}>Desarrollo de referencia</p>
                      <p style={{fontSize:"0.88rem", lineHeight:1.75, whiteSpace:"pre-wrap"}}>{informe.temat.modelo}</p>
                    </div>
                  </>
                }
              </div>

            </div>
            <div className="informe-actions">
              <button className="act-btn secondary" onClick={() => setPantalla("examen")}>Revisar examen</button>
              <button className="act-btn pdf-btn" onClick={descargarInforme}>Descargar informe HTML</button>
              <button className="act-btn primary" onClick={reiniciar}>Nuevo examen</button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
