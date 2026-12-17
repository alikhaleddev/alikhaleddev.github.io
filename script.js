const projects = window.PORTFOLIO_PROJECTS || [];
const socialProjects = window.PORTFOLIO_SOCIAL_PROJECTS || [];
const projectList = document.querySelector("#project-list");
const socialProjectList = document.querySelector("#social-project-list");
const socialFilters = document.querySelector("#social-filters");
const socialProjectWindow = document.querySelector(".social-project-window");
const socialPagination = document.querySelector("#social-project-pagination");
const socialProjectCount = document.querySelector("#social-project-count");
const socialPreviousButton = document.querySelector(".social-carousel-prev");
const socialNextButton = document.querySelector(".social-carousel-next");
let activeCollection = socialProjects[0] || null;
let activeSocialSlide = 0;

function projectCard(project, index) {
  const domain = new URL(project.url).hostname.replace(/^www\./, "");
  return `
    <article class="project-card reveal" data-project="${project.slug}" style="--project-accent:${project.accent};--project-ink:${project.ink}">
      <div class="project-card-topline">
        <span class="project-number">${String(index + 1).padStart(2, "0")} / 10</span>
        <span class="project-category">${project.category}</span>
      </div>
      <h3 class="project-wordmark">${project.name}</h3>
      <div class="project-preview" aria-label="${project.name} visual preview">
        <img src="${project.image}" alt="${project.name} website preview" loading="lazy" decoding="async" width="1280" height="800">
        <a class="project-glass" href="${project.url}" target="_blank" rel="noopener" aria-label="Visit ${project.name} live website">
          <span class="glass-copy"><strong>${project.name}</strong><small>${domain}</small></span>
          <span class="glass-arrow" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg></span>
        </a>
      </div>
      ${project.description ? `<p class="project-description">${project.description}</p>` : ""}
      <div class="project-card-bottom">
        <span>Concept project</span>
        ${project.features
          ? `<a href="case-study.html?project=${project.slug}">Case study</a>`
          : `<a href="${project.url}" target="_blank" rel="noopener noreferrer">Visit project</a>`}
      </div>
    </article>`;
}

function socialProjectCard(project, index) {
  const designNumber = String(index + 1).padStart(2, "0");
  const collectionSize = String(project.artworks.length).padStart(2, "0");
  return `
    <article class="project-card social-art-card">
      <div class="project-card-topline">
        <span class="project-number">${designNumber} / ${collectionSize}</span>
        <span class="project-category">${project.category}</span>
      </div>
      <h3 class="project-wordmark">${project.name}</h3>
      <div class="project-preview social-design-preview">
        <img src="${project.previews[index]}" alt="${project.name}, social media design ${designNumber} of ${collectionSize}" loading="lazy" decoding="async" width="540" height="675">
        <button class="project-glass social-artwork-open" type="button" data-collection="${project.slug}" data-artwork-index="${index}" aria-label="View design ${designNumber} from ${project.name} at full size">
          <span class="glass-copy"><strong>View full-size design</strong><small>Original 4:5 artwork</small></span>
          <span class="glass-arrow" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg></span>
        </button>
      </div>
      <p class="project-description">Design ${designNumber} of ${collectionSize} in the ${project.name} campaign.</p>
      <div class="project-card-bottom">
        <span>${project.category}</span>
        <button class="social-collection-open" type="button" data-collection="${project.slug}">View collection</button>
      </div>
    </article>`;
}

if (projectList) {
  projectList.innerHTML = projects.map(projectCard).join("");
}

function renderSocialCollection(project) {
  if (!socialProjectList || !project) return;
  activeCollection = project;
  activeSocialSlide = 0;
  document.querySelector("#social-collection-title").textContent = project.name;
  document.querySelector("#social-collection-direction").textContent = project.direction;
  socialProjectList.innerHTML = project.artworks.map((_, index) => socialProjectCard(project, index)).join("");
  [...socialFilters.children].forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.socialCollection === project.slug));
  });
  window.requestAnimationFrame(updateSocialCarousel);
}

if (socialFilters) {
  socialFilters.innerHTML = socialProjects.map((project) =>
    `<button type="button" data-social-collection="${project.slug}" aria-pressed="false">${project.name}</button>`
  ).join("");
  socialFilters.addEventListener("click", (event) => {
    const button = event.target.closest("[data-social-collection]");
    if (!button) return;
    const project = socialProjects.find((item) => item.slug === button.dataset.socialCollection);
    if (project) renderSocialCollection(project);
  });
}
if (socialProjects[0]) renderSocialCollection(socialProjects[0]);

const workFilters = [...document.querySelectorAll(".work-filters [data-filter]")];
const projectCarousel = document.querySelector(".project-carousel");
const socialShowcase = document.querySelector("#social-showcase");
const filterStatus = document.querySelector(".filter-status");

workFilters.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    const showWeb = filter === "all" || filter === "web";
    const showSocial = filter === "all" || filter === "social" || filter === "visual";
    workFilters.forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
    if (projectCarousel) projectCarousel.hidden = !showWeb;
    if (socialShowcase) socialShowcase.hidden = !showSocial;
    if (filterStatus) {
      const label = button.textContent.trim();
      const designCount = socialProjects.reduce((total, project) => total + project.artworks.length, 0);
      filterStatus.textContent = `${label} selected. ${showWeb ? `${projects.length} web projects` : ""}${showWeb && showSocial ? " and " : ""}${showSocial ? `${designCount} social media designs` : ""} shown.`;
    }
    if (showWeb) {
      activeSlide = 0;
      window.requestAnimationFrame(updateProjectCarousel);
    }
    if (showSocial) window.requestAnimationFrame(updateSocialCarousel);
  });
});

const projectWindow = document.querySelector(".project-window");
const pagination = document.querySelector("#project-pagination");
const projectCount = document.querySelector("#project-count");
const previousButton = document.querySelector(".carousel-prev");
const nextButton = document.querySelector(".carousel-next");
let activeSlide = 0;

function visibleProjectCount() {
  if (window.matchMedia("(max-width: 560px)").matches) return 1;
  if (window.matchMedia("(max-width: 900px)").matches) return 2;
  return 3;
}

function updateProjectCarousel() {
  if (!projectWindow || !projectList || !pagination) return;
  const cards = [...projectList.querySelectorAll(".project-card")];
  const lastSlide = Math.max(0, cards.length - visibleProjectCount());
  activeSlide = Math.min(activeSlide, lastSlide);
  if (pagination.children.length !== lastSlide + 1) {
    pagination.innerHTML = Array.from({ length: lastSlide + 1 }, (_, index) =>
      `<button class="pagination-dot" type="button" aria-label="Show project set ${index + 1}" aria-current="false"></button>`
    ).join("");
    [...pagination.children].forEach((dot, index) => {
      dot.addEventListener("click", () => {
        activeSlide = index;
        updateProjectCarousel();
      });
    });
  }
  const slideOffset = cards[activeSlide] ? cards[activeSlide].offsetLeft - projectList.offsetLeft : 0;
  projectList.style.transform = `translateX(-${slideOffset}px)`;
  [...pagination.children].forEach((dot, index) => {
    dot.classList.toggle("active", index === activeSlide);
    dot.setAttribute("aria-current", index === activeSlide ? "true" : "false");
  });
  if (projectCount) {
    projectCount.textContent = `${String(activeSlide + 1).padStart(2, "0")} — ${String(Math.min(activeSlide + visibleProjectCount(), cards.length)).padStart(2, "0")}`;
  }
  if (previousButton) previousButton.disabled = activeSlide === 0;
  if (nextButton) nextButton.disabled = activeSlide === lastSlide;
}

function updateSocialCarousel() {
  if (!socialProjectWindow || !socialProjectList || !socialPagination) return;
  const cards = [...socialProjectList.querySelectorAll(".social-art-card")];
  const visibleCount = visibleProjectCount();
  const lastSlide = Math.max(0, cards.length - visibleCount);
  activeSocialSlide = Math.min(activeSocialSlide, lastSlide);
  if (socialPagination.children.length !== lastSlide + 1) {
    socialPagination.innerHTML = Array.from({ length: lastSlide + 1 }, (_, index) =>
      `<button class="pagination-dot" type="button" aria-label="Show social media design set ${index + 1}" aria-current="false"></button>`
    ).join("");
    [...socialPagination.children].forEach((dot, index) => {
      dot.addEventListener("click", () => {
        activeSocialSlide = index;
        updateSocialCarousel();
      });
    });
  }
  const slideOffset = cards[activeSocialSlide] ? cards[activeSocialSlide].offsetLeft - socialProjectList.offsetLeft : 0;
  socialProjectList.style.transform = `translateX(-${slideOffset}px)`;
  [...socialPagination.children].forEach((dot, index) => {
    dot.classList.toggle("active", index === activeSocialSlide);
    dot.setAttribute("aria-current", index === activeSocialSlide ? "true" : "false");
  });
  if (socialProjectCount) {
    socialProjectCount.textContent = `${String(activeSocialSlide + 1).padStart(2, "0")} — ${String(Math.min(activeSocialSlide + visibleCount, cards.length)).padStart(2, "0")} / ${String(cards.length).padStart(2, "0")}`;
  }
  if (socialPreviousButton) socialPreviousButton.disabled = activeSocialSlide === 0;
  if (socialNextButton) socialNextButton.disabled = activeSocialSlide === lastSlide;
}

if (pagination && projectList) {
  previousButton?.addEventListener("click", () => {
    activeSlide = Math.max(0, activeSlide - 1);
    updateProjectCarousel();
  });
  nextButton?.addEventListener("click", () => {
    activeSlide = Math.min(projects.length - visibleProjectCount(), activeSlide + 1);
    updateProjectCarousel();
  });
  let touchStartX = null;
  projectWindow?.addEventListener("touchstart", (event) => {
    touchStartX = event.changedTouches[0].clientX;
  }, { passive: true });
  projectWindow?.addEventListener("touchend", (event) => {
    if (touchStartX === null) return;
    const distance = event.changedTouches[0].clientX - touchStartX;
    touchStartX = null;
    if (Math.abs(distance) < 45) return;
    activeSlide = Math.max(0, Math.min(projects.length - visibleProjectCount(), activeSlide + (distance < 0 ? 1 : -1)));
    updateProjectCarousel();
  }, { passive: true });
  window.addEventListener("resize", updateProjectCarousel, { passive: true });
  window.addEventListener("resize", updateSocialCarousel, { passive: true });
  updateProjectCarousel();
  updateSocialCarousel();
}

if (socialPagination && socialProjectList) {
  socialPreviousButton?.addEventListener("click", () => {
    activeSocialSlide = Math.max(0, activeSocialSlide - 1);
    updateSocialCarousel();
  });
  socialNextButton?.addEventListener("click", () => {
    activeSocialSlide = Math.min(socialProjectList.children.length - visibleProjectCount(), activeSocialSlide + 1);
    updateSocialCarousel();
  });
  let socialTouchStartX = null;
  socialProjectWindow?.addEventListener("touchstart", (event) => {
    socialTouchStartX = event.changedTouches[0].clientX;
  }, { passive: true });
  socialProjectWindow?.addEventListener("touchend", (event) => {
    if (socialTouchStartX === null) return;
    const distance = event.changedTouches[0].clientX - socialTouchStartX;
    socialTouchStartX = null;
    if (Math.abs(distance) < 45) return;
    const lastSlide = Math.max(0, socialProjectList.children.length - visibleProjectCount());
    activeSocialSlide = Math.max(0, Math.min(lastSlide, activeSocialSlide + (distance < 0 ? 1 : -1)));
    updateSocialCarousel();
  }, { passive: true });
  updateSocialCarousel();
}

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const siblings = entry.target.parentElement
        ? [...entry.target.parentElement.children].filter((element) => element.classList.contains("reveal"))
        : [entry.target];
      const revealIndex = siblings.indexOf(entry.target);
      const delay = Math.min(Math.max(revealIndex, 0) * 70, 280);
      if (!reducedMotion && delay > 0) {
        entry.target.style.transitionDelay = `${delay}ms`;
        window.setTimeout(() => entry.target.style.removeProperty("transition-delay"), delay + 750);
      }
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

const progress = document.querySelector(".scroll-progress");
if (progress) {
  const updateProgress = () => {
    const available = document.documentElement.scrollHeight - window.innerHeight;
    const percent = available > 0 ? (window.scrollY / available) * 100 : 0;
    progress.style.width = `${Math.min(100, percent)}%`;
  };
  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();
}

const portrait = document.querySelector(".hero-portrait");
if (portrait && window.matchMedia("(pointer:fine)").matches && !reducedMotion) {
  let frame = 0;
  let pointerX = 0;
  let pointerY = 0;
  window.addEventListener("pointermove", (event) => {
    pointerX = event.clientX;
    pointerY = event.clientY;
    if (frame) return;
    frame = window.requestAnimationFrame(() => {
      frame = 0;
      const x = (pointerX / window.innerWidth - 0.5) * 8;
      const y = (pointerY / window.innerHeight - 0.5) * 5;
      portrait.style.transform = `translate3d(${x}px, ${y}px, 0) scale(1.015)`;
    });
  }, { passive: true });
  document.documentElement.addEventListener("pointerleave", () => {
    portrait.style.transform = "";
  });
}

const navToggle = document.querySelector(".nav-toggle");
const siteHeader = document.querySelector(".site-header");
if (navToggle && siteHeader) {
  const closeNavigation = () => {
    siteHeader.classList.remove("nav-open");
    document.body.classList.remove("menu-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open navigation");
  };
  navToggle.addEventListener("click", () => {
    const isOpen = navToggle.getAttribute("aria-expanded") === "true";
    siteHeader.classList.toggle("nav-open", !isOpen);
    document.body.classList.toggle("menu-open", !isOpen);
    navToggle.setAttribute("aria-expanded", String(!isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
  });
  siteHeader.querySelectorAll(".nav a").forEach((link) => link.addEventListener("click", closeNavigation));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeNavigation();
  });
}

const collectionDialog = document.querySelector("#collection-dialog");
const artworkDialog = document.querySelector("#artwork-dialog");
const artworkGrid = document.querySelector("#artwork-grid");
const dialogImage = document.querySelector("#dialog-image");
const artworkCaption = document.querySelector("#artwork-caption");
let activeArtworkIndex = 0;

function showArtwork(index) {
  if (!activeCollection) return;
  activeArtworkIndex = (index + activeCollection.artworks.length) % activeCollection.artworks.length;
  dialogImage.src = activeCollection.artworks[activeArtworkIndex];
  dialogImage.alt = `${activeCollection.name}, social media design ${activeArtworkIndex + 1} of ${activeCollection.artworks.length}`;
  artworkCaption.textContent = `${activeCollection.name} — ${String(activeArtworkIndex + 1).padStart(2, "0")} / ${String(activeCollection.artworks.length).padStart(2, "0")}`;
  if (!artworkDialog.open) artworkDialog.showModal();
}

function openCollection(project) {
  activeCollection = project;
  document.querySelector("#collection-dialog-title").textContent = project.name;
  document.querySelector("#collection-dialog-direction").textContent = project.direction;
  artworkGrid.innerHTML = project.artworks.map((image, index) => `
    <button class="artwork-thumb" type="button" data-artwork-index="${index}" aria-label="View artwork ${index + 1} larger">
      <img src="${project.previews[index]}" alt="${project.name}, social media design ${index + 1}" loading="lazy" decoding="async" width="540" height="675">
      <span>${String(index + 1).padStart(2, "0")}</span>
    </button>
  `).join("");
  collectionDialog.showModal();
}

socialShowcase?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-collection]");
  if (!button) return;
  const project = socialProjects.find((item) => item.slug === button.dataset.collection);
  if (!project) return;
  if (button.classList.contains("social-artwork-open")) {
    activeCollection = project;
    showArtwork(Number(button.dataset.artworkIndex));
  } else {
    openCollection(project);
  }
});

artworkGrid?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-artwork-index]");
  if (button) showArtwork(Number(button.dataset.artworkIndex));
});

document.querySelectorAll(".dialog-close").forEach((button) => {
  button.addEventListener("click", () => button.closest("dialog").close());
});
document.querySelector(".artwork-previous")?.addEventListener("click", () => showArtwork(activeArtworkIndex - 1));
document.querySelector(".artwork-next")?.addEventListener("click", () => showArtwork(activeArtworkIndex + 1));
document.addEventListener("keydown", (event) => {
  if (!artworkDialog?.open) return;
  if (event.key === "ArrowLeft") showArtwork(activeArtworkIndex - 1);
  if (event.key === "ArrowRight") showArtwork(activeArtworkIndex + 1);
});

[collectionDialog, artworkDialog].forEach((dialog) => {
  dialog?.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
});

const navLinks = [...document.querySelectorAll(".nav a[href^='#']")];
const navTargets = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

if (navLinks.length && navTargets.length) {
  const updateActiveNav = () => {
    const marker = window.scrollY + window.innerHeight * 0.28;
    let activeTarget = navTargets[0];

    navTargets.forEach((target) => {
      if (target.offsetTop <= marker) activeTarget = target;
    });

    navLinks.forEach((link) => {
      const isActive = link.getAttribute("href") === `#${activeTarget.id}`;
      link.classList.toggle("active", isActive);
      if (isActive) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  };

  window.addEventListener("scroll", updateActiveNav, { passive: true });
  updateActiveNav();
}

