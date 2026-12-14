import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { homeAnchor, homePath, localizePath } from '../src/i18n/config.ts';

const readPage = (path) => readFileSync(new URL(`../dist/${path}`, import.meta.url), 'utf8');
const chinese = readPage('index.html');
const english = readPage('en/index.html');

assert.equal(homePath('zh-CN'), '/');
assert.equal(homePath('en'), '/en/');
assert.equal(homeAnchor('zh-CN', 'research'), '/#research');
assert.equal(homeAnchor('en', 'research'), '/en/#research');

assert.equal(localizePath('/', 'en'), '/en/');
assert.equal(localizePath('/en/', 'zh-CN'), '/');
assert.equal(localizePath('/en', 'zh-CN'), '/');
assert.equal(localizePath('/blog/', 'en'), '/en/blog/');
assert.equal(localizePath('/en/blog/', 'zh-CN'), '/blog/');
assert.equal(localizePath('/en/blog/post/', 'en'), '/en/blog/post/');

assert.match(chinese, /<html lang="zh-CN">/);
assert.match(chinese, /<title>Spark Zhang · 智能体系统与 AI 应用<\/title>/);
assert.match(chinese, /<link rel="canonical" href="https:\/\/sparknju\.github\.io\/">/);
assert.match(chinese, /class="language-switch" href="\/en\/" hreflang="en"/);
assert.match(chinese, /href="\/#selected-work">精选工作</);
assert.doesNotMatch(chinese, /How can agents work reliably/);

assert.match(english, /<html lang="en">/);
assert.match(english, /<title>Spark Zhang · Agent Systems &amp; AI Applications<\/title>/);
assert.match(english, /<link rel="canonical" href="https:\/\/sparknju\.github\.io\/en\/">/);
assert.match(english, /class="language-switch" href="\/" hreflang="zh-CN"/);
assert.match(english, /href="\/en\/#selected-work">Selected work</);
assert.doesNotMatch(english, /智能体如何在长程任务中可靠工作/);

for (const page of [chinese, english]) {
  assert.match(page, /hreflang="zh-CN" href="https:\/\/sparknju\.github\.io\/"/);
  assert.match(page, /hreflang="en" href="https:\/\/sparknju\.github\.io\/en\/"/);
  assert.match(page, /hreflang="x-default" href="https:\/\/sparknju\.github\.io\/"/);
}

console.log('Internationalized routes, language switches, and SEO links are valid.');
