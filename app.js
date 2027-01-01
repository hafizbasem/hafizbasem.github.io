const PROJECTS = [
  {
    name: "sovereign-winrust-setup",
    title: "Sovereign WinRust Setup",
    version: "v2.4.0",
    category: "systems",
    badge: "Flagship · Rust + Blood",
    flagship: true,
    description:
      "Zero-format, WinRust-first Pure-Rust + Blood v0.0.30 Windows 11 suite: Oxid & Caelestia Liquid Glass Dock, Dynamic Island, 120Hz, SHA-256 verified mods, caps:[] Blood formal policy verifier, single-binary blood-browser MCP & optional ArtCraft Office.",
    stack: ["PowerShell", "Rust", "Blood 0.0.30", "WinRust", "GitHub Actions"],
    repo: "https://github.com/hafizbasem/sovereign-winrust-setup",
    live: "https://hafizbasem.github.io/sovereign-winrust-setup/"
  },
  {
    name: "opencode-ecosystem",
    title: "OpenCode Computer-Use Ecosystem",
    version: "v19.0.0",
    category: "systems",
    badge: "43 Rust Crates · 15 Blood",
    flagship: true,
    description:
      "Full-stack autonomous computer-use engineering suite: 43 Rust crates, 15 Blood formal packages (49/49 VM tests), 88 native MCP tools, 20 agents, 62 skills & 0-CAPTCHA SearXNG Hydra.",
    stack: ["Rust", "Blood", "MCP", "AI Agents", "SearXNG"],
    repo: "https://github.com/hafizbasem/opencode-ecosystem",
    live: ""
  },
  {
    name: "nexus-llm-workbench",
    title: "Nexus LLM Workbench",
    version: "v3.0.0",
    category: "ai",
    badge: "SSE · Arena · Eval Lab",
    flagship: true,
    description:
      "Strict-TS Next.js 15 + React 19 AI studio featuring wired Circuit-Breaker Failover SSE streaming, Side-by-Side Arena, Interactive Eval Lab, {{var}} templates, OpenAPI 3.1 & Docker.",
    stack: ["Next.js 15", "React 19", "TypeScript", "OpenAPI 3.1", "Docker"],
    repo: "https://github.com/hafizbasem/nexus-llm-workbench",
    live: "https://hafizbasem.github.io/nexus-llm-workbench/"
  },
  {
    name: "hydra-quant-engine",
    title: "Hydra Quant Engine",
    version: "v3.0.0",
    category: "ai",
    badge: "Quant · VaR · Stress Lab",
    flagship: true,
    description:
      "Zero-dependency Python 3.12+ quantitative trading engine: 4 grid topologies, Bootstrap Monte Carlo VaR/CVaR, Walk-Forward Optimizer, Risk-Parity Portfolio, Flash Crash Stress Lab & Binance Testnet.",
    stack: ["Python 3.12", "Monte Carlo", "Walk-Forward", "Pytest", "Docker"],
    repo: "https://github.com/hafizbasem/hydra-quant-engine",
    live: "https://hafizbasem.github.io/hydra-quant-engine/"
  },
  {
    name: "windows-agent-control-plane",
    title: "Windows Agent Control Plane",
    version: "v3.4.0",
    category: "ai",
    badge: "MCP · DPAPI · Guardian",
    flagship: true,
    description:
      "Zero-dependency Node.js 24 LTS + SQLite WAL multi-machine Windows 11 AI agent control plane with 13-tool MCP 2025-11-25 bridge, DPAPI vault, Runtime Guardian & 119 passing tests.",
    stack: ["Node.js 24", "SQLite WAL", "MCP", "DPAPI", "PowerShell"],
    repo: "https://github.com/hafizbasem/windows-agent-control-plane",
    live: "https://hafizbasem.github.io/windows-agent-control-plane/"
  },
  {
    name: "yokdil-fen-atolyesi",
    title: "YÖKDİL Science Study Studio",
    version: "v4.2.0",
    category: "web",
    badge: "Offline-First PWA",
    description:
      "Paper & Ink exam study PWA with 3 independent device shells, Pomodoro 25/5 focus timer, SM-2 spaced-repetition flashcards, performance analytics, S-Pen scratchpad & QR sync.",
    stack: ["Vanilla JS", "PWA", "SM-2", "Service Worker"],
    repo: "https://github.com/hafizbasem/yokdil-fen-atolyesi",
    live: "https://hafizbasem.github.io/yokdil-fen-atolyesi/"
  },
  {
    name: "umrah-market-analytics",
    title: "Umrah Market Analytics",
    version: "v2.5.0",
    category: "intel",
    badge: "Market Intel & PWA",
    description:
      "Standalone RTL Arabic/English market intelligence dashboard with interactive Package Value Calculator, live SVG seasonal price curve, Excel UTF-8 CSV exporter & offline PWA.",
    stack: ["Vanilla JS", "SVG Charts", "PWA", "RTL/EN"],
    repo: "https://github.com/hafizbasem/umrah-market-analytics",
    live: "https://hafizbasem.github.io/umrah-market-analytics/"
  },
  {
    name: "saudi-residency-program",
    title: "Saudi Residency Program Guide",
    version: "v2.2.0",
    category: "web",
    badge: "TR / AR / EN PWA",
    description:
      "Mobile-first trilingual eligibility guide featuring a multi-currency (USD/TRY/SAR) Family Budget Simulator, printable summary, timeline tracker & real-time executive portal.",
    stack: ["React 19", "Vite", "PWA", "Firestore"],
    repo: "https://github.com/hafizbasem/saudi-residency-program",
    live: "https://hafizbasem.github.io/saudi-residency-program/"
  },
  {
    name: "royalmice.net",
    title: "Royal MICE Intelligence & Social CRM",
    version: "v2.5.0",
    category: "intel",
    badge: "B2B Liquid Glass CRM",
    description:
      "Zero-dependency Istanbul conference & gala decision-maker CRM featuring global Ctrl+K Command Palette, .ics follow-up calendar invite generator & print-ready executive brief.",
    stack: ["HTML5", "CSS3", "Vanilla JS", "JSON Schema CI"],
    repo: "https://github.com/hafizbasem/royalmice.net",
    live: "https://hafizbasem.github.io/royalmice.net/"
  },
  {
    name: "zizo-car-accessories",
    title: "Zizo Automotive Showcase",
    version: "v2.2.0",
    category: "web",
    badge: "Thermal Lab & Motion",
    description:
      "Dark-mode RTL Arabic automotive showcase featuring an interactive 48°C Ceramic Thermal Tint Lab & Package Bundle Estimator, before/after slider, GSAP & Lenis.",
    stack: ["React 19", "TypeScript", "Tailwind v4", "GSAP", "PWA"],
    repo: "https://github.com/hafizbasem/zizo-car-accessories",
    live: "https://hafizbasem.github.io/zizo-car-accessories/"
  },
  {
    name: "adham-ai-offers",
    title: "Adham AI Offers Archive",
    version: "v1.0.0",
    category: "intel",
    badge: "RTL Arabic Mobile PWA",
    description:
      "Mobile-first RTL Arabic Umrah & Hajj offers archive PWA with instant category filtering, shareable package cards & offline caching.",
    stack: ["HTML5", "CSS3", "Vanilla JS", "RTL PWA"],
    repo: "https://github.com/hafizbasem/adham-ai-offers",
    live: ""
  }
];

let activeCategory = "all";
let searchQuery = "";
const liveStars = {};

const grid = document.getElementById("projectGrid");
const searchInput = document.getElementById("projectSearch");
const statTotal = document.getElementById("statTotal");

if (statTotal) statTotal.textContent = String(PROJECTS.length);

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderProjects() {
  if (!grid) return;
  const q = searchQuery.trim().toLowerCase();
  const filtered = PROJECTS.filter((p) => {
    const catOk = activeCategory === "all" || p.category === activeCategory;
    if (!catOk) return false;
    if (!q) return true;
    const hay = `${p.name} ${p.title} ${p.version} ${p.description} ${p.badge} ${p.stack.join(" ")}`.toLowerCase();
    return hay.includes(q);
  });

  if (!filtered.length) {
    grid.innerHTML = `<div class="pillar-card"><p class="muted">No matching projects found for "${escapeHtml(searchQuery)}".</p></div>`;
    return;
  }

  grid.innerHTML = filtered
    .map((p) => {
      const stars = liveStars[p.name];
      const starBadge = typeof stars === "number" ? `<span class="tag">★ ${stars}</span>` : "";
      return `
      <article class="card">
        <div>
          <div class="card-top">
            <span class="cat-tag ${p.flagship ? "flagship-tag" : ""}">${escapeHtml(p.badge)}</span>
            <span class="tag" style="font-family:ui-monospace,Consolas,monospace;color:#7dd3fc;">${escapeHtml(p.version)}</span>
          </div>
          <h3>${escapeHtml(p.title)}</h3>
          <p>${escapeHtml(p.description)}</p>
          <div class="tags">
            ${starBadge}
            ${p.stack.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
          </div>
        </div>
        <div class="card-actions">
          <a class="card-link" href="${escapeHtml(p.repo)}" target="_blank" rel="noopener noreferrer">Source Code ↗</a>
          ${p.live ? `<a class="card-link live" href="${escapeHtml(p.live)}" target="_blank" rel="noopener noreferrer">Live Demo ↗</a>` : ""}
        </div>
      </article>`;
    })
    .join("");
}

document.querySelectorAll(".chip").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".chip").forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    activeCategory = btn.dataset.cat || "all";
    renderProjects();
  });
});

if (searchInput) {
  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value || "";
    renderProjects();
  });
}

// Graceful live GitHub API enrichment (stars count)
fetch("https://api.github.com/users/hafizbasem/repos?per_page=30")
  .then((r) => (r.ok ? r.json() : null))
  .then((repos) => {
    if (!Array.isArray(repos)) return;
    repos.forEach((r) => {
      if (r && r.name) liveStars[r.name] = r.stargazers_count || 0;
    });
    renderProjects();
  })
  .catch(() => {});

renderProjects();
