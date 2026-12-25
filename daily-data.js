// 生成文件：从 data/content.sqlite 导出的每日五关挑战内容。运行 npm run build。
window.BUCHIKUI_DAILY={
  "schema": 4,
  "mode": "daily-challenge",
  "defaultPackId": "episode-001",
  "schedule": [
    {
      "date": "2026-11-15",
      "packId": "episode-001"
    }
  ],
  "companions": {
    "otter": {
      "id": "otter",
      "name": "守约小海獭",
      "description": "把约定装进小行囊，记录这次遇到的说好与实际落差。",
      "alt": "圆润的小海獭抱着旅行包，神情温柔。",
      "image": "portraits/otter.b7dc9be5e27f.webp",
      "thumbnail": "portraits/otter-thumb.4c05d7735936.webp"
    },
    "capybara": {
      "id": "capybara",
      "name": "约定小水豚",
      "description": "把约定装进小本子，看看这次记录里原本安排的单方调整。",
      "alt": "圆润的小水豚抱着预约本，神情温柔。",
      "image": "portraits/capybara.0b5dd52ab8a2.webp",
      "thumbnail": "portraits/capybara-thumb.3c55dce197b6.webp"
    },
    "raccoon": {
      "id": "raccoon",
      "name": "细致小浣熊",
      "description": "拿着放大镜清点手边票据，记录这次预付与结算遇到的阻碍。",
      "alt": "小浣熊带着放大镜和购物袋，神情好奇。",
      "image": "portraits/raccoon.3cd672a6ff76.webp",
      "thumbnail": "portraits/raccoon-thumb.4fea7c428062.webp"
    },
    "fox": {
      "id": "fox",
      "name": "故事小狐狸",
      "description": "几组不同的消费经历交织，在这次答卷里都留下了波折线索。",
      "alt": "小狐狸带着几件生活小物，神情友善。",
      "image": "portraits/fox.a3f3899c8731.webp",
      "thumbnail": "portraits/fox-thumb.df6fc8815e65.webp"
    },
    "bird": {
      "id": "bird",
      "name": "初见小团雀",
      "description": "本次答卷中，没有报告这些常见的消费遭遇。",
      "alt": "圆滚滚的小团雀背着小背包，神情好奇。",
      "image": "portraits/bird.94b4aa4d0f2a.webp",
      "thumbnail": "portraits/bird-thumb.3754341f3ede.webp"
    },
    "cloud": {
      "id": "cloud",
      "name": "留白小云朵",
      "description": "先留出一点空白，回答还不足以为你生成明确的经历特征。",
      "alt": "柔软的小云朵露出温柔微笑。",
      "image": "portraits/cloud.17f24d058575.webp",
      "thumbnail": "portraits/cloud-thumb.5269bf4b0c3f.webp"
    }
  },
  "packs": [
    {
      "id": "episode-001",
      "title": "第 001 期｜出游、家电、拍照、银行卡：这 5 个决定你买不买单？",
      "subtitle": "3 个看似常见的消费套路 + 2 个容易错过的好规则与实测好物，决定前先看面前线索。",
      "publishedDate": "2026-11-15",
      "state": "approved",
      "revision": "cfdd8de908d500e61a82",
      "companionId": "otter",
      "shareHook": "今天这 5 关：别因为怕掉坑而把真正省钱、经过消协实测的决定也一起拒绝掉。",
      "levels": [
        {
          "id": "ep001-l1-arrival-payment",
          "version": "5456b7befd7071af",
          "state": "approved",
          "levelRole": "warmup",
          "roleLabel": "热身关",
          "caseSlug": "travel-booking",
          "caseCardId": "arrival-payment-hidden-precharge",
          "caseTitle": "订房与跟团旅游",
          "ruleId": "consumer-arrival-payment",
          "companionId": "otter",
          "cardVisual": {
            "style": "hotel-slip",
            "stamp": "到店支付",
            "note": "折叠小字：入住前可能预扣全款",
            "badge": "房型确认单",
            "compare": "",
            "amount": "¥2,400",
            "sector": "travel-hotel",
            "archetype": "hidden-exception",
            "polarity": "trap",
            "outcomeSummary": "法院支持退还全部房款"
          },
          "productSnapshot": {
            "title": "境外度假酒店",
            "priceOrCondition": "¥2,400",
            "details": [
              "房型按钮写着“到店支付”",
              "折叠小字：部分情形可提前扣全款"
            ]
          },
          "goal": "只预订不提前掏钱，到店办理入住再付款。",
          "observableClues": [
            "按钮写“到店支付”，结账却要绑卡授权",
            "预扣例外藏在二级弹窗底部长条款"
          ],
          "prompt": "写着“到店支付”，结账却要绑卡预授权，确认吗？",
          "offer": {
            "yesLabel": "确认",
            "noLabel": "不订"
          },
          "answer": "no",
          "answerType": "已核验违法",
          "revealSteps": {
            "twist": "隐藏预扣例外未显著提示，法院支持退全款。",
            "factDetail": "最高人民法院 2022-03-15 消费维权典型案例 6 中，消费者选“到店支付”境外客房后银行卡被立即扣全款，平台以长条款例外拒退；法院认定平台未显著提示重大利害关系例外，支持退还房款。",
            "scope": "前提是主标签写“到店支付”且预扣例外未显著提示；若主界面已明示不可取消并立即预扣全款，结论不同。"
          },
          "nextTimeSignal": "看到“到店支付”却要绑卡时，先点开退改细则查“预扣/担保”，留存下单页截图。",
          "evidence": {
            "locator": "最高法 2022-03-15 典型案例 6",
            "verifiedAt": "2026-11-15",
            "validUntil": "",
            "sourceNote": ""
          },
          "sources": [
            {
              "id": "case-consumer-arrival-payment",
              "title": "2022年最高法消费典型案例：到店付款预扣",
              "label": "典型案例",
              "issuer": "最高人民法院",
              "date": "2022-03-15",
              "verified": "2026-10-23",
              "href": "https://www.court.gov.cn/shenpan/xiangqing/350961.html",
              "locator": "案例6",
              "note": "date与issued均为最高法公开发布日期，未披露原判决日期。案例6。边界：不能推成所有预扣款都违规。"
            }
          ]
        },
        {
          "id": "ep001-l2-robot-vacuum-value",
          "version": "7a432fbb13da6a2e",
          "state": "approved",
          "levelRole": "positive-surprise",
          "roleLabel": "真值关",
          "caseSlug": "after-sales",
          "caseCardId": "robot-vacuum-midrange-test",
          "caseTitle": "售后与退订",
          "ruleId": "",
          "companionId": "raccoon",
          "cardVisual": {
            "style": "price-tag",
            "stamp": "实测 4–5★",
            "note": "拖地均达 70+ 良好级",
            "badge": "消协盲测同款",
            "compare": "同场旗舰 ¥4,299",
            "amount": "¥1,999",
            "sector": "appliance",
            "archetype": "value-underpriced",
            "polarity": "value",
            "outcomeSummary": "多个核心项目获四星或五星评价"
          },
          "productSnapshot": {
            "title": "米家扫地机 DIO1CN",
            "priceOrCondition": "¥1,999",
            "details": [
              "北京市消协送检：核心项四至五星",
              "同场旗舰款售价 ¥4,299"
            ]
          },
          "goal": "2,500 元内买一台吸拖和自清洁都靠谱的扫地机。",
          "observableClues": [
            "北京市消协 2026-03-17 公开报告：价格与单项性能并非绝对对应",
            "预算上限 2,500 元，核心需求为日常吸尘拖地与自清洁"
          ],
          "prompt": "预算 2,500 内，选这台 1,999 实测机吗？",
          "offer": {
            "yesLabel": "就选它",
            "noLabel": "换贵的"
          },
          "answer": "yes",
          "answerType": "可证实性价比优势",
          "revealSteps": {
            "twist": "消协盲测：1,999 元核心清洁同样四到五星。",
            "factDetail": "北京市消费者协会 2026-03-17 公布 20 款扫地机器人比较试验（1,999–4,299 元，依据 QB/T 4833-2023 测 7 项指标）：全部 20 款拖地清洁均达 70 分以上良好级；1,999 元的米家 DIO1CN 在多个核心项目获四星或五星，4,299 元的追觅 RLS46CE 在多项核心指标获五星。",
            "scope": "仅代表 2026 年 3 月送检的 20 款样机在实验室标准下的评测表现，不代表品牌全系质量或长期售后耐用度担保。"
          },
          "nextTimeSignal": "买高单价家电前先搜省市消协当年的“比较试验报告”，按自己最在乎的两三项星级买单，不必唯顶配价格论。",
          "evidence": {
            "locator": "北京市消协比较试验“对照数据，按需购买”一节",
            "verifiedAt": "2026-11-15",
            "validUntil": "",
            "sourceNote": ""
          },
          "sources": [
            {
              "id": "reference-北京市消协扫地机器人比较试验2026",
              "title": "北京市消费者协会：20款扫地机器人比较试验结果",
              "label": "官方比较试验",
              "issuer": "北京市消费者协会",
              "date": "2026-03-17",
              "verified": "2026-11-15",
              "href": "https://www.bjxx315.org.cn/xxyw/xfxw/202603/t20260317_50923.shtml",
              "locator": "北京市消协比较试验“对照数据，按需购买”一节",
              "note": "官方消协比较试验，仅反映2026年3月公开送检的20款特定型号在实验室标准下的测试表现，不构成全品牌长期排名或质量终身担保。"
            }
          ]
        },
        {
          "id": "ep001-l3-photo-upgrade",
          "version": "05a1d78ec528d0f9",
          "state": "approved",
          "levelRole": "spot-trap",
          "roleLabel": "识破关",
          "caseSlug": "after-sales",
          "caseCardId": "photo-studio-bundle-upsell",
          "caseTitle": "售后与退订",
          "ruleId": "consumer-photo-unfinished",
          "companionId": "fox",
          "cardVisual": {
            "style": "receipt",
            "stamp": "连签 5 份",
            "note": "催促：今天不签出门作废",
            "badge": "选片室账单",
            "compare": "广告价 ¥19.9",
            "amount": "¥19.9 → ¥26,000+",
            "sector": "photo-studio",
            "archetype": "bundle-upsell",
            "polarity": "trap",
            "outcomeSummary": "解除未完成部分退 1.86 万元，已完成部分仍扣费"
          },
          "productSnapshot": {
            "title": "写真选片加购单",
            "priceOrCondition": "¥26,000+",
            "details": [
              "连递 5 份精修、相册升级协议",
              "顾问催促：今天不签出门作废"
            ]
          },
          "goal": "按原定 19.9 元拍完写真拿成片，不被推着背上万元协议。",
          "observableClues": [
            "费用从 19.9 元跳涨数百倍至 2.6 万余元，拆在 5 份单据里",
            "口头制造紧迫感，不给冷静思考或带走比价时间"
          ],
          "prompt": "只想拍 19.9，现场连递 5 份升级单，签吗？",
          "offer": {
            "yesLabel": "签下",
            "noLabel": "不签"
          },
          "answer": "no",
          "answerType": "有风险应谨慎",
          "revealSteps": {
            "twist": "签了再反悔，已完成部分仍要扣钱；别在现场签。",
            "factDetail": "最高人民法院 2022-03-15 消费维权典型案例 2 中，两名大学生被 19.9 元写真广告引流到店后连签 5 份协议合计 2.6 万余元；当天反悔要求减项遭拒后起诉，法院判解除未完成部分并退还 1.86 万元，但已完成部分报酬及解除损失仍需从本金扣除。",
            "scope": "并非签字后所有钱都能全额退回；裁判严格区分已完成、部分履行与未履行，已拍完或修图部分通常仍需折算。"
          },
          "nextTimeSignal": "遇低价引流进店选片试妆，提前说清“只按原套餐”；遇连续递多张确认单催签，先停笔离席。",
          "evidence": {
            "locator": "最高法 2022-03-15 典型案例 2",
            "verifiedAt": "2026-11-15",
            "validUntil": "",
            "sourceNote": ""
          },
          "sources": [
            {
              "id": "case-consumer-photo-unfinished",
              "title": "2022年最高法消费典型案例：写真合同解除",
              "label": "典型案例",
              "issuer": "最高人民法院",
              "date": "2022-03-15",
              "verified": "2026-10-23",
              "href": "https://www.court.gov.cn/shenpan/xiangqing/350961.html",
              "locator": "案例2",
              "note": "date与issued均为最高法公开发布日期，未披露原判决日期。案例2。边界：不是所有已消费项目全额退。"
            }
          ]
        },
        {
          "id": "ep001-l4-bank-basic-account",
          "version": "293359bd6f436f6b",
          "state": "approved",
          "levelRole": "hard",
          "roleLabel": "进阶关",
          "caseSlug": "bank-small-account-fee",
          "caseCardId": "bank-sole-debit-fee-waiver",
          "caseTitle": "小额账户管理费，唯一账户可能不该扣",
          "ruleId": "fee-waiver",
          "companionId": "capybara",
          "cardVisual": {
            "style": "bank-slip",
            "stamp": "推销升级包",
            "note": "弹窗：不满 ¥300 扣管理费",
            "badge": "唯一普通借记卡",
            "compare": "余额约 ¥180",
            "amount": "余额 ¥180 · 费用 ¥0",
            "sector": "banking",
            "archetype": "free-rule-entitlement",
            "polarity": "value",
            "outcomeSummary": "唯一普通人民币借记卡依法主动免收年费与管理费"
          },
          "productSnapshot": {
            "title": "工行唯一普通卡",
            "priceOrCondition": "年费 ¥0",
            "details": [
              "名下只有这一张普通人民币借记卡",
              "弹窗推销付费包，称不满 300 扣管理费"
            ]
          },
          "goal": "0 元保留本行唯一这张普通人民币借记卡。",
          "observableClues": [
            "该行名下只有这 1 张普通人民币借记卡（不含信用卡、贵宾账户）",
            "发改价格规〔2017〕1250号第三条已要求商业银行主动减免"
          ],
          "prompt": "就这一张普通卡，留着不买升级包，行吗？",
          "offer": {
            "yesLabel": "留着用",
            "noLabel": "花钱升"
          },
          "answer": "yes",
          "answerType": "可证实性价比优势",
          "revealSteps": {
            "twist": "唯一普通借记卡依规免年费和小额管理费，0 元。",
            "factDetail": "国家发改委、中国银监会《发改价格规〔2017〕1250号》第三项自 2017-08-01 起规定：客户未申请指定时，商业银行应主动对其在本行开立的唯一账户（不含信用卡、贵宾账户）免收年费和账户管理费。 工商银行 2006-03-20 通告确曾对日均余额不足 300 元的小额个人活期存款账户按 3 元/季收费，但须与 2017 年主动免收新规合并理解。",
            "scope": "仅覆盖境内人民币业务中每个行名下的唯一（或指定）普通个人账户；同一银行持有多张卡且未指定时，其余账户仍可能按公示扣费。"
          },
          "nextTimeSignal": "在同一银行只留一张普通借记卡作零钱卡无需花钱升级；若有多张卡，到 App 或网点指定一张免费账户即可。",
          "evidence": {
            "locator": "发改价格规〔2017〕1250号第三项；工行 2006-03-20 通告一（一）",
            "verifiedAt": "2026-11-15",
            "validUntil": "",
            "sourceNote": ""
          },
          "sources": [
            {
              "id": "law-国家发展改革委中国银监会发改价格规20171250号",
              "title": "【规范性文件】《关于取消和暂停商业银行部分基础金融服务收费的通知》",
              "label": "规范性文件",
              "issuer": "国家发展和改革委员会 · 中国银行业监督管理委员会",
              "date": "2017-08-01",
              "verified": "2026-10-23",
              "href": "https://www.ndrc.gov.cn/xxgk/zcfb/ghxwj/201707/t20170710_960917.html",
              "locator": "发改价格规〔2017〕1250号第三项；工行 2006-03-20 通告一（一）",
              "note": "发改价格规〔2017〕1250号。第三项的唯一账户或指定免费账户不含信用卡、贵宾账户；适用于境内人民币业务。"
            },
            {
              "id": "reference-工商银行小额账户服务费价目标准",
              "title": "中国工商银行：对人民币小额个人活期存款账户收取账户服务费的通告",
              "label": "官方产品披露",
              "issuer": "中国工商银行",
              "date": "2006-03-20",
              "verified": "2026-11-15",
              "href": "https://www.icbc.com.cn/icbc/html/gonggao/2006nian/0320/sy_pop_xiaoezhanghushoufei_060320.htm",
              "locator": "发改价格规〔2017〕1250号第三项；工行 2006-03-20 通告一（一）",
              "note": "官方历史收费通告。需配合2017年发改价格规〔2017〕1250号一并理解：商业银行须为客户唯一普通本行人民币账户（不含信用卡、贵宾账户）主动免收年费与小额账户管理费。"
            }
          ]
        },
        {
          "id": "ep001-l5-tour-museum",
          "version": "5d42c79d2dd98989",
          "state": "approved",
          "levelRole": "boss",
          "roleLabel": "Boss 关",
          "caseSlug": "travel-booking",
          "caseCardId": "tour-no-shopping-museum-addon",
          "caseTitle": "订房与跟团旅游",
          "ruleId": "consumer-tour-museum",
          "companionId": "bird",
          "cardVisual": {
            "style": "contract-rider",
            "stamp": "新增玉石馆",
            "note": "口头：只参观不强制买",
            "badge": "地接补充协议",
            "compare": "原订：纯玩无购物",
            "amount": "",
            "sector": "tour",
            "archetype": "bait-switch",
            "polarity": "trap",
            "outcomeSummary": "没收违法所得 1,000 元、罚款 10,000 元"
          },
          "productSnapshot": {
            "title": "张家界 5 天无购物团",
            "priceOrCondition": "落地补签单",
            "details": [
              "出发前已确认纯玩无购物",
              "落地塞入“玉石博物馆”，称不强制买"
            ]
          },
          "goal": "按报名确认的纯玩无购物行程走完五天四晚。",
          "observableClues": [
            "报名已确认无购物，落地却递来增加玉石博物馆的新协议",
            "口头承诺“只讲解不强买”"
          ],
          "prompt": "刚落地塞来“玉石博物馆”补充协议，签字吗？",
          "offer": {
            "yesLabel": "签字",
            "noLabel": "拒签"
          },
          "answer": "no",
          "answerType": "已核验违法",
          "revealSteps": {
            "twist": "无购物团擅加购物点属违法，别签“自愿”同意书。",
            "factDetail": "湖南省文旅厅 2026-06-15 通报案例一中，游客购买张家界 5 天 4 晚 VIP 无购物套餐，落地与地接社签约时被增加玉石博物馆行程；执法部门认定宣传招徕与实际行程不符，没收违法所得 1,000 元、罚款 10,000 元并处罚责任人。",
            "scope": "处罚针对的是“无购物承诺与落地增加场所不符的误导行为”；通报未涉及游客是否购买玉石或玉石真假，不能据此断定所有博物馆购物均属假货。"
          },
          "nextTimeSignal": "报纯玩团先截存原“无购物”页面和行程表；落地遇“自愿增点”补充单绝不签字，拍照留证。",
          "evidence": {
            "locator": "湖南省文旅厅 2026-06-15 行政执法典型案例一",
            "verifiedAt": "2026-11-15",
            "validUntil": "",
            "sourceNote": ""
          },
          "sources": [
            {
              "id": "case-consumer-tour-museum",
              "title": "无购物旅游套餐落地后增加玉石博物馆行程案",
              "label": "监管处罚案例",
              "issuer": "湖南省文化和旅游厅",
              "date": "2026-06-15",
              "verified": "2026-10-23",
              "href": "https://whhlyt.hunan.gov.cn/whhlyt/scjg/zfjc/202606/t20260615_34002094.html",
              "locator": "案例一：旅行社虚假宣传误导旅游者案",
              "note": "date与issued为通报发布日期；2026-01-09为调查发现日期，通报未单列处罚决定日。"
            }
          ]
        }
      ]
    }
  ],
  "revision": "a9cd9acf2211b7a05b6f"
};
