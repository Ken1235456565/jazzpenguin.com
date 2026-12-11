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

test('An article can have multiple topic tags without turning its SEO keywords into filters', () => {
  const record = metadata(`<head><title>Parallel experiments</title><meta name="blog:category" content="Performance"><meta name="blog:tags" content=" Engineering, HPC, Performance, HPC, "><meta name="keywords" content="project name, bilingual"></head>`, 'parallel/index.html');
  assert.equal(record.category, 'Performance');
  assert.deepEqual(record.tags, ['Engineering', 'HPC', 'Performance']);
});

test('Project month metadata retains bilingual periods and independent follow-up months', () => {
  const html = `<head><title>Project</title>
    <meta name="article:published_time" content="2026-12-11">
    <meta name="blog:title:zh" content="项目">
    <meta name="blog:description:zh" content="中文摘要">
    <meta name="blog:project" content="Bloom">
    <meta name="blog:project-period" content="Jun–Nov 2026; follow-up Dec 2026">
    <meta name="blog:project-period:zh" content="2026年6—11月；后续工作于12月">
    <meta name="blog:project-start-month" content="2026-06">
    <meta name="blog:project-end-month" content="2026-11">
    <meta name="blog:followup-month" content="2026-12">
    <meta name="blog:month-basis" content="Resume">
    <meta name="blog:month-basis:zh" content="简历"></head>`;
  const record = metadata(html, 'project/index.html');
  assert.equal(record.date, '2026-12-11');
  assert.equal(record.project, 'Bloom');
  assert.equal(record.titleZh, '项目');
  assert.equal(record.descriptionZh, '中文摘要');
  assert.equal(record.projectPeriod, 'Jun–Nov 2026; follow-up Dec 2026');
  assert.equal(record.projectPeriodZh, '2026年6—11月；后续工作于12月');
  assert.equal(record.projectStartMonth, '2026-06');
  assert.equal(record.projectEndMonth, '2026-11');
  assert.equal(record.followupMonth, '2026-12');
  assert.equal(record.monthBasis, 'Resume');
  assert.equal(record.monthBasisZh, '简历');
  for (const invalid of ['2026-06-01', '2026-00', '2026-13']) {
    assert.throws(() => metadata(html.replace('content="2026-06"', `content="${invalid}"`), 'invalid.html'), /YYYY-MM/);
  }
  assert.throws(() => metadata(html.replace('content="2026-06"', 'content="2026-12"'), 'reversed.html'), /start month/);
});

test('Index orders by project month without treating follow-up or writing dates as project dates', async () => {
  const temp = await mkdtemp(path.join(os.tmpdir(), 'kennie-blog-months-'));
  try {
    const source = path.join(temp, 'content');
    await mkdir(source);
    for (const [name, month, published] of [['Spring', '2026-04', '2026-12-11'], ['Autumn', '2026-11', '2026-12-01'], ['Legacy', '', '2026-08-01']]) {
      await writeFile(path.join(source, name + '.html'), `<head><title>${name}</title><meta name="article:published_time" content="${published}"><meta name="blog:project-start-month" content="${month}"><meta name="blog:followup-month" content="2026-12"></head>`);
    }
    const result = await buildBlog(source, path.join(temp, 'articles'), path.join(temp, 'index.json'));
    assert.deepEqual(result.articles.map(article => article.title), ['Autumn', 'Legacy', 'Spring']);
    assert.equal(result.articles.at(-1).date, '2026-12-11');
  } finally {
    await rm(temp, { recursive: true, force: true });
  }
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
