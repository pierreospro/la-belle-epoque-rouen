/* Chez Clara — La Belle Époque — carte interactive.
   Aucune dépendance. Les données viennent de menu.json (même origine) ;
   la section cachée #menuFallback sert de secours si le fichier est absent. */
(function () {
  "use strict";

  var DATA_URL = "menu.json";
  var MAX_DESC = 190;

  var el = function (sel) { return document.querySelector(sel); };
  var esc = function (s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  };
  var eur = function (n) {
    if (n == null || n === "") return "";
    var v = Number(n);
    if (!isFinite(v)) return esc(n);
    return v.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " €";
  };

  var state = { menu: null, section: null, q: "", diet: "", list: [] };

  var PLACEHOLDER =
    '<div class="dish-ph ph" aria-hidden="true">' +
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linecap="round">' +
    '<circle cx="12" cy="12" r="8.4"/><circle cx="12" cy="12" r="4.2"/>' +
    '<path d="M2.2 3.4v6.2M4.6 3.4v6.2M3.4 9.6V20"/></svg></div>';

  function photoBlock(item, cls) {
    if (!item.photo) return PLACEHOLDER;
    return '<div class="' + cls + '"><img src="' + esc(item.photo) + '" alt="' + esc(item.name) +
      '" loading="lazy" decoding="async" onerror="this.parentNode.classList.add(\'failed\');this.remove()"></div>';
  }

  function badges(item) {
    var out = "";
    if (item.highlight) out += '<span class="dish-hl">' + esc(item.highlight) + "</span>";
    (item.tags || []).forEach(function (t) { out += '<span class="dish-tag">' + esc(t) + "</span>"; });
    return out ? '<div class="dish-badges">' + out + "</div>" : "";
  }

  function card(item, idx) {
    var sold = item.available === false;
    return '<button type="button" class="dish' + (sold ? " sold" : "") + '" data-idx="' + idx + '"' +
      ' aria-label="' + esc(item.name) + " — voir le détail\">" +
      photoBlock(item, "dish-ph") +
      '<div class="dish-body">' +
        badges(item) +
        "<h3>" + esc(item.name) + (sold ? ' <span class="sold-tag">Épuisé</span>' : "") + "</h3>" +
        (item.description ? '<p class="dish-desc">' + esc(item.description) + "</p>" : "") +
        '<div class="dish-foot"><span class="dish-price">' + esc(eur(item.price)) + "</span>" +
        (item.price_note ? '<span class="dish-note">' + esc(item.price_note) + "</span>" : "") +
        "</div>" +
      "</div></button>";
  }

  function sectionsForQuery() {
    var m = state.menu;
    var q = state.q.trim().toLowerCase();
    var diet = state.diet;

    return m.sections.map(function (s) {
      var items = (s.items || []).filter(function (it) {
        if (q) {
          var hay = (it.name + " " + (it.description || "") + " " + (it.tags || []).join(" ")).toLowerCase();
          if (hay.indexOf(q) === -1) return false;
        }
        if (diet) {
          var tags = (it.tags || []).map(function (t) { return t.toLowerCase(); });
          if (tags.indexOf(diet) === -1) return false;
        }
        return true;
      });
      return { section: s, items: items };
    });
  }

  function renderTabs() {
    var box = el("#menuTabs");
    if (!box) return;
    var html = state.menu.sections.map(function (s) {
      var active = s.id === state.section;
      return '<button type="button" role="tab" class="menu-tab' + (active ? " active" : "") +
        '" data-section="' + esc(s.id) + '" aria-selected="' + (active ? "true" : "false") + '">' +
        esc(s.title) + "</button>";
    }).join("");
    box.innerHTML = html;
    box.querySelectorAll(".menu-tab").forEach(function (b) {
      b.addEventListener("click", function () {
        state.section = b.dataset.section;
        state.q = ""; el("#menuSearch").value = "";
        render();
        var head = el("#menu");
        if (head) {
          var y = head.getBoundingClientRect().top + window.pageYOffset - 74;
          window.scrollTo({ top: y, behavior: "smooth" });
        }
      });
    });
    var act = box.querySelector(".menu-tab.active");
    if (act && act.scrollIntoView) act.scrollIntoView({ block: "nearest", inline: "center" });
  }

  function currentSection() {
    var id = state.section;
    var found = state.menu.sections.filter(function (s) { return s.id === id; })[0];
    return found || state.menu.sections[0];
  }

  function render() {
    var grid = el("#menuGrid");
    var count = el("#menuCount");
    var note = el("#menuNote");
    var empty = el("#menuEmpty");
    if (!grid) return;

    renderTabs();
    var sec = currentSection();
    var searching = state.q.trim() !== "" || state.diet !== "";

    if (searching) {
      // Recherche / filtre : on balaie toute la carte et on regroupe par section.
      var groups = sectionsForQuery().filter(function (g) { return g.items.length; });
      var total = groups.reduce(function (n, g) { return n + g.items.length; }, 0);
      state.list = [];
      grid.innerHTML = groups.map(function (g) {
        return '<div class="menu-group"><h3 class="menu-group-title">' + esc(g.section.title) + "</h3>" +
          '<div class="menu-group-grid">' + g.items.map(function (it) {
            state.list.push(it);
            return card(it, state.list.length - 1);
          }).join("") + "</div></div>";
      }).join("");
      if (count) count.textContent = total + (total > 1 ? " plats trouvés" : " plat trouvé");
      if (empty) empty.hidden = total !== 0;
    } else {
      var items = (sec.items || []);
      state.list = items;
      grid.innerHTML = items.map(function (it, i) { return card(it, i); }).join("");
      if (count) count.textContent = items.length + (items.length > 1 ? " plats" : " plat");
      if (empty) empty.hidden = items.length !== 0;
    }

    if (note) {
      note.innerHTML = sec.note ? esc(sec.note) : "";
      note.hidden = !sec.note || searching;
    }

    grid.querySelectorAll(".dish").forEach(function (b) {
      b.addEventListener("click", function () { openDish(Number(b.dataset.idx)); });
    });
  }

  /* ---------------- modale plat ---------------- */
  var lastFocus = null;

  function openDish(i) {
    var it = state.list[i];
    var modal = el("#dishModal");
    if (!it || !modal) return;
    lastFocus = document.activeElement;
    openIdx = i;
    var sold = it.available === false;

    modal.querySelector(".dm-media").innerHTML = photoBlock(it, "dm-ph");
    modal.querySelector(".dm-title").textContent = it.name;
    modal.querySelector(".dm-price").textContent = eur(it.price);
    modal.querySelector(".dm-note").textContent = it.price_note || "";
    modal.querySelector(".dm-note").hidden = !it.price_note;
    var desc = modal.querySelector(".dm-desc");
    desc.innerHTML = it.description ? esc(it.description) : "";
    desc.hidden = !it.description;
    modal.querySelector(".dm-badges").innerHTML = badges(it);
    modal.querySelector(".dm-sold").hidden = !sold;

    var aller = modal.querySelector(".dm-allergens");
    if (it.allergens && it.allergens.length) {
      aller.innerHTML = "<strong>Allergènes :</strong> " + it.allergens.map(esc).join(", ") +
        ' <span class="dm-ask">— dites-le nous, nous adaptons.</span>';
      aller.hidden = false;
    } else {
      aller.hidden = true;
    }

    modal.hidden = false;
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
    modal.querySelector(".dm-close").focus();
  }

  function closeDish() {
    var modal = el("#dishModal");
    if (!modal) return;
    modal.classList.remove("open");
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  /* ---------------- impression ---------------- */
  function printAll() {
    var grid = el("#menuGrid");
    if (!grid || !state.menu) return;
    var keep = grid.innerHTML;
    var all = [];
    state.menu.sections.forEach(function (s) {
      all.push('<div class="menu-group"><h3 class="menu-group-title">' + esc(s.title) +
        (s.subtitle ? ' <span class="menu-group-sub">' + esc(s.subtitle) + "</span>" : "") + "</h3>" +
        '<div class="menu-group-grid">' + (s.items || []).map(function (it) {
          return card(it, 0).replace(/data-idx="0"/g, "");
        }).join("") + "</div></div>");
    });
    grid.innerHTML = all.join("");
    window.print();
    setTimeout(function () { grid.innerHTML = keep; bindCards(); }, 300);
  }

  function bindCards() {
    var grid = el("#menuGrid");
    if (!grid) return;
    grid.querySelectorAll(".dish").forEach(function (b) {
      b.addEventListener("click", function () { openDish(Number(b.dataset.idx)); });
    });
  }

  function init() {
    var tabs = el("#menuTabs");
    if (!tabs) return; // section absente : page sans carte

    fetch(DATA_URL + "?v=" + Date.now(), { cache: "no-store" })
      .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
      .then(function (json) {
        if (!json || !json.sections || !json.sections.length) throw new Error("carte vide");
        state.menu = json;
        state.section = json.sections[0].id;

        var foot = el("#menuFooterNote");
        if (foot && json.footer_note) { foot.textContent = json.footer_note; foot.hidden = false; }

        var upd = el("#menuUpdated");
        if (upd && json.updated_at) {
          var d = new Date(json.updated_at);
          if (!isNaN(d) && d.getFullYear() > 2000) {
            upd.textContent = "Carte mise à jour le " +
              d.toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
            upd.hidden = false;
          }
        }
        injectJsonLd(json);
        render();
      })
      .catch(function (e) {
        var grid = el("#menuGrid");
        if (grid) {
          grid.innerHTML = '<p class="menu-error">La carte n\'a pas pu être chargée. ' +
            "Appelez-nous au <a href=\"tel:+33762057142\">07 62 05 71 42</a>, nous vous disons tout.</p>";
        }
        var c = el("#menuCount"); if (c) c.textContent = "";
        console.warn("[carte] " + e.message);
      });

    var search = el("#menuSearch");
    if (search) {
      var t = null;
      search.addEventListener("input", function () {
        clearTimeout(t);
        t = setTimeout(function () { state.q = search.value; render(); }, 140);
      });
    }
    var diet = el("#menuDiet");
    if (diet) diet.addEventListener("change", function () { state.diet = diet.value; render(); });

    var pr = el("#menuPrint");
    if (pr) pr.addEventListener("click", printAll);

    // La barre d'onglets colle sous le header, dont la hauteur varie (mobile/desktop).
    var header = document.querySelector(".site-header");
    if (header) {
      var sync = function () {
        document.documentElement.style.setProperty("--header-h",
          Math.round(header.getBoundingClientRect().height) + "px");
      };
      sync();
      window.addEventListener("resize", sync);
      if (window.ResizeObserver) new ResizeObserver(sync).observe(header);
    }

    var modal = el("#dishModal");
    if (modal) {
      modal.querySelector(".dm-close").addEventListener("click", closeDish);
      modal.addEventListener("click", function (e) { if (e.target === modal) closeDish(); });
      document.addEventListener("keydown", function (e) {
        if (modal.classList.contains("open") && e.key === "Escape") closeDish();
      });
      modal.querySelector(".dm-prev").addEventListener("click", function () {
        var i = indexOfOpen();
        if (i > 0) openDish(i - 1);
      });
      modal.querySelector(".dm-next").addEventListener("click", function () {
        var i = indexOfOpen();
        if (i >= 0 && i < state.list.length - 1) openDish(i + 1);
      });
    }
  }

  var openIdx = -1;
  function indexOfOpen() { return openIdx; }

  /* Menu structuré pour les moteurs de recherche (schema.org). */
  function injectJsonLd(menu) {
    var sections = menu.sections.map(function (s) {
      return {
        "@type": "MenuSection",
        name: s.title,
        description: s.subtitle || undefined,
        hasMenuItem: (s.items || []).map(function (it) {
          return {
            "@type": "MenuItem",
            name: it.name,
            description: it.description || undefined,
            offers: it.price != null ? { "@type": "Offer", price: String(it.price), priceCurrency: "EUR" } : undefined
          };
        })
      };
    });
    var ld = { "@context": "https://schema.org", "@type": "Menu", name: "La carte — Chez Clara", hasMenuSection: sections };
    var tag = document.createElement("script");
    tag.type = "application/ld+json";
    tag.textContent = JSON.stringify(ld);
    document.head.appendChild(tag);
  }

  document.addEventListener("DOMContentLoaded", init);
})();
