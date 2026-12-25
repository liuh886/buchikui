#!/usr/bin/env node
/**
 * 快速创建一张 L1 原子案例卡草稿（cases/<id>.json）。
 * 用法：
 *   node scripts/new-case-card.mjs my-case-id --title "标题" --topic rental --sector rental --archetype unlawful-fee --polarity trap
 */
import { writeFile, access } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  CASE_CARD_ARCHETYPES,
  CASE_CARD_POLARITIES,
  CASE_CARD_SECTORS,
  CASE_CARD_STAGES
} from './lib/case-card-schema.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const id = args[0];

function flag(name, fallback = '') {
  const idx = args.indexOf(`--${name}`);
  return idx >= 0 && args[idx + 1] ? args[idx + 1] : fallback;
}

if (!id || !/^[a-z0-9][a-z0-9-]*$/.test(id)) {
  console.error('用法：node scripts/new-case-card.mjs <slug-id> [--title ...] [--topic ...] [--sector ...] [--stage ...] [--archetype ...] [--polarity ...]');
  process.exit(1);
}

const sector = flag('sector', 'service');
const stage = flag('stage', 'pre-pay');
const archetype = flag('archetype', 'other');
const polarity = flag('polarity', 'trap');

if (!CASE_CARD_SECTORS.includes(sector)) throw new Error(`sector 须为：${CASE_CARD_SECTORS.join(', ')}`);
if (!CASE_CARD_STAGES.includes(stage)) throw new Error(`stage 须为：${CASE_CARD_STAGES.join(', ')}`);
if (!CASE_CARD_ARCHETYPES.includes(archetype)) throw new Error(`archetype 须为：${CASE_CARD_ARCHETYPES.join(', ')}`);
if (!CASE_CARD_POLARITIES.includes(polarity)) throw new Error(`polarity 须为：${CASE_CARD_POLARITIES.join(', ')}`);

const target = path.join(ROOT, 'cases', `${id}.json`);
try {
  await access(target);
  console.error(`已存在：cases/${id}.json`);
  process.exit(1);
} catch {
  // Expected when file does not exist
}

const template = {
  schema: 1,
  id,
  status: 'inbox',
  title: flag('title', '待补标题'),
  topicSlug: flag('topic', 'after-sales'),
  ruleId: flag('rule', ''),
  sector,
  stage,
  archetype,
  polarity,
  snapshot: {
    item: flag('item', ''),
    amount: null,
    channel: '',
    date: ''
  },
  claimVsReality: {
    claim: '商家/页面宣称什么',
    reality: '实际发生或实测结果是什么',
    twist: ''
  },
  clues: [],
  facts: [],
  outcome: {
    kind: 'pending',
    amount: null,
    summary: ''
  },
  boundary: '',
  nextTimeSignal: '',
  counterfactual: '',
  cardHint: {
    style: 'receipt',
    stamp: '',
    note: ''
  },
  tags: []
};

await writeFile(target, `${JSON.stringify(template, null, 2)}\n`, 'utf8');
console.log(`已创建草稿：cases/${id}.json（补齐 clues/facts/boundary 并通过核验后可将 status 升为 verified）`);
