const portfolioProjects = (window.PORTFOLIO_PROJECTS || []).filter((item) => item.features);
const params = new URLSearchParams(window.location.search);
const slug = params.get("project");
let index = portfolioProjects.findIndex((project) => project.slug === slug);
if (index < 0) index = 0;

const project = portfolioProjects[index];
const next = portfolioProjects[(index + 1) % portfolioProjects.length];
const root = document.documentElement;
root.style.setProperty("--case-accent", project.accent);
root.style.setProperty("--case-ink", project.ink);

const category = project.category;
const description = project.description;
const direction = project.direction;
const features = project.features || [];

document.title = `${project.name} — Case Study | Ali Khaled`;

document.querySelector("#case-study").innerHTML = `
  <article class="case-main">
    <header class="case-hero reveal">
      <div class="case-title">
        <div>
          <p class="eyebrow">Web design &amp; development / Demo project</p>
          <h1>${project.name}</h1>
        </div>
        <div class="case-meta">
          <span>${category}</span>
          <span>${project.year || "Concept project"}</span>
        </div>
      </div>
      <div class="case-poster"><img src="${project.image}" alt="${project.name} website concept preview" width="1280" height="800"></div>
    </header>

    <section class="case-details">
      <div class="case-overview reveal">
        <p class="eyebrow">Project overview / Concept project</p>
        <h2>${description}</h2>
        <a class="case-link" href="${project.url}" target="_blank" rel="noopener noreferrer">Visit live website</a>
      </div>

      <div class="case-live reveal">
        <iframe src="${project.url}" title="${project.name} live website preview" loading="lazy"></iframe>
      </div>

      <div class="case-columns">
        <article class="reveal">
          <p class="eyebrow">Creative direction</p>
          <h3>The idea</h3>
          <p>${direction}</p>
        </article>
        <article class="reveal">
          <p class="eyebrow">Challenge &amp; solution</p>
          <h3>Design approach</h3>
          <p><strong>Challenge:</strong> ${project.challenge || "Information pending review."}</p>
          <p><strong>Solution:</strong> ${project.solution || "Information pending review."}</p>
        </article>
        ${project.features ? `<article class="reveal">
          <p class="eyebrow">Design decisions</p>
          <h3>Features & interaction</h3>
          <ul>${features.map((feature) => `<li>${feature}</li>`).join("")}</ul>
        </article>` : ""}
        ${project.tech ? `<article class="reveal">
          <p class="eyebrow">Technology</p>
          <h3>Built with</h3>
          <div class="tech-list">${project.tech.map((item) => `<span>${item}</span>`).join("")}</div>
        </article>` : ""}
      </div>
    </section>

    <a class="next-project reveal" href="case-study.html?project=${next.slug}">
      <div>
        <p>Next project</p>
        <h2>${next.name}</h2>
      </div>
    </a>
  </article>
`;
