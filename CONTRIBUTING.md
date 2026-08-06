# Contributing to Arch Blueprint

Thank you for your interest in making Arch Blueprint better! This project is community-driven, and every contribution helps engineers around the world prepare for system design interviews.

## Ways to Contribute

### 1. Add a New Use Case / Topic

Want to add a topic not yet covered (e.g., "Design a Distributed Lock", "Design a Payment System")?

**Steps:**
1. Fork the repo
2. Open `index.html`
3. Add a new `<section>` following the existing pattern:

```html
<section id="your-topic-id" class="chapter">
  <div class="chapter-header">
    <span class="chapter-num">17</span>
    <h2>Your Topic Title</h2>
  </div>
  <p class="chapter-intro">
    A 2-3 sentence original introduction explaining what this system does
    and why it's an interesting design challenge.
  </p>

  <!-- Optional: Add an SVG diagram -->
  <div class="diagram-container">
    <h3 class="diagram-title">Architecture Overview</h3>
    <svg viewBox="0 0 900 300" class="arch-diagram">
      <!-- Your SVG diagram here -->
    </svg>
  </div>

  <!-- Key concepts as cards -->
  <div class="concepts-grid">
    <div class="concept-card">
      <h4>Concept Name</h4>
      <p>Explanation...</p>
    </div>
    <!-- More cards -->
  </div>

  <!-- Takeaways -->
  <div class="takeaways">
    <h3>Key Takeaways</h3>
    <ul>
      <li>Takeaway point 1</li>
      <li>Takeaway point 2</li>
    </ul>
  </div>

  <!-- Community notes placeholder -->
  <div class="community-notes">
    <h3>Community Notes</h3>
    <p class="placeholder-text">
      Share your experience. <a href="CONTRIBUTING.md">Contribute here</a>.
    </p>
  </div>
</section>
```

4. Add a nav link in the sidebar `<ul class="nav-list">`
5. Submit a pull request

### 2. Add Community Notes

Share real-world experience, interview tips, or production war stories for any existing topic.

**Format:** Add your note inside the `<div class="community-notes">` section of the relevant chapter. Use this structure:

```html
<div class="community-note">
  <strong>@your-github-username</strong> — <em>Interview at Company X</em>
  <p>Your experience or tip here. Keep it concise and actionable.</p>
</div>
```

### 3. Improve Diagrams

Our SVG diagrams follow these conventions:
- **Theme-aware color tokens (use these, not raw hex).** Fill nodes with CSS variables so they adapt to light/dark mode:
  `var(--dg-server)` (web/app servers), `var(--dg-db)` (databases), `var(--dg-cache)` (caches), `var(--dg-cdn)` (CDN), `var(--dg-lb)` (load balancers / decision diamonds), `var(--dg-queue)` (queues), `var(--dg-client)` (clients/users), `var(--dg-dns)` (DNS), `var(--dg-worker)` (workers), `var(--dg-service)` (logical services), `var(--dg-fail)` (failure/error). Node labels use `fill="var(--dg-node-label)"`; captions and secondary text use `fill="var(--text-muted)"`; arrows use `stroke="var(--dg-arrow)"`. Never hard-code a hex fill — it will not switch with the theme.
- **Style:** Rounded rectangles (`rx="8"`), label text via the tokens above. Wrap each `<g>` node in `class="diagram-node"` for the hover effect.
- **Responsive:** Use `viewBox` for sizing, no fixed width/height attributes. Wrap wide tables in `<div class="table-scroll">…</div>` so they scroll instead of overflowing the page.
- **Arrows:** Define `<marker>` arrow heads inside each SVG's own `<defs>`, and give every marker a **globally unique `id`** (marker IDs are shared across the whole page) — prefix by diagram, e.g. `id="s1a"`.
- **Progressive teaching (preferred for multi-step topics):** wrap a sequence of steps in `<div class="diagram-steps">`, one `<div class="diagram-step">` per step, each with a `diagram-step-title`, a one-line `diagram-step-trigger` naming the bottleneck, and its own diagram. Use `<div class="diagram-pair">` with `.dg-tag.dg-bad` / `.dg-tag.dg-good` chips for "wrong vs right" comparisons, and numbered `<circle>` badges on arrows for request-flow order. See Chapter 1 for the full pattern.

### 4. Fix Issues

- Typos or grammar fixes
- Accessibility improvements
- Mobile responsiveness issues
- Browser compatibility fixes

## Guidelines

### Content Rules

- **All content must be original.** Do not copy from books, articles, or other sources.
- System design concepts are general knowledge — write your own explanations.
- Keep explanations concise and practical. Favor clarity over comprehensiveness.
- Use simple language. This resource should be accessible to engineers at all levels.

### Code Style

- **No build tools or frameworks.** This project uses vanilla HTML, CSS, and JavaScript.
- Keep the single-file structure. All chapters live in `index.html`.
- Follow existing naming conventions for CSS classes and IDs.
- Test in both light and dark mode.
- Test on mobile (< 900px viewport width).

### Pull Request Process

1. Fork the repository
2. Create a feature branch (`git checkout -b add-payment-system-topic`)
3. Make your changes
4. Test locally by opening `index.html` in a browser
5. Commit with a clear message (`git commit -m "Add payment system design topic"`)
6. Push and create a pull request
7. Describe what you added/changed in the PR description

### What Makes a Good Contribution

- **Practical:** Focuses on concepts that come up in real interviews
- **Visual:** Includes a diagram where possible
- **Concise:** Gets to the point without excessive text
- **Original:** Written in your own words, not copied

## Topic Ideas for New Contributors

Here are some topics we'd love to see added:

- Design a Payment System
- Design a Distributed Lock Service
- Design a Metrics/Monitoring System
- Design a Ride-Sharing Service
- Design an E-Commerce Platform
- Design a Distributed Task Scheduler
- Design a Search Engine
- Design a Social Graph
- Design a Recommendation System
- Design an Email Service

Pick one and submit a PR!

## Questions?

Open a GitHub Issue if you have questions about contributing. We're happy to help.

---

*Every contribution, no matter how small, makes this resource better for everyone. Thank you!*
