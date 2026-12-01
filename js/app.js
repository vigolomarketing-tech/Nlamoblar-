const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const C = CONFIG.contacto;
const peso = (n) => "$ " + n.toLocaleString("es-AR");
const wa = (t) => `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(t)}`;

// Precios y disponibilidad editables desde admin.html (demo: se guardan en el navegador)
function productos() {
  let o = {};
  try { o = JSON.parse(localStorage.getItem("gl_admin") || "{}"); } catch (e) {}
  return CONFIG.productos.map((p) => ({ ...p, ...(o[p.id] || {}) })).filter((p) => p.activo !== false);
}
const PRODS = productos();
const msgProducto = (p) =>
  `¡Hola Gabriel! Vi tu web y quiero consultar por:\n• ${p.nombre} (${p.subtitulo}) — ${peso(p.precio)}\n¿Tenés disponibilidad y plazo de entrega?`;

// Enlaces y textos desde CONFIG
$$("[data-wa]").forEach((a) => { a.href = wa(a.dataset.wa); a.target = "_blank"; a.rel = "noopener"; });
$$("[data-cfg]").forEach((e) => (e.textContent = C[e.dataset.cfg]));
$("#igLink").href = C.instagram;
$("#mapsLink").href = C.mapsLink;
$("#mapa").src = C.mapsEmbed;
$("#anio").textContent = new Date().getFullYear();

// Cinta
const cinta = ["Fabricación propia", "Diseños a medida", "Garantía de calidad", "Envíos a todo el país", "Atención personalizada", "Melamina de 18 mm"];
$("#ribbon").innerHTML = [...cinta, ...cinta, ...cinta, ...cinta].map((t) => `<span>${t}</span>`).join("");

// Hero
$("#heroScene").innerHTML = mueble3d("quirurgica");
$("#heroScene").classList.add("wings");

// Visor 3D
const vScene = $("#vScene"), vStage = $("#vStage");
let cur, ry = -32, rx = -13, drag = false, lx = 0, ly = 0, idle = 0;
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

function elegir(id) {
  cur = PRODS.find((p) => p.id === id) || PRODS[0];
  vScene.className = "stage";
  vScene.innerHTML = mueble3d(cur.modelo);
  aplicarRot();
  $("#vTag").textContent = cur.etiqueta;
  $("#vActions").innerHTML = cur.acciones.map((a) => `<button data-c="${a.clase}">${a.label}</button>`).join("");
  $$("#vActions button").forEach((b) => b.addEventListener("click", () => {
    const on = vScene.classList.toggle(b.dataset.c);
    b.classList.toggle("on", on);
    idle = 0;
  }));
  const m = cur.medidas;
  $("#vInfo").innerHTML = `
    <div class="chips" role="tablist">${PRODS.map((p) => `<button role="tab" data-id="${p.id}" class="${p.id === cur.id ? "on" : ""}">${p.nombre.replace("Unidad rodante ", "Rodante ").replace("Mueble odontológico", "Mueble")}<br><small>${p.subtitulo}</small></button>`).join("")}</div>
    <h3>${cur.nombre}</h3>
    <div class="sub">${cur.subtitulo}</div>
    <p>${cur.descripcion}</p>
    <div class="price">${peso(cur.precio)}<small>Precio en pesos argentinos · Envíos a todo el país</small></div>
    <div class="dims"><div><b>${m.ancho} cm</b><span>Ancho</span></div><div><b>${m.profundidad} cm</b><span>Profundidad</span></div><div><b>${m.altura} cm</b><span>Altura</span></div>${m.extendida ? `<div><b>${m.extendida} cm</b><span>Mesa extendida</span></div>` : ""}</div>
    <ul class="feat">${cur.caracteristicas.map(([t, d]) => `<li><div><b>${t}</b><br><span>${d}</span></div></li>`).join("")}</ul>
    <a class="btn btn-wa" target="_blank" rel="noopener" href="${wa(msgProducto(cur))}">Consultar este modelo por WhatsApp</a>`;
  $$("#vInfo .chips button").forEach((b) => b.addEventListener("click", () => elegir(b.dataset.id)));
}
function aplicarRot() {
  const r = vScene.firstElementChild;
  if (r) { r.style.setProperty("--ry", ry + "deg"); r.style.setProperty("--rx", rx + "deg"); }
}
vStage.addEventListener("pointerdown", (e) => { drag = true; lx = e.clientX; ly = e.clientY; vStage.setPointerCapture(e.pointerId); });
vStage.addEventListener("pointermove", (e) => {
  if (!drag) return;
  ry += (e.clientX - lx) * 0.6; rx = Math.max(-40, Math.min(8, rx + (e.clientY - ly) * 0.25));
  lx = e.clientX; ly = e.clientY; idle = 0; aplicarRot();
});
["pointerup", "pointercancel"].forEach((ev) => vStage.addEventListener(ev, () => (drag = false)));
(function loop() {
  if (!drag && !reduce) { idle++; if (idle > 90) { ry += 0.25; aplicarRot(); } }
  requestAnimationFrame(loop);
})();
elegir(PRODS[0].id);

// Catálogo (carrusel)
$("#car").innerHTML = PRODS.map((p) => `
  <article class="card">
    <div class="mini"><span class="badge">${p.etiqueta}</span><div class="stage">${mueble3d(p.modelo)}</div></div>
    <div class="body">
      <h3>${p.nombre}</h3><div class="s">${p.subtitulo} · ${p.medidas.ancho}×${p.medidas.profundidad}×${p.medidas.altura} cm</div>
      <div class="p">${peso(p.precio)}</div>
      <div class="row"><button class="btn btn-line" data-ver="${p.id}">Ver en 3D</button><a class="btn btn-wa" target="_blank" rel="noopener" href="${wa(msgProducto(p))}">Consultar</a></div>
    </div>
  </article>`).join("");
const car = $("#car"), cards = $$(".card", car);
$("#dots").innerHTML = cards.map(() => "<i></i>").join("");
const paso = () => cards[0].offsetWidth + 22;
$("#prev").onclick = () => car.scrollBy({ left: -paso(), behavior: "smooth" });
$("#next").onclick = () => car.scrollBy({ left: paso(), behavior: "smooth" });
const marcar = () => {
  const i = Math.round(car.scrollLeft / paso());
  $$("#dots i").forEach((d, k) => d.classList.toggle("on", k === Math.min(i, cards.length - 1)));
};
car.addEventListener("scroll", marcar, { passive: true }); marcar();
$$("[data-ver]").forEach((b) => b.addEventListener("click", () => {
  elegir(b.dataset.ver);
  $("#modelos").scrollIntoView({ behavior: "smooth" });
}));

// Líneas a medida
const ICON = {
  placard: '<rect x="8" y="5" width="32" height="38" rx="2"/><path d="M24 5v38M20 22v5M28 22v5M8 43v2M40 43v2"/>',
  escritorio: '<rect x="5" y="14" width="38" height="5" rx="1.5"/><path d="M9 19v24M39 19v24M27 19v14h12M27 26h12M30 38h6"/>',
  tv: '<rect x="8" y="6" width="32" height="20" rx="2"/><path d="M24 26v3M14 29h20M6 33h36v10H6zM22 33v10M30 38h6"/>',
  luz: '<path d="M16 6h16l5 14H11zM24 20v8"/><rect x="10" y="28" width="28" height="15" rx="2"/><path d="M10 34h28M22 31h4M22 39h4"/>',
  consultorio: '<rect x="11" y="6" width="26" height="31" rx="2"/><path d="M11 14h26M11 22h26M11 30h26M21 10h6M21 18h6M21 26h6M21 33h6M15 37v4M33 37v4"/><circle cx="15" cy="43" r="2"/><circle cx="33" cy="43" r="2"/>',
};
$("#lineas").innerHTML = CONFIG.lineas.map((l, i, a) => `
  <div class="tile rv ${i === a.length - 1 ? "hot" : ""}"><svg viewBox="0 0 48 48" aria-hidden="true">${ICON[l.icono]}</svg><h3>${l.titulo}</h3><p>${l.texto}</p></div>`).join("");

$("#ventajas").innerHTML = CONFIG.ventajas.map((v, i) => `<div class="vbox rv"><div class="n">0${i + 1}</div><h3>${v.titulo}</h3><p>${v.texto}</p></div>`).join("");
$("#pasos").innerHTML = CONFIG.pasos.map((p, i) => `<div class="step rv"><div class="c">${i + 1}</div><h3>${p.titulo}</h3><p>${p.texto}</p></div>`).join("");

// Formulario → WhatsApp
$("#form").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(e.target), v = (k) => (f.get(k) || "").toString().trim();
  const t = [`¡Hola Gabriel! Quiero pedir un presupuesto.`, `• Necesito: ${v("producto")}`,
    v("medidas") && `• Medidas: ${v("medidas")}`, v("comentarios") && `• Comentarios: ${v("comentarios")}`,
    `Nombre: ${v("nombre")}`, `Localidad: ${v("localidad")}`].filter(Boolean).join("\n");
  window.open(wa(t), "_blank", "noopener");
});

// Menú móvil
const links = $("#links");
$("#burger").addEventListener("click", () => links.classList.toggle("open"));
$$("#links a").forEach((a) => a.addEventListener("click", () => links.classList.remove("open")));

// Reveal al hacer scroll
const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.12 });
$$(".rv").forEach((el, i) => { el.style.transitionDelay = (i % 4) * 90 + "ms"; io.observe(el); });
