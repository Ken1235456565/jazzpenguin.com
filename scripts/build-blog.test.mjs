import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, writeFile, readFile, access, rm } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { metadata, buildBlog } from './build-blog.mjs';

test('HTML metadata preserves titles, categories, dates and safe URLs', () => {
  const record = metadata(`<head><title>GPU &amp; ML</title><meta content='HPC' name='blog:category'><meta name="description" content="A &quot;quote&quot;"><meta property="article:published_time" content="2026-12-04"><meta name="keywords" content="Linux, CUDA"></head>`, 'gpu notes/index.html');
  assert.equal(record.title, 'GPU & ML');
  assert.equal(record.category, 'HPC');
  assert.equal(record.description, 'A "quote"');
  assert.deepEqual(record.tags, ['Linux', 'CUDA']);
  assert.equal(record.path, '/articles/gpu%20notes/index.html');
  assert.throws(() => metadata('<head></head>', 'missing.html'), /title/);
  assert.throws(() => metadata('<head><title>T</title><meta name="blog:date" content="tomorrow"></head>', 'bad.html'), /ISO/);
});

test('Build publishes original HTML and assets, excludes drafts, sorts and removes stale posts', async () => {
  const temp = await mkdtemp(path.join(os.tmpdir(), 'kennie-blog-'));
  try {
    const source = path.join(temp, 'content'), output = path.join(temp, 'articles'), index = path.join(temp, 'index.json');
    await mkdir(path.join(source, 'gpu'), { recursive: true });
    const original = '<head><title>GPU article</title><meta name="blog:date" content="2026-12-04"></head><script>console.log("intact")</script><img src="plot.svg">';
    await writeFile(path.join(source, 'gpu/index.html'), original);
    await writeFile(path.join(source, 'gpu/plot.svg'), '<svg/>');
    await writeFile(path.join(source, 'older.html'), '<head><title>Older</title><meta name="blog:date" content="2026-01-01"></head>');
    await writeFile(path.join(source, 'draft.html'), '<head><title>Draft</title><meta name="blog:draft" content="true"></head>');
    await writeFile(path.join(source, 'AGENTS.md'), 'Authoring instructions');
    const result = await buildBlog(source, output, index);
    assert.deepEqual(result.articles.map(x => x.title), ['GPU article', 'Older']);
    assert.equal(await readFile(path.join(output, 'gpu/index.html'), 'utf8'), original);
    await access(path.join(output, 'gpu/plot.svg'));
    await assert.rejects(access(path.join(output, 'draft.html')));
    await assert.rejects(access(path.join(output, 'AGENTS.md')));
    await rm(path.join(source, 'older.html'));
    await buildBlog(source, output, index);
    await assert.rejects(access(path.join(output, 'older.html')));
    assert.equal(JSON.parse(await readFile(index)).articles.length, 1);
  } finally {
    await rm(temp, { recursive: true, force: true });
  }
});
