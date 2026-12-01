// Muebles en 3D con CSS puro (sin imágenes ni librerías).
// Unidades en centímetros: 1 cm = var(--u). Y sube desde el piso.
// Cada pieza es un "box" de 6 caras; los grupos permiten puertas, cajones y laterales con animación.

const T = 1.8; // melamina de 18 mm
const u = (n) => `calc(var(--u)*${+n.toFixed(2)})`;

function face(cls, w, h, tf) {
  return `<i class="${cls}" style="width:${u(w)};height:${u(h)};margin:${u(-h / 2)} 0 0 ${u(-w / 2)};transform:${tf}"></i>`;
}

// f frente · k atrás · l izq · r der · t arriba · b abajo
function box(w, h, d, x, y, z, mat = "white", faces = "fklrtb") {
  const F = {
    f: face("ff", w, h, `translateZ(${u(d / 2)})`),
    k: face("fk", w, h, `rotateY(180deg) translateZ(${u(d / 2)})`),
    l: face("fl", d, h, `rotateY(-90deg) translateZ(${u(w / 2)})`),
    r: face("fr", d, h, `rotateY(90deg) translateZ(${u(w / 2)})`),
    t: face("ft", w, d, `rotateX(90deg) translateZ(${u(h / 2)})`),
    b: face("fb", w, d, `rotateX(-90deg) translateZ(${u(h / 2)})`),
  };
  return `<b class="bx m-${mat}" style="transform:translate3d(${u(x)},${u(-y)},${u(z)})">${[...faces].map((c) => F[c]).join("")}</b>`;
}

// Grupo externo fijo en (x,y,z) + grupo interno que la clase CSS puede animar
function grp(x, y, z, cls, inner, style = "") {
  return `<b class="g" style="transform:translate3d(${u(x)},${u(-y)},${u(z)})"><b class="g ${cls}" style="${style}">${inner}</b></b>`;
}

function carcass(W, D, H, B, topMat = "white") {
  const c = B + H / 2;
  return (
    box(T, H, D, -(W / 2 - T / 2), c, 0) +
    box(T, H, D, W / 2 - T / 2, c, 0) +
    box(W, T, D, 0, B + H - T / 2, 0, topMat) +
    box(W - 2 * T, T, D, 0, B + T / 2, 0) +
    box(W - 2 * T, H - 2 * T, 0.6, 0, c, -D / 2 + 0.4, "inner", "fkt")
  );
}

function casters(W, D, h, inset = 4) {
  let s = "";
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) s += box(3, h, 3, sx * (W / 2 - inset), h / 2, sz * (D / 2 - inset), "dark");
  return s;
}

// Cajón: frente + manija + bandeja interior. Se desliza hacia afuera con la clase .open
function drawer(x, y, w, h, zf, depth, i = 0, handle = "h") {
  const iw = w - 4, ih = h - 4;
  const tray =
    box(0.8, ih, depth, x - iw / 2, y - 1.2, zf - T - depth / 2, "inner", "lrtb") +
    box(0.8, ih, depth, x + iw / 2, y - 1.2, zf - T - depth / 2, "inner", "lrtb") +
    box(iw, ih, 0.8, x, y - 1.2, zf - T - depth, "inner", "fk") +
    box(iw, 0.8, depth, x, y - h / 2 + 2.4, zf - T - depth / 2, "inner", "tb");
  const slab = box(w, h, T, x, y, zf - T / 2, "white", "fltrb");
  const grip = handle === "h" ? box(Math.min(14, w * 0.45), 1.1, 1.6, x, y, zf + 0.8, "metal") : "";
  return grp(0, 0, 0, "drw", slab + grip + tray, `--i:${i}`);
}

// Puerta con bisagra a la derecha (se abre hacia adelante con .door-open)
function door(x, y, w, h, zf, i = 0) {
  const hx = x + w / 2;
  const leaf = box(w, h, T, -w / 2, 0, -T / 2, "white", "fltrb") + box(1.1, Math.min(18, h * 0.5), 1.6, -w + 3.6, h > 40 ? h * 0.2 : 0, 0.8, "metal");
  return grp(hx, y, zf, "dr", leaf, `--i:${i}`);
}

function shelf(w, y, d, x = 0) {
  return box(w, T, d, x, y, -1, "white", "ftrlb");
}

const iw0 = 45 - 2 * T; // ancho interior de la unidad rodante

function rodante1() {
  const W = 45, D = 30, H = 76, B = 4, w = iw0 - 0.4;
  return (
    carcass(W, D, H, B) + casters(W, D, B) + shelf(iw0, 34, D - 2) + shelf(iw0, 20, D - 2) +
    drawer(0, 70.2, w, 15.8, D / 2, 24, 0)
  );
}

function rodante4(quir) {
  const W = 45, D = 30, H = 76, B = 4, w = iw0 - 0.4;
  let h = carcass(W, D, H, B, quir ? "black" : "white") + casters(W, D, B) + shelf(iw0, 16.5, D - 2);
  h += door(0, 16.7, w, 21.6, D / 2, 0);
  [34, 46.5, 59, 71.5].forEach((y, i) => (h += drawer(0, y, w, 12.2, D / 2, 24, i)));
  if (quir) {
    // laterales rebatibles: cerrados cuelgan al costado, abiertos quedan a ras de la tapa
    const wing = (s) =>
      grp(s * 23.5, 78.2, 0, s > 0 ? "wing wr" : "wing wl", box(21.5, T, D, s * 10.75, 0.9, 0, "black"));
    h += wing(1) + wing(-1);
  }
  return h;
}

function tres() {
  const W = 120, D = 40, H = 76, B = 4;
  let h = carcass(W, D, H, B) + box(W - 16, 3, D - 6, 0, 2, 0, "dark", "fklrtb");
  const c = B + H / 2;
  h += box(T, H - 2 * T, D - 1, -20, c, 0) + box(T, H - 2 * T, D - 1, 20, c, 0);
  // cuerpo izquierdo: cajón arriba + puerta abajo
  h += shelf(37.3, 30, D - 2, -39.55);
  h += drawer(-39.55, 62.2, 36.9, 31.8, D / 2, 30, 0);
  h += door(-39.55, 28.2, 36.9, 44, D / 2, 0);
  // cuerpo central: puerta alta
  h += shelf(38.2, 40, D - 2, 0);
  h += door(0, 42, 37.8, 71.8, D / 2, 1);
  // cuerpo derecho: unidad rodante de 5 cajones (se saca con .pull)
  const UW = 36.2, UD = 36, UB = 3, UH = 63;
  let unit = carcass(UW, UD, UH, UB) + casters(UW, UD, UB, 3);
  [11, 23.1, 35.2, 47.3, 59.4].forEach((y, i) => (unit += drawer(0, y + 1.2, UW - 2 * T - 0.4, 11.8, UD / 2, 30, i)));
  h += grp(39.55, B + T, 1, "unit", unit);
  return h;
}

const MODELOS = {
  rodante1: () => rodante1(),
  rodante4: () => rodante4(false),
  quirurgica: () => rodante4(true),
  tres: () => tres(),
};

// Escala por modelo para que todos entren en el escenario
const ESCALA = { rodante1: 1, rodante4: 1, quirurgica: 0.92, tres: 0.7 };

function mueble3d(id) {
  const k = ESCALA[id] || 1;
  return `<div class="rig" style="--u:calc(var(--ub)*${k})"><b class="g" style="transform:translateY(${u(40)})">${MODELOS[id]()}</b></div>`;
}
