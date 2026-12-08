
document.addEventListener("DOMContentLoaded", () => {
  "use strict";

  /* =====================================================
     1. ELEMENTOS PRINCIPALES
     ===================================================== */

  const preloader = document.getElementById("preloader");
  const header = document.getElementById("header");
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");


  /* =====================================================
     2. PANTALLA DE CARGA
     ===================================================== */

  function hidePreloader() {
    if (preloader) {
      preloader.classList.add("hide");
    }
  }

  window.addEventListener("load", hidePreloader);

  // Respaldo para conexiones lentas.
  setTimeout(hidePreloader, 3000);


  /* =====================================================
     3. AÑO AUTOMÁTICO
     ===================================================== */

  const yearElement = document.getElementById("current-year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }


  /* =====================================================
     4. MENÚ RESPONSIVE
     ===================================================== */

  function closeMenu() {
    if (!menuToggle || !navLinks) return;

    menuToggle.classList.remove("active");
    navLinks.classList.remove("open");

    menuToggle.setAttribute("aria-expanded", "false");

    document.body.classList.remove("menu-open");
  }

  if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");

      menuToggle.classList.toggle("active", isOpen);

      menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
      );

      document.body.classList.toggle("menu-open", isOpen);
    });

    navLinks.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", event => {
      const insideMenu =
        navLinks.contains(event.target) ||
        menuToggle.contains(event.target);

      if (!insideMenu) {
        closeMenu();
      }
    });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        closeMenu();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 760) {
        closeMenu();
      }
    });
  }


  /* =====================================================
     5. EFECTO DEL ENCABEZADO AL DESPLAZARSE
     ===================================================== */

  function updateHeader() {
    if (!header) return;

    header.classList.toggle(
      "scrolled",
      window.scrollY > 35
    );
  }

  window.addEventListener("scroll", updateHeader, {
    passive: true
  });

  updateHeader();


  /* =====================================================
     6. LUCES NAVIDEÑAS LATERALES
     ===================================================== */

  function createSideLights(containerId, amount = 22) {
    const container = document.getElementById(containerId);

    if (!container) return;

    // Evita duplicar luces.
    container.querySelectorAll(".bulb").forEach(bulb => {
      bulb.remove();
    });

    for (let i = 0; i < amount; i++) {
      const bulb = document.createElement("span");

      bulb.className = "bulb";

      const position = (i / (amount - 1)) * 100;
      const delay = (Math.random() * 1.8).toFixed(2);

      bulb.style.top = `${position}%`;
      bulb.style.animationDelay = `${delay}s`;

      container.appendChild(bulb);
    }
  }

  createSideLights("lights-left", 24);
  createSideLights("lights-right", 24);


  /* =====================================================
     7. NIEVE NAVIDEÑA MÁS ABUNDANTE
     ===================================================== */

  const snowContainer = document.getElementById("snow-container");

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const isSmallScreen = window.innerWidth <= 600;

  if (snowContainer && !prefersReducedMotion) {

    // Más copos para crear una nevada visible.
    const snowAmount = isSmallScreen ? 55 : 115;

    const snowSymbols = [
      "❄",
      "❅",
      "❆",
      "•",
      "✧"
    ];

    for (let i = 0; i < snowAmount; i++) {

      const snowflake = document.createElement("span");

      snowflake.className = "snowflake";

      snowflake.textContent =
        snowSymbols[
          Math.floor(Math.random() * snowSymbols.length)
        ];

      const size = Math.random() * 11 + 5;
      const duration = Math.random() * 11 + 9;
      const delay = Math.random() * -22;
      const horizontalPosition = Math.random() * 100;
      const opacity = Math.random() * .5 + .35;

      snowflake.style.left = `${horizontalPosition}%`;
      snowflake.style.fontSize = `${size}px`;
      snowflake.style.animationDuration = `${duration}s`;
      snowflake.style.animationDelay = `${delay}s`;
      snowflake.style.opacity = opacity.toFixed(2);

      snowContainer.appendChild(snowflake);
    }
  }


  /* =====================================================
     8. ANIMACIONES AL APARECER EN PANTALLA
     ===================================================== */

  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {

        entries.forEach(entry => {

          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }

        });

      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -35px 0px"
      }
    );

    revealElements.forEach(element => {
      revealObserver.observe(element);
    });

  } else {

    revealElements.forEach(element => {
      element.classList.add("visible");
    });

  }


  /* =====================================================
     9. CATÁLOGO: FILTROS + CARRUSEL
     ===================================================== */

  const filterButtons = Array.from(
    document.querySelectorAll(".filter-button")
  );

  const productTrack = document.getElementById("product-track");
  const productWindow = document.getElementById("product-window");
  const previousButton = document.getElementById("products-prev");
  const nextButton = document.getElementById("products-next");
  const carouselCounter = document.getElementById("carousel-counter");

  const allProducts = productTrack
    ? Array.from(productTrack.querySelectorAll(".product-card"))
    : [];

  let visibleProducts = [...allProducts];
  let carouselIndex = 0;

  function getVisibleProducts() {
    return allProducts.filter(product => {
      return !product.classList.contains("is-hidden");
    });
  }

  function getCarouselStep() {
    const firstProduct = visibleProducts[0];

    if (!firstProduct) return 0;

    const trackStyles = window.getComputedStyle(productTrack);
    const gap = parseFloat(trackStyles.columnGap) || 0;

    return firstProduct.getBoundingClientRect().width + gap;
  }

  function getMaxCarouselIndex() {
    if (!visibleProducts.length) return 0;

    let visibleCount;

    if (window.innerWidth <= 430) {
      visibleCount = 1;
    } else if (window.innerWidth <= 760) {
      visibleCount = 2;
    } else if (window.innerWidth <= 1050) {
      visibleCount = 2;
    } else {
      visibleCount = 3;
    }

    return Math.max(
      0,
      visibleProducts.length - visibleCount
    );
  }

  function updateCarousel() {
    if (!productTrack) return;

    visibleProducts = getVisibleProducts();

    const maxIndex = getMaxCarouselIndex();

    carouselIndex = Math.max(
      0,
      Math.min(carouselIndex, maxIndex)
    );

    const step = getCarouselStep();
    const offset = carouselIndex * step;

    productTrack.style.transform =
      `translate3d(${-offset}px, 0, 0)`;

    if (previousButton) {
      previousButton.disabled = carouselIndex <= 0;
    }

    if (nextButton) {
      nextButton.disabled = carouselIndex >= maxIndex;
    }

    if (carouselCounter) {

      if (visibleProducts.length === 0) {
        carouselCounter.textContent = "00 / 00";
      } else {
        const currentNumber = Math.min(
          carouselIndex + 1,
          visibleProducts.length
        );

        carouselCounter.textContent =
          `${String(currentNumber).padStart(2, "0")} / ${String(visibleProducts.length).padStart(2, "0")}`;
      }

    }
  }

  function moveCarousel(direction) {
    const maxIndex = getMaxCarouselIndex();

    carouselIndex = Math.max(
      0,
      Math.min(carouselIndex + direction, maxIndex)
    );

    updateCarousel();
  }

  if (previousButton) {
    previousButton.addEventListener("click", () => {
      moveCarousel(-1);
    });
  }

  if (nextButton) {
    nextButton.addEventListener("click", () => {
      moveCarousel(1);
    });
  }

  // Filtrar categorías.
  filterButtons.forEach(button => {

    button.addEventListener("click", () => {

      const selectedCategory = button.dataset.filter;

      filterButtons.forEach(filter => {
        filter.classList.remove("active");
      });

      button.classList.add("active");

      allProducts.forEach(product => {

        const category = product.dataset.category;

        const shouldShow =
          selectedCategory === "todos" ||
          category === selectedCategory;

        product.classList.toggle(
          "is-hidden",
          !shouldShow
        );

      });

      carouselIndex = 0;
      updateCarousel();

    });

  });

  // Recalcular el carrusel al cambiar de tamaño.
  window.addEventListener("resize", () => {
    updateCarousel();
  });

  updateCarousel();


  /* =====================================================
     10. VISOR DE FOTOGRAFÍAS
     ===================================================== */

  const galleryItems = Array.from(
    document.querySelectorAll(".gallery-item[data-image]")
  );

  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightbox-image");
  const lightboxClose = document.getElementById("lightbox-close");
  const lightboxPrev = document.getElementById("lightbox-prev");
  const lightboxNext = document.getElementById("lightbox-next");
  const lightboxCount = document.getElementById("lightbox-count");

  let currentGalleryIndex = 0;

  function showGalleryImage(index) {
    if (!galleryItems.length || !lightboxImage) return;

    currentGalleryIndex =
      (index + galleryItems.length) % galleryItems.length;

    const selectedItem = galleryItems[currentGalleryIndex];
    const imagePath = selectedItem.dataset.image;
    const thumbnail = selectedItem.querySelector("img");

    lightboxImage.src = imagePath;

    lightboxImage.alt = thumbnail
      ? thumbnail.alt
      : "Fotografía ampliada";

    if (lightboxCount) {
      lightboxCount.textContent =
        `${currentGalleryIndex + 1} / ${galleryItems.length}`;
    }
  }

  function openLightbox(index) {
    if (!lightbox) return;

    showGalleryImage(index);

    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");

    document.body.classList.add("lightbox-open");

    if (lightboxClose) {
      lightboxClose.focus();
    }
  }

  function closeLightbox() {
    if (!lightbox) return;

    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");

    document.body.classList.remove("lightbox-open");
  }

  galleryItems.forEach((item, index) => {
    item.addEventListener("click", () => {
      openLightbox(index);
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightbox);
  }

  if (lightboxPrev) {
    lightboxPrev.addEventListener("click", () => {
      showGalleryImage(currentGalleryIndex - 1);
    });
  }

  if (lightboxNext) {
    lightboxNext.addEventListener("click", () => {
      showGalleryImage(currentGalleryIndex + 1);
    });
  }

  if (lightbox) {

    lightbox.addEventListener("click", event => {
      if (event.target === lightbox) {
        closeLightbox();
      }
    });

    let touchStartX = 0;

    lightbox.addEventListener("touchstart", event => {
      touchStartX = event.changedTouches[0].screenX;
    }, { passive: true });

    lightbox.addEventListener("touchend", event => {
      const touchEndX = event.changedTouches[0].screenX;
      const difference = touchEndX - touchStartX;

      if (Math.abs(difference) < 45) return;

      if (difference > 0) {
        showGalleryImage(currentGalleryIndex - 1);
      } else {
        showGalleryImage(currentGalleryIndex + 1);
      }

    }, { passive: true });

  }

  document.addEventListener("keydown", event => {

    if (!lightbox || !lightbox.classList.contains("open")) {
      return;
    }

    if (event.key === "Escape") {
      closeLightbox();
    }

    if (event.key === "ArrowLeft") {
      showGalleryImage(currentGalleryIndex - 1);
    }

    if (event.key === "ArrowRight") {
      showGalleryImage(currentGalleryIndex + 1);
    }

  });


  /* =====================================================
     11. DETALLES DE SEGURIDAD Y CARGA DE IMÁGENES
     ===================================================== */

  document.querySelectorAll("a[target='_blank']").forEach(link => {
    link.setAttribute("rel", "noopener noreferrer");
  });

  document.querySelectorAll("img").forEach(image => {

    image.addEventListener("error", () => {
      image.classList.add("image-error");
      image.setAttribute("alt", "Imagen no disponible");
    });

  });

});
