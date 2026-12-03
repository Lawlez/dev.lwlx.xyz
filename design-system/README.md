# dev.lwlx.xyz — Design System

**dev.lwlx.xyz** is the cybersecurity blog of Swiss researcher **lwlx** (Dominik Feger, handle `@0x0000005`, Zürich). Content: CTF/HTB writeups, pentest cheatsheets, privacy & ML research (e.g. *privat1*), Swiss data-protection explainers, and the occasional code project. Tagline: *Dev / Sec / Ops | Cybersecurity blog*. One product surface: the blog (home index + article pages).

This system encodes the **redesign direction "xxd"** — the blog laid out like hex-dump output: a 96px offset gutter, hex post indices, condensed uppercase display type, mono meta, a blue highlighter on hover and redaction bars that declassify on hover.

## Sources
- GitHub: **https://github.com/Lawlez/dev.lwlx.xyz** (branch `master`) — current Next.js 16 + MUI v9 site. Read: `theme.ts`, `globals.ts`, `app/*`, `components/*`, `md/blog/*.md`. Images copied from `public/`. Explore it further for post content and the legacy neumorphic UI.
- `uploads/Color and Type Pairings.dc.html` — design exploration; turn 4 (options **4a** homepage, **4b** article) in `#F07693` + `#1177AB` is the approved direction and the ground truth for every value here.
- The live site: https://dev.lwlx.xyz

Legacy (v2, still live in the repo): dark neumorphism — `#141414` panels with dual `9px 9px 12px` shadows, 12–16px radii, pill tags, Fira Code everywhere. Brand colors `primaryColor #1177AB`, `secondaryColor #F07693` carry over; the neumorphic surfaces do **not**.

---

## CONTENT FUNDAMENTALS
- **Voice:** first-person hacker, conversational, slightly cheeky. "I"/"we" (we = writer + reader on the engagement), reader addressed as "you". *"Okay, here is the juicy part."* · *"Its slow as hell, but it gets the job done."* · *"otherwise you're just handing us the keys. ;-)"*
- **Register:** technical precision with slang — "OG", "sick", "juicy", "easy mode", "hard mode". Explains *why* an attack works, then gives a payload.
- **Interface copy is lowercase and shell-like:** `$ xxd dev.lwlx.xyz`, `latest ─ 25.04.2026`, `-- more --`, `// contents`, `press space for next page`, `EOF`, `← index`, `github ↗`.
- **Titles** are Title Case in source but always rendered UPPERCASE in display type. Subtitles are sentence case, often wry: *"Harden your API Endpoint, at least a little."*, *"security through obscurity?"*
- **Tags** are lowercase, slash-joined: `ctf / htb / writeup`. Difficulty in caps: `HARD`, `EASY`.
- **Dates:** Swiss `DD.MM.YY` in lists, `DD.MM.YYYY` in headers. Location `CH / ZRH`.
- **Numbers as identity:** posts are hex-indexed (`0x15`), sections zero-padded (`01`), figures `fig.2 ─ caption`.
- **Emoji:** none in the UI. Text emoticons (`;-)`) occasionally in prose only.
- **Signature move:** one redacted phrase per hero/lede that reveals on hover — *"someone paid to ████████████████"* → *break your login form*.

## VISUAL FOUNDATIONS
- **Color:** one dark ground `#0d0e10`, raised/code `#16171a`, hairlines `#2a2b2e`/`#1e1f22`. Text ramp `#e9e9e6 → #cfcfcb → #b9b9b5 → #8b8c8f → #55565a`. Pink `#F07693` = **signal** (hex indices, `$` path, accent punctuation, keywords, FAIL). Blue `#1177AB` = **highlight** (full-row hover fill with white text, ::selection). Blue-ink `#6FB6E0` = code identifiers, literals, the pull-quote rule. No light theme yet.
- **Type:** Archivo (variable width) for display + body; Fira Code for everything UI/meta/code (ligatures on). Display is always uppercase and condensed: 190px/62%/900 hero, 132px/62% article display, 72px/68%/800 feature, 40px/68% h2, 30px/75%/700 list titles. Body Archivo 18/1.65 at 100% width. Meta mono 12px.
- **Layout:** full-bleed bands stacked top to bottom, each split by a **96px gutter** (right-aligned mono offsets `00000080`, `fig.0`, `EOF`) and a 1px vertical rule; content inset 20px, right pad 40px. Header is a 6-column grid. Article: gutter · 220px TOC · prose (max ~720px) · 40px.
- **Backgrounds:** flat ink. No gradients, textures or patterns. Imagery is full-bleed in bands (420px banner) or 4:3 inside prose.
- **Borders:** 1px hairlines everywhere; 3px only on the pull quote. **Radius 0.** Grids of cells use the 1px-gap-on-border trick.
- **Shadows / elevation:** none. Depth = ink steps + rules.
- **Hover:** list rows, stage rows and table rows flood with `#1177AB` and turn white (instant, no transition). Links go pink. Redaction bars vanish to reveal pink text. Dimmed off-topic rows stay dim.
- **Press:** no shrink/scale. Buttons (rare) invert fill.
- **Animation:** essentially none — state swaps are instant. Smooth scroll for TOC jumps only.
- **Transparency / blur:** not used.
- **Imagery vibe:** cool, high-contrast, technical: green-on-black ASCII art (default banner), CTF banners, forensic outputs (edge maps, spectra), terminal screenshots. Square, 1px-ruled, no rounding or shadow.
- **Cards:** there are no cards. Content is rows, not tiles.
- **Fixed elements:** none; TOC is `position: sticky`.

## ICONOGRAPHY
- No icon font or icon set. The redesign uses **Unicode as icons**: `↗` outbound, `←`/`→` navigation, `─` rule in meta lines, `·` separators, `█` redaction, `$` prompt, `//` comments.
- Legacy site inlined GitHub/Twitter SVG paths and used MUI icons (Favorite, Share, ExpandMore) — retired in the redesign. `assets/icons/rss-white.svg` is kept from the repo for the feed link.
- No emoji. If a real glyph set becomes necessary, use Lucide at 1.5px stroke (CDN) — flag as substitution.

## Logo
**No logo file exists.** The brand is the name in type: `$ xxd dev.lwlx.xyz` (mono, host in pink) or `LWLX.` in condensed display with a pink period. Favicon copied as-is (`assets/favicon.ico`).

## Fonts
Archivo and Fira Code load from **Google Fonts** (`tokens/fonts.css`). No font binaries exist in the repo. Fira Code is the original site font; Archivo comes from the approved comps.

---

## Index
- `styles.css` — entry; imports `tokens/fonts.css`, `colors.css`, `typography.css`, `spacing.css`, `base.css`.
- `guidelines/` — 17 foundation cards (Colors, Type, Spacing, Brand).
- `assets/` — `profile.jpg`, `favicon.ico`, `icons/rss-white.svg`, `images/` (default ASCII banner, OG image, HTB/Hacker101/WPAD/crypto/sicktools banners, privat1 forensic outputs, dsg).
- `components/` — React primitives (below).
- `ui_kits/blog/` — home + article click-through.
- `uploads/` — original exploration file.
- `SKILL.md`, `github.md`, `thumbnail.html`.

## Components
**layout/** — `GutterRow`, `TopBar`, `Hero`, `Footer`
**content/** — `FeaturedPost`, `PostRow`, `SectionHeading`, `TableOfContents`, `StageList`, `DefinitionGrid`, `CodeBlock`, `StatusTable`, `PullQuote`, `Figure`
**inline/** — `Redacted`, `Badge`, `Kbd`, `InlineCode`, `TagPath`, `Button`

### Intentional additions
- `Button` — the comps contain no button; added for rare explicit actions (follow, copy payload). Square, mono, hairline.
- `GutterRow` — generalises the repeated gutter band from the comps into one primitive.

## UI kits
- `ui_kits/blog/index.html` — home index (feature, rows, redacted row, "-- more --" via space), article (privat1 / SQLi full; others stub), sticky TOC with scroll-spy, prev/next, 404 for unknown routes. `?route=<slug>` deep-links.
- `ui_kits/blog/mobile.html` — 390px previews of home, article, 404.
- `ui_kits/blog/404.html` — `0x194` not-found page (404 in hex).
- `ui_kits/blog/og-image.html` — 1200×630 social share card.

## Templates
- `templates/blog-post/BlogPost.dc.html` — article skeleton using every content component; responsive.

## Mobile (≤720px)
Components adapt by viewport (`matchMedia('(max-width: 720px)')`); no separate mobile components.
- Gutter 96 → 40px (`--gutter-w`), 8-digit offsets shorten to 4 (`00000080` → `0080`), gutter type 10px.
- Content inset 12px, right pad 16px.
- TopBar: prompt line, then wrapped link row.
- Hero 190 → 96px; FeaturedPost 72 → 44px; PostRow stacks index·date / title (22px) / tags.
- Article: display 132 → 80px, title 64 → 36px, body 17/1.6, banner 220px; TOC collapses to a sticky one-line `[+]` disclosure.
- DefinitionGrid → 1 column; StatusTable scrolls sideways (min-width 520); CodeBlock scrolls.
- Footer stacks.
