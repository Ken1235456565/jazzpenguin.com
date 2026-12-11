# jazzpenguin.com

A static music-tech personal portfolio website for `jazzpenguin.com`, built with
Next.js, TypeScript, and Tailwind CSS.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Static-first deployment on Vercel

## Local Development

```bash
npm run dev
```

Open `http://localhost:3000`.

## Production Build

```bash
npm run build
```

## Vercel

Import this repository into Vercel, deploy the project, then add these domains in
the project settings:

- `jazzpenguin.com`
- `www.jazzpenguin.com`

Use the DNS records shown by Vercel for the domain provider where the domain was
purchased.

## HTML blog publishing

The Webflow portfolio at https://teens-portfolio.webflow.io/blog reads the automatically generated article index from this deployment. Add an HTML article under `content/blog/<slug>/index.html`, with optional relative images/assets. Include `<title>`, `description`, `blog:category`, and `article:published_time` metadata. Remove `blog:draft=true` to publish. New categories are discovered automatically.

Run `npm run test:blog` and `npm run build`, then push main. Vercel rebuilds the index and serves the original HTML at `/articles/<slug>/index.html`. No individual Webflow page or manual index entry is needed. See `content/blog/AGENTS.md` for the AI publishing procedure and `templates/article.html` for a starter. No article samples are published.

Project timelines use optional `blog:project`, `blog:project-period`, `blog:project-start-month`, `blog:project-end-month`, `blog:followup-month`, and `blog:month-basis` metadata. Month values use `YYYY-MM`; they never replace the publication date. `blog:title:zh`, `blog:description:zh`, `blog:project-period:zh`, and `blog:month-basis:zh` retain the Chinese text in the index. The Blog displays the supplied project period and sorts by its start month, falling back to publication dates for older posts. Later evaluations remain part of the period label rather than changing the project month.

`public/blog-library.html` is the independent bilingual article directory. The Blog footer integration in `integrations/webflow/blog-footer.html` provides its public link; apply that file as the Webflow Blog page's footer custom code when changing the directory or list behavior.

Use `blog:tags` for an article's multiple topic tags. The Blog offers only tags that have published articles, shows article counts, and supports filtering through the Tags selector or a card's tag links. A selected tag can be shared with `?tag=HPC`; older `?category=` links remain supported. Articles and the library open in English by default; `?lang=zh` and the language toggle select Chinese explicitly.
