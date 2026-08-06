# ⬡ Arch Blueprint

**An interactive, open-source visual guide to mastering system design — built by the community, for the community.**

🔗 **[Live Demo →](#)** *(Update with your GitHub Pages URL after deployment)*

---

## What is this?

Arch Blueprint is a free, interactive web-based reference covering **16 core system design topics** with original explanations, architecture diagrams, and practical insights. It's designed for:

- **Interview preparation** — Quickly review system design patterns before your next interview
- **Learning** — Understand how large-scale systems are built, from basics to advanced patterns
- **Teaching** — Use as a visual aid for mentoring or study groups
- **Contributing** — Share your real-world experience and interview insights with the community

## Topics Covered

| # | Topic | Key Concepts |
|---|-------|-------------|
| 01 | Scaling Fundamentals | Load balancers, replication, caching, CDN, sharding |
| 02 | Estimation Techniques | QPS, storage, bandwidth, latency numbers |
| 03 | Interview Framework | 4-step approach: scope → design → deep dive → wrap up |
| 04 | Rate Limiter | Token bucket, leaking bucket, sliding window |
| 05 | Consistent Hashing | Hash ring, virtual nodes, minimal redistribution |
| 06 | Key-Value Store | CAP theorem, partitioning, replication, consistency |
| 07 | Unique ID Generator | UUID, ticket servers, Snowflake IDs |
| 08 | URL Shortener | Base62 encoding, redirects, read-heavy optimization |
| 09 | Web Crawler | URL frontier, BFS, politeness, deduplication |
| 10 | Notification System | Multi-channel delivery, queues, retry mechanisms |
| 11 | News Feed | Fanout-on-write vs fanout-on-read, hybrid approach |
| 12 | Chat System | WebSocket, message sync, presence detection |
| 13 | Search Autocomplete | Trie data structure, top-K queries |
| 14 | Video Platform | Transcoding pipeline, adaptive streaming, CDN delivery |
| 15 | Cloud Storage | Block-level sync, deduplication, conflict resolution |
| 16 | Keep Learning | Resources, engineering blogs, open-source projects |

## Features

- **Interactive SVG Diagrams** — Clean architecture diagrams with hover effects
- **Dark / Light Mode** — Toggle with one click, remembers your preference
- **Search** — Instantly filter topics by keyword (Ctrl/Cmd + K)
- **Responsive** — Works on desktop, tablet, and mobile
- **Community Notes** — Every topic has a section for community contributions
- **Zero Dependencies** — Pure HTML, CSS, JavaScript. No frameworks. No build step.

## Quick Start

```bash
# Clone the repo
git clone https://github.com/YOUR_USERNAME/arch-blueprint.git

# Open in browser — that's it!
open arch-blueprint/index.html
```

Or just open `index.html` in any browser. No server required.

## Deploy to GitHub Pages

1. Push the repo to GitHub
2. Go to **Settings → Pages**
3. Set source to **Deploy from a branch** → `main` → `/ (root)`
4. Your site will be live at `https://YOUR_USERNAME.github.io/arch-blueprint/`

## Contributing

We welcome contributions! See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

**Ways to contribute:**
- Add a new system design use case
- Share interview experiences and tips in Community Notes
- Improve or add architecture diagrams
- Fix typos or improve explanations
- Add new topics beyond the current 16

## Project Structure

```
arch-blueprint/
├── index.html          # Main page with all content
├── style.css           # Styling (dark/light themes, responsive)
├── app.js              # Interactivity (search, nav, toggles)
├── README.md           # This file
└── CONTRIBUTING.md     # How to contribute
```

## License

This project is licensed under the **MIT License** — see [LICENSE](LICENSE) for details.

All content is **original**. System design concepts are general engineering knowledge presented with fresh explanations and diagrams.

---

*Built with care for the engineering community.*
