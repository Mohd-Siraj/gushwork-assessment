function ready(fn) {
  if (document.readyState !== "loading") {
    fn();
  } else {
    document.addEventListener("DOMContentLoaded", fn);
  }
}

ready(function () {
  (function initStickyHeader() {
    const header = document.querySelector(".site-header");
    if (!header) return;

    let lastScrollY = window.scrollY || 0;

    const onScroll = () => {
      const current = window.scrollY || 0;
      const threshold = window.innerHeight / 4;

      if (current > threshold && current > lastScrollY) {
        header.classList.add("is-visible");
      } else if (current < threshold || current < lastScrollY) {
        header.classList.remove("is-visible");
      }

      lastScrollY = current;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
  })();

  (function initMobileMenu() {
    const hamburger = document.getElementById("hamburgerButton");
    const menu = document.getElementById("mobileMenu");
    const backdrop = document.getElementById("mobileBackdrop");
    const closeBtn = menu ? menu.querySelector(".mobile-menu-close") : null;

    if (!hamburger || !menu || !backdrop) return;

    function setOpen(isOpen) {
      hamburger.classList.toggle("is-open", isOpen);
      menu.classList.toggle("is-open", isOpen);
      backdrop.classList.toggle("is-open", isOpen);
      hamburger.setAttribute("aria-expanded", String(isOpen));
      document.body.style.overflow = isOpen ? "hidden" : "";
    }

    hamburger.addEventListener("click", () => {
      const open = hamburger.classList.contains("is-open");
      setOpen(!open);
    });

    backdrop.addEventListener("click", () => setOpen(false));
    if (closeBtn) {
      closeBtn.addEventListener("click", () => setOpen(false));
    }
  })();

  (function initHero() {
    const mainImg = document.getElementById("heroMainImage");
    const counter = document.getElementById("heroCounter");
    const thumbnails = document.querySelectorAll("#heroThumbnails .hero-thumbnail");
    const prevBtn = document.getElementById("heroPrev");
    const nextBtn = document.getElementById("heroNext");
    const zoomPreview = document.getElementById("heroZoomPreview");
    const magnifier = document.getElementById("heroMagnifier");

    if (!mainImg || !counter || thumbnails.length === 0) return;

    const images = [
      { url: "./images/hero_first_image.png", alt: "HDPE Pipes - View 1" },
      { url: "./images/hero_second_image.jpg", alt: "Pipeline Infrastructure - View 2" },
      { url: "./images/hero_third_image.jpg", alt: "Industrial Piping - View 3" },
      { url: "./images/hero_fourth_image.jpg", alt: "Pipeline System - View 4" },
      { url: "./images/hero_fifth_image.jpg", alt: "Modern Pipes - View 5" },
    ];

    let currentIndex = 0;

    function updateHero(index) {
      const safeIndex = ((index % images.length) + images.length) % images.length;
      currentIndex = safeIndex;
      const image = images[safeIndex];
      mainImg.src = image.url;
      mainImg.alt = image.alt;
      counter.textContent = `${safeIndex + 1} / ${images.length}`;

      thumbnails.forEach((btn) => {
        btn.classList.remove("hero-thumbnail-active");
        btn.removeAttribute("aria-current");
      });
      const activeThumb = document.querySelector(
        `#heroThumbnails .hero-thumbnail[data-hero-index="${safeIndex}"]`
      );
      if (activeThumb) {
        activeThumb.classList.add("hero-thumbnail-active");
        activeThumb.setAttribute("aria-current", "true");
      }

      if (zoomPreview) {
        zoomPreview.style.backgroundImage = `url(${image.url})`;
      }
    }

    thumbnails.forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-hero-index") || "0");
        updateHero(idx);
      });
    });

    if (prevBtn) {
      prevBtn.addEventListener("click", () => updateHero(currentIndex - 1));
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", () => updateHero(currentIndex + 1));
    }

    function showZoom() {
      if (!zoomPreview || !magnifier) return;
      zoomPreview.style.display = "block";
      magnifier.style.display = "flex";
    }

    function hideZoom() {
      if (!zoomPreview || !magnifier) return;
      zoomPreview.style.display = "none";
      magnifier.style.display = "none";
    }

    function handleMove(e) {
      if (!zoomPreview || !magnifier) return;
      const rect = mainImg.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      zoomPreview.style.backgroundPosition = `${x}% ${y}%`;
      magnifier.style.top = `${e.clientY - 40}px`;
      magnifier.style.left = `${e.clientX - 40}px`;
    }

    mainImg.addEventListener("mouseenter", showZoom);
    mainImg.addEventListener("mousemove", handleMove);
    mainImg.addEventListener("mouseleave", hideZoom);

    updateHero(0);
  })();

  (function initFAQ() {
    const faqItems = document.querySelectorAll(".faq-item");
    if (!faqItems.length) return;

    let openIndex = null;

    faqItems.forEach((item, index) => {
      const header = item.querySelector(".faq-header");
      if (!header) return;

      header.addEventListener("click", () => {
        if (openIndex === index) {
          item.classList.remove("is-open");
          openIndex = null;
        } else {
          faqItems.forEach((i) => i.classList.remove("is-open"));
          item.classList.add("is-open");
          openIndex = index;
        }
      });
    });
  })();

  (function initVersatileScroller() {
    const scroller = document.getElementById("versatileScroller");
    const prev = document.getElementById("versatilePrev");
    const next = document.getElementById("versatileNext");
    if (!scroller || !prev || !next) return;

    const amount = 340;

    prev.addEventListener("click", () => {
      scroller.scrollBy({ left: -amount, behavior: "smooth" });
    });

    next.addEventListener("click", () => {
      scroller.scrollBy({ left: amount, behavior: "smooth" });
    });
  })();

  (function initHDPE() {
    const steps = [
      {
        title: "Raw Material",
        heading: "High-Grade Raw Material Selection",
        content:
          "Vacuum sizing tanks ensure precise outer diameter while internal pressure maintains perfect roundness and wall thickness uniformity.",
        features: ["PE100 grade material", "Optimal molecular weight distribution"],
        image: "./images/high-grade.svg",
      },
      {
        title: "Extrusion",
        heading: "Advanced Extrusion Process",
        content:
          "State-of-the-art extrusion technology ensures consistent quality and optimal material properties.",
        features: ["Precision temperature control", "Uniform material flow"],
        image: "./images/high-grade.svg",
      },
      {
        title: "Cooling",
        heading: "Controlled Cooling System",
        content:
          "Advanced cooling technology maintains structural integrity and dimensional accuracy.",
        features: ["Water bath cooling", "Temperature monitoring"],
        image: "./images/high-grade.svg",
      },
      {
        title: "Sizing",
        heading: "Precision Sizing Process",
        content: "Vacuum sizing ensures exact diameter specifications and wall thickness.",
        features: ["Automated sizing control", "Quality verification"],
        image: "./images/high-grade.svg",
      },
      {
        title: "Quality Control",
        heading: "Comprehensive Quality Testing",
        content:
          "Multiple quality checkpoints ensure every pipe meets international standards.",
        features: ["Pressure testing", "Dimensional inspection"],
        image: "./images/high-grade.svg",
      },
      {
        title: "Marking",
        heading: "Product Identification",
        content: "Clear marking system for traceability and compliance verification.",
        features: ["Standard markings", "Batch tracking codes"],
        image: "./images/high-grade.svg",
      },
      {
        title: "Cutting",
        heading: "Precision Cutting Process",
        content: "Automated cutting ensures accurate lengths and clean edges.",
        features: ["Length precision", "Clean cut edges"],
        image: "./images/high-grade.svg",
      },
      {
        title: "Packaging",
        heading: "Protective Packaging",
        content: "Careful packaging ensures safe transportation and storage.",
        features: ["Protective wrapping", "Secure bundling"],
        image: "./images/high-grade.svg",
      },
    ];

    const chipDesktopContainer = document.getElementById("hdpeChipDesktop");
    const mobileChip = document.getElementById("hdpeMobileChip");
    const mobileStep = document.getElementById("hdpeMobileStep");
    const mobileTitle = document.getElementById("hdpeMobileTitle");
    const headingEl = document.getElementById("hdpeHeading");
    const contentEl = document.getElementById("hdpeContent");
    const featuresEl = document.getElementById("hdpeFeatures");
    const imageEl = document.getElementById("hdpeImage");
    const prevBtn = document.getElementById("hdpePrev");
    const nextBtn = document.getElementById("hdpeNext");

    if (!chipDesktopContainer || !mobileChip || !mobileStep || !mobileTitle) return;
    if (!headingEl || !contentEl || !featuresEl || !imageEl) return;

    let current = 0;

    function renderDesktopChips() {
      chipDesktopContainer.innerHTML = "";
      steps.forEach((step, index) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.textContent = step.title;
        btn.className = index === current ? "is-active" : "";
        btn.addEventListener("click", () => updateStep(index));
        chipDesktopContainer.appendChild(btn);
        if (index < steps.length - 1) {
          const line = document.createElement("div");
          line.className = "hdpe-chip-line";
          chipDesktopContainer.appendChild(line);
        }
      });
    }

    function updateStep(index) {
      const safe = ((index % steps.length) + steps.length) % steps.length;
      current = safe;
      const step = steps[safe];

      mobileStep.textContent = String(safe + 1);
      mobileTitle.textContent = step.title;
      headingEl.textContent = step.heading;
      contentEl.textContent = step.content;
      imageEl.src = step.image;
      imageEl.alt = step.title;

      featuresEl.innerHTML = "";
      step.features.forEach((feat) => {
        const li = document.createElement("li");
        const icon = document.createElement("img");
        icon.src = "./images/CheckCircle.svg";
        icon.alt = "";
        icon.setAttribute("aria-hidden", "true");
        li.appendChild(icon);
        const span = document.createElement("span");
        span.textContent = feat;
        li.appendChild(span);
        featuresEl.appendChild(li);
      });

      renderDesktopChips();
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", () => updateStep(current - 1));
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", () => updateStep(current + 1));
    }

    updateStep(0);
  })();

  (function initContactForm() {
    const form = document.getElementById("contactForm");
    if (!form) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const payload = {
        fullName: data.get("fullName") || "",
        companyName: data.get("companyName") || "",
        email: data.get("email") || "",
        phone: data.get("phone") || "",
      };
      console.log("Contact form submitted:", payload);
    });
  })();
});

