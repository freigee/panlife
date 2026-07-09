/* =============================================================
   PANLIFE — main.js
   IIFE clásico. No usa import/export. Lee window.__PANLIFE__.
   ============================================================= */
(function () {
  "use strict";

  var data = window.__PANLIFE__ || {};
  var reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fineHover = matchMedia("(hover: hover) and (pointer: fine)").matches;

  function $(sel, scope) { return (scope || document).querySelector(sel); }
  function $$(sel, scope) { return Array.prototype.slice.call((scope || document).querySelectorAll(sel)); }
  function escHTML(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function safe(fn, name) {
    try { fn(); } catch (e) { console.warn("[" + name + "] failed:", e); }
  }

  /* ---------------------------------------------------------
     Splash
     --------------------------------------------------------- */
  function initSplash() {
    var splash = $("[data-splash]");
    if (!splash) return;
    var hidden = false;
    function hide() {
      if (hidden) return;
      hidden = true;
      splash.classList.add("is-out");
    }
    if (document.readyState === "complete") setTimeout(hide, 550);
    else window.addEventListener("load", function () { setTimeout(hide, 450); });
    setTimeout(hide, 3600); /* safety #1 (JS) — CSS animation is safety #2 */
  }

  /* ---------------------------------------------------------
     Custom cursor
     --------------------------------------------------------- */
  function initCursor() {
    if (!fineHover) return;
    var cursor = $("[data-cursor]");
    var ring = $("[data-cursor-ring]");
    var label = $("[data-cursor-label]");
    if (!cursor || !ring) return;
    var firstMove = false;

    window.addEventListener("mousemove", function (e) {
      ring.style.transform = "translate3d(" + e.clientX + "px," + e.clientY + "px,0)";
      if (!firstMove) {
        firstMove = true;
        cursor.classList.add("is-ready");
      }
    });

    var hoverables = $$("[data-cursor-text], a, button");
    hoverables.forEach(function (el) {
      if (el.dataset.cursorBound) return;
      el.dataset.cursorBound = "1";
      el.addEventListener("mouseover", function (e) {
        if (el.contains(e.relatedTarget)) return;
        var text = el.getAttribute("data-cursor-text");
        if (!text) return;
        ring.classList.add("is-active");
        if (label) label.textContent = text;
      });
      el.addEventListener("mouseout", function (e) {
        if (el.contains(e.relatedTarget)) return;
        ring.classList.remove("is-active");
      });
    });
  }

  /* ---------------------------------------------------------
     Nav — solid on scroll, burger, smooth anchors
     --------------------------------------------------------- */
  function initNav() {
    var nav = $("[data-nav]");
    var burger = $("[data-nav-burger]");
    var mobile = $("[data-nav-mobile]");

    if (nav) {
      var ticking = false;
      function onScroll() {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(function () {
          nav.classList.toggle("is-solid", window.scrollY > 30);
          ticking = false;
        });
      }
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }

    if (burger && mobile) {
      burger.addEventListener("click", function () {
        var open = mobile.classList.toggle("is-open");
        burger.classList.toggle("is-open", open);
        burger.setAttribute("aria-expanded", open ? "true" : "false");
        document.body.style.overflow = open ? "hidden" : "";
      });
      $$("a", mobile).forEach(function (a) {
        a.addEventListener("click", function () {
          mobile.classList.remove("is-open");
          burger.classList.remove("is-open");
          burger.setAttribute("aria-expanded", "false");
          document.body.style.overflow = "";
        });
      });
    }

    document.addEventListener("click", function (e) {
      var a = e.target.closest('a[href^="#"]');
      if (!a) return;
      var id = a.getAttribute("href");
      if (!id || id.length < 2) return;
      var el = document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      var navH = nav ? nav.offsetHeight : 84;
      var top = el.getBoundingClientRect().top + window.scrollY - navH + 1;
      window.scrollTo({ top: top, behavior: reduced ? "auto" : "smooth" });
    });
  }

  /* ---------------------------------------------------------
     WhatsApp links — keep in sync with manifest
     --------------------------------------------------------- */
  function buildWaUrl(message) {
    var num = (data.brand && data.brand.whatsapp) || "";
    var msg = message || (data.contact && data.contact.whatsappMessage) || "";
    return "https://wa.me/" + num + (msg ? "?text=" + encodeURIComponent(msg) : "");
  }

  function initWaLinks() {
    if (!data.brand) return;
    $$("[data-wa-link]").forEach(function (a) {
      var current = a.getAttribute("href") || "";
      var hasMsg = current.indexOf("text=") > -1;
      if (hasMsg) {
        var msgMatch = current.split("text=")[1];
        a.setAttribute("href", "https://wa.me/" + data.brand.whatsapp + "?text=" + msgMatch);
      } else {
        a.setAttribute("href", buildWaUrl(""));
      }
    });
  }

  /* ---------------------------------------------------------
     Mount: contact fields (phone / whatsapp / address / hours)
     --------------------------------------------------------- */
  function mountContactFields() {
    var b = data.brand;
    if (!b) return;
    $$("[data-field]").forEach(function (el) {
      var key = el.getAttribute("data-field");
      if (!b[key]) return;
      if (el.tagName === "A" && el.hasAttribute("data-field") && key === "instagram") {
        el.textContent = b.instagram;
        el.setAttribute("href", b.instagramUrl || el.getAttribute("href"));
      } else {
        el.textContent = b[key];
      }
    });
    var mapFrame = $("[data-map-embed]");
    if (mapFrame && b.mapEmbed) mapFrame.setAttribute("src", b.mapEmbed);
  }

  /* ---------------------------------------------------------
     Mount: products showcase
     --------------------------------------------------------- */
  function productCardHTML(p) {
    return (
      '<article class="product-card" data-product-card>' +
      '<img src="' + escHTML(p.photo) + '" alt="' + escHTML(p.name) + '" loading="lazy" decoding="async">' +
      '<span class="product-card-swatch" style="background:' + escHTML(p.color) + '"></span>' +
      '<div class="product-card-body">' +
      '<p class="product-card-cat" style="color:' + escHTML(p.accent) + '">' + escHTML(p.category) + "</p>" +
      "<h3 class=\"product-card-name\">" + escHTML(p.name) + "</h3>" +
      '<p class="product-card-sub">' + escHTML(p.subtitle) + "</p>" +
      '<p class="product-card-desc">' + escHTML(p.description) + "</p>" +
      '<div class="product-card-meta"><span><b>Presentación</b> ' + escHTML(p.presentation) + '</span><span><b>Composición</b> ' + escHTML(p.composition) + "</span></div>" +
      "</div>" +
      "</article>"
    );
  }

  function mountProducts() {
    var track = $("[data-products]");
    if (!track || track.children.length > 0 || !data.products) return;
    track.innerHTML = data.products.map(productCardHTML).join("");
    var totalEl = $("[data-showcase-total]");
    if (totalEl) totalEl.textContent = String(data.products.length).padStart(2, "0");
  }

  function mountProductsMarquee() {
    var track = $("[data-marquee-products]");
    if (!track || track.children.length > 0 || !data.products) return;
    var names = data.products.map(function (p) { return p.name; });
    var loopTwice = names.concat(names);
    track.innerHTML = loopTwice.map(function (n) {
      return '<div class="marquee-item"><span class="sep">·</span>' + escHTML(n) + "</div>";
    }).join("");
  }

  /* ---------------------------------------------------------
     Mount: producción (icons)
     --------------------------------------------------------- */
  var ICONS = {
    factory: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 21V10l5 3V10l5 3V10l5 3v8H3Z"/><path d="M3 21h18"/><path d="M7 17v2M11 17v2M15 17v2"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.5 2.5L16 9.5"/></svg>',
    truck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M2 7h11v10H2z"/><path d="M13 10h5l3 3v4h-8z"/><circle cx="6" cy="18.5" r="1.6"/><circle cx="17.5" cy="18.5" r="1.6"/></svg>',
    bread: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 12c0-4 3.5-7 8-7s8 3 8 7-3 6-8 6-8-2-8-6Z"/><path d="M9 9.5v5M12 8.5v6M15 9.5v5"/></svg>'
  };

  function mountProduction() {
    var list = $("[data-production]");
    if (!list || list.children.length > 0 || !data.production) return;
    list.innerHTML = data.production.map(function (step, i) {
      var icon = ICONS[step.icon] || ICONS.check;
      return (
        '<div class="produccion-row reveal">' +
        '<div class="produccion-icon" style="color:' + escHTML(step.accent) + '">' + icon + "</div>" +
        '<div class="produccion-body">' +
        '<p class="produccion-meta">0' + (i + 1) + " · " + escHTML(step.meta) + "</p>" +
        '<h3 class="produccion-title">' + escHTML(step.title) + "</h3>" +
        "</div>" +
        '<p class="produccion-text">' + escHTML(step.text) + "</p>" +
        "</div>"
      );
    }).join("");
  }

  /* ---------------------------------------------------------
     Mount: galería (3 rails)
     --------------------------------------------------------- */
  function mountGallery() {
    var rails = $$("[data-rail]");
    if (!rails.length || !data.gallery || !data.gallery.length) return;
    if (rails[0] && rails[0].children.length > 0) return;

    var groups = [[], [], []];
    data.gallery.forEach(function (img, i) { groups[i % 3].push(img); });

    rails.forEach(function (rail, i) {
      var group = groups[i];
      if (!group || !group.length) return;
      var loopTwice = group.concat(group);
      rail.innerHTML = loopTwice.map(function (img) {
        return '<img src="' + escHTML(img.src) + '" alt="' + escHTML(img.alt) + '" loading="lazy" decoding="async">';
      }).join("");
    });
  }

  /* ---------------------------------------------------------
     Catálogo + carrito de pedido → WhatsApp
     --------------------------------------------------------- */
  var CART_KEY = "panlife_cart_v1";

  function loadCart() {
    try {
      var raw = window.localStorage ? localStorage.getItem(CART_KEY) : null;
      var parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch (e) { return {}; }
  }

  var cartState = loadCart();

  function saveCart() {
    try { if (window.localStorage) localStorage.setItem(CART_KEY, JSON.stringify(cartState)); } catch (e) {}
  }

  function findProduct(id) {
    if (!data.products) return null;
    for (var i = 0; i < data.products.length; i++) {
      if (data.products[i].id === id) return data.products[i];
    }
    return null;
  }

  function cartEntries() {
    return Object.keys(cartState)
      .filter(function (id) { return cartState[id] > 0 && findProduct(id); })
      .map(function (id) { return { id: id, qty: cartState[id], product: findProduct(id) }; });
  }

  function cartTotalQty() {
    return cartEntries().reduce(function (sum, e) { return sum + e.qty; }, 0);
  }

  function catalogCardHTML(p) {
    return (
      '<article class="cat-card" data-cat-card data-id="' + escHTML(p.id) + '">' +
      '<div class="cat-card-img"><img src="' + escHTML(p.photo) + '" alt="' + escHTML(p.name) + '" loading="lazy" decoding="async"></div>' +
      '<div class="cat-card-body">' +
      '<p class="cat-card-cat">' + escHTML(p.category) + "</p>" +
      '<h3 class="cat-card-name">' + escHTML(p.name) + "</h3>" +
      '<p class="cat-card-sub">' + escHTML(p.subtitle) + "</p>" +
      '<p class="cat-card-desc">' + escHTML(p.description) + "</p>" +
      '<div class="cat-card-foot">' +
      '<span class="cat-card-presentation">' + escHTML(p.presentation) + "</span>" +
      '<div class="stepper" data-stepper data-id="' + escHTML(p.id) + '">' +
      '<button type="button" data-step="-1" aria-label="Quitar ' + escHTML(p.name) + '">−</button>' +
      '<span class="stepper-value" data-stepper-value>0</span>' +
      '<button type="button" data-step="1" aria-label="Agregar ' + escHTML(p.name) + '">+</button>' +
      "</div>" +
      "</div>" +
      "</div>" +
      "</article>"
    );
  }

  function mountCatalog() {
    var grid = $("[data-catalog]");
    if (!grid || grid.children.length > 0 || !data.products) return;
    grid.innerHTML = data.products.map(catalogCardHTML).join("");
  }

  function cartItemHTML(entry) {
    var p = entry.product;
    return (
      '<div class="cart-item" data-cart-item data-id="' + escHTML(p.id) + '">' +
      '<img src="' + escHTML(p.photo) + '" alt="' + escHTML(p.name) + '">' +
      "<div>" +
      '<p class="cart-item-name">' + escHTML(p.name) + "</p>" +
      '<p class="cart-item-meta">' + escHTML(p.presentation) + "</p>" +
      '<button type="button" class="cart-item-remove" data-cart-remove data-id="' + escHTML(p.id) + '">Quitar</button>' +
      "</div>" +
      '<div class="stepper" data-stepper data-id="' + escHTML(p.id) + '">' +
      '<button type="button" data-step="-1" aria-label="Quitar uno">−</button>' +
      '<span class="stepper-value" data-stepper-value>' + entry.qty + "</span>" +
      '<button type="button" data-step="1" aria-label="Agregar uno">+</button>' +
      "</div>" +
      "</div>"
    );
  }

  function updateCartUI() {
    var entries = cartEntries();
    var total = entries.reduce(function (sum, e) { return sum + e.qty; }, 0);

    $$("[data-cart-badge]").forEach(function (el) {
      el.textContent = String(total);
      el.hidden = total === 0;
    });
    $$("[data-cart-badge-mobile]").forEach(function (el) {
      el.textContent = String(total);
      el.hidden = total === 0;
    });

    $$("[data-cat-card]").forEach(function (card) {
      var id = card.getAttribute("data-id");
      card.classList.toggle("is-in-cart", !!cartState[id]);
    });

    $$('[data-stepper][data-id]').forEach(function (stepper) {
      if (stepper.closest(".cart-item")) return; /* cart items rebuilt separately */
      var id = stepper.getAttribute("data-id");
      var valueEl = $("[data-stepper-value]", stepper);
      if (valueEl) valueEl.textContent = String(cartState[id] || 0);
    });

    var itemsEl = $("[data-cart-items]");
    var emptyEl = $("[data-cart-empty]");
    var footerEl = $("[data-cart-footer]");
    var countEl = $("[data-cart-count]");

    if (itemsEl) itemsEl.innerHTML = entries.map(cartItemHTML).join("");
    if (emptyEl) emptyEl.hidden = entries.length > 0;
    if (footerEl) footerEl.hidden = entries.length === 0;
    if (countEl) countEl.textContent = String(total);
  }

  function setQty(id, qty) {
    var clamped = Math.max(0, Math.min(999, qty));
    if (clamped === 0) delete cartState[id];
    else cartState[id] = clamped;
    saveCart();
    updateCartUI();
  }

  function openCart() {
    var drawer = $("[data-cart-drawer]");
    var overlay = $("[data-cart-overlay]");
    if (!drawer) return;
    drawer.classList.add("is-open");
    if (overlay) overlay.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeCart() {
    var drawer = $("[data-cart-drawer]");
    var overlay = $("[data-cart-overlay]");
    if (!drawer) return;
    drawer.classList.remove("is-open");
    if (overlay) overlay.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function buildOrderMessage() {
    var entries = cartEntries();
    var lines = ["Hola PANLIFE, quiero hacer el siguiente pedido:", ""];
    entries.forEach(function (e, i) {
      lines.push((i + 1) + ". " + e.product.name + " — x" + e.qty + " (" + e.product.presentation + ")");
    });
    lines.push("");
    lines.push("Aguardo confirmación de disponibilidad y precio. ¡Gracias!");
    return lines.join("\n");
  }

  function initCatalogAndCart() {
    if (document.body.dataset.cartBound) return; /* idempotent */
    document.body.dataset.cartBound = "1";

    document.addEventListener("click", function (e) {
      var stepBtn = e.target.closest("[data-step]");
      if (stepBtn) {
        var stepper = stepBtn.closest("[data-stepper]");
        if (!stepper) return;
        var id = stepper.getAttribute("data-id");
        var delta = parseInt(stepBtn.getAttribute("data-step"), 10) || 0;
        setQty(id, (cartState[id] || 0) + delta);
        return;
      }

      var removeBtn = e.target.closest("[data-cart-remove]");
      if (removeBtn) {
        setQty(removeBtn.getAttribute("data-id"), 0);
        return;
      }

      if (e.target.closest("[data-cart-open]")) { openCart(); return; }
      if (e.target.closest("[data-cart-close]") || e.target.closest("[data-cart-close-link]")) { closeCart(); return; }
      if (e.target.closest("[data-cart-overlay]")) { closeCart(); return; }

      if (e.target.closest("[data-cart-clear]")) {
        cartState = {};
        saveCart();
        updateCartUI();
        return;
      }

      if (e.target.closest("[data-cart-checkout]")) {
        var entries = cartEntries();
        if (!entries.length) return;
        window.open(buildWaUrl(buildOrderMessage()), "_blank", "noopener");
        cartState = {};
        saveCart();
        updateCartUI();
        closeCart();
        return;
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeCart();
    });

    updateCartUI();
  }

  /* ---------------------------------------------------------
     Reveal on scroll (IntersectionObserver + safety net)
     --------------------------------------------------------- */
  function initReveals() {
    var els = $$(".reveal");
    if (!els.length) return;

    if (typeof IntersectionObserver === "undefined") {
      els.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.02, rootMargin: "0px 0px -2% 0px" });

    els.forEach(function (el) { io.observe(el); });

    setTimeout(function () {
      $$(".reveal:not(.is-visible)").forEach(function (el) {
        if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add("is-visible");
      });
    }, 6000);
  }

  /* ---------------------------------------------------------
     Showcase — horizontal pinned scroll (desktop only)
     --------------------------------------------------------- */
  function initShowcasePinned() {
    if (!window.gsap || !window.ScrollTrigger) return;
    if (window.innerWidth < 960) return;

    var pinEl = $("[data-showcase-pin]");
    var track = $("[data-products]");
    if (!pinEl || !track) return;

    var cards = $$(".product-card", track);
    if (!cards.length) return;

    var currentEl = $("[data-showcase-current]");

    function build() {
      var distance = track.scrollWidth - pinEl.clientWidth;
      if (distance <= 0) return;

      gsap.to(track, {
        x: function () { return -distance; },
        ease: "none",
        scrollTrigger: {
          trigger: pinEl,
          start: "top top+=84",
          end: function () { return "+=" + distance; },
          scrub: 0.6,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: function (self) {
            if (!currentEl) return;
            var idx = Math.min(cards.length - 1, Math.round(self.progress * (cards.length - 1)));
            currentEl.textContent = String(idx + 1).padStart(2, "0");
          }
        }
      });
    }

    build();
  }

  /* ---------------------------------------------------------
     Tilt (mayoristas card)
     --------------------------------------------------------- */
  function initTilt() {
    if (!fineHover) return;
    var card = $("[data-tilt]");
    if (!card) return;
    var raf = null;

    card.addEventListener("mousemove", function (e) {
      if (raf) return;
      raf = requestAnimationFrame(function () {
        var r = card.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width - 0.5;
        var py = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = "perspective(1200px) rotateX(" + (-py * 5) + "deg) rotateY(" + (px * 6) + "deg)";
        raf = null;
      });
    });
    card.addEventListener("mouseleave", function () {
      card.style.transform = "perspective(1200px) rotateX(0) rotateY(0)";
    });
  }

  /* ---------------------------------------------------------
     Contact form → WhatsApp
     --------------------------------------------------------- */
  function initContactForm() {
    var form = $("[data-contact-form]");
    if (!form) return;

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;

      var fd = new FormData(form);
      var nombre = (fd.get("nombre") || "").toString().trim();
      var telefono = (fd.get("telefono") || "").toString().trim();
      var empresa = (fd.get("empresa") || "").toString().trim();
      var mensaje = (fd.get("mensaje") || "").toString().trim();

      var lines = [
        "Hola PANLIFE, quisiera hacer una consulta:",
        "Nombre: " + nombre,
        "Teléfono: " + telefono
      ];
      if (empresa) lines.push("Empresa/Comercio: " + empresa);
      if (mensaje) lines.push("Mensaje: " + mensaje);

      window.open(buildWaUrl(lines.join("\n")), "_blank", "noopener");
    });
  }

  /* ---------------------------------------------------------
     Boot
     --------------------------------------------------------- */
  function boot() {
    safe(mountContactFields, "mountContactFields");
    safe(mountProducts, "mountProducts");
    safe(mountProductsMarquee, "mountProductsMarquee");
    safe(mountProduction, "mountProduction");
    safe(mountGallery, "mountGallery");
    safe(mountCatalog, "mountCatalog");
    safe(initWaLinks, "initWaLinks");

    safe(initSplash, "initSplash");
    safe(initCursor, "initCursor");
    safe(initNav, "initNav");
    safe(initTilt, "initTilt");
    safe(initContactForm, "initContactForm");
    safe(initCatalogAndCart, "initCatalogAndCart");
    safe(initReveals, "initReveals");

    if (window.gsap && window.ScrollTrigger) {
      try { gsap.registerPlugin(ScrollTrigger); } catch (_) {}
      safe(initShowcasePinned, "initShowcasePinned");
    }

    document.documentElement.classList.add("is-ready");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
