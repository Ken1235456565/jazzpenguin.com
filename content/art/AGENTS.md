# Art project and image publishing

Each project lives at `content/art/<slug>/project.json`. Required fields: `title`, `medium`, `url`, and `description`. Optional fields: `tags`, `format`, `order`, `cover`, `draft`, and `gallery`.

Media categories include Painting, Music, Animation, Sculpture, Virtual Art, Photography, and Mixed Media. New values appear automatically. Homepage Images collects every image from projects whose medium or tags include `Painting`. Set `homepage: false` on an individual gallery image to exclude it from the homepage queue while retaining it in its project gallery and lightbox.

For an existing project, add images under its `images/` directory and run `npm run build:art`. Image filenames automatically become stable anchors, e.g. `new-painting.webp` → `#artwork-new-painting`. Keep filenames unchanged after publication. Existing Webflow-CDN images are recorded under `gallery` with stable IDs, src, thumbnail, alt, caption, width, and height.

The homepage, Art filters, and project galleries all read the generated `/art-index.json`. A push to main redeploys the index and assets, so new images in existing projects appear without editing or republishing Webflow pages. Preserve the existing `url` for each project. A new project needs its own destination page using the shared `data-art-project="<slug>"` gallery shell before it is published.

Every gallery image must have its own `artwork-*` anchor so clicking a homepage preview reaches that exact image. Keep the existing site image lightbox behavior, fullscreen controls, zoom, previous/next, keyboard navigation, and Esc close.

Keep originals unchanged. Publish edited display copies only when authorized. Do not put private material in `images/`; these files are public after deployment. Generated `public/art-index.json` and `public/art-assets/` must not be edited by hand.
