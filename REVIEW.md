## Local Review for **uncommitted changes**

### Summary
This diff adds a full portfolio site scaffold — 6 client components, a data layer, and a Tailwind v4 theme — replacing the default Next.js template. The design follows the Hermes Agent reference (deep blue background, serif typography, glassmorphism, framer-motion animations) with a viewport-unit scaling system. The site structure and animations look correct, but there is one **critical** issue (layout collapse in production) and several performance/business-logic concerns.

### Issues Found
| Severity | File:Line | Issue |
|----------|-----------|-------|
| CRITICAL | page.tsx:14 | Missing `container-type` — cqw scaling collapses entire layout |
| WARNING | Contact.tsx:6-8 | Social links point to generic domains, not user profiles |
| WARNING | data/index.ts:7,15,23 | All project "View Case Study" links are `#` (no-ops) |
| WARNING | globals.css:24-31 | `backdrop-filter: blur(20px)` without compositor layer — GPU cost |
| WARNING | Nav.tsx:44 | Mobile menu conditional mount + animation = frame drop risk |
| WARNING | About.tsx:24,44 | 16 individual whileInView observers — scroll performance |
| SUGGESTION | globals.css:50-58 | Dead CSS utilities `scroll-section` / `scroll-section-visible` |
| SUGGESTION | About.tsx:30,44 | Inline delay computation on every render |

### Detailed Findings

- **File:** `src/app/page.tsx:14`
- **Confidence:** High
- **Problem:** `--u: calc(100cqw / 2360)` uses `cqw`, which requires `container-type: inline-size` on a parent. Without it, `cqw` evaluates to `0`, the entire scaling system becomes zero, and all components collapse to zero height/width in production.
- **Suggestion:** Add `container-type: inline-size` to the `.hermes-web` div, or replace `cqw` with `100vw` if viewport-relative sizing is acceptable.

- **File:** `src/components/Contact.tsx:6-8`
- **Confidence:** High
- **Problem:** GitHub and LinkedIn links point to `https://github.com` and `https://linkedin.com` — generic landing pages instead of the user's profile. In production these send visitors to a login/landing page.
- **Suggestion:** Replace with real profile URLs (e.g., `https://github.com/ngtanphuc`, `https://linkedin.com/in/ngtanphuc`).

- **File:** `src/data/index.ts:7,15,23`
- **Confidence:** High
- **Problem:** All three `project.link` values are `"#"`, making the "View Case Study →" links in Projects.tsx unscroll the page to top with no content.
- **Suggestion:** Populate each link with a real URL, or conditionally hide the link when the value is `"#"`.

- **File:** `src/app/globals.css:31`
- **Confidence:** High
- **Problem:** `backdrop-filter: blur(20px)` on glass utilities without `will-change: transform` forces the browser to repaint the element and all 20px of surrounding content on every scroll/frame. Used on Nav menu, Hero CTA, Project hover overlays, tech tags, and Contact buttons.
- **Suggestion:** Add `will-change: transform` to `.glass`/`.glass-hover`, and reduce blur radius to 8-12px for decorative elements.

- **File:** `src/components/Nav.tsx:44`
- **Confidence:** High
- **Problem:** The mobile menu `<motion.div>` is conditionally mounted (`{open && (...)}`). Each open triggers a synchronous DOM insert + framer-motion first-frame animation inside the same render task, risking dropped frames on low-end devices.
- **Suggestion:** Keep the menu always-mounted with `AnimatePresence` to decouple DOM insertion from animation, or use `display`/`opacity` toggling instead of conditional mount.

- **File:** `src/components/About.tsx:24,44`
- **Confidence:** High
- **Problem:** 8 skill items × 2 motion elements each = 16 individually registered IntersectionObserver entries in one section. Scroll evaluation cost grows linearly.
- **Suggestion:** Use a single parent `whileInView` with `staggerChildren` variants to reduce observer count to 1-2.

- **File:** `src/app/globals.css:50-58`
- **Confidence:** High
- **Problem:** `@utility scroll-section` and `@utility scroll-section-visible` are defined but never referenced by any `className` in any component — all scroll animations use framer-motion.
- **Suggestion:** Remove both dead utility blocks.

- **File:** `src/components/About.tsx:30,44`
- **Confidence:** High
- **Problem:** Inline `delay: i * 0.1` computation on every render prevents `React.memo` optimization. Combined with 16 motion elements, this creates per-render object allocation.
- **Suggestion:** Pre-compute configs outside the component or use `useMemo`.

### Recommendation
**NEEDS CHANGES** — The critical `container-type` bug will make the site render as a blank page in production. The social link and project link issues will ship broken navigation. Address critical and warning-level findings before deployment.

---

Would you like me to fix all the issues found?
