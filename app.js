const meta = w => [w.technique + (w.support ? " sobre " + w.support : ""), w.year, w.size].filter(Boolean).join(" · ");
const $ = s => document.querySelector(s);
let mode = "technique", active = "Todo", list = WORKS, cur = -1;

if ($("#heroImg")) {
  $("#heroImg").src = imgUrl(HERO_IMG, 2000); $("#heroImg").style.objectPosition = HERO_POS;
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
$("#ig").href = SITE.instagram;
const mq = `<span>${SITE.news}</span><span>✦</span><span>Abierto a colaboraciones</span><span>✦</span>`;
if ($("#marquee")) $("#marquee").innerHTML = mq.repeat(8);

const feat = $("#featured");
if (feat) feat.innerHTML = WORKS.filter(w => w.featured).slice(0, 2).map(w => `
  <a class="card in fcard" href="obra.html#${w.id}">
    <div class="ph"><img src="${imgUrl(w.img)}" alt="${w.title}" loading="lazy"></div>
    <div class="cap"><span>${w.title}${w.year ? ", " + w.year : ""}</span><span>[ ${w.technique} ]</span></div>
  </a>`).join("");

if ($("#grid")) {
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
