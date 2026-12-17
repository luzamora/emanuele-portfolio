// ============ BASE DE DATOS DE OBRAS ============
// Para añadir una obra: copia un bloque, cambia los datos y listo.
// "img": ruta local (assets/...) o public_id de Cloudinary (ej. "emanuele/ritrovare").
// ============ MODO "WORKING ON IT" ============
// true = la obra está oculta. Cambia a false para publicarla entera.
const WIP = true;
// Fotos del carrusel de portada (sin título ni clic), en este orden
const WIP_IMGS = [
  "v1795432055/anatomia0005_trgpkg.jpg",
  "v1795432130/2render_lk09pe.png",
  "v1795432283/DSC_0051_c0036d.jpg",
  "v1795432112/motociclisti_rgzd3l.png",
  "v1795432101/raccoglitore_hmsiub.png",
  "v1795432056/letto_uhem8c.jpg"
];

const CLOUD_NAME = "dhryyhnig";

const SITE = {
  name: "Emanuele Ceccarelli",
  lives: "Vive y trabaja en Valencia",
  born: "N. 1997, Cesena, Italia",
  heroCap: "PAM PAM — CCCC Valencia, ES",
  city: "Valencia",
  email: "emycecca59@gmail.com",
  instagram: "https://instagram.com/",
  bio: [
    "Artista plástico formado en la Accademia di Belle Arti di Urbino (Italia), su investigación visual se articula en torno a la pintura y el dibujo contemporáneos. Su práctica artística se fundamenta en los procesos de reelaboración y resignificación del archivo visual, utilizando el material encontrado como materia prima para la construcción de una narrativa personal.",
    "Las composiciones del artista se estructuran a partir de un repertorio iconográfico híbrido que transita entre lo analógico y lo digital, integrando capturas de pantalla, fotografía, dibujo, imaginería vinculada a los videojuegos y recursos generados mediante inteligencia artificial. Descontextualizadas de su entorno origen, estas imágenes son sometidas a un proceso de fragmentación y ensamble en el que pierden su función funcional primaria.",
    "A través de esta metodología, su trabajo explora la plasticidad conceptual de la imagen y su capacidad para activar nuevos sentidos, transformando el soporte pictórico en un espacio interrogativo que abre múltiples posibilidades interpretativas para el espectador."
  ],
  exhibitions: [
    { year: "2026", title: "PAM PAM — Exposición colectiva", place: "CCCC, Valencia, ES" },
    { year: "2021", title: "Principi generali d’intossicazione", place: "Museo d'arte contemporanea Pietrarubbia, IT" },
    { year: "2021", title: "CHUPIFEST", place: "Espacio Lavadero, Granada, ES" },
    { year: "2020", title: "BAG 4th, incoming/outgoing students: HOME/PLACE international arts festival UGR", place: "Granada, ES" },
    { year: "2020", title: "Surprize 2", place: "Centro Arti Visive Pescheria, Pesaro, IT" }
  ],
  news: "PAM — Máster de Producción Artística de la UPV"
};

const WORKS = [
  { id: "ritrovare", title: "Ritrovare", year: "2025", technique: "Óleo", project: "Ritrovare",
    size: "30 × 22 cm", img: "assets/ritrovare.jpg", featured: true,
    desc: "Texto de la obra pendiente. Aquí irá la descripción del proceso, referencias o contexto." },
  { id: "motociclisti", title: "Motociclisti", year: "", technique: "Litografía", project: "Litografías", size: "", img: "v1795432112/motociclisti_rgzd3l.png", desc: "", featured: true },
  { id: "raccoglitore", title: "Raccoglitore", year: "", technique: "Litografía", project: "Litografías", size: "", img: "v1795432101/raccoglitore_hmsiub.png", desc: "", featured: false },
  { id: "cartolina-0001", title: "Anatomia 001", year: "2020", technique: "Acrílico", support: "papel fotográfico", project: "Cartoline", size: "Tamaño postal", img: "v1795432054/anatomia0001_dpajtg.jpg", desc: "" },
  { id: "cartolina-0002", title: "Anatomia 002", year: "2020", technique: "Acrílico", support: "papel fotográfico", project: "Cartoline", size: "Tamaño postal", img: "v1795432054/anatomia0002_voai03.jpg", desc: "" },
  { id: "cartolina-0003", title: "Anatomia 003", year: "2020", technique: "Acrílico", support: "papel fotográfico", project: "Cartoline", size: "Tamaño postal", img: "v1795432054/anatomia0003_apz1nc.jpg", desc: "" },
  { id: "cartolina-0004", title: "Anatomia 004", year: "2020", technique: "Acrílico", support: "papel fotográfico", project: "Cartoline", size: "Tamaño postal", img: "v1795432054/anatomia0004_pdclao.jpg", desc: "" },
  { id: "cartolina-0005", title: "Anatomia 005", year: "2020", technique: "Acrílico", support: "papel fotográfico", project: "Cartoline", size: "Tamaño postal", img: "v1795432055/anatomia0005_trgpkg.jpg", desc: "" },
  { id: "cartolina-0007", title: "Anatomia 007", year: "2020", technique: "Acrílico", support: "papel fotográfico", project: "Cartoline", size: "Tamaño postal", img: "v1795432055/anatomia0007_tlzar1.jpg", desc: "" },
  { id: "cartolina-0008", title: "Anatomia 008", year: "2020", technique: "Acrílico", support: "papel fotográfico", project: "Cartoline", size: "Tamaño postal", img: "v1795432055/anatomia0008_h3uuxw.jpg", desc: "" },
  { id: "cartolina-0009", title: "Anatomia 009", year: "2020", technique: "Acrílico", support: "papel fotográfico", project: "Cartoline", size: "Tamaño postal", img: "v1795432054/anatomia0009_plhpia.jpg", desc: "" },
  { id: "cartolina-0010", title: "Anatomia 010", year: "2020", technique: "Acrílico", support: "papel fotográfico", project: "Cartoline", size: "Tamaño postal", img: "v1795432054/anatomia0010_bes10k.jpg", desc: "" },
  { id: "cartolina-0011", title: "Anatomia 011", year: "2020", technique: "Acrílico", support: "papel fotográfico", project: "Cartoline", size: "Tamaño postal", img: "v1795432055/anatomia0011_vvp9z7.jpg", desc: "" },
  { id: "cartolina-0012", title: "Anatomia 012", year: "2020", technique: "Acrílico", support: "papel fotográfico", project: "Cartoline", size: "Tamaño postal", img: "v1795432055/anatomia0012_ca7jjd.jpg", desc: "" },
  { id: "cartolina-0013", title: "Anatomia 013", year: "2020", technique: "Acrílico", support: "papel fotográfico", project: "Cartoline", size: "Tamaño postal", img: "v1795432055/anatomia0013_wpze67.jpg", desc: "" },
  { id: "cartolina-0014", title: "Anatomia 014", year: "2020", technique: "Acrílico", support: "papel fotográfico", project: "Cartoline", size: "Tamaño postal", img: "v1795432055/anatomia0014_v4vc9h.jpg", desc: "" },
  { id: "cartolina-0015", title: "Anatomia 015", year: "2020", technique: "Acrílico", support: "papel fotográfico", project: "Cartoline", size: "Tamaño postal", img: "v1795432056/anatomia0015_uy6mka.jpg", desc: "" },
  { id: "letto", title: "Letto", year: "2020", technique: "Acrílico", support: "papel fotográfico", project: "Cartoline", size: "Tamaño postal", img: "v1795432056/letto_uhem8c.jpg", desc: "" },
  { id: "scansione", title: "Scansione", year: "2020", technique: "Acrílico", support: "papel fotográfico", project: "Cartoline", size: "Tamaño postal", img: "v1795432056/scansione0001_rm7wao.jpg", desc: "" },
  { id: "stela", title: "Stela, piantina, lampadina", year: "2020", technique: "Acrílico", support: "papel fotográfico", project: "Cartoline", size: "Tamaño postal", img: "v1795432056/stela_piantina_lampadina_q03xne.jpg", desc: "" },
  { id: "paesaggio", title: "Paesaggio, stella cadente", year: "2020", technique: "Acrílico", support: "papel fotográfico", project: "Cartoline", size: "Tamaño postal", img: "v1795432056/paesaggio_stella_cadente_ayxych.jpg", desc: "" },
  { id: "render", title: "Render", year: "", technique: "Render digital", project: "Render", size: "", img: "v1795432130/2render_lk09pe.png", desc: "" }
];

// Fotos de portada: se van alternando en este orden
const HERO_IMGS = [
  "v1795432290/DSC_0064_xrq1sk.jpg",
  "v1795432297/DSC_0100_zhvvji.jpg",
  "v1795432288/DSC_0102_mjx8yf.jpg"
];
const HERO_SECONDS = 5;        // segundos que dura cada foto
const HERO_TONE = "dark";      // "dark" = texto negro, "light" = texto blanco (según la foto de portada)
const HERO_POS = "center";     // ej. "center 40%" para reencuadrar la portada
const imgUrl = (s, w = 900) => s.startsWith("assets/") ? s :
  `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/f_auto,q_auto,w_${w}/${s}`;