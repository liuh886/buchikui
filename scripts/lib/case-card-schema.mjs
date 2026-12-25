import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { challengeSourceProblems } from './corpus.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const ID = /^[a-z0-9][a-z0-9-]*$/;
const DATE = /^\d{4}-\d{2}-\d{2}$/;
const nonempty = value => typeof value === 'string' && value.trim().length > 0;

export const CASE_CARD_STATUSES = ['inbox', 'extracted', 'verified', 'paused', 'retired'];
export const CASE_CARD_STAGES = ['pre-pay', 'signing', 'fulfilling', 'refund', 'dispute'];
export const CASE_CARD_POLARITIES = ['trap', 'caution', 'value'];
export const CASE_CARD_SECTORS = [
  'travel-hotel', 'tour', 'rental', 'appliance', 'photo-studio', 'banking',
  'retail', 'telecom', 'repair', 'platform', 'labor', 'finance', 'safety', 'service', 'auction'
];
export const CASE_CARD_ARCHETYPES = [
  'hidden-exception', 'bundle-upsell', 'unlawful-fee', 'bait-switch',
  'value-underpriced', 'free-rule-entitlement', 'misrepresentation',
  'unauthorized-charge', 'contract-imbalance', 'other'
];
export const CASE_CARD_OUTCOME_KINDS = [
  'refund', 'partial-refund', 'penalty', 'confirmed-value', 'rule-entitlement', 'claim-denied', 'pending'
];
export const CASE_CARD_STYLES = ['hotel-slip', 'price-tag', 'receipt', 'bank-slip', 'contract-rider'];

export async function loadCaseCards(root = ROOT) {
  const dir = path.join(root, 'cases');
  let files = [];
  try {
    files = (await readdir(dir)).filter(name => name.endsWith('.json')).sort();
  } catch (error) {
    if (error.code === 'ENOENT') return [];
    throw error;
  }
  const cards = [];
  for (const name of files) {
    const filePath = path.join(dir, name);
    const raw = JSON.parse(await readFile(filePath, 'utf8'));
    cards.push({ ...raw, __file: `cases/${name}` });
  }
  return cards;
}

export function uniqueCaseSourceIds(card) {
  const ids = [];
  const seen = new Set();
  for (const fact of card?.facts || []) {
    if (nonempty(fact?.sourceId) && !seen.has(fact.sourceId)) {
      seen.add(fact.sourceId);
      ids.push(fact.sourceId);
    }
  }
  return ids;
}

export function validateCaseCard(card, { corpus, topics, ruleMap } = {}) {
  const label = card?.id || card?.__file || '(unknown-case-card)';
  if (!card || card.schema !== 1) throw new Error(`${label}: schema 必须为 1`);
  if (!nonempty(card.id) || !ID.test(card.id)) throw new Error(`${label}: id 必须为小写字母、数字和连字符`);
  if (card.__file && path.basename(card.__file, '.json') !== card.id) {
    throw new Error(`${label}: id 必须等于文件名 (${card.__file})`);
  }
  if (!CASE_CARD_STATUSES.includes(card.status)) throw new Error(`${label}: status 无效 (${card.status})`);
  if (!nonempty(card.title)) throw new Error(`${label}: 缺少 title`);
  if (!CASE_CARD_SECTORS.includes(card.sector)) throw new Error(`${label}: sector 无效 (${card.sector})`);
  if (!CASE_CARD_STAGES.includes(card.stage)) throw new Error(`${label}: stage 无效 (${card.stage})`);
  if (!CASE_CARD_ARCHETYPES.includes(card.archetype)) throw new Error(`${label}: archetype 无效 (${card.archetype})`);
  if (!CASE_CARD_POLARITIES.includes(card.polarity)) throw new Error(`${label}: polarity 无效 (${card.polarity})`);
  if (topics && (!nonempty(card.topicSlug) || !topics.has(card.topicSlug))) {
    throw new Error(`${label}: topicSlug 无效 (${card.topicSlug})`);
  }
  if (card.ruleId && ruleMap && !ruleMap.has(`${card.topicSlug}/${card.ruleId}`)) {
    throw new Error(`${label}: 关联规则不存在 (${card.topicSlug}/${card.ruleId})`);
  }
  if (!card.claimVsReality || !nonempty(card.claimVsReality.claim) || !nonempty(card.claimVsReality.reality)) {
    throw new Error(`${label}: claimVsReality 必须至少包含 claim 与 reality`);
  }
  if (card.cardHint?.style && !CASE_CARD_STYLES.includes(card.cardHint.style)) {
    throw new Error(`${label}: cardHint.style 无效 (${card.cardHint.style})`);
  }
  if (!Array.isArray(card.facts)) throw new Error(`${label}: facts 必须是数组`);
  for (const [i, fact] of card.facts.entries()) {
    if (!nonempty(fact?.text) || !nonempty(fact?.sourceId)) {
      throw new Error(`${label}: facts[${i}] 必须包含 text 与 sourceId`);
    }
    if (fact.href || fact.url) {
      throw new Error(`${label}: facts[${i}] 不得内联 URL，来源地址只在 corpus/ 维护`);
    }
    if (corpus && !corpus.has(fact.sourceId)) {
      throw new Error(`${label}: facts[${i}] 引用了不存在的 sourceId (${fact.sourceId})`);
    }
  }

  if (card.status === 'extracted' || card.status === 'verified') {
    if (!card.snapshot || !nonempty(card.snapshot.item)) {
      throw new Error(`${label}: ${card.status} 状态需要 snapshot.item`);
    }
    if (!nonempty(card.claimVsReality.twist)) {
      throw new Error(`${label}: ${card.status} 状态需要 claimVsReality.twist`);
    }
    if (!Array.isArray(card.clues) || !card.clues.length || card.clues.some(c => !nonempty(c?.surface))) {
      throw new Error(`${label}: ${card.status} 状态至少需要一条 clues[].surface`);
    }
    if (!card.outcome || !CASE_CARD_OUTCOME_KINDS.includes(card.outcome.kind) || !nonempty(card.outcome.summary)) {
      throw new Error(`${label}: ${card.status} 状态需要有效的 outcome`);
    }
    if (!nonempty(card.boundary)) throw new Error(`${label}: ${card.status} 状态需要 boundary（适用边界）`);
    if (!nonempty(card.nextTimeSignal)) throw new Error(`${label}: ${card.status} 状态需要 nextTimeSignal`);
  }

  if (card.status === 'verified') {
    if (!card.facts.length) throw new Error(`${label}: verified 卡片至少需要一条事实`);
    if (!nonempty(card.counterfactual)) throw new Error(`${label}: verified 卡片必须提供 counterfactual（反例检验）`);
    if (!card.review || !nonempty(card.review.reviewer) || !DATE.test(String(card.review.reviewedAt || '')) || !nonempty(card.review.blindTestNote)) {
      throw new Error(`${label}: verified 卡片必须包含完整 review 记录`);
    }
    for (const [i, fact] of card.facts.entries()) {
      if (!nonempty(fact.locator)) throw new Error(`${label}: verified 卡片 facts[${i}] 必须提供 locator`);
      if (corpus) {
        const record = corpus.get(fact.sourceId);
        const problems = challengeSourceProblems(record);
        if (problems.length) {
          throw new Error(`${label}: facts[${i}] 来源 ${fact.sourceId} 未通过核验准入 (${problems.join('；')})`);
        }
        if (record.kind === 'case' && (!nonempty(record.facts) || !nonempty(record.boundary))) {
          throw new Error(`${label}: 案例来源 ${fact.sourceId} 缺少 facts 或 boundary`);
        }
      }
    }
  }
}

export function populateCaseCardTables(db, caseCards = [], ctx = {}) {
  const cardMap = new Map();
  const insertCard = db.prepare('INSERT INTO case_cards VALUES (?,?,?,?,?,?,?,?,?)');
  const insertClue = db.prepare('INSERT INTO case_card_clues VALUES (?,?,?,?,?)');
  const insertFact = db.prepare('INSERT INTO case_card_facts VALUES (?,?,?,?,?)');
  const insertSource = db.prepare('INSERT INTO case_card_sources VALUES (?,?,?)');

  for (const raw of caseCards) {
    const card = { ...raw };
    const clean = { ...raw };
    delete clean.__file;
    validateCaseCard(card, ctx);
    if (cardMap.has(card.id)) throw new Error(`重复 case card id：${card.id}`);
    cardMap.set(card.id, clean);

    insertCard.run(
      clean.id,
      clean.status,
      clean.sector,
      clean.stage,
      clean.archetype,
      clean.polarity,
      clean.topicSlug,
      clean.ruleId || null,
      JSON.stringify(clean)
    );

    (clean.clues || []).forEach((clue, position) => {
      insertClue.run(clean.id, position, clue.surface, clue.where || '', clue.check || '');
    });

    (clean.facts || []).forEach((fact, position) => {
      insertFact.run(clean.id, position, fact.text, fact.sourceId, fact.locator || '');
    });

    uniqueCaseSourceIds(clean).forEach((sourceId, position) => {
      insertSource.run(clean.id, sourceId, position);
    });
  }

  return cardMap;
}
