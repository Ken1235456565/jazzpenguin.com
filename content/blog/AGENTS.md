# Publishing Kennie's HTML articles

This directory contains public blog articles for the Webflow portfolio. Preserve each supplied article's HTML, CSS, JavaScript, diagrams, and relative assets.

1. Put one article at `content/blog/<slug>/index.html`; put its images and assets beside it. Standalone `<slug>.html` also works.
2. Include a `<title>` and metadata in `<head>`:
   - `description`: short summary
   - `blog:category`: category, e.g. Engineering, Research, HPC, ML / DL, Data Visualization, Art, Notes. New categories appear automatically.
   - `article:published_time`: ISO date, e.g. 2026-12-04
   - `keywords`: optional comma-separated tags
   - `blog:tags`: optional comma-separated topic tags for filtering; an article can have multiple tags. These take priority over `keywords` in the index.
   - `blog:draft`: set to `true` to withhold the HTML from publication; remove or set `false` when ready
3. `templates/article.html` is an optional starting point and is outside this directory so it is never indexed.
4. Run `npm run test:blog` and `npm run build`. Commit/push when publication is requested. The existing Vercel Git integration redeploys main.
5. Do not create Webflow pages for individual articles and do not edit a manual article list. The build automatically creates `public/blog-index.json` and `public/articles/`. Do not edit those generated paths.
6. Verify the deployed index and the article URL. Article links use `https://jazzpenguin-com.vercel.app/articles/<slug>/index.html`; Webflow's `/blog` reads the index on each visit.

All non-HTML assets here are copied publicly, including assets beside draft HTML. Keep private drafts/assets outside this directory. Never copy unrelated local files or credentials.
