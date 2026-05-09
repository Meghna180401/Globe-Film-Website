import { appData } from "./content.js";

const page = document.body.dataset.page || "home";

const createNode = (tag, className, text) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
};

const runExternalLink = (url) => {
  if (!url) return;
  window.open(url, "_blank", "noopener,noreferrer");
};

const svgPlaceholder = (title, start = "#2f68b8", end = "#0d2046") => {
  const safeTitle = String(title || "Placeholder").replace(/[<>&]/g, "");
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='960' height='560' viewBox='0 0 960 560'>
    <defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0%' stop-color='${start}'/><stop offset='100%' stop-color='${end}'/></linearGradient></defs>
    <rect width='960' height='560' fill='url(#g)'/>
    <rect x='24' y='24' width='912' height='512' fill='none' stroke='#9bc7ff' stroke-opacity='0.45'/>
    <text x='52' y='458' fill='#f5f9ff' font-size='72' font-family='Inter,Arial,sans-serif' font-weight='800'>${safeTitle}</text>
  </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
};

const setImageWithFallback = (img, src, fallbackLabel, start, end) => {
  if (!img) return;
  img.onerror = () => {
    img.onerror = null;
    img.src = svgPlaceholder(fallbackLabel, start, end);
  };
  img.src = src;
};

const setActiveNav = () => {
  document.querySelectorAll(".topnav [data-page-target]").forEach((link) => {
    link.classList.toggle("is-active", link.dataset.pageTarget === page);
  });
};

const renderFooter = (container) => {
  if (!container) return;
  container.innerHTML = "";

  const grid = createNode("div", "footer-grid");
  appData.footer.columns.forEach((column) => {
    const col = createNode("section", "footer-col");
    const title = createNode("h4", null, column.title);
    const list = createNode("ul");

    column.links.forEach((entry) => {
      const item = createNode("li");
      const anchor = createNode("a", null, entry.label);
      anchor.href = entry.url;
      if (/^https?:|^mailto:|^tel:/.test(entry.url)) {
        anchor.target = "_blank";
        anchor.rel = "noopener noreferrer";
      }
      item.append(anchor);
      list.append(item);
    });

    col.append(title, list);
    grid.append(col);
  });

  const note = createNode("p", "footer-note", appData.footer.note);
  container.append(grid, note);
};

const renderCards = (entries, mountNode) => {
  if (!mountNode) return;
  mountNode.innerHTML = "";

  entries.forEach((entry) => {
    const article = createNode("article", "feature-card reveal");

    const media = createNode("div", "feature-card__image-wrap");
    const image = createNode("img", "feature-card__image");
    setImageWithFallback(image, entry.image, entry.name, "#376cb9", "#122b51");
    image.alt = entry.name;
    media.append(image);

    const content = createNode("div", "feature-card__content");
    const role = createNode("p", "feature-card__role", entry.role);
    const name = createNode("h3", "feature-card__name", entry.name);
    const copy = createNode("p", "feature-card__copy", entry.description);
    content.append(role, name, copy);

    if (entry.link) {
      const link = createNode("a", "card__link", "Profile");
      link.href = entry.link;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      content.append(link);
    }

    article.append(media, content);
    mountNode.append(article);
  });
};

const state = {
  currentSlide: 0,
  autoSlideTimer: null,
  touchStartX: 0,
  touchEndX: 0,
  observer: null
};

const goToSlide = (index) => {
  const track = document.getElementById("posterTrack");
  const dotsWrap = document.getElementById("posterDots");
  if (!track || !dotsWrap) return;

  const total = appData.posters.length;
  state.currentSlide = (index + total) % total;

  track.style.transform = `translateX(-${state.currentSlide * 100}%)`;
  dotsWrap.querySelectorAll("button").forEach((dot, dotIndex) => {
    dot.classList.toggle("is-active", dotIndex === state.currentSlide);
  });
};

const startAutoSlide = () => {
  if (appData.posters.length <= 1) return;
  clearInterval(state.autoSlideTimer);
  state.autoSlideTimer = setInterval(() => goToSlide(state.currentSlide + 1), 5000);
};

const stopAutoSlide = () => {
  clearInterval(state.autoSlideTimer);
  state.autoSlideTimer = null;
};

const setupSlider = () => {
  const track = document.getElementById("posterTrack");
  const dots = document.getElementById("posterDots");
  const prev = document.getElementById("posterPrev");
  const next = document.getElementById("posterNext");
  const slider = document.getElementById("posterSlider");
  if (!track || !dots || !prev || !next || !slider) return;

  track.innerHTML = "";
  dots.innerHTML = "";

  appData.posters.forEach((poster, index) => {
    const slide = createNode("div", "slide");
    const anchor = createNode("a");
    anchor.href = poster.link;
    anchor.target = "_blank";
    anchor.rel = "noopener noreferrer";

    const image = createNode("img");
    setImageWithFallback(image, poster.image, poster.title, "#3568b6", "#101f41");
    image.alt = poster.title;
    anchor.append(image);

    const caption = createNode("p", "slide__caption", poster.title);
    slide.append(anchor, caption);
    track.append(slide);

    const dot = createNode("button");
    dot.type = "button";
    dot.setAttribute("aria-label", `Go to slide ${index + 1}`);
    dot.addEventListener("click", () => goToSlide(index));
    dots.append(dot);
  });

  prev.addEventListener("click", () => goToSlide(state.currentSlide - 1));
  next.addEventListener("click", () => goToSlide(state.currentSlide + 1));

  slider.addEventListener("mouseenter", stopAutoSlide);
  slider.addEventListener("mouseleave", startAutoSlide);

  slider.addEventListener("touchstart", (event) => {
    state.touchStartX = event.changedTouches[0].screenX;
  });
  slider.addEventListener("touchend", (event) => {
    state.touchEndX = event.changedTouches[0].screenX;
    const distance = state.touchStartX - state.touchEndX;
    if (Math.abs(distance) < 40) return;
    goToSlide(distance > 0 ? state.currentSlide + 1 : state.currentSlide - 1);
  });

  goToSlide(0);
  startAutoSlide();
};

const setupReveal = () => {
  const nodes = document.querySelectorAll(".reveal");
  state.observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        state.observer.unobserve(entry.target);
      });
    },
    { threshold: 0.16 }
  );
  nodes.forEach((node) => state.observer.observe(node));
};

const setupHome = () => {
  const title = document.getElementById("filmTitle");
  const hero = document.getElementById("heroImage");
  const logo = document.getElementById("logoImage");
  const intro = document.getElementById("introCopy");
  const longDescription = document.getElementById("longDescription");
  const actionButtons = document.getElementById("actionButtons");

  if (title) title.textContent = appData.film.title;
  if (hero) {
    setImageWithFallback(hero, appData.assets.heroImage, appData.film.title, "#2f68b8", "#0d2046");
    hero.alt = `${appData.film.title} still`;
  }
  if (logo) {
    setImageWithFallback(logo, appData.assets.logo, "GLOBE PICTURES", "#4f7bc0", "#182846");
  }
  if (intro) intro.textContent = appData.film.intro;
  if (longDescription) longDescription.textContent = appData.film.description;

  if (actionButtons) {
    actionButtons.innerHTML = "";
    appData.actionButtons.forEach((entry) => {
      if (entry.action.type === "navigate") {
        const anchor = createNode("a", "btn-chip", entry.label);
        anchor.href = entry.action.url;
        actionButtons.append(anchor);
      } else {
        const button = createNode("button", "btn-chip", entry.label);
        button.type = "button";
        button.addEventListener("click", () => runExternalLink(entry.action.url));
        actionButtons.append(button);
      }
    });
  }

  setupSlider();
};

const setupSupport = () => {
  const qr = document.getElementById("supportQr");
  const text = document.getElementById("supportText");
  const link = document.getElementById("supportLink");
  if (qr) setImageWithFallback(qr, appData.assets.qr, "SCAN QR", "#ffffff", "#dbe7f8");
  if (text) text.textContent = appData.support.text;
  if (link) link.href = appData.support.link;
};

const init = () => {
  setActiveNav();
  renderFooter(document.getElementById("footerHome") || document.getElementById("footerMain"));

  if (page === "home") setupHome();
  if (page === "about") renderCards(appData.about, document.getElementById("aboutList"));
  if (page === "cast") renderCards(appData.cast, document.getElementById("castList"));
  if (page === "bts") renderCards(appData.bts, document.getElementById("btsList"));
  if (page === "support") setupSupport();

  setupReveal();
};

init();
