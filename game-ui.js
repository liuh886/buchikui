(function (global) {
  'use strict';

  const STORAGE_KEY = 'buchikui-daily-v1';
  const ISSUE_BASE = 'https://github.com/ZOZN109/buchikui/issues/new';
  const WHISPERS = {
    otter: '出门别光看大字，折叠条款才是正主。',
    raccoon: '我拿着放大镜呢，贵的不一定全赢。',
    fox: '选片室气氛最容易上头，先锁预算。',
    capybara: '能 0 元搞定的事，先别急着花钱。',
    bird: '“不强买”三个字，签了单就不算数。'
  };
  const TAG_STRING_SVG = '<svg class="d-str" viewBox="0 0 44 36" fill="none" aria-hidden="true"><path d="M22 27C15 20 8 11 13 6C17 2 28 3 29 9C30 14 25 21 22 27Z" stroke="#a38e6d" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="22" cy="26.5" r="1.6" fill="#a38e6d"/></svg>';

  function arrowSvg(dir) {
    const d = dir === 'left' ? 'M12.5 8H3.5M7 4.2 3.2 8 7 11.8' : 'M3.5 8h9M9 4.2 12.8 8 9 11.8';
    return `<svg class="d-ar" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
  }

  function prefersReducedMotion() {
    try {
      return Boolean(global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches);
    } catch (_err) {
      return false;
    }
  }

  function confettiHtml() {
    const specs = [[-66,-18,'50%','#e6b34b',0,130],[-42,-34,'2px','#c43a2f',40,-150],[-14,-38,'2px','#1e6e4c',20,95],[16,-32,'50%','#d9992b',60,180],[36,-14,'2px','#c43a2f',10,-120],[40,14,'50%','#1e6e4c',50,155],[18,34,'2px','#e6b34b',30,-90],[-46,24,'2px','#2b4c65',45,110]];
    return `<div class="d-cf" aria-hidden="true">${specs.map(([x,y,r,c,d,a])=>`<i style="--x:${x}px;--y:${y}px;--r:${r};--c:${c};--d:${d}ms;--a:${a}deg"></i>`).join('')}</div>`;
  }

  function openCloudDialog(daily, base, triggerEl) {
    const cloud = daily?.companions?.cloud;
    if (!cloud) return;
    document.getElementById('dailyCloudDialog')?.remove();
    const { esc } = R();
    const dialog = document.createElement('dialog');
    dialog.id = 'dailyCloudDialog';
    dialog.className = 'd-cd';
    dialog.setAttribute('aria-labelledby', 'dailyCloudTitle');
    dialog.innerHTML = `<div class="d-ci"><div class="d-cm"><img src="${esc(base)}${esc(cloud.image)}" alt="${esc(cloud.alt || cloud.name)}" width="112" height="112"></div><p class="d-eb">第 6 位伙伴 · 隐藏彩蛋</p><h2 id="dailyCloudTitle">发现隐藏伙伴 · ${esc(cloud.name)}</h2><p class="d-cc">遇到催你立刻付钱、不准冷静的交易——先停 10 秒，你就赢了一半。</p><button type="button" class="daily-btn daily-btn-primary" data-action="close-cloud">收下小云朵</button></div>`;
    document.body.appendChild(dialog);
    dialog.addEventListener('close', () => { dialog.remove(); triggerEl?.focus?.(); });
    dialog.querySelector('[data-action="close-cloud"]').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
    dialog.showModal ? dialog.showModal() : dialog.setAttribute('open', '');
  }

  function R() {
    return global.BuchikuiRender || {
      esc: (s) => String(s || '').replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m])),
      safeHref: (u) => (/^(https?:\/\/|\.\/|\/)/i.test(String(u || '')) ? String(u) : '#')
    };
  }

  function G() {
    return global.BuchikuiGame;
  }

  function loadStore() {
    try {
      const raw = global.localStorage.getItem(STORAGE_KEY);
      if (!raw) return { version: 1, runs: {} };
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object' || typeof parsed.runs !== 'object') {
        return { version: 1, runs: {}, corrupted: true };
      }
      return { version: 1, runs: parsed.runs };
    } catch (_err) {
      return { version: 1, runs: {}, corrupted: true };
    }
  }

  function saveRun(storageId, run) {
    try {
      const store = loadStore();
      const nextRuns = store.runs && typeof store.runs === 'object' ? { ...store.runs } : {};
      nextRuns[storageId] = run;
      global.localStorage.setItem(STORAGE_KEY, JSON.stringify({ version: 1, runs: nextRuns }));
      return true;
    } catch (_err) {
      return false;
    }
  }

  function clearSavedStore() {
    try {
      global.localStorage.removeItem(STORAGE_KEY);
    } catch (_err) {
      // Ignore storage errors in restricted browsing modes
    }
  }

  function hasSaved() {
    const store = loadStore();
    return Boolean(store.runs && Object.keys(store.runs).length > 0);
  }

  function packCode(packId) {
    const m = String(packId || '').match(/(\d+)/);
    return m ? `${m[1]} 期` : '今日局';
  }

  function buildChallengeUrl(base, packId) {
    try {
      const url = new URL(base || './', global.location.href);
      url.search = `?pack=${encodeURIComponent(packId)}&challenge=1`;
      url.hash = '';
      return url.toString();
    } catch (_err) {
      return `${base || './'}?pack=${encodeURIComponent(packId)}&challenge=1`;
    }
  }

  function buildClueIssueUrl(packTitle) {
    const title = `[消费线索投稿] 来自 ${packTitle || '每日 5 关'}`;
    const body = [
      '请描述一个真实消费场景（进入正式关卡前需由编辑补齐官方依据或实测信息）：',
      '1. 消费场景 / 商品或服务：',
      '2. 下单前可见线索：',
      '3. 决定（买 / 不买）及原因：',
      '4. 官方规则 / 消协实测链接（如有）：'
    ].join('\n');
    return `${ISSUE_BASE}?title=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}`;
  }

  function buildFeedbackIssueUrl(pack, level) {
    const title = `[题目勘误] ${pack?.id || ''} ${level?.id || ''}`.trim();
    const body = `关卡：${level?.productSnapshot?.title || ''}\n问题描述：\n参考来源：`;
    return `${ISSUE_BASE}?title=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}`;
  }

  function companionOf(daily, level, pack) {
    const id = level?.companionId || pack?.companionId;
    return (daily?.companions && id && daily.companions[id]) ? daily.companions[id] : null;
  }

  function renderPips(pack, run, viewingIndex) {
    const { esc } = R();
    const levels = Array.isArray(pack?.levels) ? pack.levels : [];
    const byId = new Map((run.records || []).map((rec) => [rec.levelId, rec]));

    return `<ol class="d-pips" aria-label="本局 5 关进度">${levels.map((lvl, idx) => {
      const rec = byId.get(lvl.id);
      let stateClass = 'is-upcoming';
      let label = `第 ${idx + 1} 关：未作答`;
      let mark = String(idx + 1);
      if (rec) {
        stateClass = rec.correct ? 'is-hit' : 'is-miss';
        label = `第 ${idx + 1} 关：${rec.correct ? '识破' : '未中'}`;
        mark = rec.correct ? '✓' : '×';
      } else if (idx === run.activeIndex && run.status !== 'completed') {
        stateClass = 'is-current';
        label = `第 ${idx + 1} 关：当前关卡`;
      }
      const isViewing = idx === viewingIndex && run.status !== 'completed';
      const clickable = Boolean(rec) || (idx === run.activeIndex && run.status !== 'completed');
      if (clickable) {
        return `<li class="d-pp ${stateClass}${isViewing ? ' is-viewing' : ''}"><button type="button" class="d-pb" data-pip-index="${idx}" aria-label="${esc(label)}"${isViewing ? ' aria-current="step"' : ''}>${esc(mark)}</button></li>`;
      }
      return `<li class="d-pp ${stateClass}"><span class="d-pd" aria-label="${esc(label)}">${esc(mark)}</span></li>`;
    }).join('')}</ol>`;
  }

  function renderSourcesList(sources, caseSlug, base) {
    const { esc, safeHref } = R();
    const items = (sources || []).map((src) => {
      const meta = [src.label, src.issuer, src.locator].filter(Boolean).join(' · ');
      return `<li class="daily-source-item">
<a class="d-sk" href="${esc(safeHref(src.href))}" target="_blank" rel="noopener noreferrer">${esc(src.title)}</a>
${meta ? `<span class="d-sm">${esc(meta)}</span>` : ''}
</li>`;
    }).join('');

    const caseLink = caseSlug
      ? `<a class="daily-case-link" href="${esc(base)}c/${esc(caseSlug)}/">查看案例档案 →</a>`
      : '';

    return `<div class="d-es">
<h4>依据出处</h4>
${items ? `<ul class="d-sl">${items}</ul>` : ''}
${caseLink}
</div>`;
  }

  function renderFallbackScreen(app, resolved, base, reasonText, onReset, daily) {
    const { esc } = R();
    const isPaused = resolved && resolved.status === 'paused-source-invalid';
    const title = isPaused ? '本期正在复核依据' : '找不到这期关卡';
    const desc = reasonText || (isPaused
      ? '部分来源未通过核验闸门，本期暂停开放。'
      : '期号不存在或链接有误，你可以回到今日局。');
    const cloud = (daily || global.BUCHIKUI_DAILY)?.companions?.cloud;
    const cloudHtml = cloud ? `<div class="d-cm"><img src="${esc(base)}${esc(cloud.image)}" alt="${esc(cloud.alt || cloud.name)}" width="84" height="84"></div>` : '';

    app.innerHTML = `<section class="shell daily-shell daily-fallback" aria-labelledby="dailyFallbackTitle">
<div class="daily-fallback-card">
${cloudHtml}
<h1 id="dailyFallbackTitle">${esc(title)}</h1>
<p>${esc(desc)}</p>
<div class="daily-result-actions">
<a class="daily-btn daily-btn-primary" href="${esc(base)}">回到今日 5 关</a>
<a class="daily-btn" href="${esc(base)}?view=library">案例库</a>
${onReset ? '<button type="button" class="daily-btn" data-action="clear-corrupt">重置本地存档</button>' : ''}
</div>
</div>
</section>`;

    if (onReset) {
      app.querySelector('[data-action="clear-corrupt"]')?.addEventListener('click', onReset);
    }
  }

  function renderResultScreen(app, state, handlers) {
    const { esc } = R();
    const game = G();
    const { pack, run, daily, base, resolved } = state;
    const score = game.scoreOf(run);
    const tier = game.scoreTier(score);
    const grid = game.unspoileredGrid(run);
    const companion = companionOf(daily, null, pack);
    const challengeUrl = buildChallengeUrl(base, pack.id);
    const shareText = game.buildShareText(pack, run, challengeUrl);
    const byId = new Map((run.records || []).map((rec) => [rec.levelId, rec]));
    const isPerfect = score === 5;

    const gridHtml = grid.map((cell, idx) => {
      const lvl = pack.levels?.[idx];
      const lvlComp = companionOf(daily, lvl, pack);
      const thumbSrc = lvlComp?.thumbnail || lvlComp?.image || '';
      const thumbHtml = thumbSrc ? `<img class="d-gt" src="${esc(base)}${esc(thumbSrc)}" alt="" width="24" height="24">` : '';
      const symbol = cell === 'hit' ? '✓' : cell === 'miss' ? '×' : '·';
      const label = cell === 'hit' ? '识破' : cell === 'miss' ? '踩坑' : '未答';
      return `<button type="button" class="daily-grid-cell is-${cell}" data-review-index="${idx}" aria-label="回看第${idx + 1}关：${label}">
${thumbHtml}
<span class="daily-grid-mark" aria-hidden="true">${symbol}</span>
<span class="daily-grid-idx">${idx + 1}</span>
</button>`;
    }).join('');

    const companionHtml = companion ? `<section class="daily-companion-card" aria-label="本期纪念伙伴">
<div class="daily-companion-media">
<img src="${esc(base)}${esc(companion.image)}" alt="${esc(companion.alt || companion.name)}" width="78" height="78" loading="eager">
</div>
<div>
<p class="d-eb">${esc(companion.name)} · 通关纪念</p>
<p class="d-hk">${esc(pack.shareHook || companion.description)}</p>
</div>
</section>` : '';

    const takeawaysHtml = (pack.levels || []).map((lvl, idx) => {
      const rec = byId.get(lvl.id);
      const isHit = Boolean(rec && rec.correct);
      const stdChoiceLabel = lvl.answer === 'yes' ? lvl.offer.yesLabel : lvl.offer.noLabel;
      return `<details class="d-ti"${idx === 0 ? ' open' : ''}>
<summary class="d-ty">
<span class="d-tb ${isHit ? 'is-hit' : 'is-miss'}">${isHit ? '✓ 命中' : '× 未中'}</span>
<span>${idx + 1}. ${esc(lvl.productSnapshot?.title || lvl.caseTitle)}</span>
</summary>
<div class="d-td">
<p class="d-rt">${esc(lvl.revealSteps?.twist || '')}</p>
<p><strong>建议动作：</strong>${esc(stdChoiceLabel)} · ${esc(lvl.nextTimeSignal || '')}</p>
${renderSourcesList(lvl.sources, lvl.caseSlug, base)}
</div>
</details>`;
    }).join('');

    app.innerHTML = `<section class="shell daily-shell daily-result" aria-labelledby="dailyResultTitle">
<div class="daily-result-hero${isPerfect ? ' is-perfect' : ''}">
${isPerfect ? `${confettiHtml()}<span class="d-ps" aria-label="手账满贯">手账满贯</span>` : ''}
<div class="daily-result-meta">
<span class="daily-pack-tag">${esc(resolved.isChallengeInvite ? '挑战局' : packCode(pack.id))}</span>
<span>${esc(pack.publishedDate)}</span>
</div>
<div class="daily-score-row">
<div class="daily-score-num" aria-label="得分 ${score} 分，满分 5 分"><span>${score}</span><small>/5</small></div>
<div class="daily-score-copy">
<h1 id="dailyResultTitle">${esc(tier.title)}</h1>
<p>${esc(tier.summary)}</p>
</div>
</div>
<div class="daily-result-grid" role="group" aria-label="无剧透 5 关成绩网格，点击可回看关卡">${gridHtml}</div>
<div class="daily-result-actions">
<button type="button" class="daily-btn daily-btn-primary" data-action="open-share-card">生成成绩卡</button>
<button type="button" class="daily-btn" data-action="copy-challenge">复制挑战链接</button>
<a class="daily-btn daily-btn-ghost" href="${esc(base)}?view=library">案例库</a>
</div>
<p class="daily-share-feedback" role="status" aria-live="polite"></p>
</div>

${companionHtml}

<section class="d-ts" aria-labelledby="takeawaysHeading">
<h2 id="takeawaysHeading">5 关揭晓与依据</h2>
<div class="d-tl">${takeawaysHtml}</div>
</section>

<aside class="daily-clue-submit" aria-label="消费线索征集">
<div>
<h2>有好线索？</h2>
<p>核验官方依据后会编入后续关卡。</p>
</div>
<a class="daily-btn" href="${esc(buildClueIssueUrl(pack.title))}" target="_blank" rel="noopener noreferrer">投递线索</a>
</aside>
</section>`;

    const statusEl = app.querySelector('.daily-share-feedback');
    app.querySelectorAll('[data-review-index]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.reviewIndex);
        if (Number.isInteger(idx) && handlers?.onGoToLevel) handlers.onGoToLevel(idx);
      });
    });

    app.querySelector('[data-action="open-share-card"]')?.addEventListener('click', () => {
      if (!global.BuchikuiGameShare) return;
      global.BuchikuiGameShare.openShareDialog({
        pack, run, companion, score, tier, grid, shareUrl: challengeUrl, shareText, base
      });
    });

    app.querySelector('[data-action="copy-challenge"]')?.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(shareText);
        if (statusEl) statusEl.textContent = '已复制无剧透战绩与挑战链接。';
      } catch (_err) {
        if (statusEl) statusEl.textContent = `挑战链接：${challengeUrl}`;
      }
    });
  }

  function renderPlayScreen(app, state, handlers) {
    const { esc } = R();
    const { pack, run, daily, notice, resolved, base } = state;
    const levels = pack.levels || [];
    const viewIndex = Math.max(0, Math.min(Number.isInteger(run.viewIndex) ? run.viewIndex : run.activeIndex, levels.length - 1));
    const level = levels[viewIndex];
    if (!level) return;

    const record = (run.records || []).find((rec) => rec.levelId === level.id) || null;
    const isFrontierUnanswered = viewIndex === run.activeIndex && run.status === 'ready' && !record;
    const isPastReview = Boolean(record) && viewIndex !== run.activeIndex;
    const visual = level.cardVisual || {};
    const styleName = visual.style || 'receipt';
    const styleClass = `style-${styleName}`;
    const companion = companionOf(daily, level, pack);
    const remaining = Math.max(0, levels.length - viewIndex);
    const whisperText = companion ? (WHISPERS[companion.id] || '') : '';

    const mascotHtml = companion ? `<div class="daily-mascot"><button type="button" class="d-mb" data-action="mascot-whisper" aria-label="${esc(companion.name)}，点一点听悄悄话"><img src="${esc(base)}${esc(companion.image)}" alt="" width="84" height="84"></button></div>` : '';
    const chipHtml = styleName === 'bank-slip' ? '<span class="d-ch" aria-hidden="true"></span>' : '';
    const stringHtml = styleName === 'price-tag' ? TAG_STRING_SVG : '';

    const artifactHtml = `<div class="daily-artifact ${esc(styleClass)}">
${stringHtml}
<div class="d-am">
${visual.badge ? `<span class="d-ak">${chipHtml}${esc(visual.badge)}</span>` : ''}
<h2 class="d-at">${esc(level.productSnapshot?.title || '')}</h2>
<div class="d-ap">
<span class="daily-art-price">${esc(level.productSnapshot?.priceOrCondition || '')}</span>
${visual.compare ? `<span class="d-ac">${esc(visual.compare)}</span>` : ''}
</div>
</div>
${mascotHtml}
${(visual.stamp || visual.note) ? `<div class="d-as">
${visual.stamp ? `<span class="d-is">${esc(visual.stamp)}</span>` : ''}
${visual.note ? `<span class="d-an">${esc(visual.note)}</span>` : ''}
</div>` : ''}
</div>`;

    let actionOrRevealHtml = '';
    if (isFrontierUnanswered) {
      actionOrRevealHtml = `<div class="daily-decision-row">
<button type="button" class="daily-choice-btn is-no" data-choice="no">
<span class="daily-choice-dir">${arrowSvg('left')}</span>
<span>${esc(level.offer.noLabel)}</span>
</button>
<button type="button" class="daily-choice-btn is-yes" data-choice="yes">
<span>${esc(level.offer.yesLabel)}</span>
<span class="daily-choice-dir">${arrowSvg('right')}</span>
</button>
</div>`;
    } else if (record) {
      const showStage2 = isPastReview || run.revealStep >= 2 || run.status === 'resolved';
      const verdictText = level.answer === 'yes' ? (record.correct ? '眼光准！+1' : '错过啦') : (record.correct ? '识破！+1' : '踩坑了');
      const answerLabel = level.answer === 'yes' ? level.offer.yesLabel : level.offer.noLabel;
      const nextLabel = viewIndex < run.activeIndex
        ? (run.activeIndex >= levels.length ? '看本期成绩' : `回到第 ${run.activeIndex + 1} 关`)
        : (run.activeIndex + 1 >= levels.length ? '看本期成绩' : '下一关');

      actionOrRevealHtml = `<div class="daily-reveal-box ${record.correct ? 'is-hit' : 'is-miss'}" aria-live="polite">
<div class="d-vh">
<span class="daily-verdict-badge">${record.correct ? '✓ ' : '× '}${verdictText}</span>
<span class="d-vc">正解：${esc(answerLabel)}</span>
</div>
<p class="d-rt">${esc(level.revealSteps?.twist || '')}</p>
${showStage2 ? `<div class="daily-reveal-stage2">
<p class="d-rf">${esc(level.revealSteps?.factDetail || '')}</p>
${level.revealSteps?.scope ? `<p class="d-rs"><strong>边界：</strong>${esc(level.revealSteps.scope)}</p>` : ''}
${renderSourcesList(level.sources, level.caseSlug, base)}
</div>` : ''}
<div class="d-rn${showStage2 ? ' is-single' : ''}">
${!showStage2 ? '<button type="button" class="daily-btn daily-btn-ghost" data-action="expand-reveal">看依据</button>' : ''}
<button type="button" class="daily-btn daily-btn-primary" data-action="next-step"><span>${esc(nextLabel)}</span><span class="daily-choice-dir">${arrowSvg('right')}</span></button>
</div>
</div>`;
    }

    const bannerHtml = notice
      ? `<p class="daily-notice" role="status">${esc(notice)}</p>`
      : (resolved.isChallengeInvite ? '<p class="daily-notice">好友挑战模式：先闯 5 关，答完生成无剧透成绩卡。</p>' : '');

    app.innerHTML = `<section class="shell daily-shell daily-play" aria-label="每日 5 关消费决策">
<div class="daily-topbar">
<div class="daily-pack-meta">
<button type="button" class="daily-pack-badge" data-action="pack-badge-tap" aria-label="期号 ${esc(packCode(pack.id))}">${esc(packCode(pack.id))}</button>
<span class="daily-step-count">${viewIndex + 1} / ${levels.length}</span>
</div>
${renderPips(pack, run, viewIndex)}
</div>
${bannerHtml}
<div class="daily-deck" data-remaining="${remaining}">
<p class="d-wh" role="status" aria-live="polite" hidden></p>
<article class="daily-stage-card${record ? ' is-revealed' : ''}" data-level-id="${esc(level.id)}">
<div class="daily-swipe-stamp is-no" aria-hidden="true">${esc(level.offer.noLabel)}</div>
<div class="daily-swipe-stamp is-yes" aria-hidden="true">${esc(level.offer.yesLabel)}</div>
${artifactHtml}
<p class="daily-prompt">${esc(level.prompt || '')}</p>
${actionOrRevealHtml}
</article>
</div>
<div class="daily-underfoot">
${viewIndex > 0 ? `<button type="button" class="daily-text-link" data-action="prev-level">${arrowSvg('left')}<span>上一关</span></button>` : '<span></span>'}
<a class="daily-text-link" href="${esc(buildFeedbackIssueUrl(pack, level))}" target="_blank" rel="noopener noreferrer">勘误</a>
</div>
</section>`;

    const cardEl = app.querySelector('.daily-stage-card');
    const whisperEl = app.querySelector('.d-wh');
    app.querySelector('[data-action="mascot-whisper"]')?.addEventListener('click', () => {
      if (!whisperEl || !whisperText) return;
      if (!whisperEl.hidden) {
        handlers.onHideWhisper?.(whisperEl);
        return;
      }
      handlers.onShowWhisper?.(whisperEl, whisperText);
    });

    const badgeBtn = app.querySelector('[data-action="pack-badge-tap"]');
    badgeBtn?.addEventListener('click', () => handlers.onPackBadgeTap?.(badgeBtn));

    if (isFrontierUnanswered) {
      let locked = false;
      const commitChoice = (choice) => {
        if (locked) return;
        locked = true;
        handlers.onChoose(choice, level.id);
      };
      app.querySelectorAll('[data-choice]').forEach((btn) => {
        btn.addEventListener('click', () => commitChoice(btn.dataset.choice));
      });
      attachSwipeGesture(cardEl, commitChoice);
      handlers.setKeyboardChoiceHandler(commitChoice);
    } else {
      handlers.setKeyboardChoiceHandler(null);
      app.querySelector('[data-action="expand-reveal"]')?.addEventListener('click', handlers.onExpand);
      let leaving = false;
      app.querySelector('[data-action="next-step"]')?.addEventListener('click', () => {
        if (leaving) return;
        leaving = true;
        const animate = cardEl && !prefersReducedMotion();
        if (viewIndex < run.activeIndex) handlers.onGoToLevel(run.activeIndex, animate);
        else handlers.onNextStep(animate);
        if (animate) {
          cardEl.classList.add('is-exiting');
          global.setTimeout(handlers.onRedraw, 145);
        }
      });
    }

    app.querySelector('[data-action="prev-level"]')?.addEventListener('click', () => {
      handlers.onGoToLevel(viewIndex - 1);
    });

    app.querySelectorAll('[data-pip-index]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.pipIndex);
        if (Number.isInteger(idx)) handlers.onGoToLevel(idx);
      });
    });
  }

  function attachSwipeGesture(card, onCommit) {
    if (!card || typeof onCommit !== 'function') return;
    let pointerId = null;
    let startX = 0;
    let startY = 0;
    let dx = 0;
    let dy = 0;
    let mode = 'idle';

    const resetVisual = () => {
      card.classList.remove('is-dragging', 'is-swiping-no', 'is-swiping-yes');
      card.style.transform = '';
    };

    card.addEventListener('pointerdown', (event) => {
      if (event.button && event.button !== 0) return;
      if (event.target.closest('button, a, summary, details')) return;
      pointerId = event.pointerId;
      startX = event.clientX;
      startY = event.clientY;
      dx = 0;
      dy = 0;
      mode = 'pending';
    });

    card.addEventListener('pointermove', (event) => {
      if (event.pointerId !== pointerId || mode === 'cancelled' || mode === 'idle') return;
      dx = event.clientX - startX;
      dy = event.clientY - startY;

      if (mode === 'pending') {
        if (Math.abs(dy) > 10 && Math.abs(dy) >= Math.abs(dx)) {
          mode = 'cancelled';
          resetVisual();
          return;
        }
        if (Math.abs(dx) >= 10 && Math.abs(dx) > Math.abs(dy) * 1.2) {
          mode = 'dragging';
          card.classList.add('is-dragging');
          try { card.setPointerCapture(pointerId); } catch (_e) { /* noop */ }
        }
      }

      if (mode === 'dragging') {
        const clamped = Math.max(-135, Math.min(135, dx));
        card.style.transform = `translate3d(${clamped}px, 0, 0) rotate(${(clamped * 0.05).toFixed(2)}deg)`;
        card.classList.toggle('is-swiping-no', clamped < -34);
        card.classList.toggle('is-swiping-yes', clamped > 34);
      }
    });

    const finish = (event) => {
      if (event.pointerId !== pointerId) return;
      const shouldCommit = mode === 'dragging' && Math.abs(dx) >= 68 && Math.abs(dx) > Math.abs(dy) * 1.3;
      const dir = dx < 0 ? 'no' : 'yes';
      pointerId = null;
      mode = 'idle';
      resetVisual();
      if (shouldCommit) onCommit(dir);
    };

    card.addEventListener('pointerup', finish);
    card.addEventListener('pointercancel', finish);
  }

  function mount(options) {
    const app = options.app;
    const base = options.base || './';
    const game = G();
    if (!app || !game) return;

    const search = new URLSearchParams(global.location.search);
    const requestedPackId = search.get('pack') || '';
    const isChallengeInvite = search.get('challenge') === '1';

    let daily = global.BUCHIKUI_DAILY;
    let keyHandler = null;
    let state = null;
    let whisperTimer = 0;
    let badgeTaps = [];

    function clearWhisperTimer() {
      if (whisperTimer) {
        global.clearTimeout(whisperTimer);
        whisperTimer = 0;
      }
    }

    if (global.__buchikuiDailyKeyListener) {
      document.removeEventListener('keydown', global.__buchikuiDailyKeyListener);
    }
    global.__buchikuiDailyKeyListener = (event) => {
      if (!keyHandler) return;
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (document.querySelector('dialog[open]')) return;
      const tag = event.target && event.target.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        keyHandler('no');
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        keyHandler('yes');
      }
    };
    document.addEventListener('keydown', global.__buchikuiDailyKeyListener);

    function bootstrapWithDaily(nextDaily) {
      daily = nextDaily;
      const store = loadStore();
      if (store.corrupted) {
        renderFallbackScreen(app, null, base, '本地存档损坏，请重置后继续。', () => {
          clearSavedStore();
          bootstrapWithDaily(daily);
        }, daily);
        return;
      }

      const resolved = game.resolveActivePack(daily, requestedPackId, isChallengeInvite);
      if (resolved.status !== 'ready' || !resolved.pack) {
        renderFallbackScreen(app, resolved, base, '', null, daily);
        return;
      }

      const pack = resolved.pack;
      const mode = isChallengeInvite ? 'challenge' : 'daily';
      const storageId = `${pack.id}:${mode}`;
      const savedRun = store.runs && store.runs[storageId] ? store.runs[storageId] : null;
      const restored = game.restoreRun(savedRun, pack, mode);

      state = { daily, pack, resolved, storageId, run: restored.run, notice: restored.notice, base };
      saveRun(storageId, state.run);
      draw();
    }

    function draw() {
      if (!state) return;
      clearWhisperTimer();
      const goToLevel = (idx, skipDraw) => {
        state.run = game.goToLevel(state.run, idx);
        saveRun(state.storageId, state.run);
        if (!skipDraw) draw();
      };
      if (state.run.status === 'completed') {
        keyHandler = null;
        renderResultScreen(app, state, { onGoToLevel: goToLevel });
        if (typeof global.scrollTo === 'function') global.scrollTo({ top: 0, behavior: 'instant' });
        return;
      }
      renderPlayScreen(app, state, {
        onChoose: (choice, levelId) => {
          state.run = game.choose(state.run, state.pack, choice, levelId);
          state.notice = '';
          saveRun(state.storageId, state.run);
          draw();
        },
        onExpand: () => {
          state.run = game.expandReveal(state.run);
          saveRun(state.storageId, state.run);
          draw();
        },
        onNextStep: (skipDraw) => {
          state.run = game.nextStep(state.run);
          saveRun(state.storageId, state.run);
          if (!skipDraw) {
            draw();
            if (typeof global.scrollTo === 'function') global.scrollTo({ top: 0, behavior: 'instant' });
          }
        },
        onRedraw: () => {
          draw();
          if (typeof global.scrollTo === 'function') global.scrollTo({ top: 0, behavior: 'instant' });
        },
        onGoToLevel: goToLevel,
        onShowWhisper: (el, text) => {
          clearWhisperTimer();
          el.textContent = text;
          el.hidden = false;
          whisperTimer = global.setTimeout(() => {
            el.hidden = true;
            whisperTimer = 0;
          }, 3200);
        },
        onHideWhisper: (el) => {
          clearWhisperTimer();
          el.hidden = true;
        },
        onPackBadgeTap: (triggerEl) => {
          const now = Date.now();
          badgeTaps = badgeTaps.filter((t) => now - t <= 3000);
          badgeTaps.push(now);
          if (badgeTaps.length >= 3) {
            badgeTaps = [];
            openCloudDialog(daily, base, triggerEl);
          }
        },
        setKeyboardChoiceHandler: (fn) => {
          keyHandler = fn;
        }
      });
    }

    bootstrapWithDaily(daily);

    if (global.location && (global.location.hostname === '127.0.0.1' || global.location.hostname === 'localhost')) {
      fetch(`${base}api/daily-content`, { headers: { Accept: 'application/json' } })
        .then((res) => (res.ok ? res.json() : null))
        .then((fresh) => {
          if (fresh && fresh.revision && (!daily || fresh.revision !== daily.revision)) {
            bootstrapWithDaily(fresh);
          }
        })
        .catch(() => {});
    }
  }

  global.BuchikuiGameApp = { mount, hasSaved, STORAGE_KEY };
})(window);
