const data = window.NYA_SITE;

const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];

function mailto(email, subject = "Nya Creative Studios Inquiry") {
  return `mailto:${email}?subject=${encodeURIComponent(subject)}`;
}

function buildNav() {
  const current = document.body.dataset.page;
  const pages = [
    ["index.html", "Home", "home"],
    ["portfolio.html", "Portfolio", "portfolio"],
    ["services.html", "Services & Pricing", "services"],
    ["about.html", "About", "about"],
    ["contact.html", "Contact", "contact"]
  ];

  const nav = $(".site-nav");
  if (!nav) return;

  nav.innerHTML = pages.map(([href, label, key]) =>
    `<a class="${current === key ? "active" : ""}" href="${href}">${label}</a>`
  ).join("") + `<a class="nav-cta" href="${mailto(data.publicEmail, "Booking Inquiry")}">Book / Inquire</a>`;

  $(".menu-toggle")?.addEventListener("click", () => nav.classList.toggle("open"));
}

function buildFooter() {
  const instagramUrl = data.socials?.instagram && data.socials.instagram !== "#" ? data.socials.instagram : "";
  const facebookUrl = data.socials?.facebook && data.socials.facebook !== "#" ? data.socials.facebook : "";
  const tiktokUrl = data.socials?.tiktok && data.socials.tiktok !== "#" ? data.socials.tiktok : "";

  $(".site-footer").innerHTML = `
    <div>
      <strong>${data.businessName}</strong>
      <p>${data.tagline}</p>
    </div>
    <div class="footer-links">
      <a href="portfolio.html">Portfolio</a>
      <a href="services.html">Services</a>
      ${instagramUrl ? `<a href="${instagramUrl}" target="_blank" rel="noopener">Instagram</a>` : `<span class="footer-soon">Instagram coming soon</span>`}
      ${facebookUrl ? `<a href="${facebookUrl}" target="_blank" rel="noopener">Facebook</a>` : ""}
      ${tiktokUrl ? `<a href="${tiktokUrl}" target="_blank" rel="noopener">TikTok</a>` : `<span class="footer-soon">TikTok coming soon</span>`}
      <a href="${mailto(data.publicEmail)}">${data.publicEmail}</a>
    </div>
    <div class="fine-print">© ${new Date().getFullYear()} ${data.businessName}. Simple static website.</div>
  `;
}

function hydrateBasics() {
  $$("[data-business-name]").forEach(el => el.textContent = data.businessName);
  $$("[data-location-line]").forEach(el => el.textContent = data.locationLine);
  $$("[data-email-link]").forEach(el => {
    el.href = mailto(data.publicEmail, "Nya Creative Studios Inquiry");
    if (el.dataset.emailText) el.textContent = el.dataset.emailText;
  });
  $$("[data-social]").forEach(el => {
    const key = el.dataset.social;
    const url = data.socials?.[key];
    const label = data.socialLabels?.[key];

    if (url && url !== "#") {
      el.href = url;
      el.classList.remove("muted");
      if (label && el.querySelector("strong")) el.querySelector("strong").textContent = label;
    } else {
      el.href = "#";
      el.classList.add("muted");
      if (label && el.querySelector("strong")) el.querySelector("strong").textContent = label;
      el.addEventListener("click", event => event.preventDefault());
    }
  });
}


function getHeroPageKey() {
  const file = (window.location.pathname.split("/").pop() || "index.html").replace(".html", "");
  if (file === "index" || file === "") return "home";
  return file;
}

function buildPageHeroSlideshow() {
  const hero = $(".hero") || $(".page-hero");
  if (!hero || !data.pageHeroSlides) return;

  const key = getHeroPageKey();
  const slides = data.pageHeroSlides[key] || data.pageHeroSlides[document.body.dataset.portfolioPage] || data.pageHeroSlides[document.body.dataset.page];
  if (!slides || !slides.length) return;

  hero.classList.add("has-hero-slideshow");
  hero.style.setProperty("--slide-count", slides.length);

  const wrap = document.createElement("div");
  wrap.className = "hero-slideshow";
  wrap.setAttribute("aria-hidden", "true");
  wrap.innerHTML = slides.map((src, index) => `
    <img class="hero-slide" src="${src}" alt="" style="--i:${index};">
  `).join("");

  hero.prepend(wrap);
}

function buildHero() {
  if (!$("[data-hero-title]")) return;
  $("[data-hero-eyebrow]").textContent = data.hero.eyebrow;
  $("[data-hero-title]").textContent = data.hero.title;
  $("[data-hero-text]").textContent = data.hero.text;
}

function buildHomepageBio() {
  const wrap = $("#homepage-bio-text");
  if (!wrap) return;
  wrap.innerHTML = data.homepageBio.map(p => `<p>${p}</p>`).join("");
}

function buildAbout() {
  const wrap = $("#about-page-text");
  if (!wrap) return;
  wrap.innerHTML = data.aboutPage.map((p, i) => `<p class="${i === 0 ? "lead" : ""}">${p}</p>`).join("");
}


function buildPortfolio(limit = null) {
  const grid = $("#portfolio-grid");
  if (!grid) return;
  const items = limit ? data.portfolioCategories.slice(0, limit) : data.portfolioCategories;

  grid.innerHTML = items.map((item, i) => {
    const page = item.page || "#";
    return `
      <a class="portfolio-card reveal" data-card="${item.slug}" href="${page}" style="--delay:${i * 70}ms">
        <img src="${item.image}" alt="${item.title}">
        <div class="portfolio-card-content">
          <span>0${i + 1}</span>
          <h3>${item.title}</h3>
          <p>${item.subtitle}</p>
          <em>Open Gallery</em>
        </div>
      </a>
    `;
  }).join("");
}


const servicePortfolioLinks = {
  "Content Creation Session": ["businesses-brands.html", "View branding work"],
  "Monthly Content Package": ["businesses-brands.html", "View branding work"],
  "Social Media Marketing & Content Retainers": ["businesses-brands.html", "View branding work"],
  "Portrait Session": ["families-portraits.html", "View portraits"],
  "Family Session": ["families-portraits.html", "View family work"],
  "Senior Session": ["seniors-graduates.html", "View senior work"],
  "Sports Photography": ["sports.html", "View sports work"],
  "Team Photography": ["sports.html", "View sports work"],
  "Event Photography": ["events.html", "View events / parties"],
  "Business Branding Photography": ["businesses-brands.html", "View branding work"],
  "Highlight Videos": ["videography.html", "View video work"],
  "Business Promotional Videos": ["videography.html", "View video work"],
  "Sports Highlight Videos": ["videography.html", "View video work"],
  "Event Videography": ["videography.html", "View video work"],
  "Drone Services": ["videography.html", "View video work"],
  "Wedding Photography & Videography": ["weddings.html", "View weddings"],
  "Real Estate Media": ["businesses-brands.html", "View business work"],
  "Commercial Marketing Campaigns": ["businesses-brands.html", "View branding work"],
  "Large Events": ["events.html", "View events / parties"],
  "Corporate Content Creation": ["businesses-brands.html", "View business work"]
};

const serviceGroupLinks = {
  "Content Creation & Social Media Marketing": ["businesses-brands.html", "View Businesses & Brands"],
  "Photography": ["portfolio.html", "View Photo Portfolio"],
  "Videography": ["videography.html", "View Videography"],
  "Weddings": ["weddings.html", "View Weddings"],
  "Commercial & Custom Projects": ["businesses-brands.html", "View Businesses & Brands"]
};

function serviceLinkMarkup(itemName) {
  const link = servicePortfolioLinks[itemName];
  if (!link) return "";
  return `<a class="service-link" href="${link[0]}">${link[1]} →</a>`;
}

function serviceGroupLinkMarkup(groupName) {
  const link = serviceGroupLinks[groupName];
  if (!link) return "";
  return `<a class="service-group-link" href="${link[0]}">${link[1]} →</a>`;
}


function buildServices() {
  const wrap = $("#services-wrap");
  if (!wrap) return;

  wrap.innerHTML = data.services.map(group => `
    <section class="service-group reveal">
      <div class="service-group-head">
        <div>
          <h2>${group.category}</h2>
          ${serviceGroupLinkMarkup(group.category)}
        </div>
        <p>${group.items.length} option${group.items.length > 1 ? "s" : ""}</p>
      </div>
      <div class="service-list">
        ${group.items.map(item => `
          <article class="service-item">
            <div>
              <h3>${item.name}</h3>
              <p>${item.description}</p>
              ${serviceLinkMarkup(item.name)}
            </div>
            <strong>${item.price}</strong>
          </article>
        `).join("")}
      </div>
    </section>
  `).join("");
}

function buildEmailList() {
  const wrap = $("#email-list");
  if (!wrap) return;

  wrap.innerHTML = Object.entries(data.emails).map(([name, email]) => `
    <a class="email-pill" href="${mailto(email)}">
      <span>${name}</span>
      <strong>${email}</strong>
    </a>
  `).join("");
}

function revealOnScroll() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add("visible");
    });
  }, { threshold: .12 });

  $$(".reveal").forEach(el => obs.observe(el));
}

document.addEventListener("DOMContentLoaded", () => {
  buildNav();
  buildFooter();
  hydrateBasics();
  buildPageHeroSlideshow();
  buildHero();
  buildHomepageBio();
  buildAbout();
  buildPortfolio(document.body.dataset.page === "home" ? 6 : null);
  buildServices();
  buildEmailList();
  buildPortfolioDetail();
  revealOnScroll();
});


function buildPortfolioDetail() {
  const page = document.body.dataset.portfolioPage;
  if (!page || !data.portfolioPages || !data.portfolioPages[page]) return;

  const detail = data.portfolioPages[page];

  const eyebrow = $("#portfolio-detail-eyebrow");
  const title = $("#portfolio-detail-title");
  const intro = $("#portfolio-detail-intro");
  const note = $("#portfolio-detail-note");
  const gallery = $("#portfolio-detail-gallery");

  if (eyebrow) eyebrow.textContent = detail.eyebrow || "Portfolio";
  if (title) title.textContent = detail.title;
  if (intro) intro.textContent = detail.intro;
  if (note) note.textContent = detail.note || "";

  if (!gallery) return;

  if (!detail.gallery || !detail.gallery.length) {
    gallery.innerHTML = `
      <div class="empty-gallery panel reveal">
        <h2>Gallery coming soon.</h2>
        <p>This section is ready. Add the real photos to <strong>js/site-data.js</strong> when they are available.</p>
        <a class="btn" href="contact.html">Inquire About This Service</a>
      </div>
    `;
    return;
  }

  gallery.innerHTML = detail.gallery.map((img, i) => `
    <button class="gallery-item reveal" type="button" data-full="${img.src}" data-alt="${img.alt || detail.title}" style="--delay:${(i % 12) * 45}ms">
      <img src="${img.src}" alt="${img.alt || detail.title}" loading="lazy">
    </button>
  `).join("");

  buildLightbox();
}

function buildLightbox() {
  if ($("#lightbox")) return;

  const lightbox = document.createElement("div");
  lightbox.id = "lightbox";
  lightbox.className = "lightbox";
  lightbox.innerHTML = `
    <button class="lightbox-close" type="button" aria-label="Close gallery">×</button>
    <img src="" alt="">
  `;
  document.body.appendChild(lightbox);

  const lightboxImg = lightbox.querySelector("img");

  $$(".gallery-item").forEach(btn => {
    btn.addEventListener("click", () => {
      lightboxImg.src = btn.dataset.full;
      lightboxImg.alt = btn.dataset.alt || "";
      lightbox.classList.add("open");
    });
  });

  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox || event.target.classList.contains("lightbox-close")) {
      lightbox.classList.remove("open");
      lightboxImg.src = "";
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      lightbox.classList.remove("open");
      lightboxImg.src = "";
    }
  });
}
