# Implementation report

## Executive summary

Reorganized the homepage around enterprise network and infrastructure engineering and retained the dark navy and cyan visual identity. The homepage includes a shorter hero, a professional descriptor, an achievement dashboard, six flagship projects, an expandable and filterable project directory, technical expertise, a chronological experience timeline, certifications, About and Education, contact, and a simplified footer. The existing hero artwork is illustrative.

## Files

- **Modified** — `index.html`, `network-theme.css`, and all 12 pre-existing HTML files in `projects/`.
- **Created** — `projects/active-directory-migration.html`, `projects/disaster-recovery-infrastructure.html`, `projects/wireless-infrastructure-migration.html`, `portfolio.css`, `project-layout.css`, `project-navigation.js`, `favicon.svg`, `portfolio-reference-art.webp`, and `Tatenda_McGregor_Mbinda_Resume.pdf`.
- **Review artifacts** — `portfolio-pre-optimization-backup.zip`, the six PNGs in `qa/`, and four project documentation files.
- The professionally named résumé copy is byte-identical to the original approved PDF. The original PDF and portrait are retained.

## Components and content

- Sticky navigation with mobile menu, scroll highlighting, keyboard focus, résumé download, and existing contact icons.
- Eleven technologies in the ribbon, with the existing eight reference logos and text wordmarks for Python, Sophos, and SolarWinds. Expertise cards distinguish professional work, academic projects, and learning interests.
- Six flagship studies on network modernization, Active Directory, 802.1X, backup automation, SAIS Care, and firewall administration. Each includes a labeled, responsive logical flow. Three of the flagship thumbnails are original line illustrations.
- Wireless and disaster recovery studies added. Existing endpoint, SolarWinds, fleet-tracking, and academic studies remain available. All project pages have Previous Project, Next Project, and Back to Projects links.
- Résumé verification confirmed one page, GPA 3.91, and expected graduation in December 2026. The degree is not listed as completed. The three certifications link to public issuer portals, with individual status marked unverified until personal credential evidence is available.
- The authorization to publish a live SAIS Care demo could not be established. The cloud diagram stays at documented application-layer scope. No bank-specific configurations, vendor identities, credentials, addresses, or real production topology were added.

## Verification

- Chromium responsive layout checks passed across 16 pages at 1920, 1440, 1280, 1024, 768, 390, and 360 pixels. Checks covered horizontal overflow, heading and navigation bounds, unique IDs, one main heading per page, and page descriptions.
- Verified internal files and anchors, featured tile navigation, case-study navigation, the expandable directory and academic category filter, keyboard skip link, mobile menu, and résumé download. Browser tests served local files through intercepted HTTP routes so download behavior matched an HTTP website without publishing it.
- Reviewed the desktop and mobile homepage, featured cards, experience, About, and case-study screenshots. Browser runs checked local runtime errors. Remote font, social profile, and email delivery behavior were outside the offline browser run.
- The WebP artwork is 188,120 bytes versus 1,847,051 bytes for the source PNG, about 90% smaller. The portrait is now a dimensioned, lazy-loaded resource. All project pages share one stylesheet and navigation script; the missing background request was removed.
- No build or lint command is configured for this static project. Lighthouse and an automated WCAG scanner were unavailable in the installed toolchain. No Lighthouse, real-device, or WCAG-conformance score is claimed.
- Editorial assessment: 91/100, up from 76/100. See [PORTFOLIO_AUDIT.md](PORTFOLIO_AUDIT.md) for the category scores and rationale.

## Run and publish

Open `index.html` directly for local review. For HTTP behavior, run `python -m http.server 8000` in the project folder and open `http://localhost:8000/`. Keep the homepage, stylesheets, script, favicon, WebP, portrait, résumé PDF, and `projects/` in the same relative layout when publishing. Keep the backup archive and review screenshots out of the public publishing source. See [REMAINING_TASKS.md](REMAINING_TASKS.md) before publishing. No remote push or deployment was performed.
