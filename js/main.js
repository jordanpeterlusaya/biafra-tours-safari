(function () {
  var WA = "255786978076";
  var header = document.querySelector(".site-header") || document.querySelector(".nav");
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav") || document.querySelector(".nav-links");

  function setStuck() {
    if (!header) return;
    if (document.body.classList.contains("home")) {
      header.classList.toggle("is-stuck", window.scrollY > 24);
      return;
    }
    var overlay = header.getAttribute("data-overlay") === "true";
    if (!overlay) {
      header.classList.add("is-solid");
      return;
    }
    header.classList.toggle("is-stuck", window.scrollY > 24);
  }
  if (header) {
    setStuck();
    window.addEventListener("scroll", setStuck, { passive: true });
  }

  function closeDrawer() {
    document.body.classList.remove("nav-open");
    if (toggle) {
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open menu");
    }
  }

  function openDrawer() {
    document.body.classList.add("nav-open");
    if (toggle) {
      toggle.setAttribute("aria-expanded", "true");
      toggle.setAttribute("aria-label", "Close menu");
    }
  }

  if (toggle) {
    toggle.addEventListener("click", function () {
      if (document.body.classList.contains("nav-open")) closeDrawer();
      else openDrawer();
    });
  }

  document.querySelectorAll(".site-nav a, .nav-links a").forEach(function (link) {
    link.addEventListener("click", closeDrawer);
  });

  document.querySelectorAll(".nav-item--dropdown").forEach(function (item) {
    var btn = item.querySelector(".nav-dropdown-btn");
    if (!btn) return;
    btn.addEventListener("click", function () {
      var open = item.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.addEventListener("click", function (event) {
      if (!item.contains(event.target)) {
        item.classList.remove("is-open");
        btn.setAttribute("aria-expanded", "false");
      }
    });
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeDrawer();
      document.querySelectorAll(".nav-item--dropdown.is-open").forEach(function (item) {
        item.classList.remove("is-open");
        var btn = item.querySelector(".nav-dropdown-btn");
        if (btn) btn.setAttribute("aria-expanded", "false");
      });
    }
  });

  function openWhatsApp(text) {
    window.open("https://wa.me/" + WA + "?text=" + encodeURIComponent(text), "_blank", "noopener");
  }

  document.querySelectorAll(".pkg-toggle").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var pkg = btn.closest(".pkg");
      if (!pkg) return;
      var more = pkg.querySelector(".pkg-more");
      if (!more) return;
      var open = more.hasAttribute("hidden");
      if (open) more.removeAttribute("hidden");
      else more.setAttribute("hidden", "");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      btn.textContent = open ? "View less" : "View more";
    });
  });

  function ensureBookModal() {
    var modal = document.getElementById("book-modal");
    if (modal) return modal;
    modal = document.createElement("div");
    modal.className = "book-modal";
    modal.id = "book-modal";
    modal.hidden = true;
    modal.innerHTML =
      '<div class="book-modal-backdrop" data-close-modal></div>' +
      '<div class="book-modal-panel" role="dialog" aria-modal="true" aria-labelledby="book-modal-title">' +
      '<button class="book-modal-close" type="button" data-close-modal data-i18n-aria="modal.close" aria-label="Close booking form">×</button>' +
      '<p class="kicker" data-i18n="modal.kicker">Booking form</p>' +
      '<h2 id="book-modal-title" data-i18n="modal.title">Send your request</h2>' +
      '<p class="book-modal-lead" data-i18n="modal.lead">Fill the form. On submit we open WhatsApp 0786978076 with your order ready to send.</p>' +
      '<form class="form" id="book-modal-form" novalidate>' +
      '<input type="hidden" name="interest" id="book-package-field" value="">' +
      '<label><span data-i18n="form.selectedPackage">Selected package</span><input name="package_display" id="book-package-display" readonly></label>' +
      '<div class="form-row">' +
      '<label><span data-i18n="form.fullName">Full name</span> <input name="name" required autocomplete="name"></label>' +
      '<label><span data-i18n="form.email">Email</span> <input name="email" type="email" required autocomplete="email"></label>' +
      "</div>" +
      '<div class="form-row">' +
      '<label><span data-i18n="form.phone">Phone / WhatsApp</span> <input name="phone" type="tel" required autocomplete="tel" placeholder="Your phone number"></label>' +
      '<label><span data-i18n="form.travellers">Travellers</span> <input name="travellers" inputmode="numeric" required placeholder="2"></label>' +
      "</div>" +
      '<label><span data-i18n="form.dates">Travel dates</span> <input name="dates" required placeholder="e.g. June 2027, 8 days" data-i18n-placeholder="form.ph.dates"></label>' +
      '<label><span data-i18n="form.accommodation">Accommodation</span>' +
      '<select name="accommodation" required>' +
      '<option value="" data-i18n="form.chooseLevel">Choose a level</option>' +
      '<option data-i18n="form.acc.mid">Mid-range tented camp</option>' +
      '<option data-i18n="form.acc.luxCamp">Luxury camp</option>' +
      '<option data-i18n="form.acc.luxLodge">Luxury lodge</option>' +
      '<option data-i18n="form.acc.mix">Mix of camp and lodge</option>' +
      '<option data-i18n="form.acc.advise">Advise me</option>' +
      '</select></label>' +
      '<label><span data-i18n="form.message">Message</span> <textarea name="message" rows="3" placeholder="Anything we should know…" data-i18n-placeholder="form.ph.messageShort"></textarea></label>' +
      '<button class="btn btn--forest" type="submit" data-i18n="form.submitModal" data-i18n-arrow="1">Send order to WhatsApp <span class="arrow" aria-hidden="true">→</span></button>' +
      '<p class="form-note" role="status" aria-live="polite"></p>' +
      "</form></div>";
    document.body.appendChild(modal);
    return modal;
  }

  var bookModal = ensureBookModal();
  function refreshBookModalI18n() {
    if (window.BiafraI18n && typeof window.BiafraI18n.apply === "function") {
      window.BiafraI18n.apply(window.BiafraI18n.getLang());
    }
  }
  refreshBookModalI18n();
  document.addEventListener("biafra:lang", refreshBookModalI18n);
  var bookForm = document.getElementById("book-modal-form");
  var packageField = document.getElementById("book-package-field");
  var packageDisplay = document.getElementById("book-package-display");
  var lastFocus = null;

  function openBookModal(pkgName) {
    lastFocus = document.activeElement;
    packageField.value = pkgName || "Custom Tanzania safari";
    packageDisplay.value = packageField.value;
    bookModal.hidden = false;
    document.body.classList.add("modal-open");
    var first = bookForm.querySelector("[name=name]");
    if (first) first.focus();
  }

  function closeBookModal() {
    bookModal.hidden = true;
    document.body.classList.remove("modal-open");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  document.addEventListener("click", function (event) {
    var bookBtn = event.target.closest("[data-book-package], [data-wa-book]");
    if (bookBtn) {
      event.preventDefault();
      openBookModal(
        bookBtn.getAttribute("data-book-package") ||
        bookBtn.getAttribute("data-wa-book") ||
        "Custom Tanzania safari"
      );
      return;
    }
    if (event.target.closest("[data-close-modal]")) closeBookModal();
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && !bookModal.hidden) closeBookModal();
  });

  if (bookForm) {
    bookForm.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!bookForm.checkValidity()) {
        bookForm.reportValidity();
        return;
      }
      var data = new FormData(bookForm);
      var lines = [
        "BOOKING REQUEST — Biafra Tours Safari",
        "Name: " + (data.get("name") || ""),
        "Email: " + (data.get("email") || ""),
        "Phone: " + (data.get("phone") || ""),
        "Dates: " + (data.get("dates") || ""),
        "Travellers: " + (data.get("travellers") || ""),
        "Package: " + (data.get("interest") || data.get("package_display") || ""),
        "Accommodation: " + (data.get("accommodation") || ""),
        "Message: " + (data.get("message") || "")
      ];
      var note = bookForm.querySelector(".form-note");
      var submitBtn = bookForm.querySelector("[type=submit]");
      if (note) note.textContent = (window.BiafraI18n && window.BiafraI18n.t) ? window.BiafraI18n.t("modal.openingOrder") : "Opening WhatsApp 0786978076 with your order…";
      if (submitBtn) submitBtn.classList.add("is-loading");
      openWhatsApp(lines.join("\n"));
    });
  }

  var heroVideo = document.querySelector(".hero-video");
  if (heroVideo) {
    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      heroVideo.removeAttribute("autoplay");
      heroVideo.pause();
    } else {
      // Muted + playsinline are required for immediate autoplay policies.
      heroVideo.muted = true;
      heroVideo.defaultMuted = true;
      heroVideo.setAttribute("muted", "");
      heroVideo.playsInline = true;
      heroVideo.setAttribute("playsinline", "");
      heroVideo.setAttribute("webkit-playsinline", "");
      heroVideo.preload = "auto";

      // Use the smaller mobile file on narrow viewports; keep poster until play starts.
      var preferMobile = window.matchMedia("(max-width: 767px)").matches;
      var heroSrc = preferMobile ?
        "videos/hero-mobile.mp4?v=hero-cut-20261218" :
        "videos/hero.mp4?v=hero-cut-20261218";
      if ((heroVideo.getAttribute("src") || "").indexOf(heroSrc) === -1) {
        heroVideo.src = heroSrc;
      }

      var tryPlayHero = function () {
        var playAttempt = heroVideo.play();
        if (playAttempt && playAttempt.catch) {
          playAttempt.catch(function () {
            var retry = function () { heroVideo.play().catch(function () {}); };
            heroVideo.addEventListener("canplay", retry, { once: true });
            heroVideo.addEventListener("loadeddata", retry, { once: true });
          });
        }
      };

      tryPlayHero();
      heroVideo.addEventListener("canplay", tryPlayHero, { once: true });
      heroVideo.addEventListener("loadeddata", tryPlayHero, { once: true });
      window.addEventListener("pointerdown", tryPlayHero, { once: true, passive: true });
      window.addEventListener("touchstart", tryPlayHero, { once: true, passive: true });
    }
  }

  var supportsWebp = false;
  try {
    supportsWebp = document.createElement("canvas").toDataURL("image/webp").indexOf("data:image/webp") === 0;
  } catch (err) {
    supportsWebp = false;
  }
  function preferWebp(src) {
    if (!supportsWebp || !src) return src;
    return src.replace(/\.(jpe?g|png)(\?.*)?$/i, ".webp$2");
  }

  document.querySelectorAll(".anim-heading-in").forEach(function (node) {
    node.classList.add("reveal");
  });
  if ("IntersectionObserver" in window) {
    var revealNodes = document.querySelectorAll(".reveal");
    if (revealNodes.length) {
      var revealIo = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          revealIo.unobserve(entry.target);
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
      revealNodes.forEach(function (node) { revealIo.observe(node); });
    }
  } else {
    document.querySelectorAll(".reveal").forEach(function (node) {
      node.classList.add("is-in");
    });
  }

  var form = document.querySelector("#inquiry");
  if (form) {
    var safari = new URLSearchParams(window.location.search).get("safari");
    if (safari) {
      var message = form.querySelector("[name=message]");
      var interest = form.querySelector("[name=interest]");
      if (message && !message.value) message.value = "I would like to book / ask about " + safari + ".";
      if (interest) {
        Array.prototype.forEach.call(interest.options, function (option) {
          if (option.text === safari || option.value === safari) interest.value = option.value || option.text;
        });
      }
    }
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      var data = new FormData(form);
      var lines = [
        "BOOKING REQUEST — Biafra Tours Safari",
        "Name: " + (data.get("name") || ""),
        "Email: " + (data.get("email") || ""),
        "Phone: " + (data.get("phone") || ""),
        "Dates: " + (data.get("dates") || ""),
        "Travellers: " + (data.get("travellers") || ""),
        "Package: " + (data.get("interest") || ""),
        "Accommodation: " + (data.get("accommodation") || ""),
        "Message: " + (data.get("message") || "")
      ];
      var note = form.querySelector(".form-note") || document.querySelector(".form-note");
      if (note) note.textContent = (window.BiafraI18n && window.BiafraI18n.t) ? window.BiafraI18n.t("modal.openingBooking") : "Opening WhatsApp 0786978076 with your booking request…";
      openWhatsApp(lines.join("\n"));
    });
  }

  /* Curated photo sets for each place. Incomplete parks stay lean. */
  var GALLERY_ALBUMS = {
    serengeti: {
      title: "Serengeti",
      slides: [
        { src: "images/balloon-migration.jpg", caption: "Balloon over the migration" },
        { src: "images/river-crossing.jpg", caption: "River crossing" },
        { src: "images/migration-plain.jpg", caption: "Wildebeest and zebra on the plain" },
        { src: "images/serengeti.jpg", caption: "Safari among the herds" },
        { src: "images/lions-track.jpg", caption: "Pride on the track" },
        { src: "images/cheetah.jpg", caption: "Cheetah" },
        { src: "images/serengeti-ostriches.jpg", caption: "Ostriches on the Serengeti plains" },
        { src: "images/serengeti-lion.jpg", caption: "Lion on the Serengeti" }
      ]
    },
    ngorongoro: {
      title: "Ngorongoro",
      slides: [
        { src: "images/zebras-fight.jpg", caption: "Zebras against the crater wall" },
        { src: "images/ngorongoro.jpg", caption: "The crater floor" },
        { src: "images/lions-water.jpg", caption: "Lions by the water" },
        { src: "images/rhino.jpg", caption: "Black rhino country" },
        { src: "images/buffalo.jpg", caption: "Buffalo in the crater grass" },
        { src: "images/maasai-sunset.jpg", caption: "Maasai country beside the crater" },
        { src: "images/ngorongoro-rhinos.jpg", caption: "Rhinoceroses grazing in Ngorongoro" },
        { src: "images/ngorongoro-hyena.jpg", caption: "Hyena resting by the water in Ngorongoro" }
      ]
    },
    kilimanjaro: {
      title: "Kilimanjaro",
      slides: [
        { src: "images/kili-clouds.jpg", caption: "Kilimanjaro above the clouds" },
        { src: "images/guest-kili.jpg", caption: "Guest with Kilimanjaro behind" },
        { src: "images/kili-kibo-mawenzi.jpg", caption: "Kibo and Mawenzi" },
        { src: "images/kilimanjaro.jpg", caption: "The snows of Kilimanjaro" },
        { src: "images/kili-snow-ridge.jpg", caption: "Snow and volcanic rock near the summit" },
        { src: "images/kili-campfire.jpg", caption: "Camp on the mountain" },
        { src: "images/climb.jpg", caption: "On the trail" },
        { src: "images/kili-road-flamboyant.jpg", caption: "The road toward Kilimanjaro" }
      ]
    },
    tarangire: {
      title: "Tarangire",
      slides: [
        { src: "images/tarangire-baobab-sunset.jpg", caption: "Elephants and baobab at sunset" },
        { src: "images/tarangire.jpg", caption: "Elephants in the Tarangire riverbed" },
        { src: "images/elephants-branch.jpg", caption: "Elephant herd through the trees" },
        { src: "images/elephant-side.jpg", caption: "Elephant in the grass" },
        { src: "images/elephant-egrets.jpg", caption: "Elephant and egrets" },
        { src: "images/savanna.jpg", caption: "Close elephant among baobab country" }
      ]
    },
    manyara: {
      title: "Lake Manyara",
      slides: [
        { src: "images/tree-lions-two.jpg", caption: "Two lionesses in a Manyara tree" },
        { src: "images/lioness-branch.jpg", caption: "Lioness in the canopy" },
        { src: "images/lion-cubs-tree.jpg", caption: "Lion cubs in the tree" },
        { src: "images/elephant-marsh.jpg", caption: "Elephant under the rift escarpment" },
        { src: "images/kingfisher.jpg", caption: "Kingfisher with a catch" },
        { src: "images/cranes-pair.jpg", caption: "Crowned cranes by the lake" }
      ]
    },
    arusha: {
      title: "Arusha National Park",
      slides: [
        { src: "images/arusha-walk.jpg", caption: "Walking with a ranger near giraffe" }
      ]
    },
    ruaha: {
      title: "Ruaha",
      slides: [
        { src: "images/ruaha-walking.jpg", caption: "Walking safari along a dry riverbed" },
        { src: "images/ruaha-hippos.jpg", caption: "Hippos on the Great Ruaha River" },
        { src: "images/ruaha-lion.jpg", caption: "Male lion in the Ruaha bush" },
        { src: "images/ruaha-kudu.jpg", caption: "Greater kudu among thornbush" },
        { src: "images/ruaha-sundowner.jpg", caption: "Sundowner with buffalo and baobab" },
        { src: "images/ruaha.jpg", caption: "The Great Ruaha River" }
      ]
    },
    nyerere: {
      title: "Nyerere",
      slides: [
        { src: "images/nyerere-boat-safari.jpg", caption: "Boat safari on the Rufiji — elephants, hippo and crocodile" },
        { src: "images/nyerere-wild-dogs.jpg", caption: "African wild dogs" },
        { src: "images/nyerere-sundowner.jpg", caption: "Evening game drive under a wide sky" },
        { src: "images/nyerere-elephant-palm.jpg", caption: "Elephant beside a Borassus palm at sunset" },
        { src: "images/nyerere-lioness.jpg", caption: "Lioness resting in a tree" },
        { src: "images/nyerere.jpg", caption: "Evening light on the Rufiji water" }
      ]
    },
    kitulo: {
      title: "Kitulo",
      slides: [
        { src: "images/kitulo-pink-meadow.jpg", caption: "Pink wildflower meadow — Bustani ya Mungu" },
        { src: "images/kitulo-red-flowers.jpg", caption: "Red wildflowers across the highland grass" },
        { src: "images/kitulo-flowers.jpg", caption: "Wildflowers on the Kitulo plateau" },
        { src: "images/kitulo-plateau.jpg", caption: "Rolling montane grassland" },
        { src: "images/kitulo-bee-eaters.jpg", caption: "Bee-eaters in the highlands" },
        { src: "images/kitulo-cabins.jpg", caption: "Park cabins on the Kitulo hills" }
      ]
    },
    zanzibar: {
      title: "Zanzibar",
      slides: [
        { src: "images/palm-shore.jpg", caption: "Palm shore" },
        { src: "images/beach-dhows.jpg", caption: "Dhows on the sandbar" },
        { src: "images/jetty-water.jpg", caption: "Turquoise water" },
        { src: "images/dinner-rocks.jpg", caption: "Dinner above the rocks" },
        { src: "images/stone-town.jpg", caption: "Stone Town waterfront" },
        { src: "images/zanzibar-map.jpg?v=biafra-map-logo-20261217", caption: "Tourist map of Zanzibar and Pemba" },
        { src: "images/zanzibar-dhow.jpg", caption: "Dhow trip off the coast of Zanzibar" }
      ]
    }
  };

  function ensureSlideModal() {
    var modal = document.getElementById("slide-modal");
    if (modal) return modal;
    modal = document.createElement("div");
    modal.className = "slide-modal";
    modal.id = "slide-modal";
    modal.hidden = true;
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-labelledby", "slide-modal-title");
    modal.innerHTML =
      '<div class="slide-modal__top">' +
      '<div><h2 id="slide-modal-title">Gallery</h2><p class="slide-modal__count" id="slide-modal-count"></p></div>' +
      '<button class="slide-modal__close" type="button" data-close-slide aria-label="Close slideshow">×</button>' +
      "</div>" +
      '<div class="slide-modal__stage">' +
      '<img id="slide-modal-image" src="" alt="">' +
      '<div class="slide-modal__nav">' +
      '<button type="button" data-slide-prev aria-label="Previous photo">‹</button>' +
      '<button type="button" data-slide-next aria-label="Next photo">›</button>' +
      "</div></div>" +
      '<div class="slide-modal__foot">' +
      '<p class="slide-modal__caption" id="slide-modal-caption"></p>' +
      '<div class="slide-modal__thumbs" id="slide-modal-thumbs"></div>' +
      "</div>";
    document.body.appendChild(modal);
    return modal;
  }

  var slideModal = ensureSlideModal();
  var slideImage = document.getElementById("slide-modal-image");
  var slideCaption = document.getElementById("slide-modal-caption");
  var slideTitle = document.getElementById("slide-modal-title");
  var slideCount = document.getElementById("slide-modal-count");
  var slideThumbs = document.getElementById("slide-modal-thumbs");
  var slideState = { key: null, index: 0 };

  function buildThumbs(album) {
    slideThumbs.innerHTML = "";
    album.slides.forEach(function (slide, index) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.setAttribute("data-slide-goto", String(index));
      btn.setAttribute("aria-label", "Show photo " + (index + 1));
      var img = document.createElement("img");
      img.src = preferWebp(slide.src);
      img.alt = "";
      img.loading = "lazy";
      img.decoding = "async";
      btn.appendChild(img);
      slideThumbs.appendChild(btn);
    });
  }

  function renderSlide() {
    var album = GALLERY_ALBUMS[slideState.key];
    if (!album) return;
    var slide = album.slides[slideState.index];
    if (!slide) return;
    slideTitle.textContent = album.title;
    slideCount.textContent = (slideState.index + 1) + " / " + album.slides.length;
    slideImage.src = preferWebp(slide.src);
    slideImage.alt = slide.caption || album.title;
    slideImage.decoding = "async";
    slideCaption.textContent = slide.caption || "";
    Array.prototype.forEach.call(slideThumbs.children, function (btn, index) {
      btn.classList.toggle("is-active", index === slideState.index);
    });
    var active = slideThumbs.children[slideState.index];
    if (active && active.scrollIntoView) {
      active.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
    }
  }

  function openSlideshow(key) {
    if (!GALLERY_ALBUMS[key]) return;
    slideState.key = key;
    slideState.index = 0;
    buildThumbs(GALLERY_ALBUMS[key]);
    renderSlide();
    slideModal.hidden = false;
    document.body.classList.add("modal-open");
  }

  function closeSlideshow() {
    slideModal.hidden = true;
    document.body.classList.remove("modal-open");
    slideImage.removeAttribute("src");
    slideThumbs.innerHTML = "";
  }

  function stepSlide(delta) {
    var album = GALLERY_ALBUMS[slideState.key];
    if (!album) return;
    var len = album.slides.length;
    slideState.index = (slideState.index + delta + len) % len;
    renderSlide();
  }

  document.addEventListener("click", function (event) {
    var albumBtn = event.target.closest("[data-album]");
    if (albumBtn) {
      event.preventDefault();
      openSlideshow(albumBtn.getAttribute("data-album"));
      return;
    }
    if (event.target.closest("[data-close-slide]")) {
      closeSlideshow();
      return;
    }
    if (event.target.closest("[data-slide-prev]")) {
      stepSlide(-1);
      return;
    }
    if (event.target.closest("[data-slide-next]")) {
      stepSlide(1);
      return;
    }
    var goto = event.target.closest("[data-slide-goto]");
    if (goto) {
      slideState.index = parseInt(goto.getAttribute("data-slide-goto"), 10) || 0;
      renderSlide();
    }
  });

  document.addEventListener("keydown", function (event) {
    if (slideModal.hidden) return;
    if (event.key === "Escape") closeSlideshow();
    if (event.key === "ArrowLeft") stepSlide(-1);
    if (event.key === "ArrowRight") stepSlide(1);
  });

  var mapEl = document.getElementById("tanzania-map");
  if (mapEl && typeof L !== "undefined") {
    var places = [
      { id: "serengeti", name: "Serengeti", lat: -2.333, lng: 34.833, note: "Maasai: endless plains" },
      { id: "ngorongoro", name: "Ngorongoro", lat: -3.2, lng: 35.5, note: "Crater floor" },
      { id: "kilimanjaro", name: "Kilimanjaro", lat: -3.067, lng: 37.355, note: "5,895 m" },
      { id: "tarangire", name: "Tarangire", lat: -3.833, lng: 36.0, note: "Baobabs · elephant" },
      { id: "manyara", name: "Manyara", lat: -3.583, lng: 35.833, note: "Rift lake" },
      { id: "arusha", name: "Arusha NP", lat: -3.25, lng: 36.85, note: "Walks · Momella · giraffe" },
      { id: "meru", name: "Mount Meru", lat: -3.25, lng: 36.75, note: "4,566 m · Arusha NP" },
      { id: "ruaha", name: "Ruaha", lat: -7.5, lng: 35.0, note: "Great Ruaha River" },
      { id: "nyerere", name: "Nyerere", lat: -8.0, lng: 37.5, note: "Rufiji channels" },
      { id: "kitulo", name: "Kitulo", lat: -9.08, lng: 33.92, note: "Highland flowers · walks" },
      { id: "zanzibar", name: "Zanzibar", lat: -6.165, lng: 39.199, note: "Island · beaches", sea: true }
    ];
    var map = L.map(mapEl, {
      scrollWheelZoom: false,
      zoomControl: true,
      attributionControl: true
    }).setView([-6.2, 35.5], 6);

    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 14,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(map);

    var markers = {};
    places.forEach(function (place, index) {
      var icon = L.divIcon({
        className: "map-pin" + (place.sea ? " map-pin--sea" : ""),
        html: '<span class="map-pin__pulse"></span><img class="map-pin__mark" src="images/brand/biafra-tours-safari.png" alt="Biafra Tours Safari" width="36" height="36">',
        iconSize: [36, 36],
        iconAnchor: [18, 18]
      });
      var marker = L.marker([place.lat, place.lng], { icon: icon, riseOnHover: true })
        .addTo(map)
        .bindPopup(
          '<strong>' + place.name + '</strong><br>' + place.note +
          '<br><a href="#' + place.id + '">Read about this place</a>'
        );
      marker.on("click", function () {
        document.querySelectorAll("[data-map-go]").forEach(function (btn) {
          btn.classList.toggle("is-active", btn.getAttribute("data-map-go") === place.id);
        });
      });
      markers[place.id] = marker;
      window.setTimeout(function () {
        var el = marker.getElement();
        if (el) el.classList.add("is-live");
      }, 180 + index * 120);
    });

    function goToPlace(id) {
      var place = places.find(function (item) { return item.id === id; });
      var marker = markers[id];
      if (!place || !marker) return;
      map.flyTo([place.lat, place.lng], id === "zanzibar" ? 9 : 8, { duration: 1.35 });
      marker.openPopup();
      document.querySelectorAll("[data-map-go]").forEach(function (btn) {
        btn.classList.toggle("is-active", btn.getAttribute("data-map-go") === id);
      });
    }

    document.querySelectorAll("[data-map-go]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        goToPlace(btn.getAttribute("data-map-go"));
      });
    });

    window.setTimeout(function () { map.invalidateSize(); }, 250);
  }
  if (!document.querySelector(".wa-float")) {
    var ASSIST_KEY = "oos-wa-assist-seen";
    var assistSeen = false;
    try { assistSeen = window.localStorage.getItem(ASSIST_KEY) === "1"; } catch (e) {}

    var wrap = document.createElement("div");
    wrap.className = "wa-assist";
    var hint = document.createElement("div");
    hint.className = "wa-assist__label";
    hint.id = "wa-assist-label";
    hint.setAttribute("role", "status");
    hint.hidden = true;
    hint.setAttribute("aria-hidden", "true");
    hint.innerHTML =
      '<span class="wa-assist__dot" aria-hidden="true"></span>' +
      '<span class="wa-assist__copy">' +
      '<span class="wa-assist__kicker">Tour desk</span>' +
      '<span class="wa-assist__text">Chat with tour assistant</span>' +
      "</span>";
    var fab = document.createElement("a");
    fab.className = "wa-float";
    fab.href = "https://wa.me/" + WA + "?text=" + encodeURIComponent("Habari — I’d like to plan a Tanzania safari with Biafra Tours Safari.");
    fab.target = "_blank";
    fab.rel = "noopener noreferrer";
    function setFabI18n() {
      var label = (window.BiafraI18n && window.BiafraI18n.t) ? window.BiafraI18n.t("fab.aria") : "Chat with tour assistant on WhatsApp 0786978076";
      fab.setAttribute("aria-label", label);
      fab.title = label;
    }
    setFabI18n();
    document.addEventListener("biafra:lang", setFabI18n);
    fab.innerHTML = '<svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path fill="currentColor" d="M17.47 14.38c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.48-1.76-1.66-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.06 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35zM12.05 21.8h-.01a9.8 9.8 0 0 1-4.99-1.37l-.36-.21-3.71.97 1-3.62-.24-.37a9.76 9.76 0 0 1-1.5-5.22 9.8 9.8 0 0 1 9.8-9.79c2.62 0 5.08 1.02 6.93 2.87a9.72 9.72 0 0 1 2.87 6.93 9.8 9.8 0 0 1-9.79 9.81zm8.3-17.1A11.6 11.6 0 0 0 12.04 1C5.91 1 .95 5.95.95 12.08c0 1.96.51 3.88 1.49 5.57L.05 23l5.53-1.45a11.6 11.6 0 0 0 5.47 1.39h.01c6.13 0 11.09-4.95 11.09-11.09 0-2.96-1.15-5.74-3.25-7.83z"/></svg><span class="wa-float__label">WhatsApp</span>';
    wrap.appendChild(hint);
    wrap.appendChild(fab);
    document.body.appendChild(wrap);

    function markAssistSeen() {
      try { window.localStorage.setItem(ASSIST_KEY, "1"); } catch (e) {}
    }

    function hideAssistLabel() {
      wrap.classList.remove("is-assist-visible");
      window.setTimeout(function () {
        hint.hidden = true;
        hint.setAttribute("aria-hidden", "true");
        fab.removeAttribute("aria-describedby");
      }, 320);
    }

    function showAssistLabelOnce() {
      if (assistSeen) return;
      if (window.scrollY < 120) return;
      assistSeen = true;
      markAssistSeen();
      window.removeEventListener("scroll", onAssistScroll);
      hint.hidden = false;
      hint.setAttribute("aria-hidden", "false");
      fab.setAttribute("aria-describedby", "wa-assist-label");
      requestAnimationFrame(function () {
        wrap.classList.add("is-assist-visible");
      });
      window.setTimeout(hideAssistLabel, 6500);
    }

    function onAssistScroll() {
      showAssistLabelOnce();
    }

    if (!assistSeen) {
      window.addEventListener("scroll", onAssistScroll, { passive: true });
    }
  }


  /* ——— Photo lightbox (robust container clicks + clear zoom/fade) ——— */
  function ensurePhotoLightbox() {
    var box = document.getElementById("photo-lightbox");
    if (box) return box;
    box = document.createElement("div");
    box.id = "photo-lightbox";
    box.className = "photo-lightbox";
    box.setAttribute("hidden", "");
    box.setAttribute("aria-hidden", "true");
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.setAttribute("aria-label", "Photo viewer");
    box.innerHTML =
      '<button class="photo-lightbox__backdrop" type="button" data-lightbox-close tabindex="-1" aria-label="Close photo"></button>' +
      '<div class="photo-lightbox__panel" role="document">' +
      '<button class="photo-lightbox__close" type="button" data-lightbox-close aria-label="Close photo">×</button>' +
      '<button class="photo-lightbox__nav photo-lightbox__nav--prev" type="button" data-lightbox-prev aria-label="Previous photo">‹</button>' +
      '<figure class="photo-lightbox__figure">' +
      '<img class="photo-lightbox__img" id="photo-lightbox-img" alt="">' +
      '<figcaption class="photo-lightbox__caption" id="photo-lightbox-caption"></figcaption>' +
      "</figure>" +
      '<button class="photo-lightbox__nav photo-lightbox__nav--next" type="button" data-lightbox-next aria-label="Next photo">›</button>' +
      "</div>";
    document.body.appendChild(box);
    return box;
  }

  var photoLightbox = ensurePhotoLightbox();
  var photoLightboxImg = document.getElementById("photo-lightbox-img");
  var photoLightboxCaption = document.getElementById("photo-lightbox-caption");
  var lightboxItems = [];
  var lightboxIndex = 0;
  var lightboxLastFocus = null;
  var lightboxClosing = false;

  var LIGHTBOX_HOST =
    ".mosaic__tile, .mosaic__feature, .pkg-media, .tour-media, .kibongo-frame, .dest-block .media, .dest-block > img, .tour-gallery .media, .tour-gallery--kibongo .kibongo-frame, .editorial-strip__shot, .cutout, .feature-band__visual, .culture-band__media, .why-media, .page-hero > img, .media:not(.map-frame)";

  function lightboxExclude(node) {
    if (!node) return true;
    if (node.closest("a.brand, .brand, .map-pin, .wa-float, .social-links, .footer-trust, .trust-badge, .site-nav, .nav-list, .photo-lightbox, .slide-modal, .book-modal, .brand-logo, [data-album]")) return true;
    return false;
  }

  function imgFromHost(host) {
    if (!host) return null;
    if (host.tagName === "IMG") return host;
    return host.querySelector("img");
  }

  function collectLightboxItems() {
    var seen = [];
    var out = [];
    document.querySelectorAll(LIGHTBOX_HOST).forEach(function (host) {
      if (lightboxExclude(host)) return;
      var img = imgFromHost(host);
      if (!img || lightboxExclude(img)) return;
      var src = img.currentSrc || img.src;
      if (!src || /logo|favicon|apple-touch|emblem/i.test(src)) return;
      if (seen.indexOf(src) !== -1) return;
      seen.push(src);
      out.push(img);
    });
    return out;
  }

  function captionFor(img) {
    if (!img) return "";
    var host = img.closest(LIGHTBOX_HOST) || img.parentElement;
    if (host) {
      var figcap = host.querySelector("figcaption");
      if (figcap && figcap.textContent.trim()) return figcap.textContent.trim();
      var h = host.querySelector("h3");
      if (h && h.textContent.trim()) return h.textContent.trim();
    }
    return (img.getAttribute("alt") || "").trim();
  }

  function renderLightbox() {
    var img = lightboxItems[lightboxIndex];
    if (!img) return;
    var src = img.currentSrc || img.src;
    photoLightboxImg.classList.remove("is-in");
    photoLightboxImg.src = src;
    photoLightboxImg.alt = img.alt || captionFor(img) || "Photo";
    photoLightboxCaption.textContent = captionFor(img);
    photoLightbox.classList.toggle("has-nav", lightboxItems.length > 1);
    requestAnimationFrame(function () {
      photoLightboxImg.classList.add("is-in");
    });
  }

  function openPhotoLightbox(img) {
    if (!img) return;
    if (lightboxClosing) {
      lightboxClosing = false;
      photoLightbox.classList.remove("is-closing");
    }
    lightboxItems = collectLightboxItems();
    lightboxIndex = lightboxItems.indexOf(img);
    if (lightboxIndex < 0) {
      lightboxItems = [img].concat(lightboxItems.filter(function (item) { return item !== img; }));
      lightboxIndex = 0;
    }
    lightboxLastFocus = document.activeElement;
    photoLightbox.removeAttribute("hidden");
    photoLightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    renderLightbox();
    requestAnimationFrame(function () {
      photoLightbox.classList.add("is-open");
    });
    var closeBtn = photoLightbox.querySelector(".photo-lightbox__close");
    if (closeBtn) closeBtn.focus({ preventScroll: true });
  }

  function closePhotoLightbox() {
    if (photoLightbox.hasAttribute("hidden") || lightboxClosing) return;
    lightboxClosing = true;
    photoLightbox.classList.remove("is-open");
    photoLightbox.classList.add("is-closing");
    photoLightbox.setAttribute("aria-hidden", "true");
    window.setTimeout(function () {
      photoLightbox.classList.remove("is-closing");
      photoLightbox.setAttribute("hidden", "");
      photoLightboxImg.classList.remove("is-in");
      photoLightboxImg.removeAttribute("src");
      photoLightboxCaption.textContent = "";
      document.body.classList.remove("modal-open");
      lightboxClosing = false;
      if (lightboxLastFocus && lightboxLastFocus.focus) {
        try { lightboxLastFocus.focus({ preventScroll: true }); } catch (e) {}
      }
    }, 320);
  }

  function stepLightbox(delta) {
    if (lightboxItems.length < 2) return;
    lightboxIndex = (lightboxIndex + delta + lightboxItems.length) % lightboxItems.length;
    renderLightbox();
  }

  function markLightboxable() {
    document.querySelectorAll(LIGHTBOX_HOST).forEach(function (host) {
      if (lightboxExclude(host)) return;
      var img = imgFromHost(host);
      if (!img || lightboxExclude(img)) return;
      host.classList.add("is-lightbox-host");
      img.classList.add("is-lightboxable");
      if (!host.hasAttribute("tabindex") && host.tagName !== "A") {
        host.setAttribute("tabindex", "0");
      }
      if (!host.getAttribute("aria-label")) {
        var cap = captionFor(img);
        host.setAttribute("aria-label", cap ? "View photo: " + cap : "View photo");
      }
    });
  }
  markLightboxable();

  photoLightbox.addEventListener("click", function (event) {
    if (event.target.closest("[data-lightbox-prev]")) {
      event.preventDefault();
      stepLightbox(-1);
      return;
    }
    if (event.target.closest("[data-lightbox-next]")) {
      event.preventDefault();
      stepLightbox(1);
      return;
    }
    if (event.target.closest("[data-lightbox-close]")) {
      event.preventDefault();
      closePhotoLightbox();
      return;
    }
    // Click outside the photo/caption closes
    if (!event.target.closest(".photo-lightbox__figure, .photo-lightbox__nav")) {
      event.preventDefault();
      closePhotoLightbox();
    }
  });

  document.addEventListener("click", function (event) {
    if (event.target.closest(".photo-lightbox, [data-album], .slide-modal, .book-modal")) return;
    // Keep package/tour action links working
    if (event.target.closest("a, button, .pkg-toggle, .pkg-actions, .tour-actions, .mosaic__btn")) return;

    var host = event.target.closest(".is-lightbox-host, " + LIGHTBOX_HOST);
    if (!host || lightboxExclude(host)) return;
    var img = imgFromHost(host);
    if (!img) return;
    event.preventDefault();
    openPhotoLightbox(img);
  });

  document.addEventListener("keydown", function (event) {
    var host = event.target.closest && event.target.closest(".is-lightbox-host");
    if (host && (event.key === "Enter" || event.key === " ")) {
      var img = imgFromHost(host);
      if (img) {
        event.preventDefault();
        openPhotoLightbox(img);
        return;
      }
    }
    if (photoLightbox.hasAttribute("hidden")) return;
    if (event.key === "Escape") {
      event.preventDefault();
      closePhotoLightbox();
    } else if (event.key === "ArrowLeft") {
      stepLightbox(-1);
    } else if (event.key === "ArrowRight") {
      stepLightbox(1);
    }
  });

  function startRotators() {
    function cycle(items, delay) {
      if (!items || items.length < 2) return;
      var i = 0;
      window.setInterval(function () {
        items[i].classList.remove("is-active");
        i = (i + 1) % items.length;
        items[i].classList.add("is-active");
      }, delay);
    }
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    cycle(document.querySelectorAll(".rotate-script__item"), 3000);
    cycle(document.querySelectorAll(".rotate-lead__item"), 3000);
    cycle(document.querySelectorAll(".rotate-heading__item"), 3000);
  }
  startRotators();

})();
