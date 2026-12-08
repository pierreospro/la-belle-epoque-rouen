/* Chez Clara — La Belle Époque — app.js
   Aucune dépendance. Tout le contenu variable est dans les constantes CONFIG / HOURS /
   SERVICES / EVENTS / GALLERY : la gérante peut modifier ces listes sans toucher au HTML. */
"use strict";

/* ------------------------------------------------------------------ données */

const CONFIG = {
  name: "Chez Clara — La Belle Époque",
  email: "clara.lalouette@yahoo.com",
  phoneDisplay: "07 62 05 71 42",
  phoneHref: "+330762057142",
  address: "18 Rue Des Charrettes, 76000 Rouen, France"
};

// 0 = dimanche … 6 = samedi. null = fermé. Créneaux en minutes depuis minuit.
const HOURS = [
  { day: "Dimanche", slots: [] },
  { day: "Lundi",    slots: [[450, 1020]] },  // 07:30–17:00
  { day: "Mardi",    slots: [[450, 1110]] },  // 07:30–18:30
  { day: "Mercredi", slots: [[450, 1110]] },
  { day: "Jeudi",    slots: [[450, 1110]] },
  { day: "Vendredi", slots: [[450, 1080]] },  // 07:30–18:00
  { day: "Samedi",   slots: [[630, 900]] }    // 10:30–15:00
];

const I = {
  cup: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h12v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V8zM16 9h2a2.5 2.5 0 0 1 0 5h-2M7 4.5c0-1 1-1.5 1-2.5M11 4.5c0-1 1-1.5 1-2.5"/></svg>',
  wine: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3h10l-.8 6a4.2 4.2 0 0 1-8.4 0L7 3zM12 13v8M8.5 21h7"/></svg>',
  plate: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/></svg>',
  glass: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3l1 9a3 3 0 0 0 6 0l1-9M12 15v6M9 21h6M9.5 7h5"/></svg>',
  bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 7h12l-1 13H7L6 7zM9 7V5a3 3 0 0 1 6 0v2"/></svg>',
  paw: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><ellipse cx="8" cy="9" rx="1.6" ry="2.2"/><ellipse cx="12" cy="6.6" rx="1.6" ry="2.4"/><ellipse cx="16" cy="9" rx="1.6" ry="2.2"/><path d="M12 12c3 0 5 2 5 4.2 0 1.6-1.3 2.6-2.8 2.4-1-.1-1.7-.6-2.2-.6s-1.2.5-2.2.6C6.3 18.8 5 17.8 5 16.2 5 14 7 12 12 12z"/></svg>',
  wifi: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M2.5 9a15 15 0 0 1 19 0M5.5 12.5a10 10 0 0 1 13 0M8.5 16a5.5 5.5 0 0 1 7 0"/><circle cx="12" cy="19.5" r="1.2" fill="currentColor" stroke="none"/></svg>',
  sparkle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3zM18 16l.9 2.1L21 19l-2.1.9L18 22l-.9-2.1L15 19l2.1-.9L18 16z"/></svg>'
};

const SERVICES = [
  { ic: I.cup,     title: "Petit-déjeuner",     text: "Dès 7h30 en semaine, viennoiseries et boissons chaudes." },
  { ic: I.wine,    title: "Bar",                text: "Sélection de vins, cocktails et boissons rafraîchissantes." },
  { ic: I.plate,   title: "Brasserie",          text: "Cuisine traditionnelle et d'antan, faite maison." },
  { ic: I.glass,   title: "Événements privés",  text: "Anniversaires, repas à thème, réceptions de mariage." },
  { ic: I.bag,     title: "Vente à emporter",   text: "Commandez, venez chercher, repartez avec vos restes." },
  { ic: I.paw,     title: "Animaux bienvenus",  text: "Votre chien est le bienvenu, en salle comme en terrasse." },
  { ic: I.wifi,    title: "Wi-Fi gratuit",      text: "Connexion offerte pendant votre pause." },
  { ic: I.sparkle, title: "Privatisation",      text: "L'établissement se privatise pour vos événements." }
];

/* Événements tels que publiés sur le site actuel. À remplacer par le programme réel :
   ajouter { title, tag, text, img, link } pour un nouvel événement. */
const EVENTS = [
  {
    tag: "Tous les jours",
    title: "Happy hour",
    text: "Du mois de septembre : tous les jours de lundi à vendredi, de 15h00 à 18h00.",
    img: "assets/img/happy-hour.jpg",
    link: "#reservation"
  },
  {
    tag: "Concert",
    title: "Concert acoustique avec Tess",
    text: "Concert le 13 septembre. Réservez votre table pour la soirée.",
    img: "assets/img/concert.jpg",
    link: "#reservation"
  },
  {
    tag: "Brunch",
    title: "Brunch",
    text: "Le 15 septembre, de 11h à 15h. Merci de réserver votre table.",
    img: "assets/img/brunch.jpg",
    link: "#reservation"
  }
];

const GALLERY = [
  { src: "assets/img/resto1.jpg", cap: "La salle" },
  { src: "assets/img/plat1.jpg",  cap: "Assiette du jour" },
  { src: "assets/img/plat2.jpg",  cap: "Plat traditionnel" },
  { src: "assets/img/plat3.jpg",  cap: "Cuisine maison" },
  { src: "assets/img/plat4.jpg",  cap: "Le service" },
  { src: "assets/img/resto2.jpg", cap: "Coin salon" },
  { src: "assets/img/plat5.jpg",  cap: "Gourmandise" },
  { src: "assets/img/plat6.jpg",  cap: "Assiette de saison" },
  { src: "assets/img/plat7.jpg",  cap: "Dessert" },
  { src: "assets/img/hero.jpg",   cap: "Ambiance" },
  { src: "assets/img/resto3.jpg", cap: "En salle" },
  { src: "assets/img/happy-hour.jpg", cap: "Happy hour" },
  { src: "assets/img/concert.jpg", cap: "Concert" },
  { src: "assets/img/brunch.jpg",  cap: "Brunch" }
];

/* ------------------------------------------------------------------ outils */

const $ = (sel) => document.querySelector(sel);
const pad = (n) => String(n).padStart(2, "0");
const hhmm = (min) => pad(Math.floor(min / 60)) + ":" + pad(min % 60);

/* ------------------------------------------------------------------ horaires */

function todayIndex() { return new Date().getDay(); }

function renderHours() {
  const today = todayIndex();

  // Cartes : on met aujourd'hui en avant, puis les 6 autres jours dans l'ordre.
  const grid = $("#statusGrid");
  grid.innerHTML = "";
  HOURS.forEach((h, i) => {
    const card = document.createElement("div");
    card.className = "status-card" + (i === today ? " today" : "");
    const label = h.slots.length
      ? h.slots.map((s) => "<b>" + hhmm(s[0]) + "</b> – <b>" + hhmm(s[1]) + "</b>").join(" et ")
      : "<span style='color:var(--terracotta);font-weight:700'>Fermé</span>";
    card.innerHTML = "<div class='day'>" + h.day + "</div><div class='hours'>" + label + "</div>";
    grid.appendChild(card);
  });
}

/* Statut « ouvert / fermé » calculé à la minute, mis à jour chaque minute. */
function renderStatus() {
  const now = new Date();
  const day = now.getDay();
  const mins = now.getHours() * 60 + now.getMinutes();
  const chip = $("#statusChip");
  const text = $("#statusText");
  const h = HOURS[day];
  const open = h.slots.some((s) => mins >= s[0] && mins < s[1]);

  if (open) {
    const closing = h.slots.find((s) => mins >= s[0] && mins < s[1])[1];
    chip.className = "status-chip open";
    text.textContent = "Ouvert — fermeture à " + hhmm(closing);
    return;
  }

  // Prochaine ouverture : aujourd'hui si un créneau reste à venir, sinon jours suivants.
  for (let d = 0; d < 8; d++) {
    const idx = (day + d) % 7;
    const slots = HOURS[idx].slots;
    const next = slots.find((s) => d > 0 || s[0] > mins);
    if (next) {
      const label = d === 0 ? "aujourd'hui" : (d === 1 ? "demain" : HOURS[idx].day.toLowerCase());
      chip.className = "status-chip closed";
      text.textContent = "Fermé — réouverture " + label + " à " + hhmm(next[0]);
      return;
    }
  }
  chip.className = "status-chip closed";
  text.textContent = "Fermé";
}

/* ------------------------------------------------------------------ contenus */

function renderServices() {
  const grid = $("#servicesGrid");
  grid.innerHTML = SERVICES.map((s) =>
    "<div class='serv-card'><div class='ic'>" + s.ic + "</div><h4>" + s.title +
    "</h4><p>" + s.text + "</p></div>"
  ).join("");
}

function renderEvents() {
  const grid = $("#eventsGrid");
  grid.innerHTML = EVENTS.map((e) =>
    "<article class='event-card'><img src='" + e.img + "' alt='" + e.title + "' loading='lazy'>" +
    "<div class='ev-body'><div class='event-tag'>" + e.tag + "</div><h3>" + e.title + "</h3>" +
    "<p>" + e.text + "</p><a class='btn primary' href='" + e.link + "'>Réserver</a></div></article>"
  ).join("");
}

let galleryExpanded = false;

function renderGallery() {
  const grid = $("#galerieGrid");
  const list = galleryExpanded ? GALLERY : GALLERY.slice(0, 6);
  grid.innerHTML = list.map((g, i) =>
    "<button class='gal-item' type='button' data-index='" + i + "' aria-label='Agrandir : " + g.cap + "'>" +
    "<img src='" + g.src + "' alt='" + g.cap + "' loading='lazy'>" +
    "<span class='gal-cap'>" + g.cap + "</span></button>"
  ).join("");
  grid.querySelectorAll(".gal-item").forEach((btn) => {
    btn.addEventListener("click", () => openLightbox(Number(btn.dataset.index), list));
  });
  $("#viewAllBtn").textContent = galleryExpanded ? "Afficher moins" : "Afficher tout";
}

/* ------------------------------------------------------------------ lightbox */

let lbList = [], lbIndex = 0;

function openLightbox(i, list) {
  lbList = list;
  lbIndex = i;
  updateLightbox();
  $("#lightbox").classList.add("open");
  document.body.style.overflow = "hidden";
  $("#closeLightbox").focus();
}

function updateLightbox() {
  const item = lbList[lbIndex];
  $("#lightboxImg").src = item.src;
  $("#lightboxImg").alt = item.cap;
  $("#lightboxCap").textContent = item.cap + "  ·  " + (lbIndex + 1) + " / " + lbList.length;
}

function closeLightbox() {
  $("#lightbox").classList.remove("open");
  document.body.style.overflow = "";
}

/* ------------------------------------------------------------------ réservation */

const state = { people: "2", service: "Déjeuner", date: "", time: "" };

  function fillTimeSlots(dayIndex) {
  const sel = $("#resTime");
  const slots = HOURS[dayIndex].slots;
  sel.innerHTML = "";
  if (!slots.length) {
    sel.innerHTML = "<option disabled selected>Fermé ce jour-là</option>";
    sel.disabled = true;
    return;
  }
  sel.disabled = false;
  sel.setCustomValidity("");
  let options = "";
  slots.forEach((s) => {
    for (let m = s[0]; m < s[1]; m += 30) options += "<option value='" + hhmm(m) + "'>" + hhmm(m) + "</option>";
  });
  sel.innerHTML = options;
  sel.value = sel.options.length ? sel.options[0].value : "";
}

function initChoices() {
  document.querySelectorAll(".choices").forEach((group) => {
    group.querySelectorAll(".choice").forEach((choice) => {
      choice.addEventListener("click", () => {
        group.querySelectorAll(".choice").forEach((c) => c.classList.remove("selected"));
        choice.classList.add("selected");
        choice.querySelector("input").checked = true;
      });
    });
  });
  // Valeurs par défaut cohérentes avec le formulaire d'origine.
  const p2 = document.querySelector("input[name='people'][value='2']").closest(".choice");
  p2.classList.add("selected");
  document.querySelector("input[name='people'][value='2']").checked = true;
  const dj = document.querySelector("input[name='service'][value='Déjeuner']").closest(".choice");
  dj.classList.add("selected");
  document.querySelector("input[name='service'][value='Déjeuner']").checked = true;
}

function showStep(n) {
  [1, 2, 3].forEach((i) => {
    $("#step" + i).classList.toggle("active", i === n);
  });
}

function readStep1() {
  state.people = (document.querySelector("input[name='people']:checked") || {}).value || "2";
  state.service = (document.querySelector("input[name='service']:checked") || {}).value || "Déjeuner";
  state.date = $("#resDate").value;
  state.time = $("#resTime").value;

  if (!state.date) {
    $("#resDate").focus();
    $("#resDate").reportValidity();
    return false;
  }
  if (!state.time || $("#resTime").disabled) {
    $("#resDate").focus();
    try { $("#resDate").setCustomValidity("La maison est fermée ce jour-là."); } catch (e) {}
    $("#resDate").reportValidity();
    return false;
  }
  return true;
}

function buildRecap() {
  const first = document.querySelector("input[name='firstname']").value.trim();
  const last = document.querySelector("input[name='lastname']").value.trim();
  const email = document.querySelector("input[name='email']").value.trim();
  const phone = document.querySelector("input[name='phone']").value.trim();
  const motif = document.querySelector("select[name='motif']").value;

  const d = new Date(state.date + "T12:00:00");
  const dateFr = d.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

  return {
    lines: [
      ["Nom", first + " " + last],
      ["Date", dateFr],
      ["Heure", state.time],
      ["Personnes", state.people],
      ["Service", state.service].concat(motif ? [] : []),
      ["Motif", motif || "—"],
      ["E-mail", email],
      ["Téléphone", phone]
    ].filter((l) => l[0] !== "Service" || state.service !== "Tous les services"),
    subject: "Demande de réservation — " + dateFr + " à " + state.time + " (" + state.people + " pers.)",
    body: [
      "Bonjour,",
      "",
      "Je souhaite réserver une table.",
      "",
      "Nom : " + first + " " + last,
      "Date : " + dateFr,
      "Heure : " + state.time,
      "Nombre de personnes : " + state.people,
      "Service : " + state.service,
      motif ? "Motif : " + motif : "",
      "",
      "E-mail : " + email,
      "Téléphone : " + phone,
      "",
      "Merci de me confirmer la disponibilité.",
      "",
      "Bien cordialement,",
      first + " " + last
    ].filter((l) => l !== "").join("\n")
  };
}

function renderRecap() {
  const r = buildRecap();
  const rows = r.lines.map((l) =>
    "<div class='detail'><span style='color:var(--muted);font-weight:400;font-size:0.78rem;display:block;letter-spacing:0.1em;text-transform:uppercase'>" +
    l[0] + "</span>" + l[1] + "</div>"
  ).join("");
  $("#confirmBox").innerHTML = "<h3>Vérifiez votre demande</h3>" + rows;
}

function openMail(subject, body) {
  const url = "mailto:" + CONFIG.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  window.location.href = url;
}

/* ------------------------------------------------------------------ contact */

function initContact() {
  const msg = document.querySelector("#contactForm textarea");
  const counter = $("#contactCount");
  msg.addEventListener("input", () => {
    counter.textContent = msg.value.length + " / 500";
  });
}

/* ------------------------------------------------------------------ cookies */

function initCookies() {
  const banner = $("#cookies");
  const stored = localStorage.getItem("lbe.cookies");
  if (stored) banner.style.display = "none";
  const decide = (v) => {
    localStorage.setItem("lbe.cookies", v);
    banner.style.display = "none";
  };
  $("#acceptCookies").addEventListener("click", () => decide("accepted"));
  $("#denyCookies").addEventListener("click", () => decide("refused"));
  $("#openCookies").addEventListener("click", (e) => {
    e.preventDefault();
    banner.style.display = "block";
  });
}

/* ------------------------------------------------------------------ navigation */

function initNav() {
  const toggle = $("#menuToggle");
  const nav = $("#mainNav");
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  nav.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

/* ------------------------------------------------------------------ démarrage */

document.addEventListener("DOMContentLoaded", () => {
  renderHours();
  renderStatus();
  setInterval(renderStatus, 60000);
  renderServices();
  renderEvents();
  renderGallery();
  initNav();
  initCookies();
  initContact();
  fillTimeSlots(todayIndex());
  initChoices();

  // date minimale = aujourd'hui
  const today = new Date();
  $("#resDate").min = today.toISOString().slice(0, 10);
  $("#resDate").value = $("#resDate").min;
  fillTimeSlots(todayIndex());

  $("#resDate").addEventListener("change", () => {
    state.date = $("#resDate").value;
    fillTimeSlots(new Date(state.date).getDay());
  });

  // "Afficher tout" / "Afficher moins" de la galerie
  $("#viewAllBtn").addEventListener("click", () => {
    galleryExpanded = !galleryExpanded;
    renderGallery();
  });

  // lightbox : fermeture, clavier
  $("#closeLightbox").addEventListener("click", closeLightbox);
  $("#lightbox").addEventListener("click", (e) => {
    if (e.target.id === "lightbox") closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (!$("#lightbox").classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowRight") { lbIndex = (lbIndex + 1) % lbList.length; updateLightbox(); }
    if (e.key === "ArrowLeft") { lbIndex = (lbIndex - 1 + lbList.length) % lbList.length; updateLightbox(); }
  });

  // parcours réservation
  showStep(1);
  $("#next1").addEventListener("click", () => {
    if (readStep1()) showStep(2);
  });
  $("#resDate").addEventListener("change", () => { state.date = $("#resDate").value; });

  $("#prev2").addEventListener("click", () => showStep(1));
  $("#next2").addEventListener("click", () => {
    const form = $("#resForm2");
    if (!form.reportValidity()) return;
    renderRecap();
    showStep(3);
  });
  $("#prev3").addEventListener("click", () => showStep(2));
  $("#sendRes").addEventListener("click", () => {
    const r = buildRecap();
    openMail(r.subject, r.body);
    $("#resOk").style.display = "block";
    $("#resErr").style.display = "none";
  });

  // formulaire de contact
  $("#contactForm").addEventListener("submit", (e) => {
    e.preventDefault();
    openMail("Message depuis le site — Chez Clara", "Nom : " + (document.querySelector("#contactForm input[name='name']").value || "") + "\n\n" + (document.querySelector("#contactForm textarea").value || ""));
    $("#contactOk").style.display = "block";
    $("#contactErr").style.display = "none";
  });
  $("#resetContact").addEventListener("click", () => {
    $("#contactForm").reset();
    $("#contactCount").textContent = "0 / 500";
  });
});