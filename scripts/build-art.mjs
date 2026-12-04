import { readdir, readFile, writeFile, mkdir, cp, rm } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const origin = 'https://jazzpenguin-com.vercel.app';
const source = path.join(root, 'content/art');
const output = path.join(root, 'public/art-assets');
await mkdir(source, { recursive: true });
const projects = [];
await rm(output, { recursive: true, force: true });
for (const folder of await readdir(source, { withFileTypes: true })) {
  if (!folder.isDirectory() || folder.name.startsWith('_') || folder.name.startsWith('.')) continue;
  const dir = path.join(source, folder.name);
  const project = JSON.parse(await readFile(path.join(dir, 'project.json'), 'utf8'));
  if (project.draft) continue;
  if (!project.title || !project.url || !project.medium) throw new Error(folder.name + ': title, url and medium are required');
  project.slug = folder.name;
  project.gallery = project.gallery || [];
  const images = path.join(dir, 'images');
  let names = [];
  try { names = (await readdir(images)).filter(name => /\.(png|jpe?g|webp|avif|gif)$/i.test(name) && !name.startsWith('_')).sort((a,b) => a.localeCompare(b, undefined, {numeric: true})); }
  catch (error) { if (error.code !== 'ENOENT') throw error; }
  for (const name of names) {
    const id = 'artwork-' + name.replace(/\.[^.]+$/, '').toLowerCase().replace(/[^a-z0-9-]+/g, '-');
    if (project.gallery.some(image => image.id === id)) throw new Error(folder.name + ': duplicate image anchor ' + id);
    const destination = path.join(output, folder.name, name);
    await mkdir(path.dirname(destination), { recursive: true });
    await cp(path.join(images, name), destination);
    const url = origin + '/art-assets/' + encodeURIComponent(folder.name) + '/' + encodeURIComponent(name);
    project.gallery.push({id, src: url, thumbnail: url, alt: project.title + ' — ' + name.replace(/\.[^.]+$/, ''), caption: project.title});
  }
  const seen = new Set();
  for (const image of project.gallery) {
    if (!/^artwork-[a-z0-9-]+$/.test(image.id) || seen.has(image.id)) throw new Error(folder.name + ': image IDs must be unique artwork-* anchors');
    seen.add(image.id);
    if (!/^https:\/\//.test(image.src)) throw new Error(folder.name + ': use HTTPS image URLs');
  }
  project.cover = project.cover || project.gallery[0]?.thumbnail || project.gallery[0]?.src;
  project.tags = [...new Set([project.medium, ...(project.tags || [])])];
  projects.push(project);
}
projects.sort((a,b) => (a.order || 999) - (b.order || 999) || a.title.localeCompare(b.title));
await mkdir(path.join(root, 'public'), { recursive: true });
await writeFile(path.join(root, 'public/art-index.json'), JSON.stringify({version: 1, projects}, null, 2) + '\n');
console.log(`Published ${projects.length} art projects and ${projects.reduce((sum, project) => sum + project.gallery.length, 0)} images`);
