const PROJECTS = [
  {
    name: "sovereign-winrust-setup",
    title: "Sovereign WinRust Setup v2.0",
    category: "systems",
    badge: "Flagship · Pure-Rust",
    flagship: true,
    description:
      "Zero-format, WinRust-first 100% Pure-Rust Windows 11 workstation transformation with Liquid Glass Dock, Dynamic Island, 120Hz tuning, and AI-agent playbooks.",
    stack: ["PowerShell", "Rust", "WinRust", "GitHub Actions", "GitHub Pages"],
    repo: "https://github.com/hafizbasem/sovereign-winrust-setup",
    live: "https://hafizbasem.github.io/sovereign-winrust-setup/"
  },
  {
    name: "ajan-altyapi-kiti",
    title: "Ajan Altyapı Kiti v3.2",
    category: "ai",
    badge: "AI Control Plane",
    flagship: true,
    description:
      "Zero-dependency Node.js 24 LTS + SQLite WAL multi-machine Windows 11 AI agent control plane with 13-tool MCP 2025-11-25 bridge, DPAPI vault, Guardian & 119 tests.",
    stack: ["Node.js 24", "SQLite WAL", "MCP", "DPAPI", "PowerShell"],
    repo: "https://github.com/hafizbasem/ajan-altyapi-kiti",
    live: ""
  },
  {
    name: "yokdil-fen-atolyesi",
    title: "YÖKDİL Fen Bilimleri Çalışma Atölyesi",
    category: "web",
    badge: "Offline-First PWA",
    description:
      "Paper & Ink exam study PWA with 3 independent device shells (Mobile, Tablet, Desktop), 260+ tap-to-gloss science terms, S-Pen scratchpad, and serverless QR sync.",
    stack: ["Vanilla JS", "PWA", "Service Worker", "Firestore Template"],
    repo: "https://github.com/hafizbasem/yokdil-fen-atolyesi",
    live: "https://hafizbasem.github.io/yokdil-fen-atolyesi/"
  },
  {
    name: "saudi-residency-program",
    title: "Saudi Residency Program Guide",
    category: "web",
    badge: "TR / AR / EN PWA",
    description:
      "Mobile-first trilingual eligibility finder, cost breakdown, and preparation checklist paired with a real-time executive decision portal.",
    stack: ["React 19", "Vite", "PWA", "Firestore"],
    repo: "https://github.com/hafizbasem/saudi-residency-program",
    live: "https://hafizbasem.github.io/saudi-residency-program/"
  },
  {
    name: "royalmice.net",
    title: "Royal MICE Intelligence & Social CRM",
    category: "intel",
    badge: "B2B Liquid Glass CRM",
    description:
      "Zero-dependency Istanbul conference, trade fair, and corporate gala decision-maker intelligence suite with multi-page views and CI schema validation.",
    stack: ["HTML5", "CSS3", "Vanilla JS", "JSON Schema CI"],
    repo: "https://github.com/hafizbasem/royalmice.net",
    live: "https://hafizbasem.github.io/royalmice.net/"
  },
  {
    name: "zizo-car-accessories",
    title: "Zizo Car Accessories Showcase",
    category: "web",
    badge: "Motion & RTL Storefront",
    description:
      "Dark-mode RTL Arabic automotive styling & thermal-tint showcase featuring GSAP timelines, Lenis smooth scroll, before/after slider, and interactive booking wizard.",
    stack: ["React 19", "TypeScript", "Tailwind v4", "GSAP", "Lenis"],
    repo: "https://github.com/hafizbasem/zizo-car-accessories",
    live: "https://hafizbasem.github.io/zizo-car-accessories/"
  },
  {
    name: "abag-ai-chat",
    title: "ABAG Multi-Model AI Chat",
    category: "ai",
    badge: "Next.js 15 + LLM",
    description:
      "Next.js 15 + React 19 + Tailwind CSS v4 conversational AI platform with modular xAI Grok and Anthropic Claude service integrations.",
    stack: ["Next.js 15", "React 19", "TypeScript", "Tailwind v4"],
    repo: "https://github.com/hafizbasem/abag-ai-chat",
    live: ""
  },
  {
    name: "project-hydra-trading-bot",
    title: "Project Hydra Trading Engine",
    category: "ai",
    badge: "Algorithmic Engine",
    description:
      "Modular Python AI-assisted crypto grid trading and CoinMarketCap reversal analysis framework built Binance Testnet-first with Pydantic SecretStr config.",
    stack: ["Python", "Pydantic", "Binance API", "AI Analysis"],
    repo: "https://github.com/hafizbasem/project-hydra-trading-bot",
    live: ""
  },
  {
    name: "turkey-umrah-market-research-ar",
    title: "Turkey Umrah Market Research (2025–2027)",
    category: "intel",
    badge: "Market Intelligence",
    description:
      "Standalone RTL Arabic market intelligence dashboard and interactive seasonal price calendar analyzing the Turkish Umrah travel market.",
    stack: ["Vanilla JS", "JSON", "RTL Typography", "GitHub Pages"],
    repo: "https://github.com/hafizbasem/turkey-umrah-market-research-ar",
    live: "https://hafizbasem.github.io/turkey-umrah-market-research-ar/"
  }
];

let activeCategory = "all";
let searchQuery = "";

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
    const hay = `${p.name} ${p.title} ${p.description} ${p.badge} ${p.stack.join(" ")}`.toLowerCase();
    return hay.includes(q);
  });

  if (!filtered.length) {
    grid.innerHTML = `<div class="pillar-card"><p class="muted">No matching projects found for "${escapeHtml(searchQuery)}".</p></div>`;
    return;
  }

  grid.innerHTML = filtered
    .map(
      (p) => `
      <article class="card">
        <div>
          <div class="card-top">
            <span class="cat-tag ${p.flagship ? "flagship-tag" : ""}">${escapeHtml(p.badge)}</span>
          </div>
          <h3>${escapeHtml(p.title)}</h3>
          <p>${escapeHtml(p.description)}</p>
          <div class="tags">
            ${p.stack.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
          </div>
        </div>
        <div class="card-actions">
          <a class="card-link" href="${escapeHtml(p.repo)}" target="_blank" rel="noopener noreferrer">Source Code ↗</a>
          ${p.live ? `<a class="card-link live" href="${escapeHtml(p.live)}" target="_blank" rel="noopener noreferrer">Live Demo ↗</a>` : ""}
        </div>
      </article>`
    )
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

renderProjects();
