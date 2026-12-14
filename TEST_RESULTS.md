# Phase 2 test results

## Browser and content checks

- Chromium rendered all 16 HTML pages at 1920, 1440, 1280, 1024, 768, 430, 390, and 360 pixels. Checks passed for viewport overflow, heading and navigation bounds, duplicate IDs, and the canonical URL on each page.
- Verified 70 unique internal URLs and assets. Eleven technology images and three certification badges decoded. Checked the keyboard skip link, mobile menu, cross-page anchor navigation, academic filter, and downloadable résumé over local HTTP interception. No local HTTP failures or JavaScript page errors were observed during the smoke test.
- Reviewed desktop and phone homepage screenshots and desktop and phone network diagrams in `qa/`. The diagram files include a full-size link and an expandable text description on each case study.
- The professionally named PDF is readable, contains one page, and matches the existing source PDF byte for byte. No newer approved PDF was available.
- The existing GitHub Pages site, public GitHub profile, and three Credly records returned HTTP 200. LinkedIn returned HTTP 403 to the automated request, so automated availability was inconclusive. The email link target was inspected without sending a message.
- Three Python unit tests passed for mock backup and delivery, empty-backup rejection, and invalid inventory labels. A separate mock run wrote and verified two sample configuration files. No live device or SFTP host was contacted.
- No framework build or lint command is configured. `git diff --check` passed. Chromium is the only browser engine used.

## Lighthouse

Lighthouse 13.8.0, default mobile profile, Chrome, local loopback HTTP server. These are local lab results and do not measure GitHub Pages production caching or real-user performance.

| Page | Performance | Accessibility | Best Practices | SEO | CLS |
|---|---:|---:|---:|---:|---:|
| Homepage | 95 | 100 | 100 | 100 | 0 |
| Enterprise Network Modernization | 100 | 100 | 100 | 100 | 0 |
| SAIS Care | 100 | 100 | 100 | 100 | 0 |

Earlier passes identified malformed project-header résumé links, unsized ribbon images, and mobile layout shift. These were corrected and the final scores above were measured again. Lighthouse accessibility results are automated checks. Physical devices, Safari, screen readers, and complete WCAG 2.2 AA conformance were outside this pass.
