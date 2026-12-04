# Webflow Blog integration

These are the installed sources for the single Webflow `/blog` page. `blog.html` is the Code Embed, `blog-head.html` is page head custom code, and `blog-footer.html` is page footer custom code. The footer reads the public Vercel `/blog-index.json`; article links open independently served original HTML.

Regular article publishing only needs `content/blog/`, metadata, and a push to main. These integration files do not need changes per article. If the host changes, update the host in both `scripts/build-blog.mjs` and `blog-footer.html`, then update the Webflow footer once.
