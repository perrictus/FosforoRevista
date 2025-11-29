document.addEventListener("DOMContentLoaded", () => {

  document.querySelectorAll("a[data-scroll], button[data-scroll]").forEach(el => {
    el.addEventListener("click", e => {
      const targetSelector = el.getAttribute("href")?.startsWith("#")
        ? el.getAttribute("href")
        : el.getAttribute("data-scroll");

      if (targetSelector && targetSelector.startsWith("#")) {
        const target = document.querySelector(targetSelector);
        if (target) {
          e.preventDefault();
          window.scrollTo({
            top: target.offsetTop - 80,
            behavior: "smooth"
          });
        }
      }
    });
  });

  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      navLinks.classList.toggle("nav-open");
    });

    navLinks.addEventListener("click", event => {
      if (event.target.tagName === "A") {
        navLinks.classList.remove("nav-open");
      }
    });
  }

  const filterButtons = document.querySelectorAll(".filter-btn");
  const articleCards = document.querySelectorAll(".article-card");

  if (filterButtons.length && articleCards.length) {
    filterButtons.forEach(btn => {
      btn.addEventListener("click", () => {
        const filter = btn.getAttribute("data-filter");
        filterButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        articleCards.forEach(card => {
          const category = card.getAttribute("data-category");
          const show = filter === "all" || filter === category;
          card.style.display = show ? "block" : "none";
        });
      });
    });
  }
});
document.querySelectorAll(".gallery-grid img").forEach(img => {
  img.addEventListener("click", () => {
    const overlay = document.createElement("div");
    overlay.className = "lightbox-overlay";
    overlay.innerHTML = `
      <div class="lightbox-content">
        <img src="${img.src}">
      </div>
    `;
    overlay.addEventListener("click", () => overlay.remove());
    document.body.appendChild(overlay);
  });
});
