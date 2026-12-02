# Ashish Upadhyaya — portfolio

A local multipage portfolio with monochrome typography, original professional content, and user-requested AI concept artwork.

## Run locally

```sh
node scripts/build.mjs
node scripts/serve.mjs
```

Preview: http://127.0.0.1:4180/.

## Pages

Home; About; Experience; Résumé; Contact; project index; three project detail pages; insights index; the complete 19-section IT career article. Internal navigation stays within this site. Contact actions use email, telephone and WhatsApp links. The résumé includes original credential downloads.

## Motion

The homepage includes a project-deck introduction, delayed cursor, magnetic lettering and controls, project-art followers and expanding service panels. Inner pages use same-origin document transitions where supported, with a heading-entrance fallback, native article contents and animated disclosures. Reduced-motion and touch behavior are preserved.

Lenis 1.3.30 is self-hosted under public/vendor with its MIT license and source metadata. Fonts are self-hosted with their licenses. AI concept artwork includes generation provenance and is identified in project presentations.

## Validation

```sh
node scripts/check-pages.mjs
```

Checks every generated page for missing local routes, assets, anchors, old-site links, and article completeness. The current build contains 11 HTML pages.
