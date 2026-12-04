import { profile, projects, experience, education, stack } from "./data/portfolio.js";

export function esc(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export function renderPageHtml() {
  const visualProjects = projects.filter((p) => p.image);
  const otherProjects = projects.filter((p) => !p.image);

  return `
    <div class="page">
      <header class="topbar" id="top">
        <a class="site-name" href="#top">${esc(profile.name)}</a>
        <nav class="topnav" aria-label="Navigation">
          <a href="#work">Work</a>
          <a href="#experience">Experience</a>
          <a href="#education">Education</a>
          <a href="${profile.cvUrl}" target="_blank" rel="noopener">CV ↗</a>
          <a href="mailto:${profile.email}">Email</a>
        </nav>

        <button
          type="button"
          class="menu-btn"
          id="menu-open"
          aria-label="Open menu"
          aria-expanded="false"
          aria-controls="mobile-drawer"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
            <path d="M4 7h16" />
            <path d="M4 12h16" />
            <path d="M4 17h16" />
          </svg>
        </button>
      </header>

      <main id="main-content">
        <!-- Chapter 1: Opening -->
        <section class="hero" aria-labelledby="intro-heading">
          <div class="hero-text">
            <p class="hero-role">${esc(profile.role)}</p>
            <h1 id="intro-heading">${esc(profile.name)}</h1>
            <p class="intro-copy">${esc(profile.intro)}</p>

            <div class="inline-links">
              <a class="cv-pill" href="${profile.cvUrl}" target="_blank" rel="noopener">View CV (PDF) ↗</a>
              ${profile.socials
                .map(
                  (s) =>
                    `<a class="ul-link" href="${s.href}" target="_blank" rel="noopener noreferrer">${esc(s.label)} ↗</a>`
                )
                .join("")}
              <a class="ul-link" href="mailto:${profile.email}">${esc(profile.email)}</a>
            </div>
          </div>

          <button
            type="button"
            class="story-photo story-photo--hero"
            data-photo-key="hero"
            aria-label="Open photo: ${esc(profile.heroPhoto.alt)}"
          >
            <img
              src="${profile.heroPhoto.src}"
              alt="${esc(profile.heroPhoto.alt)}"
              style="object-position: ${profile.heroPhoto.position}"
              fetchpriority="high"
              decoding="async"
            />
            <span class="story-photo-label">${esc(profile.heroPhoto.caption)}</span>
          </button>
        </section>

        <!-- Chapter 2: Selected Work -->
        <section class="block" id="work" aria-labelledby="work-heading">
          <div class="block-head">
            <h2 class="block-heading" id="work-heading">Selected Work</h2>
            <span class="block-note">Web apps, 3D tools, OCR, and parallel computing</span>
          </div>

          <div class="work-grid">
            ${visualProjects
              .map(
                (p) => `
              <article class="work-item">
                <button
                  type="button"
                  class="work-thumb"
                  data-open-project="${p.id}"
                  aria-label="Inspect ${esc(p.title)}"
                >
                  <img src="${p.image}" alt="${esc(p.title)} screenshot" loading="lazy" decoding="async" />
                </button>

                <div class="work-head">
                  <h3 class="work-title">
                    <button type="button" class="work-title-btn" data-open-project="${p.id}">
                      ${esc(p.title)}
                    </button>
                  </h3>
                  <span class="work-year">${esc(p.year)}</span>
                </div>

                <p class="work-summary">${esc(p.summary)}</p>

                <div class="work-foot">
                  <span class="work-tech">${esc(p.tech.slice(0, 4).join(" · "))}</span>
                  ${
                    p.link
                      ? `<a class="work-ext" href="${p.link.href}" target="_blank" rel="noopener noreferrer">${esc(p.link.label)} ↗</a>`
                      : ""
                  }
                </div>
              </article>`
              )
              .join("")}
          </div>

          <div class="other-work">
            ${otherProjects
              .map(
                (p) => `
              <article class="other-row">
                <div class="other-row-main">
                  <div class="other-row-top">
                    <h3 class="work-title">
                      <button type="button" class="work-title-btn" data-open-project="${p.id}">
                        ${esc(p.title)}
                      </button>
                    </h3>
                    <span class="work-tech">${esc(p.tech.slice(0, 4).join(" · "))}</span>
                  </div>
                  <p class="other-row-desc">${esc(p.summary)}</p>
                </div>

                <div class="other-row-right">
                  ${
                    p.link
                      ? `<a class="work-ext" href="${p.link.href}" target="_blank" rel="noopener noreferrer">${esc(p.link.label)} ↗</a>`
                      : ""
                  }
                  <span class="work-year">${esc(p.year)}</span>
                </div>
              </article>`
              )
              .join("")}
          </div>
        </section>

        <!-- Chapter 3: How I Build & Stack -->
        <section class="block block--tinted" id="approach" aria-labelledby="approach-heading">
          <div class="text-split">
            <div>
              <h2 class="block-heading" id="approach-heading">${esc(profile.philosophy.heading)}</h2>
              ${profile.philosophy.paragraphs
                .map((para) => `<p class="story-copy">${esc(para)}</p>`)
                .join("")}
            </div>

            <div>
              <h2 class="block-heading">Stack</h2>
              <div class="stack-list">
                ${stack
                  .map(
                    (row) => `
                  <div class="stack-row">
                    <span class="stack-label">${esc(row.label)}</span>
                    <span class="stack-items">${esc(row.items)}</span>
                  </div>`
                  )
                  .join("")}
              </div>
            </div>
          </div>
        </section>

        <!-- Chapter 4: Internship / Experience -->
        <section class="block" id="experience" aria-labelledby="exp-heading">
          <div class="story-split story-split--photo-left">
            <div class="story-body">
              <h2 class="block-heading" id="exp-heading">Experience</h2>

              <div class="entry-list">
                ${experience
                  .map(
                    (item) => `
                  <div class="intern-entry">
                    <div class="intern-head">
                      <p class="entry-title">
                        ${esc(item.role)} <span class="entry-org">at ${esc(item.org)}</span>
                      </p>
                      <span class="entry-period">${esc(item.period)} · ${esc(item.location)}</span>
                    </div>
                    <ul class="intern-points">
                      ${item.points.map((pt) => `<li>${esc(pt)}</li>`).join("")}
                    </ul>
                  </div>`
                  )
                  .join("")}
              </div>
            </div>

            <button
              type="button"
              class="story-photo story-photo--landscape"
              data-photo-key="intern"
              aria-label="Open photo: ${esc(profile.internPhoto.alt)}"
            >
              <img
                src="${profile.internPhoto.src}"
                alt="${esc(profile.internPhoto.alt)}"
                style="object-position: ${profile.internPhoto.position}"
                loading="lazy"
                decoding="async"
              />
              <span class="story-photo-label">${esc(profile.internPhoto.caption)}</span>
            </button>
          </div>
        </section>

        <!-- Chapter 5: Education -->
        <section class="block" id="education" aria-labelledby="edu-heading">
          <div class="story-split story-split--photo-right">
            <div class="story-body">
              <h2 class="block-heading" id="edu-heading">Education</h2>

              <div class="entry-list">
                ${education
                  .map(
                    (edu) => `
                  <div class="entry">
                    <span class="entry-period">${esc(edu.period)}</span>
                    <div>
                      <p class="entry-title">
                        ${esc(edu.degree)}
                        <span class="entry-org">
                          · ${
                            edu.schoolUrl
                              ? `<a class="ul-link" href="${edu.schoolUrl}" target="_blank" rel="noopener noreferrer">${esc(edu.school)}</a>`
                              : esc(edu.school)
                          }
                        </span>
                      </p>
                      <p class="entry-detail">${esc(edu.detail)}</p>
                    </div>
                  </div>`
                  )
                  .join("")}
              </div>
            </div>

            <button
              type="button"
              class="story-photo story-photo--landscape"
              data-photo-key="campus"
              aria-label="Open photo: ${esc(profile.campusPhoto.alt)}"
            >
              <img
                src="${profile.campusPhoto.src}"
                alt="${esc(profile.campusPhoto.alt)}"
                style="object-position: ${profile.campusPhoto.position}"
                loading="lazy"
                decoding="async"
              />
              <span class="story-photo-label">${esc(profile.campusPhoto.caption)}</span>
            </button>
          </div>
        </section>
      </main>

      <footer class="footer">
        <div class="footer-left">
          <a class="ul-link" href="mailto:${profile.email}">${esc(profile.email)}</a>
          <button type="button" class="copy-inline" id="copy-email" data-email="${profile.email}">copy</button>
        </div>
        <div class="footer-right">
          ${profile.socials
            .map(
              (s) =>
                `<a href="${s.href}" target="_blank" rel="noopener noreferrer">${esc(s.label)}</a>`
            )
            .join("")}
          <a href="${profile.cvUrl}" target="_blank" rel="noopener">CV</a>
          <span>&copy; ${new Date().getFullYear()}</span>
        </div>
      </footer>
    </div>

    <div class="drawer-backdrop" id="drawer-backdrop" hidden></div>
    <aside class="drawer" id="mobile-drawer" aria-label="Mobile navigation" aria-hidden="true">
      <div class="drawer-head">
        <span class="site-name">${esc(profile.name)}</span>
        <button type="button" class="drawer-close" id="menu-close" aria-label="Close menu">Close</button>
      </div>

      <nav class="drawer-nav">
        <a href="#work" data-drawer-link>Work</a>
        <a href="#approach" data-drawer-link>How I Build</a>
        <a href="#experience" data-drawer-link>Experience</a>
        <a href="#education" data-drawer-link>Education</a>
      </nav>

      <div class="drawer-foot">
        <a class="cv-pill" href="${profile.cvUrl}" target="_blank" rel="noopener">View CV (PDF) ↗</a>
        <div class="drawer-links">
          ${profile.socials
            .map(
              (s) =>
                `<a class="ul-link" href="${s.href}" target="_blank" rel="noopener noreferrer">${esc(s.label)} ↗</a>`
            )
            .join("")}
          <a class="ul-link" href="mailto:${profile.email}">Email</a>
        </div>
      </div>
    </aside>

    <dialog class="modal" id="project-modal" aria-labelledby="modal-title">
      <div class="modal-inner">
        <div class="modal-top">
          <span class="modal-year" id="modal-year"></span>
          <button type="button" class="modal-close" id="modal-close">Close</button>
        </div>
        <div class="modal-body" id="modal-body">
          <div class="modal-img-wrap" id="modal-img-wrap" hidden>
            <img id="modal-img" src="" alt="" />
          </div>
          <h2 class="modal-title" id="modal-title"></h2>
          <p class="modal-desc" id="modal-desc"></p>
          <ul class="modal-list" id="modal-list"></ul>
          <div class="modal-meta">
            <span id="modal-tech"></span>
            <span id="modal-link"></span>
          </div>
        </div>
      </div>
    </dialog>

    <dialog class="lightbox" id="photo-lightbox" aria-label="Full photograph">
      <figure class="lightbox-figure">
        <img id="lightbox-img" src="" alt="" />
        <div class="lightbox-bar">
          <figcaption id="lightbox-caption"></figcaption>
          <button type="button" class="lightbox-close" id="lightbox-close">Close</button>
        </div>
      </figure>
    </dialog>
  `;
}
