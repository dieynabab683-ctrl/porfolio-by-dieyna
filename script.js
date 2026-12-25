/* ====== À MODIFIER : tes coordonnées ====== */
const CONFIG = {
  whatsapp: "221XXXXXXXXX",          // numéro avec indicatif, sans + ni espaces
  email: "ton-email@exemple.com",
  reseaux: { Instagram: "", Facebook: "", LinkedIn: "", Behance: "" } // colle ton lien, ou laisse vide pour masquer
};
/* ====== TES CRÉATIONS : une ligne par image ======
   P("dossier/fichier.jpg", "Titre", "categorie", "orig" ou "mise")
   catégories : logos, packaging, affiches, social, depliants */
const I = "assets/images/";
const P = (f, t, c, k) => ({ src: I + f, title: t, cat: c, kind: k });
const CATS = { logos: "Logos & identité", packaging: "Packaging", affiches: "Affiches & flyers", social: "Réseaux sociaux", depliants: "Dépliants" };
const works = [
  P("logos/logo-nk-nokoss.png", "Logo NK Nokoss", "logos", "orig"),
  P("logos/logo-fusion.png", "Logo FUSION", "logos", "orig"),
  P("logos/logo-signature.png", "Logo SIGNATURE", "logos", "orig"),
  P("logos/logo-ace-warriors.png", "Logo Ace Warriors", "logos", "orig"),
  P("mises-en-situation/nokoss-1.jpg", "NK Nokoss – mise en situation", "logos", "mise"),
  P("mises-en-situation/nokoss-2.jpg", "NK Nokoss – mise en situation", "logos", "mise"),
  P("mises-en-situation/fusion-1.jpg", "FUSION – mise en situation", "logos", "mise"),
  P("mises-en-situation/fusion-2.jpg", "FUSION – mise en situation", "logos", "mise"),
  P("mises-en-situation/signature-1.jpg", "SIGNATURE – mise en situation", "logos", "mise"),
  P("mises-en-situation/signature-2.jpg", "SIGNATURE – mise en situation", "logos", "mise"),
  P("mises-en-situation/ace-warriors-1.jpg", "Ace Warriors – mise en situation", "logos", "mise"),
  P("mises-en-situation/ace-warriors-2.jpg", "Ace Warriors – mise en situation", "logos", "mise"),
  P("packaging/etiquette-nokoss-1.jpg", "Étiquette Nokoss", "packaging", "orig"),
  P("packaging/etiquette-nokoss-2.jpg", "Étiquette Nokoss (variante)", "packaging", "orig"),
  P("packaging/etiquette-koki-pure.jpg", "Étiquette KOKI PURE", "packaging", "orig"),
  P("packaging/boite-the-vert-bio-patron.jpg", "Boîte Le vert bio – patron", "packaging", "orig"),
  P("mises-en-situation/nokoss-pots-1.jpg", "Pot Nokoss – mise en situation", "packaging", "mise"),
  P("mises-en-situation/nokoss-pots-2.jpg", "Pot Nokoss – mise en situation", "packaging", "mise"),
  P("mises-en-situation/nokoss-pots-3.jpg", "Pots Nokoss – mise en situation", "packaging", "mise"),
  P("mises-en-situation/koki-pure-1.jpg", "KOKI PURE – mise en situation", "packaging", "mise"),
  P("mises-en-situation/koki-pure-2.jpg", "KOKI PURE – mise en situation", "packaging", "mise"),
  P("mises-en-situation/the-vert-bio-1.jpg", "Le vert bio – mise en situation", "packaging", "mise"),
  P("mises-en-situation/the-vert-bio-2.jpg", "Le vert bio – mise en situation", "packaging", "mise"),
  P("mises-en-situation/the-vert-bio-3.jpg", "Le vert bio – mise en situation", "packaging", "mise"),
  P("affiches/kermesse.jpg", "Flyer Kermesse", "affiches", "orig"),
  P("affiches/salon-economie-maritime.jpg", "Affiche Salon de l’Économie Maritime", "affiches", "orig"),
  P("affiches/teranga-cafe.jpg", "Affiche Teranga Café", "affiches", "orig"),
  P("affiches/run-marathon.jpg", "Affiche Run Marathon", "affiches", "orig"),
  P("affiches/festival-saint-louis.jpg", "Affiche Festival Culturel de Saint-Louis", "affiches", "orig"),
  P("reseaux-sociaux/marqueur-phone.jpg", "Visuel Marqueur Phone", "social", "orig"),
  P("reseaux-sociaux/special-promo.jpg", "Visuel Special Promo", "social", "orig"),
  P("depliants/depliant-formation.jpg", "Dépliant de formation (recto/verso)", "depliants", "orig")
];

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
let cat = "all", kind = "all", shown = [], cur = 0;
const grid = $("#grid"), lb = $("#lb");

function render() {
  shown = works.filter(w => (cat === "all" || w.cat === cat) && (kind === "all" || w.kind === kind));
  grid.innerHTML = shown.map((w, i) => `<div class="card ${w.kind}" data-i="${i}" data-cat="${w.cat}" tabindex="0" role="button" aria-label="Agrandir : ${w.title}" style="animation-delay:${i * 30}ms"><div class="im"><img src="${w.src}" alt="${w.title}"></div><div class="t"><b>${w.title}</b><small>${CATS[w.cat]}${w.kind === "mise" ? " · Mise en situation" : ""}</small></div></div>`).join("") || "<p class='center'>Aucune création dans cette sélection.</p>";
}
function group(id, set) { $(id).addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; $$(id + " button").forEach(x => x.classList.remove("on")); b.classList.add("on"); set(b.dataset.v); render(); }); }
group("#fcat", v => cat = v); group("#fkind", v => kind = v);

function open(i) { cur = (i + shown.length) % shown.length; const w = shown[cur]; lb.querySelector("img").src = w.src; lb.querySelector("img").alt = w.title; lb.querySelector("figcaption").textContent = w.title; lb.hidden = false; }
grid.addEventListener("click", e => { const c = e.target.closest(".card"); if (c) open(+c.dataset.i); });
grid.addEventListener("keydown", e => { if (e.key === "Enter") { const c = e.target.closest(".card"); if (c) open(+c.dataset.i); } });
lb.querySelector(".x").onclick = () => lb.hidden = true;
lb.querySelector(".p").onclick = () => open(cur - 1);
lb.querySelector(".n").onclick = () => open(cur + 1);
lb.addEventListener("click", e => { if (e.target === lb) lb.hidden = true; });
document.addEventListener("keydown", e => { if (lb.hidden) return; if (e.key === "Escape") lb.hidden = true; if (e.key === "ArrowLeft") open(cur - 1); if (e.key === "ArrowRight") open(cur + 1); });

/* Menu mobile */
const menu = $("#menu"), burger = $(".burger");
burger.onclick = () => { const o = menu.classList.toggle("open"); burger.setAttribute("aria-expanded", o); };
menu.addEventListener("click", e => { if (e.target.tagName === "A") menu.classList.remove("open"); });

/* Contact */
const ok = v => v && !/XXX|exemple/.test(v);
$("#mail").textContent = CONFIG.email; $("#mail").href = "mailto:" + CONFIG.email;
$("#wa").href = "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent("Bonjour Dieynaba, j’ai vu votre portfolio et j’aimerais discuter d’un projet.");
$("#wa").addEventListener("click", e => { if (!ok(CONFIG.whatsapp)) { e.preventDefault(); alert("Ajoute ton numéro WhatsApp dans script.js (CONFIG)."); } });
$("#socials").innerHTML = Object.entries(CONFIG.reseaux).filter(([, u]) => u).map(([n, u]) => `<a href="${u}" target="_blank" rel="noopener">${n}</a>`).join("");
$("#form").addEventListener("submit", e => { e.preventDefault(); const f = e.target; location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent("Contact depuis le portfolio – " + f.nom.value)}&body=${encodeURIComponent(f.msg.value)}`; });
$("#yr").textContent = new Date().getFullYear();

/* Apparition douce */
$$(".sec h2, .about, .skill, .cards article, .contact").forEach(el => el.classList.add("rv"));
const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add("show"); io.unobserve(x.target); } }), { threshold: .12 });
$$(".rv").forEach(el => io.observe(el));
render();
