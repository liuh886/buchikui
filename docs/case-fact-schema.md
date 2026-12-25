# Buchikui L1 原子案例卡 Schema（`cases/*.json`）

> 状态：已统一上线（2026-12-26）。全部 18 个专题章节已从裸 JS（`editorial/cases/*.js`）迁移为纯 JSON（`editorial/chapters/*.json`，清理已退役未渲染字段并挂接 `caseIds[]`）；全部 40 条 `corpus/cases/*.json` 记录（连同 2 条参考类试点卡共 42 张）均已建为 `cases/*.json` 原子案例卡（5 `verified` / 9 `extracted` / 25 `inbox` / 3 `paused`），并清理了 20 条 `verified + needsReview` 矛盾记录。

## 为什么需要三层单一真源

过去一个消费案例的事实分散在 `corpus/cases`（平铺散文）、`editorial/cases/*.js`（专题章节而非案例）、`editorial/rules.js`、`editorial/challenges/*.json` 与 `editorial/consumer-portraits.json` 中，同一条事实需要手抄 3–4 遍，既无法横向检索，也无法直接供游戏关卡使用。

新架构固定为三层：

| 层级 | 目录 | 职责 | 禁止做的事 |
| --- | --- | --- | --- |
| **L0 来源层** | `corpus/` | 原始法规、裁判文书、监管通报、消协比较试验、官方产品/费率披露与办事入口 | 不塞入编辑改编的游戏文案 |
| **L1 原子案例层** | `cases/<id>.json` | **一案一卡**：交易快照、宣称 vs 实际反差、下单前可见线索、逐条事实-来源锚点、结果、边界与反例 | 不内联来源 URL / 发布机关 / 核验日期（统一指向 `corpus/` 的 `sourceId`） |
| **L2 投影层** | `editorial/challenges/*.json` + 专题章节 | 只存编排与表现层覆盖（卡型、短问句、2–4 字按钮、陪玩角色）；事实、线索、反转、依据、边界构建期自动从 L1 展开 | 不重抄原案经过、来源数组或边界说明 |

## 状态机（低门槛入库 → 分级核验）

`inbox` → `extracted` → `verified`（可被游戏和公开章节引用）→ `paused` / `retired`

- **`inbox`**：只要有 `id`、`title`、`sector`、`claimVsReality` 核心反差与至少一条 `facts[].sourceId`（哪怕来源还在待核验池）就能先沉淀下来，避免“懒得填表所以好案例流失”。
- **`extracted`**：补齐 `snapshot`、`clues`、`outcome`、`boundary`、`nextTimeSignal`。
- **`verified`**：每条 `facts[]` 必须绑定已通过 `challengeSourceProblems()` 的 `corpus/` 来源与定位 `locator`，且具备 `counterfactual` 与 `review` 记录；只有 `verified` 卡片允许进入正式 Daily 5 关卡。
- **`paused` / `retired`**：若单条事实或出处发现有误，可在该卡片上显式暂停并注明原因，不静默篡改历史。

## 字段契约（`schema: 1`）

```jsonc
{
  "schema": 1,
  "id": "arrival-payment-hidden-precharge",
  "status": "verified",              // inbox | extracted | verified | paused | retired
  "title": "到店支付却立即预扣全款",
  "topicSlug": "travel-booking",     // 关联现有专题章节 slug
  "ruleId": "consumer-arrival-payment", // 可选：关联 authority_rules id
  "sector": "travel-hotel",          // travel-hotel | appliance | photo-studio | banking | tour | rental | retail | telecom | repair | platform | labor | finance | safety
  "stage": "pre-pay",                // pre-pay | signing | fulfilling | refund | dispute
  "archetype": "hidden-exception",   // hidden-exception | bundle-upsell | unlawful-fee | bait-switch | value-underpriced | free-rule-entitlement | misrepresentation | unauthorized-charge
  "polarity": "trap",                // trap | caution | value
  "snapshot": {
    "item": "境外度假酒店 · 到店支付房型",
    "amount": { "value": 2400, "currency": "CNY", "display": "¥2,400" },
    "channel": "旅游 App",
    "date": "2022-03-15"
  },
  "claimVsReality": {
    "claim": "主按钮写着“到店支付”",
    "reality": "绑卡后立刻全额扣款，预扣例外藏在折叠长条款里",
    "twist": "隐藏预扣例外未显著提示，法院支持退全款。"
  },
  "clues": [
    {
      "surface": "结账仍要求绑卡授权",
      "where": "结算页",
      "check": "点开退改细则查“提前扣款/预授权”"
    }
  ],
  "facts": [
    {
      "text": "消费者选“到店支付”后被立即扣全款；平台以长条款例外拒退，法院判退房款。",
      "sourceId": "case-consumer-arrival-payment",
      "locator": "最高法 2022-03-15 典型案例 6"
    }
  ],
  "outcome": {
    "kind": "refund",                // refund | penalty | partial-refund | confirmed-value | rule-entitlement | claim-denied
    "amount": null,
    "summary": "法院支持退还全部房款"
  },
  "boundary": "前提是主标签写“到店支付”且未显著提示预扣例外；若主界面已明示不可取消并立即预扣，结论不同。",
  "nextTimeSignal": "看到“到店支付”却要绑卡时，先点开退改细则搜“预扣”，并留存页面截图。",
  "counterfactual": "若页面已在主视觉位置明示“下单即预扣全款”并经确认，则不属隐蔽例外。",
  "cardHint": {
    "style": "hotel-slip",           // hotel-slip | price-tag | receipt | bank-slip | contract-rider
    "stamp": "到店支付",
    "note": "折叠小字：可能提前全扣"
  },
  "tags": ["预扣款", "格式条款", "酒店"],
  "review": {
    "reviewer": "editorial-audit",
    "reviewedAt": "2026-11-15",
    "blindTestNote": "核对原案边界，不泛化为所有预扣均违法。"
  }
}
```

## 快速入库

看到新判决、监管通报或消协报告时，用脚手架直接生成 `inbox` 卡片：

```bash
node scripts/new-case-card.mjs <id> --sector travel-hotel --archetype hidden-exception --polarity trap --topic travel-booking --title "一句话标题"
```

生成的 JSON 可先留 `status: "inbox"` 入库；补齐 `clues` / `facts` / `boundary` 并完成来源核验后升级为 `verified`，即可直接被 `editorial/challenges/*.json` 通过 `caseCardId` 引用。

## 数据库映射（`data/content.sqlite` migration v5）

- `case_cards`：卡片主记录（含 `status`, `sector`, `stage`, `archetype`, `polarity`, `topic_slug`, `rule_id`, `payload`）
- `case_card_clues`：可观察线索（可按渠道/关键词跨案检索）
- `case_card_facts`：逐条原子事实 + 独立 `source_id` + `locator`
- `case_card_sources`：卡片引用的去重来源集合

校验器：`scripts/lib/case-card-schema.mjs`；构建时与 `check-frontend-contract.mjs` 一同执行，内部字段（如 `counterfactual`、`review.blindTestNote`）永不进入公开 `daily-data.js`。
