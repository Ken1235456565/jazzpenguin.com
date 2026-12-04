import { readdir, readFile, writeFile, mkdir, rm, cp } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = path.join(root, 'content/blog');
const output = path.join(root, 'public/articles');
const origin = 'https://jazzpenguin-com.vercel.app';

function decode(text) {
  return text.replace(/&#(x[\da-f]+|\d+);|&(amp|quot|apos|lt|gt);/gi, (whole, numeric, named) => {
    if (numeric) return String.fromCodePoint(numeric[0].toLowerCase() === 'x' ? parseInt(numeric.slice(1), 16) : Number(numeric));
    return { amp: '&', quot: '"', apos: "'", lt: '<', gt: '>' }[named.toLowerCase()];
  });
}

export function metadata(html, relative) {
  const head = html.match(/<head\b[^>]*>([\s\S]*?)<\/head\s*>/i)?.[1] || '';
  const values = {};
  for (const tag of head.matchAll(/<meta\s+[^>]*>/gi)) {
    const attrs = {};
    for (const match of tag[0].matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g)) attrs[match[1].toLowerCase()] = decode(match[2] ?? match[3] ?? match[4]);
    const name = (attrs.name || attrs.property || '').toLowerCase();
    if (name) values[name] = attrs.content || '';
  }
  const title = decode(head.match(/<title\b[^>]*>([\s\S]*?)<\/title\s*>/i)?.[1] || '').trim();
  if (!title) throw new Error(`${relative}: add a nonempty <title>`);
  const date = values['article:published_time'] || values['blog:date'] || '';
  if (date && !/^\d{4}-\d{2}-\d{2}(T.*)?$/.test(date)) throw new Error(`${relative}: use an ISO publication date`);
  return {
    title,
    description: values.description || '',
    category: values['blog:category'] || 'Notes',
    date: date.slice(0, 10),
    tags: (values.keywords || '').split(',').map(x => x.trim()).filter(Boolean),
    draft: /^(true|1|yes)$/i.test(values['blog:draft'] || ''),
    path: `/articles/${relative.split('/').map(encodeURIComponent).join('/')}`,
    url: `${origin}/articles/${relative.split('/').map(encodeURIComponent).join('/')}`,
  };
}

async function walk(dir, prefix = '') {
  const files = [];
  for (const item of await readdir(dir, { withFileTypes: true })) {
    if (item.name.startsWith('.') || item.name.startsWith('_') || /^(AGENTS|CLAUDE|README)\.md$/i.test(item.name)) continue;
    if (item.isSymbolicLink()) throw new Error('Blog content must not contain symlinks');
    const relative = prefix + item.name;
    if (item.isDirectory()) files.push(...await walk(path.join(dir, item.name), relative + '/'));
    else if (item.isFile()) files.push(relative);
  }
  return files.sort();
}

export async function buildBlog(sourceDirectory = source, outputDirectory = output, indexFile = path.join(root, 'public/blog-index.json')) {
  await mkdir(sourceDirectory, { recursive: true });
  const files = await walk(sourceDirectory);
  const articles = [];
  const publishedFiles = [];
  for (const relative of files.filter(file => /\.html?$/i.test(file))) {
    const record = metadata(await readFile(path.join(sourceDirectory, relative), 'utf8'), relative);
    if (record.draft) continue;
    delete record.draft;
    articles.push(record);
    publishedFiles.push(relative);
  }
  // Validate all content before replacing generated output.
  await rm(outputDirectory, { recursive: true, force: true });
  await mkdir(outputDirectory, { recursive: true });
  for (const relative of [...publishedFiles, ...files.filter(file => !/\.html?$/i.test(file))]) {
    const destination = path.join(outputDirectory, relative);
    await mkdir(path.dirname(destination), { recursive: true });
    await cp(path.join(sourceDirectory, relative), destination);
  }
  articles.sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));
  const index = { version: 1, articles };
  await mkdir(path.dirname(indexFile), { recursive: true });
  await writeFile(indexFile, JSON.stringify(index, null, 2) + '\n');
  return index;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const index = await buildBlog();
  console.log(`Published ${index.articles.length} HTML articles to public/articles and blog-index.json`);
}
