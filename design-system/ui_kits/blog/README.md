# UI kit — dev.lwlx.xyz blog

Click-through recreation of the redesigned blog (approved comps 4a home / 4b article in `uploads/Color and Type Pairings.dc.html`).

- `index.html` — router (home ↔ article), persisted in localStorage.
- `HomeScreen.jsx` — TopBar · Hero · FeaturedPost · PostRow list · "-- more --" (click or press space) · Footer.
- `ArticleScreen.jsx` — xxd header, display title, fig.0 banner, sticky TOC (click to jump), numbered sections, prev/next EOF footer.
- `ArticleBodies.jsx` — full bodies for *privat1* and *Types of SQL Injection*; other posts show a stub.
- `data.js` — post index from `md/blog/*.md` frontmatter (titles, dates). Tags for older posts are abbreviated.

All primitives come from `_ds_bundle.js` (components/). Design width 1200px.
