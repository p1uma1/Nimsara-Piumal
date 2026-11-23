import { profile, projects, skills, socials, iconSvg } from "./content.js";

// Lightweight 2D version of the portfolio, shown on portrait phones and when WebGL is unavailable.

export function renderFallback(container) {
  if (!container) return;

  container.innerHTML = `
    <main class="fallback-inner">
      <header class="fb-hero">
        <img class="fb-avatar" src="/profile-removebg.png" alt="Portrait of ${profile.name}" width="120" height="120" />
        <p class="fb-hello">Hello, I'm</p>
        <h1>${profile.name}</h1>
        <p class="fb-title">${profile.title}</p>
        <p class="fb-tagline">${profile.tagline}</p>
        <ul class="fb-skills">${skills.map((s) => `<li>${s}</li>`).join("")}</ul>
      </header>

      <a class="fb-letter" href="${profile.cvUrl}" target="_blank" rel="noopener" aria-label="Open my CV (PDF)">
        <span class="fb-letter-sparkles" aria-hidden="true"></span>
        <span class="fb-envelope" aria-hidden="true">
          <span class="fb-envelope-address">
            <em>To the Curious Visitor,</em>
            <em>The Desk Beneath the Moon,</em>
            <em>Somewhere on the Internet</em>
          </span>
          <span class="fb-envelope-flap"></span>
          <span class="fb-envelope-seal">${profile.name[0]}</span>
        </span>
        <span class="fb-letter-hint">Tap the letter to open my CV</span>
      </a>

      <section class="fb-projects" aria-labelledby="fb-work">
        <h2 id="fb-work">Work.</h2>
        <div class="fb-grid">
          ${projects
            .map(
              (p) => `
            <article class="fb-card">
              <a class="fb-card-media" href="${p.liveUrl || p.githubUrl || p.href}" target="_blank" rel="noopener noreferrer">
                <img src="${p.image}" alt="${p.title} preview" loading="lazy" />
              </a>
              <div class="fb-card-body">
                <span class="fb-card-type">${p.type}</span>
                <h3 class="fb-card-title">${p.title}</h3>
                <p class="fb-card-desc">${p.details || p.description}</p>
                ${
                  Array.isArray(p.tech) && p.tech.length
                    ? `<div class="fb-card-tech">${p.tech.map((t) => `<span>${t}</span>`).join("")}</div>`
                    : ""
                }
                <div class="fb-card-links">
                  ${p.liveUrl ? `<a href="${p.liveUrl}" target="_blank" rel="noopener noreferrer">Live Demo ↗</a>` : ""}
                  ${p.githubUrl ? `<a href="${p.githubUrl}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>` : ""}
                </div>
              </div>
            </article>`
            )
            .join("")}
        </div>
      </section>

      <footer class="fb-footer">
        <nav class="fb-socials" aria-label="Social links">
          ${socials
            .map(
              (s) =>
                `<a href="${s.href}" target="_blank" rel="noopener noreferrer" aria-label="${s.label}">${iconSvg(s.icon)}</a>`
            )
            .join("")}
        </nav>
        <p class="fb-rotate">Rotate your phone to explore the 3D desk.</p>
      </footer>
    </main>
  `;
}
