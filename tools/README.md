# Help Center build

Plain static HTML/CSS/JS for GitHub Pages. No Jekyll, no framework, no npm install.
The only requirement is Node 18 or later.

```
node tools/build.mjs
```

Run it from the repo root after changing anything below, then commit the generated files.

| To change… | Edit | Then |
|---|---|---|
| A user guide | `content/guides/<app>.md` | run the build → `<app>-setup/guide.html` |
| App names, status badges (Published / In Review), agents, blurbs | `APPS` in `tools/site.mjs` | run the build — home page, tab bars and footers all update |
| Header, footer, app tab bar | `tools/site.mjs` | run the build |
| Home page or security index | `tools/gen-home.mjs` | run the build |
| Setup & Videos pages, security policies | the HTML file itself, between `<main>` tags | nothing — but run the build if you touched the chrome markers |
| Colours, type, spacing, both themes | `styles/main.css` (tokens at the top) | nothing |

## How pages share chrome

Every page carries these markers, and the build replaces whatever is between them:

```
<meta name="kindo-page" content="app:change tab:setup">   ← which app tab / nav item is active
<!-- chrome:head -->   … stylesheet, favicon, theme script
<!-- chrome:header --> … site header and (for app pages) the app tab bar
<!-- chrome:footer --> … footer and assets/site.js
```

Don't edit inside the markers by hand; the next build overwrites it.

## Guide markdown

Standard markdown: `##` headings (numbered `## 1. Overview` style become the table of contents),
`###` sub-sections, tables, lists, `code`, **bold**, fenced code, `>` quotes.
A line that is entirely bold (`**Like this.**`) renders as a troubleshooting question.
An `###` heading that starts with an agent name in capitals (`### MARSHAL — …`) gets the agent badge.

Keep guides customer-facing: no test-site issue keys, no "not yet verified", no internal names.

## Themes

Light and dark follow the visitor's system setting. The moon/sun button in the header overrides it
and is remembered in that browser. Colours are tokens on `:root` in `styles/main.css`;
the dark values are defined twice (system preference and the manual toggle) — change both.

## URLs

Marketplace listings link to `<app>-setup/` and `<app>-setup/security-policy.html`. Keep those paths.
