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
            <a class="fb-card" href="${p.href}" target="_blank" rel="noopener noreferrer">
              <img src="${p.image}" alt="" loading="lazy" />
              <span class="fb-card-type">${p.type}</span>
              <span class="fb-card-title">${p.title}</span>
              <span class="fb-card-desc">${p.description}</span>
            </a>`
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
