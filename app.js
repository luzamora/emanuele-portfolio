const meta = w => [w.technique + (w.support ? " sobre " + w.support : ""), w.year, w.size].filter(Boolean).join(" · ");
// Cuadro "Próximamente" (última foto). "m" es el margen alrededor del cuadrado
const soon = m => "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${400 + 2*m}" height="${400 + 2*m}" viewBox="${-m} ${-m} ${400 + 2*m} ${400 + 2*m}"><rect width="400" height="400" fill="#e4e2dc"/><text x="200" y="210" text-anchor="middle" font-family="Helvetica,Arial,sans-serif" font-size="30" fill="#111">Próximamente</text></svg>`);
const $ = s => document.querySelector(s);
let mode = "technique", active = "Todo", list = WORKS, cur = -1;

if ($("#heroImg")) {
  const first = $("#heroImg");
  const slides = HERO_IMGS.map((s, i) => {
    const el = i ? first.cloneNode() : first;
    if (i) { el.removeAttribute("id"); el.alt = ""; }
    el.src = imgUrl(s, 2000); el.style.objectPosition = HERO_POS;
    el.classList.add("slide"); el.classList.toggle("show", !i);
    return el;
  });
  first.after(...slides.slice(1));
  let n = 0;
  setInterval(() => {
    const next = (n + 1) % slides.length;
    if (!slides[next].complete || !slides[next].naturalWidth) { if (slides[next].complete) n = next; return; }
    slides[n].classList.remove("show"); slides[next].classList.add("show"); n = next;
  }, HERO_SECONDS * 1000);
  if (HERO_TONE === "light") document.querySelectorAll(".hero,.nav.over").forEach(e => e.classList.add("tone-light"));
}
if ($("#lead")) {
  $("#heroInfo").innerHTML = `${SITE.lives}<br>${SITE.born}`;
  $("#heroCap").textContent = SITE.heroCap;
  $("#lead").textContent = SITE.bio[0];
  $("#aboutRest").innerHTML = SITE.bio.slice(1).map(p => `<p>${p}</p>`).join("");
  $("#exh").innerHTML = SITE.exhibitions.map(e =>
    `<li><span>${e.year}</span><span><b>${e.title}</b><br>${e.place}</span></li>`).join("");
  const full = $("#full"), more = $("#more");
  more.onclick = () => { full.hidden = !full.hidden;
    more.textContent = full.hidden ? "→ Leer biografía completa" : "↑ Cerrar biografía"; };
  $("#share").onclick = async () => {
    const d = { title: SITE.name, url: location.href.split("#")[0] };
    try { if (navigator.share) await navigator.share(d);
      else { await navigator.clipboard.writeText(d.url); $("#share").textContent = "✓ Enlace copiado"; } } catch (e) {}
  };
}
$("#mail").textContent = SITE.email; $("#mail").href = "mailto:" + SITE.email;
// Instagram se oculta hasta que pongas el enlace real en works.js
if (SITE.instagram === "https://instagram.com/") $("#ig").hidden = true;
else $("#ig").href = SITE.instagram;
if ($("#marquee")) $("#marquee").textContent = SITE.news;

const feat = $("#featured");
if (WIP && feat) {
  feat.className = "carousel";
  feat.tabIndex = 0;
  feat.innerHTML = WIP_IMGS.map(s => `<img src="${imgUrl(s)}" alt="Obra de ${SITE.name}">`).join("") + `<img src="${soon(0)}" alt="Próximamente">`;
  feat.insertAdjacentHTML("afterend", `<div class="arrows"><button class="ic" data-d="-1" aria-label="Anterior">←</button><button class="ic" data-d="1" aria-label="Siguiente">→</button></div>`);
  document.querySelectorAll(".arrows button").forEach(b =>
    b.onclick = () => feat.scrollBy({ left: b.dataset.d * feat.clientWidth * .8, behavior: "smooth" }));
  const box = document.createElement("div"); box.className = "car-box";
  feat.before(box); box.append(feat, document.querySelector(".arrows"));
  $(".featured .side .more, .featured .side .ic").outerHTML = `<p class="wip-note">Working on it</p>`;
  $(".hero-cta").textContent = "Contacto ↓"; $(".hero-cta").href = "#contacto";
}
else if (feat) feat.innerHTML = WORKS.filter(w => w.featured).slice(0, 2).map(w => `
  <a class="card in fcard" href="obra.html#${w.id}">
    <div class="ph"><img src="${imgUrl(w.img)}" alt="${w.title}" loading="lazy"></div>
    <div class="cap"><span>${w.title}${w.year ? ", " + w.year : ""}</span><span>[ ${w.technique} ]</span></div>
  </a>`).join("");

if (WIP && $("#grid")) {
  $("#obra").innerHTML = `<h2>Working on it</h2>
    <p class="wip-text">Estamos preparando el archivo de obra. Muy pronto disponible.<br>
    Mientras tanto, escríbeme a <a href="mailto:${SITE.email}">${SITE.email}</a></p>`;
}
else if ($("#grid")) {
function renderFilters() {
  const vals = ["Todo", ...new Set(WORKS.map(w => w[mode]))];
  $("#filters").innerHTML = vals.map(v => `<button class="${v === active ? "on" : ""}">${v}</button>`).join("");
}
function renderGrid() {
  list = active === "Todo" ? WORKS : WORKS.filter(w => w[mode] === active);
  $("#grid").innerHTML = list.map((w, i) => `
    <a class="card" href="#${w.id}" data-i="${i}">
      <div class="ph"><img src="${imgUrl(w.img)}" alt="${w.title}" loading="lazy"></div>
      <div class="cap"><span>${w.title}${w.year ? ", " + w.year : ""}</span><span>[ ${w.technique} ]</span></div>
    </a>`).join("");
  document.querySelectorAll(".card").forEach((c, i) => setTimeout(() => io.observe(c), i * 60));
}
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
}), { threshold: .1 });

document.querySelectorAll(".mode button").forEach(b => b.onclick = () => {
  mode = b.dataset.mode; active = "Todo";
  document.querySelectorAll(".mode button").forEach(x => x.classList.toggle("on", x === b));
  renderFilters(); renderGrid();
});
$("#filters").onclick = e => {
  if (e.target.tagName !== "BUTTON") return;
  active = e.target.textContent; renderFilters(); renderGrid();
};

// Lightbox
function open(i) {
  cur = (i + list.length) % list.length; const w = list[cur];
  $("#lbImg").src = imgUrl(w.img, 1600); $("#lbImg").alt = w.title;
  $("#lbCap").innerHTML = `<b>${w.title}</b><span>${meta(w)}</span>
    <span>Proyecto: ${w.project}</span>${w.desc ? `<span>${w.desc}</span>` : ""}`;
  $("#lb").hidden = false; document.body.style.overflow = "hidden";
  history.replaceState(null, "", "#" + w.id);
}
function close() {
  $("#lb").hidden = true; document.body.style.overflow = ""; cur = -1;
  history.replaceState(null, "", location.pathname);
}
$("#grid").onclick = e => {
  const c = e.target.closest(".card"); if (!c) return;
  e.preventDefault(); open(+c.dataset.i);
};
$(".x").onclick = close;
$(".prev").onclick = () => open(cur - 1);
$(".next").onclick = () => open(cur + 1);
$("#lb").onclick = e => { if (e.target.id === "lb") close(); };
addEventListener("keydown", e => {
  if ($("#lb").hidden) return;
  if (e.key === "Escape") close();
  if (e.key === "ArrowLeft") open(cur - 1);
  if (e.key === "ArrowRight") open(cur + 1);
});

renderFilters(); renderGrid();
const h = location.hash.slice(1), k = list.findIndex(w => w.id === h);
if (k > -1) open(k);
}

// ---- URL limpia: sin "index.html" ni "#contacto" / "#sobre" ----
const clean = () => { if (location.protocol.startsWith("http"))
  history.replaceState(null, "", location.pathname.replace(/index\.html$/, "") + location.search); };
addEventListener("click", e => {
  const a = e.target.closest('a[href$="#contacto"], a[href$="#sobre"]'); if (!a) return;
  const el = document.getElementById(a.getAttribute("href").split("#")[1]); if (!el) return;
  e.preventDefault(); el.scrollIntoView({ behavior: "smooth" }); clean();
});
if (["#contacto", "#sobre"].includes(location.hash)) {
  document.getElementById(location.hash.slice(1))?.scrollIntoView(); clean();
} else if (location.pathname.endsWith("index.html")) clean();