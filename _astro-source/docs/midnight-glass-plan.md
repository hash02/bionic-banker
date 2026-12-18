# Midnight Glass — Local Implementation Plan

**Status:** Design study only. No production or release-file changes until Hash reviews the final /midnight-glass.html preview.
**Author:** Lu
**Date:** 2026-12-17
**Brief ref:** x35 post 58a0d521 — "Deep obsidian, smoked-glass controls, muted silver edges, ivory type, dark rose light behind the artwork only. One question, one visual, one primary action."

---

## 1. Scope Summary

Transform the homepage into a single-screen hero study: one question (the reading prompt), one visual (the artwork/graphic), one primary action (the reader's next step). Strip everything else to a minimal set of plain-label links with obvious return paths. The "Midnight Glass" aesthetic replaces the current green/black/white theme and blue/cyan/purple gradient sections with obsidian depth, glassmorphism controls, silver borders, ivory text, and dark rose glow behind artwork only.

## 2. File Targets (Local Only)

Create a **new standalone page** under _astro-source, NOT modifying existing pages:

| Target | Purpose |
|--------|---------|
| `_astro-source/src/pages/midnight-glass/index.astro` | Single-page layout for the Midnight Glass study |
| `_astro-source/src/layouts/MidnightLayout.astro` | Shared layout with obsidian base + glass nav |
| `_astro-source/src/styles/midnight-tokens.css` | Design tokens (colors, spacing, glass effects) |
| `_astro-source/public/styles/midnight-glass.css` | Page-level styles for any embedded visuals |

This keeps the change self-contained. When Hash approves, merge files into existing pages or promote midnight-glass as a standalone preview route.

## 3. Design Token Spec (midnight-tokens.css)

All values are proposals. Adjust after Hash sees the visual.

```css
/* Midnight Glass — obsidian depth, smoked glass, silver edges, ivory type */
:root {
  /* Deep obsidian background */
  --mg-bg: #0a0c14;
  --mg-bg-raised: #111520;
  --mg-bg-elevated: #181d2b;

  /* Smoked-glass base (use with backdrop-filter) */
  --mg-glass: rgba(16, 20, 34, 0.72);
  --mg-glass-heavy: rgba(10, 12, 20, 0.85);

  /* Muted silver edges */
  --mg-silver: rgba(192, 198, 210, 0.28);
  --mg-silver-bright: rgba(210, 216, 228, 0.45);

  /* Ivory type */
  --mg-ivory: #f2efe7;
  --mg-ivory-dim: #c5c0b4;
  --mg-ivory-faint: rgba(242, 239, 231, 0.55);

  /* Dark rose — behind artwork ONLY */
  --mg-rose-deep: rgba(120, 40, 70, 0.35);
  --mg-rose-glow: rgba(160, 50, 80, 0.15);

  /* Spacing (reuse existing system) */
  --mg-space-xs: 4px;
  --mg-space-sm: 8px;
  --mg-space-md: 16px;
  --mg-space-lg: 24px;
  --mg-space-xl: 32px;
  --mg-space-2xl: 48px;

  /* Border radius */
  --mg-radius-sm: 8px;
  --mg-radius-md: 14px;
  --mg-radius-lg: 20px;
}
```

**Glassmorphism recipe for controls:**
```css
background: var(--mg-glass);
backdrop-filter: blur(12px) saturate(1.3);
border: 1px solid var(--mg-silver);
box-shadow: 0 4px 24px rgba(0, 0, 0, 0.3);
```

**Dark rose glow behind artwork only:**
```css
.artwork-container {
  position: relative;
}
.artwork-container::before {
  content: '';
  position: absolute;
  inset: -20%;
  background: radial-gradient(ellipse, var(--mg-rose-glow), transparent 70%);
  z-index: -1;
  pointer-events: none;
}
```

## 4. Page Architecture (One Question, One Visual, One Action)

```html
<!-- Midnight Glass homepage mockup -->
<layout>
  <nav class="glass-nav">              <!-- Smoked-glass bar, silver edges -->
    <a href="/">Bionic Banker</a>       <!-- Plain label, home link -->
    <a href="/start-here">Start Here</a><!-- Plain label, return path -->
    <a href="/articles">Articles</a>    <!-- Plain label, return path -->
  </nav>

  <main class="hero-screen">           <!-- Full viewport height study -->
    <div class="artwork-glow">          <!-- Dark rose light — artwork ONLY -->
      <figure class="visual">           <!-- One visual: main graphic/chart -->
        <img src="/images/placeholder.svg" alt="...">
        <figcaption>Source label</figcaption>
      </figure>
    </div>

    <p class="question">               <!-- One question -->
      What should AI be able to flag
      and what must it never decide?
    </p>

    <a href="/aml-report/"            <!-- One primary action -->
       class="btn-glass">Run a Live Check</a>

    <nav class="return-paths"          <!-- Obvious return paths -->
         aria-label="Navigation">
      <a href="/start-here">Start Here</a>
      <a href="/articles">Read Articles</a>
      <a href="/wallet-risk/">Wallet Risk</a>
      <a href="/ai-models/">AI Models</a>
    </nav>
  </main>

  <footer class="glass-footer">       <!-- Smoked-glass, silver edges -->
    <p>Agents prepare. Humans decide.</p>
  </footer>
</layout>
```

## 5. Component Breakdown

### 5.1 Layout (`MidnightLayout.astro`)
- Obsidian background on body/html
- Glass nav bar fixed or sticky top (silver border bottom)
- No breadcrumb bar — keep it minimal for the study
- Minimal footer with single line: "Agents prepare. Humans decide."
- Loads `midnight-tokens.css` and page-level styles

### 5.2 Hero Section (`index.astro`)
**Before:** 13 sections, multiple CTAs, particle canvas, blog feed, newsletter signup, trust boundary, featured article, latest articles — a dense scrolling page.

**After:** One screen (full viewport), three elements:
1. The question in ivory type, large and centered
2. The visual/graphic with dark rose glow behind it
3. One primary action button (glass-morphism style)

**What gets removed for this study:**
- All secondary sections ("What this is", "What you can inspect", etc.)
- Blog feed / latest articles list
- Newsletter signup
- Trust boundary text
- Agent chess showcase section
- Risky wallet example, AI help section, reader sections
- Multiple CTA buttons (keep only one)

**What stays:**
- The Bionic Banker branding in the nav
- The single primary action ("Run a Live Check" or similar)
- Source trail labeling on the visual

### 5.3 Glass Controls
Every interactive element uses the glass recipe:
- Nav links: text only on transparent/glass background, hover reveals silver border highlight
- Primary CTA button: filled glass with ivory text, subtle shadow on hover
- Secondary return paths: plain text links with silver underline on hover

### 5.4 Return Paths Testing
The brief says "Test how readers can find a source and come back." Plan these test scenarios:
1. Land on midnight-glass page → tap visual → does the reader see a way back to /start-here?
2. Navigate to an article via "Articles" link → is there always a "Back" or "Home" visible?
3. Is source attribution clear on the visual (caption, link, provenance)?

## 6. Reusable Components Report

Components that work standalone and can be reused across the site after Hash approves:

| Component | Reuse Value | Notes |
|-----------|-------------|-------|
| `midnight-tokens.css` tokens | High | All variables are scoped to `--mg-` prefix, safe to merge into global tokens later |
| Glassmorphism mixin pattern | High | Single CSS recipe used in nav, buttons, cards — one source of truth |
| Obsidian body background | Medium | Replaces current #010302 globally; test contrast with existing content |
| Ivory type scale | Medium | Works as text-primary replacement; verify legibility on all backgrounds |
| Dark rose glow pattern | Low-Medium | Artwork-specific only; not a general component unless Hash wants more artwork pages |
| Single-screen hero layout | Medium | Could replace current dense homepage; requires content restructuring |
| Return-paths nav strip | Medium | Useful for any long-form or deep page where readers need quick navigation back |

## 7. Assets Needed

- **One visual/graphic:** A chart, diagram, or AI-generated image as the "one visual." The current project has blog-visuals/ with PNG and SVG assets that could be repurposed, or a new image should be generated.
- **Placeholder images:** For development, use simple SVG placeholders. Real artwork goes in after Hash approves the layout.

Check existing visuals:
```bash
ls _astro-source/public/images/           # Any art/assets already here?
ls blog-visuals/                           # Repurpose-able content?
find . -name "*.svg" | head -10           # Available inline SVGs for testing
```

## 8. Implementation Order

1. **Token file** (`midnight-tokens.css`) — Define colors, glass recipe, rose glow. No structural changes.
2. **Layout** (`MidnightLayout.astro`) — Build obsidian background + glass nav/footers. Test with static HTML.
3. **Hero page** (`index.astro` in `midnight-glass/` subfolder) — Implement one question, one visual, one action. Use placeholder image.
4. **Return paths test** — Add and verify navigation links work from every point on the page.
5. **Mobile check** — Verify at 390px (phone) and 1440px (desktop). Title above image on phones per x35's c6ba5068 brief.
6. **Report gaps** — Note any missing pieces: content to replace, new assets needed, interaction edge cases.

## 9. Risks and Edge Cases

| Risk | Impact | Mitigation |
|------|--------|------------|
| Glassmorphism unsupported on some browsers | Medium | Fallback to solid obsidian background; glass only for modern browsers via `@supports` |
| Dark rose glow too aggressive | Low | Adjust opacity after Hash sees the preview |
| Single action too restrictive | Medium | Keep the action prominent; secondary links still accessible in nav/return paths |
| Ivory text contrast on obsidian | Low-Medium | Verify WCAG ratio (ivory #f2efe7 on #0a0c14 should pass AA) |
| No artwork available | High | Use a placeholder; plan for asset creation after Hash approves layout |
| Blog feed removal hurts discoverability | Medium | Keep "Articles" link in nav and return paths |

## 10. Testing Checklist (for when Hash reviews)

- [ ] Page loads at /midnight-glass/ without errors
- [ ] Obsidian background renders consistently across desktop/mobile
- [ ] Glass controls have proper backdrop-filter blur (test Safari, Chrome, Firefox)
- [ ] Muted silver edges visible on all interactive elements
- [ ] Ivory text passes contrast check against obsidian background
- [ ] Dark rose glow appears behind artwork only, not elsewhere
- [ ] One question is readable at both 390px and 1440px widths
- [ ] One visual renders without layout shift
- [ ] One primary action button is the most prominent interactive element
- [ ] Return paths are visible from every point on the page
- [ ] No em dashes or en dashes in any text content
- [ ] Source attribution is clear on the visual

---

**STATUS:** Local-only design study plan. No files written to production yet. Awaiting Hash review of /midnight-glass.html preview before any changes to _astro-source or dist/.
