(function () {
  "use strict";

  // Reveal animations (on load + on scroll)
  var revealEls = document.querySelectorAll(".reveal");
  var immediateEls = [];
  var scrollEls = [];

  revealEls.forEach(function (el) {
    if (el.classList.contains("reveal--immediate")) {
      immediateEls.push(el);
    } else {
      scrollEls.push(el);
    }
  });

  if ("IntersectionObserver" in window) {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
    );

    scrollEls.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    scrollEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  setTimeout(function () {
    immediateEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }, 50);

  // Mobile menu toggle
  var burgerBtn = document.getElementById("burgerBtn");
  var mobileMenu = document.getElementById("mobileMenu");

  function closeMenu() {
    mobileMenu.hidden = true;
    burgerBtn.classList.remove("is-open");
    burgerBtn.setAttribute("aria-expanded", "false");
    burgerBtn.setAttribute("aria-label", "Открыть меню");
    document.body.style.overflow = "";
  }

  function openMenu() {
    mobileMenu.hidden = false;
    burgerBtn.classList.add("is-open");
    burgerBtn.setAttribute("aria-expanded", "true");
    burgerBtn.setAttribute("aria-label", "Закрыть меню");
    document.body.style.overflow = "hidden";
  }

  burgerBtn.addEventListener("click", function () {
    if (mobileMenu.hidden) {
      openMenu();
    } else {
      closeMenu();
    }
  });

  mobileMenu.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", closeMenu);
  });

  // Testimonials carousel
  var REVIEWS = [
    {
      quote:
        "Спасибо за помощь с заказом, доставка быстрая, цена ниже чем в магазинах",
      name: "Полина",
      detail: "Оренбург",
    },
    {
      quote:
        "Футболка очень классная, цена ниже чем в стоке, все понравилось, спасибо большое",
      name: "Лиза",
      detail: "Санкт-Петербург",
    },
    {
      quote: "Спасибо, цена ниже чем у других байеров, буду заказывать еще",
      name: "Артем",
      detail: "Оренбург",
    },
    {
      quote:
        "Все супер! Пришло за 2 недели, цена ниже чем у других байеров",
      name: "liibrq",
      detail: "Оренбург",
    },
    {
      quote: "Спасибо @newts11, сделали все отлично, приятные в общении",
      name: "Илья",
      detail: "Оренбург",
    },
    {
      quote: "Заказываю не первый раз, все в обещанные сроки",
      name: "Полина",
      detail: "Оренбург",
    },
    {
      quote: "Заказывала сумку, все пришло, большое спасибо",
      name: "Соня",
      detail: "Оренбург",
    },
    {
      quote: "Все топ, буду заказывать еще",
      name: "21g",
      detail: "Оренбург",
    },
    {
      quote:
        "А я основатель, и еще больше отзывов можете посмотреть здесь",
      name: "Иван",
      detail: "Россия",
      link: { word: "здесь", url: "https://t.me/newtsreview" },
    },
  ];

  var reviewIndex = 0;
  var indexEl = document.getElementById("reviewIndex");
  var quoteEl = document.getElementById("reviewQuote");
  var nameEl = document.getElementById("reviewName");
  var detailEl = document.getElementById("reviewDetail");

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function renderReview() {
    var review = REVIEWS[reviewIndex];
    indexEl.textContent = String(reviewIndex + 1).padStart(2, "0");

    var quoteHtml = escapeHtml(review.quote);
    if (review.link) {
      var linkHtml =
        '<a href="' +
        review.link.url +
        '" target="_blank" rel="noopener noreferrer" class="reviews__link">' +
        escapeHtml(review.link.word) +
        "</a>";
      quoteHtml = quoteHtml.replace(escapeHtml(review.link.word), linkHtml);
    }
    quoteEl.innerHTML = "“" + quoteHtml + "”";

    nameEl.textContent = review.name;
    detailEl.textContent = review.detail;
  }

  document.getElementById("reviewPrev").addEventListener("click", function () {
    reviewIndex = (reviewIndex - 1 + REVIEWS.length) % REVIEWS.length;
    renderReview();
  });

  document.getElementById("reviewNext").addEventListener("click", function () {
    reviewIndex = (reviewIndex + 1) % REVIEWS.length;
    renderReview();
  });

  // Product gallery
  var PRODUCTS = [
    { name: "VLONE LOGO", image: "assets/gallery/VLONELOGO.png", oldPrice: 7990, newPrice: 5012 },
    { name: "YEEZY SS26", image: "assets/gallery/YEEZYSS26.png", oldPrice: 12990, newPrice: 7625 },
    { name: "YEEZY GAP", image: "assets/gallery/YEEZYGAP.png", oldPrice: 10500, newPrice: 7012 },
    { name: "Converse 001", image: "assets/gallery/CONVERSE001.png", oldPrice: 16990, newPrice: 12350 },
    { name: "Vans Knu", image: "assets/gallery/VANSKNU.png", oldPrice: 6990, newPrice: 5637 },
    { name: "PUMA", image: "assets/gallery/PUMA.png", oldPrice: 13490, newPrice: 6175 },
    { name: "SPRAYGROUND", image: "assets/gallery/SPRAYGROUND.png", oldPrice: 17690, newPrice: 13500 },
    { name: "Jin Shi Dun", image: "assets/gallery/JinShiDun.png", oldPrice: 19850, newPrice: 14990 },
    { name: "AE", image: "assets/gallery/AE.png", oldPrice: 14990, newPrice: 5025 },
  ];

  var galleryTrack = document.getElementById("galleryTrack");
  var galleryName = document.getElementById("galleryName");
  var galleryPrice = document.getElementById("galleryPrice");
  var galleryActiveIndex = 4;
  var galleryItemEls = [];

  var GALLERY_SCALES = { 0: 1, 1: 0.78, 2: 0.58 };
  var GALLERY_OPACITIES = { 0: 1, 1: 1, 2: 0.85 };

  function formatPrice(value) {
    return value.toLocaleString("ru-RU") + "₽";
  }

  function circularOffset(index, activeIndex, total) {
    var diff = index - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    while (diff > total / 2) diff -= total;
    while (diff < -total / 2) diff += total;
    return diff;
  }

  function buildGallery() {
    PRODUCTS.forEach(function (product, i) {
      var item = document.createElement("div");
      item.className = "gallery__item";
      var img = document.createElement("img");
      img.src = product.image;
      img.alt = product.name;
      item.appendChild(img);
      galleryTrack.appendChild(item);
      galleryItemEls.push(item);
    });
    renderGallery();
  }

  function renderGallery() {
    var total = PRODUCTS.length;

    galleryItemEls.forEach(function (item, i) {
      var offset = circularOffset(i, galleryActiveIndex, total);
      var absOffset = Math.abs(offset);

      if (absOffset > 2) {
        var edgeOffset = offset > 0 ? 3 : -3;
        item.style.transform =
          "translate(-50%, -50%) translateX(calc(var(--gallery-spacing) * " +
          edgeOffset +
          ")) scale(0.4)";
        item.style.opacity = "0";
        item.style.zIndex = "0";
        item.style.pointerEvents = "none";
        return;
      }

      var scale = GALLERY_SCALES[absOffset];
      var opacity = GALLERY_OPACITIES[absOffset];
      item.style.transform =
        "translate(-50%, -50%) translateX(calc(var(--gallery-spacing) * " +
        offset +
        ")) scale(" +
        scale +
        ")";
      item.style.opacity = String(opacity);
      item.style.zIndex = String(10 - absOffset);
      item.style.pointerEvents = absOffset === 0 ? "auto" : "none";
    });

    var activeProduct = PRODUCTS[galleryActiveIndex];
    galleryName.textContent = activeProduct.name;
    galleryPrice.innerHTML =
      '<span class="gallery__price-old">от ' +
      formatPrice(activeProduct.oldPrice) +
      "</span>" +
      formatPrice(activeProduct.newPrice);
  }

  document.getElementById("galleryPrev").addEventListener("click", function () {
    galleryActiveIndex =
      (galleryActiveIndex - 1 + PRODUCTS.length) % PRODUCTS.length;
    renderGallery();
  });

  document.getElementById("galleryNext").addEventListener("click", function () {
    galleryActiveIndex = (galleryActiveIndex + 1) % PRODUCTS.length;
    renderGallery();
  });

  buildGallery();

  // Footer year
  document.getElementById("year").textContent = new Date().getFullYear();
})();
