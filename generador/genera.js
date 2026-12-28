// Dibuja todas las imágenes animadas del README en ../assets
// Uso: npm install && npm run build
const fs = require('fs');
const path = require('path');
const opentype = require('opentype.js');
const loudcover = require('loudcover');
for (const n of loudcover.extras) require(`loudcover/estilos/${n}.js`);

const SALIDA = path.join(__dirname, '..', 'assets');
const fuente = opentype.loadSync(
  require.resolve('@fontsource/bricolage-grotesque/files/bricolage-grotesque-latin-800-normal.woff'),
);

const TINTA = '#172134';
const COBALTO = '#2147d9';
const LIMA = '#d9f24e';
const ROSA = '#ff5fa2';
const NARANJA = '#ff9a3d';
const CIELO = '#3ec6ff';
const MENTA = '#2fd6a0';
const VIOLETA = '#8b5cf6';

// ---------- Utilidades ----------

const trazo = (ancho = 5) =>
  `stroke="${TINTA}" stroke-width="${ancho}" stroke-linejoin="round" stroke-linecap="round"`;

const mide = (texto, cuerpo) => fuente.getAdvanceWidth(texto, cuerpo);

/** Texto convertido a trazos: GitHub no carga fuentes dentro de un SVG. */
function texto(t, x, y, cuerpo, { color = '#fff', borde = 0, ancla = 'inicio', ola = false } = {}) {
  const ancho = mide(t, cuerpo);
  let cx = ancla === 'medio' ? x - ancho / 2 : x;
  const tinta = borde
    ? ` stroke="${TINTA}" stroke-width="${borde}" stroke-linejoin="round" paint-order="stroke"`
    : '';
  if (!ola) {
    return `<path fill="${color}"${tinta} d="${fuente.getPath(t, cx, y, cuerpo).toPathData(1)}"/>`;
  }
  // Una letra por trazo, cada una con su retraso, para que la ola recorra la palabra
  const colores = Array.isArray(color) ? color : [color];
  return [...t]
    .map((letra, i) => {
      const d = fuente.getPath(letra, cx, y, cuerpo).toPathData(1);
      cx += mide(letra, cuerpo);
      return `<path class="x-ola" style="animation-delay:${(i * 0.09).toFixed(2)}s" fill="${colores[i % colores.length]}"${tinta} d="${d}"/>`;
    })
    .join('');
}

const ESTILO = `<style>
.x-ola,.x-flota,.x-salta,.x-late,.x-saluda,.x-parpadea,.x-gira{transform-box:fill-box;transform-origin:50% 50%}
.x-ola{animation:x-ola 3.2s ease-in-out infinite}
@keyframes x-ola{0%,30%,100%{transform:none}12%{transform:translateY(-14px) rotate(-3deg)}22%{transform:translateY(3px)}}
.x-flota{animation:x-flota 3s ease-in-out infinite alternate}
@keyframes x-flota{from{transform:translateY(-6px)}to{transform:translateY(6px)}}
.x-salta{animation:x-salta 1.5s cubic-bezier(.3,0,.6,1) infinite}
@keyframes x-salta{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-46px) rotate(18deg)}}
.x-late{animation:x-late 1.4s ease-in-out infinite alternate}
@keyframes x-late{from{transform:scale(.92)}to{transform:scale(1.1)}}
.x-saluda{transform-origin:95% 90%;animation:x-saluda .7s ease-in-out infinite alternate}
@keyframes x-saluda{from{transform:rotate(-14deg)}to{transform:rotate(20deg)}}
.x-parpadea{animation:x-parpadea 4.2s infinite}
@keyframes x-parpadea{0%,92%,100%{transform:scaleY(1)}96%{transform:scaleY(.08)}}
.x-gira{animation:x-gira 1.6s linear infinite}
@keyframes x-gira{to{transform:rotate(360deg)}}
%EXTRA%
@media(prefers-reduced-motion:reduce){*{animation:none!important}}
</style>`;

function lienzo(archivo, w, h, titulo, cuerpo, { extra = '', radio = 28 } = {}) {
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img">` +
    `<title>${titulo}</title>${ESTILO.replace('%EXTRA%', extra)}` +
    `<defs><clipPath id="x-marco"><rect width="${w}" height="${h}" rx="${radio}"/></clipPath></defs>` +
    `<g clip-path="url(#x-marco)">${cuerpo}</g></svg>\n`;
  fs.writeFileSync(path.join(SALIDA, archivo), svg);
  console.log(archivo.padEnd(22), `${Math.round(svg.length / 1024)} KB`);
}

/** Una escena de Loudcover colocada en un rectángulo. `corte` elige qué franja vertical se ve. */
function escena(opciones, w, h, { x = 0, y = 0, corte = 'YMid' } = {}) {
  return loudcover({ animate: true, ...opciones })
    .replace('width="100%" height="100%"', `x="${x}" y="${y}" width="${w}" height="${h}"`)
    .replace('xMidYMid slice', `xMid${corte} slice`);
}

const ICONOS = path.dirname(require.resolve('simple-icons/icons/react.svg'));
const icono = (nombre) =>
  fs.readFileSync(path.join(ICONOS, `${nombre}.svg`), 'utf8').match(/ d="([^"]+)"/)[1];

// ---------- Deni.bot ----------

function denibot(x, y, escala) {
  const t = trazo(6);
  const metal = '#c5cedb';
  return `<g transform="translate(${x} ${y}) scale(${escala})">
<ellipse cx="150" cy="352" rx="96" ry="12" fill="${TINTA}" opacity=".35"/>
<path d="M118 300v34M182 300v34" stroke="${TINTA}" stroke-width="26" stroke-linecap="round"/>
<path d="M118 300v34M182 300v34" stroke="${metal}" stroke-width="14" stroke-linecap="round"/>
<path d="M78 350q0-30 34-30t34 30zM154 350q0-30 34-30t34 30z" fill="${COBALTO}" ${t}/>
<g class="x-flota">
<g class="x-saluda"><path d="M92 240L-8 214" stroke="${TINTA}" stroke-width="28" stroke-linecap="round"/><path d="M92 240L-8 214" stroke="${metal}" stroke-width="16" stroke-linecap="round"/>
<path d="M-24 190L-44 164M-14 182L-18 150M0 184L10 156" stroke="${TINTA}" stroke-width="24" stroke-linecap="round"/><path d="M-24 190L-44 164M-14 182L-18 150M0 184L10 156" stroke="#3f66ff" stroke-width="13" stroke-linecap="round"/>
<circle cx="-12" cy="202" r="21" fill="${COBALTO}" ${t}/></g>
<path d="M206 234l48 22" stroke="${TINTA}" stroke-width="28" stroke-linecap="round"/><path d="M206 234l48 22" stroke="${metal}" stroke-width="16" stroke-linecap="round"/>
<circle cx="260" cy="256" r="20" fill="${COBALTO}" ${t}/>
<g class="x-late">${texto('{ }', 246, 226, 50, { color: LIMA, borde: 12 })}</g>
<rect x="84" y="200" width="132" height="112" rx="34" fill="${COBALTO}" ${t}/>
<path d="M102 226q4-12 18-12" fill="none" stroke="#7f9bff" stroke-width="7" stroke-linecap="round"/>
<rect x="116" y="232" width="68" height="52" rx="12" fill="#3f66ff" ${trazo(4)}/>
<path class="x-late" d="M150 274c-24-16-18-32-6-30 4 0 6 4 6 6 0-2 2-6 6-6 12-2 18 14-6 30z" fill="${ROSA}"/>
<rect x="128" y="182" width="44" height="22" rx="8" fill="${metal}" ${t}/>
<path d="M150 50q0-30 26-34" fill="none" stroke="${TINTA}" stroke-width="16" stroke-linecap="round"/><path d="M150 50q0-30 26-34" fill="none" stroke="${metal}" stroke-width="6" stroke-linecap="round"/>
<circle class="x-late" cx="184" cy="14" r="15" fill="${LIMA}" ${t}/>
<rect x="18" y="92" width="34" height="56" rx="14" fill="${metal}" ${t}/><rect x="248" y="92" width="34" height="56" rx="14" fill="${metal}" ${t}/>
<rect x="36" y="46" width="228" height="142" rx="46" fill="${COBALTO}" ${t}/>
<path d="M58 78q8-16 28-18" fill="none" stroke="#7f9bff" stroke-width="9" stroke-linecap="round"/>
<rect x="60" y="70" width="180" height="96" rx="28" fill="#0c1230" ${trazo(5)}/>
<g class="x-parpadea"><rect x="88" y="88" width="32" height="44" rx="9" fill="${LIMA}"/><rect x="180" y="88" width="32" height="44" rx="9" fill="${LIMA}"/></g>
<path d="M132 138q18 16 36 0" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>
</g></g>`;
}

// ---------- Portada ----------

function portada() {
  const frases = ['¡Hola!', 'Hago webs', 'y apps a medida', '¿Hablamos?'];
  const ciclo = frases.length * 2.6;
  const parte = 100 / frases.length;
  const globo = frases
    .map(
      (f, i) =>
        `<g class="x-frase" style="animation-delay:${(i * 2.6 - (i ? 0 : 0.2)).toFixed(1)}s"${i ? ' opacity="0"' : ''}>${texto(f, 0, 11, 33, { color: TINTA, ancla: 'medio' })}</g>`,
    )
    .join('');
  lienzo(
    'portada.svg',
    1200,
    460,
    'Denilson Arguello, desarrollador web en Paraguay',
    escena({ scene: 'city', palette: 'night', seed: 'denilson' }, 1200, 675, { y: -190 }) +
      `<rect width="1200" height="460" fill="url(#x-velo)"/><defs><linearGradient id="x-velo"><stop stop-color="#1b1464" stop-opacity=".88"/><stop offset=".5" stop-color="#3b1d8f" stop-opacity=".5"/><stop offset=".8" stop-color="#3b1d8f" stop-opacity="0"/></linearGradient></defs>` +
      texto('Denilson', 60, 190, 138, { ola: true, borde: 18, color: [LIMA, '#ffd23f', NARANJA, ROSA, '#c084fc', CIELO, MENTA, LIMA] }) +
      texto('Arguello', 60, 318, 138, { ola: true, borde: 18, color: '#fff' }) +
      texto('Desarrollador web en Paraguay', 66, 392, 37, { borde: 9 }) +
      denibot(842, 118, 0.93) +
      `<g transform="translate(850 66)"><g class="x-flota"><path d="M-150-42h300q28 0 28 28v32q0 28-28 28h-66l14 34-50-34h-198q-28 0-28-28v-32q0-28 28-28z" fill="#fff" ${trazo(6)}/>${globo}</g></g>`,
    {
      extra: `.x-frase{animation:x-frase ${ciclo}s infinite}@keyframes x-frase{0%{opacity:0}2%,${parte - 2}%{opacity:1}${parte}%,100%{opacity:0}}`,
    },
  );
}

// ---------- Proyectos ----------

const W = 600;
const H = 340;
const nombre = (t, cuerpo = 66) => texto(t, 30, H - 34, cuerpo, { borde: 15, ola: true });

function loudcoverGrande() {
  // La misma idea en cuatro estilos: cada uno barre al anterior
  const estilos = [
    { scene: 'countryside', style: 'tv', palette: 'day', seed: 7 },
    { scene: 'castle', style: 'chibi', palette: 'candy', seed: 12 },
    { scene: 'volcano', style: 'comic', palette: 'sunset', seed: 5 },
    { scene: 'sea', style: 'vinyl', palette: 'day', seed: 21 },
  ];
  const paso = 3;
  const total = estilos.length * paso;
  const p = 100 / estilos.length;
  const capas = estilos.map((o, i) => {
      const dibujo = escena({ ...o, animate: false }, 1200, 400);
      return `<g class="x-capa${i}">${dibujo}</g>`;
    });
  const extra = estilos
    .slice(1)
    .map((_, k) => {
      const i = k + 1;
      const entra = i * p;
      return `.x-capa${i}{clip-path:inset(0 0 0 100%);animation:x-capa${i} ${total}s infinite}@keyframes x-capa${i}{0%,${entra - 5}%{clip-path:inset(0 0 0 100%)}${entra}%,95%{clip-path:inset(0 0 0 0)}100%{clip-path:inset(0 100% 0 0)}}`;
    })
    .join('');
  lienzo(
    'loudcover.svg',
    1200,
    400,
    'Loudcover: portadas ilustradas que cambian de estilo',
    capas.join('') + texto('Loudcover', 50, 350, 118, { borde: 22, ola: true }),
    { extra },
  );
}

function karuplan() {
  const t = trazo(5);
  const olla = `<g transform="translate(352 52) scale(.88)">
<g class="x-salta"><circle cx="62" cy="86" r="25" fill="#ff4d4d" ${t}/><path d="M62 62l-12-8M62 62l2-14M62 62l13-7" ${trazo(6)}/></g>
<g class="x-salta" style="animation-delay:-.5s"><path d="M106 110l18-66q14-8 24 4l-22 66z" fill="${NARANJA}" ${t}/><path d="M136 42l-4-22M138 42l12-16" stroke="#1f9d55" stroke-width="8" stroke-linecap="round"/></g>
<g class="x-salta" style="animation-delay:-1s"><circle cx="172" cy="78" r="17" fill="#38b45a" ${t}/><circle cx="194" cy="82" r="17" fill="#38b45a" ${t}/><circle cx="183" cy="64" r="18" fill="#4fd072" ${t}/><path d="M176 96h14v18h-14z" fill="#a6e06f" ${t}/></g>
<path d="M10 124h220v52q0 44-44 44H54q-44 0-44-44z" fill="${ROSA}" ${trazo(6)}/>
<path d="M-8 148h18M230 148h18" stroke="${TINTA}" stroke-width="22" stroke-linecap="round"/>
<rect x="-2" y="110" width="244" height="26" rx="13" fill="#ff8fc0" ${trazo(6)}/>
<path d="M36 156v24q0 16 12 20" fill="none" stroke="#ffc4dd" stroke-width="9" stroke-linecap="round"/></g>`;
  lienzo('karuplan.svg', W, H, 'Karuplan: verduras saltando en una olla',
    escena({ scene: 'countryside', palette: 'day', seed: 3 }, W, H) + olla + nombre('Karuplan'));
}

function qlinnt() {
  const fila = (y, color, retraso, ancho) =>
    `<rect x="70" y="${y - 7}" width="${ancho}" height="14" rx="7" fill="#c9d6ea"/><g class="x-aprueba" style="animation-delay:${retraso}s"><circle cx="38" cy="${y}" r="16" fill="${color}" ${trazo(4)}/><path d="M31 ${y}l5 6 10-12" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  const ventana = `<g transform="translate(316 34)"><g class="x-flota">
<rect width="250" height="196" rx="18" fill="#fff" ${trazo(6)}/><path d="M0 40V18Q0 0 18 0h214q18 0 18 18v22z" fill="${VIOLETA}" ${trazo(6)}/>
<circle cx="22" cy="20" r="6" fill="${ROSA}"/><circle cx="42" cy="20" r="6" fill="#ffd23f"/><circle cx="62" cy="20" r="6" fill="${MENTA}"/>
${fila(74, MENTA, 0.5, 150)}${fila(118, NARANJA, 1.1, 110)}${fila(162, ROSA, 1.7, 136)}
<g class="x-barre"><rect x="-10" y="44" width="270" height="30" fill="${LIMA}" opacity=".35"/><path d="M-12 74h274" stroke="${LIMA}" stroke-width="7" stroke-linecap="round"/></g></g></g>`;
  lienzo('qlinnt.svg', W, H, 'Qlinnt: un escáner revisa una página web',
    escena({ scene: 'underwater', palette: 'day', seed: 4 }, W, H) + ventana + nombre('Qlinnt'),
    { extra: `.x-barre{animation:x-barre 4s ease-in-out infinite}@keyframes x-barre{0%,100%{transform:none}45%,55%{transform:translateY(112px)}}.x-aprueba{transform-box:fill-box;transform-origin:50% 50%;animation:x-aprueba 4s infinite}@keyframes x-aprueba{0%{transform:scale(0)}10%{transform:scale(1.35)}16%,88%{transform:scale(1)}96%,100%{transform:scale(0)}}` });
}

function ledsync() {
  const colores = ['#ff4d6d', '#ff7a3d', '#ffb21f', '#f4f03b', '#7ee04a', '#2fd6a0', '#2cc8f0', '#4b8bff', '#8b5cf6', '#d14bf0', '#ff5fa2'];
  const altos = [60, 104, 82, 140, 116, 168, 124, 146, 90, 112, 66];
  const barras = colores
    .map((c, i) => `<rect class="x-barra" style="animation-duration:${(0.55 + ((i * 7) % 5) * 0.13).toFixed(2)}s;animation-delay:-${(i * 0.17).toFixed(2)}s" x="${34 + i * 49}" y="${214 - altos[i]}" width="36" height="${altos[i]}" rx="10" fill="${c}" ${trazo(4)}/>`)
    .join('');
  const luces = Array.from({ length: 15 }, (_, i) => {
    const x = 20 + i * 40;
    const y = 18 + Math.sin((i / 14) * Math.PI * 3) ** 2 * 12;
    return `<circle class="x-luz" style="animation-delay:-${(i * 0.16).toFixed(2)}s" cx="${x}" cy="${y.toFixed(1)}" r="9" fill="${colores[i % colores.length]}" ${trazo(3)}/>`;
  }).join('');
  lienzo('led-sync.svg', W, H, 'LED Sync: luces de colores al ritmo de la música',
    escena({ scene: 'city', palette: 'night', seed: 9 }, W, H) +
      `<rect width="${W}" height="${H}" fill="#14093d" opacity=".45"/>` + barras + luces + nombre('LED Sync'),
    { extra: '.x-barra{transform-box:fill-box;transform-origin:50% 100%;animation:x-barra .7s ease-in-out infinite alternate}@keyframes x-barra{from{transform:scaleY(.25)}to{transform:scaleY(1)}}.x-luz{animation:x-luz 1.2s infinite alternate}@keyframes x-luz{from{opacity:.25}to{opacity:1}}' });
}

function sitio() {
  const consola = `<g transform="translate(344 30)"><g class="x-flota">
<path d="M88 162h44l10 34H78z" fill="#c5cedb" ${trazo(6)}/><rect x="52" y="192" width="116" height="16" rx="8" fill="#edf1f5" ${trazo(6)}/>
<rect width="220" height="166" rx="26" fill="${COBALTO}" ${trazo(6)}/><rect x="18" y="18" width="184" height="118" rx="14" fill="#0c1230" ${trazo(5)}/>
<g transform="translate(58 24) scale(1.62)"><g class="x-late"><circle cx="32" cy="38" r="11.5" fill="none" stroke="${LIMA}" stroke-width="7"/><rect x="40" y="11" width="7" height="42" rx="3.5" fill="${LIMA}"/></g></g>
<circle class="x-late" cx="190" cy="151" r="5" fill="${LIMA}"/><path d="M26 151h34" stroke="#7f9bff" stroke-width="6" stroke-linecap="round"/></g></g>`;
  lienzo('denilson-me.svg', W, H, 'denilson.me: una computadora flotando en el espacio',
    escena({ scene: 'space', palette: 'candy', seed: 6 }, W, H) + consola + nombre('denilson.me', 62));
}

// ---------- Tren de tecnologías ----------

function tren() {
  const carga = [
    ['javascript', '#F7DF1E', '#172134'], ['typescript', '#3178C6'], ['react', '#0c1230', '#61DAFB'], ['vuedotjs', '#2f9e6e'],
    ['tailwindcss', '#0ea5d9'], ['sass', '#CC6699'], ['php', '#777BB4'], ['laravel', '#FF2D20'], ['wordpress', '#21759B'],
    ['nodedotjs', '#4a9c3f'], ['mysql', '#4479A1'], ['postgresql', '#4169E1'], ['git', '#F05032'], ['linux', '#FCC624', '#172134'],
    ['docker', '#2496ED'], ['vercel', '#111827'], ['figma', '#a855f7'],
  ];
  const paso = 128;
  const locomotora = 250;
  const largo = carga.length * paso + locomotora + 60;
  const rueda = (x, r = 17) =>
    `<g class="x-gira"><circle cx="${x}" cy="196" r="${r}" fill="#ffd23f" ${trazo(5)}/><path d="M${x - r + 4} 196h${2 * r - 8}M${x} ${196 - r + 4}v${2 * r - 8}" ${trazo(4)}/></g>`;
  const vagones = carga
    .map(([n, fondo, color = '#fff'], i) => {
      const x = i * paso;
      return `<path d="M${x + 104} 174h30" ${trazo(8)}/><rect x="${x + 4}" y="84" width="104" height="96" rx="16" fill="${fondo}" ${trazo(6)}/><path d="M${x + 18} 97h54" stroke="#fff" stroke-opacity=".4" stroke-width="6" stroke-linecap="round"/><g transform="translate(${x + 29} 106) scale(2.25)"><path fill="${color}" d="${icono(n)}"/></g>${rueda(x + 32)}${rueda(x + 80)}`;
    })
    .join('');
  const lx = carga.length * paso;
  const humo = [0, 1, 2]
    .map((i) => `<circle class="x-humo" style="animation-delay:-${(i * 0.7).toFixed(1)}s" cx="${lx + 172}" cy="42" r="15" fill="#fff" ${trazo(4)}/>`)
    .join('');
  const maquina = `${humo}<rect x="${lx + 154}" y="56" width="36" height="46" rx="6" fill="${TINTA}"/><rect x="${lx + 146}" y="46" width="52" height="18" rx="8" fill="${ROSA}" ${trazo(5)}/>
<rect x="${lx + 84}" y="94" width="142" height="86" rx="34" fill="${COBALTO}" ${trazo(6)}/><rect x="${lx + 6}" y="48" width="96" height="132" rx="14" fill="${ROSA}" ${trazo(6)}/><rect x="${lx - 4}" y="36" width="116" height="20" rx="10" fill="#ffd23f" ${trazo(6)}/>
<rect x="${lx + 26}" y="72" width="56" height="44" rx="10" fill="#0c1230" ${trazo(5)}/><g class="x-parpadea"><rect x="${lx + 38}" y="84" width="10" height="18" rx="4" fill="${LIMA}"/><rect x="${lx + 60}" y="84" width="10" height="18" rx="4" fill="${LIMA}"/></g>
<circle cx="${lx + 218}" cy="132" r="13" fill="${LIMA}" ${trazo(5)}/><path d="M${lx + 222} 156l32 30h-40z" fill="#ffd23f" ${trazo(6)}/>${rueda(lx + 36, 22)}${rueda(lx + 98, 22)}${rueda(lx + 160, 22)}`;
  const convoy = `<g class="x-traquetea">${vagones}${maquina}</g>`;
  // Dos convoyes seguidos: al avanzar un largo completo, el segundo queda donde empezó el primero
  lienzo('tren.svg', 1200, 260, 'Tren con los logos de las tecnologías que uso',
    escena({ scene: 'countryside', palette: 'candy', seed: 15 }, 1200, 675, { y: -330 }) +
      `<rect y="212" width="1200" height="48" fill="#7a4b8f"/><path d="M0 236h1200" stroke="${TINTA}" stroke-width="16" stroke-dasharray="22 22"/><path d="M0 218h1200" stroke="${TINTA}" stroke-width="13"/><path d="M0 217h1200" stroke="#dfe6fa" stroke-width="5"/>` +
      `<g class="x-tren">${convoy}<g transform="translate(-${largo} 0)">${convoy}</g></g>`,
    { extra: `.x-tren{animation:x-tren 34s linear infinite}@keyframes x-tren{from{transform:translateX(0)}to{transform:translateX(${largo}px)}}.x-traquetea{animation:x-traquetea .35s ease-in-out infinite alternate}@keyframes x-traquetea{to{transform:translateY(-2px)}}.x-humo{transform-box:fill-box;transform-origin:50% 50%;animation:x-humo 2.1s linear infinite}@keyframes x-humo{0%{transform:scale(.4);opacity:1}100%{transform:translate(-120px,-46px) scale(1.7);opacity:0}}` });
}

// ---------- Cierre y botones ----------

function cierre() {
  lienzo('contacto.svg', 1200, 320, '¿Tienes un proyecto en mente? Escríbeme a hello@denilson.me',
    escena({ scene: 'sea', palette: 'sunset', seed: 8 }, 1200, 675, { y: -215 }) +
      texto('¿Tienes un proyecto en mente?', 600, 118, 66, { borde: 16, ancla: 'medio' }) +
      `<g transform="translate(600 206)"><g class="x-late"><rect x="-265" y="-44" width="530" height="88" rx="44" fill="${LIMA}" ${trazo(7)}/>${texto('hello@denilson.me', 0, 15, 47, { color: TINTA, ancla: 'medio' })}</g></g>`,
    { extra: '@keyframes x-late{from{transform:scale(.97)}to{transform:scale(1.04)}}' });
}

function boton(archivo, etiqueta, fondo, dibujo, retraso, color = '#fff') {
  const w = Math.ceil(mide(etiqueta, 25)) + 88;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} 64" width="${w}" height="64" role="img"><title>${etiqueta}</title><style>.i{transform-box:fill-box;transform-origin:50% 50%;animation:i 3s ${retraso}s infinite}@keyframes i{0%,24%,100%{transform:none}6%{transform:rotate(-16deg) scale(1.15)}12%{transform:rotate(14deg) scale(1.15)}18%{transform:rotate(-7deg)}}@media(prefers-reduced-motion:reduce){.i{animation:none}}</style><rect x="3" y="8" width="${w - 6}" height="53" rx="18" fill="${TINTA}"/><rect x="3" y="3" width="${w - 6}" height="50" rx="18" fill="${fondo}" ${trazo(5)}/><g transform="translate(22 14) scale(1.15)"><g class="i" fill="${color}">${dibujo}</g></g>${texto(etiqueta, 62, 37, 25, { color })}</svg>\n`;
  fs.writeFileSync(path.join(SALIDA, archivo), svg);
}

function botones() {
  const marca = (n) => `<path d="${icono(n)}"/>`;
  boton('b-portafolio.svg', 'Portafolio', LIMA, `<circle cx="10" cy="15" r="6.5" fill="none" stroke="${TINTA}" stroke-width="4"/><rect x="14.5" width="4" height="23.5" rx="2"/>`, 0, TINTA);
  boton('b-correo.svg', 'Correo', '#e5484d', '<path d="M2 3h20a2 2 0 0 1 2 2v.6L12 13 0 5.6V5a2 2 0 0 1 2-2zM0 8.4l12 7.4 12-7.4V19a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2z"/>', 0.3);
  boton('b-linkedin.svg', 'LinkedIn', '#0A66C2', '<circle cx="3.5" cy="3.5" r="3"/><path d="M1 8.5h5V23H1zM9 8.5h4.8v2c.9-1.5 2.5-2.4 4.6-2.4 4 0 5.6 2.5 5.6 6.7V23h-5v-7.3c0-2-.6-3.2-2.3-3.2-1.8 0-2.7 1.3-2.7 3.3V23H9z"/>', 0.6);
  boton('b-x.svg', 'denilsn', '#111827', marca('x'), 0.9);
  boton('b-codepen.svg', 'CodePen', '#7c3aed', '<path fill="none" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" d="M12 1.5l10.5 7v7L12 22.5 1.5 15.5v-7zM12 1.5v7M12 15.5v7M1.5 8.5L12 15.5l10.5-7M1.5 15.5L12 8.5l10.5 7"/>', 1.2);
  boton('b-devto.svg', 'dev.to', '#c2347a', marca('devdotto'), 1.5);
}

fs.mkdirSync(SALIDA, { recursive: true });
portada();
loudcoverGrande();
karuplan();
qlinnt();
ledsync();
sitio();
tren();
cierre();
botones();
