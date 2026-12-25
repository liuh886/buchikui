import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadCaseCards, validateCaseCard } from '../scripts/lib/case-card-schema.mjs';
import { loadCorpus } from '../scripts/lib/corpus.mjs';
import { loadCases } from '../scripts/prerender-cases.mjs';
import { loadEditorialRules } from '../scripts/build-authority.mjs';

const [cards, corpus, topics, rules] = await Promise.all([
  loadCaseCards(),
  loadCorpus(),
  loadCases(),
  loadEditorialRules()
]);
const topicSet = new Set(topics.map(t => t.slug));
const ruleMap = new Map();
for (const [slug, item] of Object.entries(rules.editorial)) {
  for (const r of item.rules || []) ruleMap.set(`${slug}/${r.id}`, r);
}
const ctx = { corpus, topics: topicSet, ruleMap };

test('全部 L1 原子案例卡通过分级校验，且首期 5 张已核验无内联 URL', () => {
  assert.equal(cards.length, 42);
  assert.equal(cards.filter(c => c.status === 'verified').length, 5);
  for (const card of cards) {
    assert.doesNotThrow(() => validateCaseCard(card, ctx));
  }
});

test('inbox 草稿允许先低门槛入库，无需补齐 locator/counterfactual', () => {
  const draft = {
    schema: 1,
    id: 'sample-inbox-card',
    status: 'inbox',
    title: '临时入库线索',
    topicSlug: 'rental',
    sector: 'rental',
    stage: 'pre-pay',
    archetype: 'unlawful-fee',
    polarity: 'trap',
    claimVsReality: {
      claim: '页面写免费取消',
      reality: '实际扣取手续费'
    },
    facts: []
  };
  assert.doesNotThrow(() => validateCaseCard(draft, ctx));
});

test('verified 闸门拦截缺 locator、内联 URL、缺反例与未核验来源', () => {
  const base = structuredClone(cards.find(c => c.id === 'arrival-payment-hidden-precharge'));
  delete base.__file;

  const noLocator = structuredClone(base);
  noLocator.facts[0].locator = '';
  assert.throws(() => validateCaseCard(noLocator, ctx), /locator/);

  const inlineUrl = structuredClone(base);
  inlineUrl.facts[0].url = 'https://example.com';
  assert.throws(() => validateCaseCard(inlineUrl, ctx), /URL/);

  const noCounter = structuredClone(base);
  noCounter.counterfactual = '';
  assert.throws(() => validateCaseCard(noCounter, ctx), /counterfactual/);

  const pausedSource = structuredClone(base);
  pausedSource.facts[0].sourceId = 'case-consumer-prepaid-retail-deduction';
  assert.throws(() => validateCaseCard(pausedSource, ctx), /未通过核验准入/);
});
