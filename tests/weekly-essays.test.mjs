import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { postUrl, readingMinutes } from '../src/lib/posts.ts';

const slug = 'weekly-2026-09-21';
const sourceRoot = new URL('../src/content/blog/', import.meta.url);
const buildRoot = new URL('../dist/', import.meta.url);
const read = path => readFile(new URL(path, buildRoot), 'utf8');

test('the first weekly essay renders the actual publication date, coverage and every paragraph', async () => {
  const source = (await readFile(new URL(slug + '.md', sourceRoot), 'utf8')).replace(/\r\n/g, '\n');
  assert.match(source, /^pubDate: 2026-09-21$/m);
  assert.match(source, /^draft: false$/m);
  assert.match(source, /^tags: \["随笔",/m);
  const title = source.match(/^title: "(.+)"$/m)[1];
  const body = source.replace(/^---\n[\s\S]*?\n---\n/, '').trim();
  const html = await read('blog/' + slug + '/index.html');
  assert.ok(html.includes('<h1 class="post-title">' + title + '</h1>') || html.match(/<h1[^>]*>([^<]+)<\/h1>/)?.[1] === title);
  assert.match(html, /datetime="2026-09-21T00:00:00.000Z"/);
  assert.match(html, /2026 年 9 月 14 日—9 月 21 日/);
  for (const paragraph of body.split(/\n\s*\n/)) assert.ok(html.includes('<p>' + paragraph + '</p>'), paragraph);
  assert.ok(html.includes('约 ' + readingMinutes(body) + ' 分钟阅读'));
  assert.match(html, /reading-layout without-toc/);
  assert.doesNotMatch(html, /<nav[^>]*aria-label="文章目录"/);
  assert.match(body, /还没恢复成功/);
  assert.match(body, /好像也都订满/);
  assert.match(body, /暂时也还在看方案/);
});

test('weekly slugs stay unique, are not backdated, and publish no private notes', async () => {
  const files = (await readdir(sourceRoot)).filter(file => /^weekly-/.test(file));
  assert.ok(files.includes(slug + '.md'));
  const dates = new Set();
  for (const file of files) {
    assert.match(file, /^weekly-\d{4}-\d{2}-\d{2}\.md$/);
    const content = await readFile(new URL(file, sourceRoot), 'utf8');
    const date = file.slice(7, -3);
    assert.ok(!dates.has(date), date + ': one weekly essay per date');
    dates.add(date);
    const pubDate = content.match(/^pubDate: (.+)$/m)?.[1].trim();
    assert.ok(pubDate, file + ': pubDate');
    assert.ok(pubDate >= date, file + ': publication date must not precede coverage date');
    assert.doesNotMatch(content, /[A-Z]:[\\/]|pike-writing-style|pike-weekly-essays|executor_session_id|history\.jsonl|Bearer\s+[A-Za-z0-9._-]+|sk-[A-Za-z0-9_-]{20,}|gh[pousr]_[A-Za-z0-9]{20,}/i);
    if (/^draft:\s*true\s*$/m.test(content)) continue;
    const url = postUrl(file.slice(0, -3));
    for (const path of ['blog/index.html', 'rss.xml', 'sitemap-0.xml']) {
      assert.ok((await read(path)).includes(url), file + ': ' + path);
    }
  }
});

test('the October 12 weekly essay renders its date, coverage and complete personal voice', async () => {
  const slug = 'weekly-2026-10-12';
  const source = (await readFile(new URL(slug + '.md', sourceRoot), 'utf8')).replace(/\r\n/g, '\n');
  assert.match(source, /^pubDate: 2026-10-12$/m);
  assert.match(source, /^draft: false$/m);
  assert.match(source, /^tags: \["随笔",/m);
  const title = source.match(/^title: "(.+)"$/m)[1];
  assert.equal(title, '双反进步了一点，书还没翻开');
  const body = source.replace(/^---\n[\s\S]*?\n---\n/, '').trim();
  const html = await read('blog/' + slug + '/index.html');
  assert.ok(html.includes('<h1 class="post-title">' + title + '</h1>') || html.match(/<h1[^>]*>([^<]+)<\/h1>/)?.[1] === title);
  assert.match(html, /datetime="2026-10-12T00:00:00.000Z"/);
  assert.match(html, /2026 年 9 月 30 日—10 月 12 日/);
  for (const paragraph of body.split(/\n\s*\n/)) assert.ok(html.includes('<p>' + paragraph + '</p>'), paragraph);
  assert.ok(html.includes('约 ' + readingMinutes(body) + ' 分钟阅读'));
  assert.match(html, /reading-layout without-toc/);
  assert.match(body, /双反进步了/);
  assert.match(body, /C 老师回复说/);
  assert.match(body, /书还没翻开/);
});

test('the November 30 weekly essay renders its date, coverage and complete personal voice', async () => {
  const slug = 'weekly-2026-11-30';
  const source = (await readFile(new URL(slug + '.md', sourceRoot), 'utf8')).replace(/\r\n/g, '\n');
  assert.match(source, /^pubDate: 2026-11-30$/m);
  assert.match(source, /^draft: false$/m);
  assert.match(source, /^tags: \["随笔",/m);
  const title = source.match(/^title: "(.+)"$/m)[1];
  assert.equal(title, '从 GTA6 拐到人类还剩多少时间');
  const body = source.replace(/^---\n[\s\S]*?\n---\n/, '').trim();
  const html = await read('blog/' + slug + '/index.html');
  assert.ok(html.includes('<h1 class="post-title">' + title + '</h1>') || html.match(/<h1[^>]*>([^<]+)<\/h1>/)?.[1] === title);
  assert.match(html, /datetime="2026-11-30T00:00:00.000Z"/);
  assert.match(html, /2026 年 11 月 23 日—11 月 30 日/);
  for (const paragraph of body.split(/\n\s*\n/)) assert.ok(html.includes('<p>' + paragraph + '</p>'), paragraph);
  assert.ok(html.includes('约 ' + readingMinutes(body) + ' 分钟阅读'));
  assert.match(html, /reading-layout without-toc/);
  assert.match(body, /留给人类的时间是不是不多了/);
  assert.match(body, /芝诺悖论/);
  assert.match(body, /跑者不用等我们把路分完/);
});

test('the late-published October weekly essays render their coverage ranges and complete prose', async () => {
  const essays = [
    {
      slug: 'weekly-2026-10-19',
      title: '四千块，两张票',
      range: '2026 年 10 月 12 日—10 月 19 日',
      phrases: ['四千块是两张票', '歌有印象，人还是不熟', '图片先放到我面前'],
    },
    {
      slug: 'weekly-2026-10-26',
      title: '说好不复杂，后来选了发动机',
      range: '2026 年 10 月 19 日—10 月 26 日',
      phrases: ['我看完觉得还可以', '后面已经选上发动机了', '界面还得好看'],
    },
  ];
  for (const essay of essays) {
    const source = (await readFile(new URL(essay.slug + '.md', sourceRoot), 'utf8')).replace(/\r\n/g, '\n');
    assert.match(source, /^pubDate: 2026-11-30$/m);
    assert.match(source, /^draft: false$/m);
    assert.match(source, /^tags: \["随笔",/m);
    const title = source.match(/^title: "(.+)"$/m)[1];
    assert.equal(title, essay.title);
    const body = source.replace(/^---\n[\s\S]*?\n---\n/, '').trim();
    const html = await read('blog/' + essay.slug + '/index.html');
    assert.equal(html.match(/<h1[^>]*>([^<]+)<\/h1>/)?.[1], essay.title);
    assert.match(html, /datetime="2026-11-30T00:00:00.000Z"/);
    assert.ok(html.includes(essay.range));
    for (const paragraph of body.split(/\n\s*\n/)) assert.ok(html.includes('<p>' + paragraph + '</p>'), essay.slug + ': ' + paragraph.slice(0, 30));
    assert.ok(html.includes('约 ' + readingMinutes(body) + ' 分钟阅读'));
    assert.match(html, /reading-layout without-toc/);
    for (const phrase of essay.phrases) assert.ok(body.includes(phrase), essay.slug + ': ' + phrase);
  }
});
