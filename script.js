document.addEventListener("DOMContentLoaded", () => {
  const revealElements = document.querySelectorAll(".reveal");

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealElements.forEach((el) => el.classList.add("is-visible"));
  } else {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    revealElements.forEach((el) => observer.observe(el));
  }

  // Лайтбокс для галереи портфолио
  const items = Array.from(document.querySelectorAll(".portfolio-item"));
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const btnClose = document.getElementById("lightbox-close");
  const btnPrev = document.getElementById("lightbox-prev");
  const btnNext = document.getElementById("lightbox-next");

  if (!items.length || !lightbox || !lightboxImg) return;

  let currentIndex = 0;

  function getItemMedia(item) {
    const img = item.querySelector(".portfolio-thumb img");
    const title =
      item.querySelector(".portfolio-caption-title")?.textContent?.trim() || "";
    const tag =
      item.querySelector(".portfolio-caption-tag")?.textContent?.trim() || "";
    const caption = tag ? `${title} — ${tag}` : title;

    if (img) {
      return { src: img.src, alt: img.alt || title, caption };
    }

    const svg = item.querySelector(".portfolio-thumb svg");
    if (svg) {
      const serialized = new XMLSerializer().serializeToString(svg);
      const src =
        "data:image/svg+xml;charset=utf-8," + encodeURIComponent(serialized);
      return { src, alt: title, caption };
    }

    return null;
  }

  function showSlide(index) {
    currentIndex = (index + items.length) % items.length;
    const media = getItemMedia(items[currentIndex]);
    if (!media) return;
    lightboxImg.src = media.src;
    lightboxImg.alt = media.alt;
    if (lightboxCaption) lightboxCaption.textContent = media.caption;
  }

  function openLightbox(index) {
    showSlide(index);
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  items.forEach((item, index) => {
    item.addEventListener("click", () => openLightbox(index));
    item.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openLightbox(index);
      }
    });
  });

  btnClose?.addEventListener("click", closeLightbox);
  btnPrev?.addEventListener("click", () => showSlide(currentIndex - 1));
  btnNext?.addEventListener("click", () => showSlide(currentIndex + 1));

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("is-open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") showSlide(currentIndex - 1);
    if (e.key === "ArrowRight") showSlide(currentIndex + 1);
  });
});
