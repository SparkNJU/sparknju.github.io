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
assert.match(chinese, /<title>Spark Zhang · Agent Harness, Memory &amp; Context<\/title>/);
assert.match(chinese, /Agent Harness,<br><span>Memory &amp; Context\.<\/span>/);
assert.match(chinese, /<link rel="canonical" href="https:\/\/sparknju\.github\.io\/">/);
assert.match(chinese, /class="language-switch" href="\/en\/" hreflang="en"/);
assert.match(chinese, /href="\/#selected-work">精选工作</);
assert.match(chinese, /href="\/yuedu\/">粤读</);
assert.match(chinese, /Agent 如何可靠地完成长程任务？/);
assert.doesNotMatch(chinese, /How can agents work reliably|在长程任务中，智能体如何选择工具/);
assert.match(chinese, /南京大学 → 清华大学 · 预计 2027 年入学/);
assert.doesNotMatch(chinese, /NJU →|清华 SIGS|Tsinghua SIGS/);
for (const term of [
  'Agent Harness',
  'Agentic Context Engineering',
  'Agentic Memory',
  'Tool Calling',
  'Skills',
  'Terminal UI',
]) {
  assert.ok(chinese.includes(term), `Chinese homepage should retain technical term: ${term}`);
}

assert.match(english, /<html lang="en">/);
assert.match(english, /<title>Spark Zhang · Agent Harness, Memory &amp; Context<\/title>/);
assert.match(english, /Agent Harness,<br><span>Memory &amp; Context\.<\/span>/);
assert.match(english, /<link rel="canonical" href="https:\/\/sparknju\.github\.io\/en\/">/);
assert.match(english, /class="language-switch" href="\/" hreflang="zh-CN"/);
assert.match(english, /href="\/en\/#selected-work">Selected work</);
assert.match(english, /href="\/yuedu\/">Yuedu \(粤读\)</);
assert.doesNotMatch(english, /在长程任务中，智能体如何选择工具/);
for (const term of ['Agentic Context Engineering', 'Agentic Memory']) {
  assert.ok(english.includes(term), `English homepage should retain technical term: ${term}`);
}

for (const page of [chinese, english]) {
  assert.match(page, /hreflang="zh-CN" href="https:\/\/sparknju\.github\.io\/"/);
  assert.match(page, /hreflang="en" href="https:\/\/sparknju\.github\.io\/en\/"/);
  assert.match(page, /hreflang="x-default" href="https:\/\/sparknju\.github\.io\/"/);
  assert.match(page, /<h3>Harness<\/h3>/);
  assert.match(page, /<h3>Memory<\/h3>/);
  assert.match(page, /<h3>Context<\/h3>/);

  const harnessFocus = page.indexOf('Harness ·');
  const memoryFocus = page.indexOf('Memory ·');
  const contextFocus = page.indexOf('Context ·');
  assert.ok(harnessFocus >= 0, 'Harness focus point should exist');
  assert.ok(memoryFocus > harnessFocus, 'Memory should follow Harness');
  assert.ok(contextFocus > memoryFocus, 'Context should follow Memory');
}

for (const page of [chinese, english]) {
  assert.match(page, /href="\/yuedu\/"/);
}
const yuedu = readPage('yuedu/index.html');
assert.match(yuedu, /<title>粤读 · 跟粤语主播学标准广东话<\/title>/);

console.log('Internationalized routes, language switches, and SEO links are valid.');
