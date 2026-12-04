// ==============================================================================
// Results Intelligence Engine (Browser Runtime Companion)
// Consumes ONLY the canonical window.* datasets loaded by cutoffsAnalyticsData.js
// + Calls privacy-safe Supabase RPC `get_test_question_benchmarks` once per test
// ==============================================================================

(function () {
  const PREFS_KEY = 'jee_predictor_prefs';
  const BENCHMARK_CACHE = {};

  function loadPredictorPrefs() {
    try {
      const raw = localStorage.getItem(PREFS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        const validCats = ['general', 'ews', 'obc', 'sc', 'st'];
        const category = validCats.includes(parsed && parsed.category) ? parsed.category : 'general';
        const quota = parsed && parsed.quota === 'HS' ? 'HS' : 'OS';
        return { category, quota };
      }
    } catch (e) {}
    return { category: 'general', quota: 'OS' };
  }

  function savePredictorPrefs(prefs) {
    try {
      localStorage.setItem(PREFS_KEY, JSON.stringify({
        category: prefs && prefs.category ? prefs.category : 'general',
        quota: prefs && prefs.quota === 'HS' ? 'HS' : 'OS'
      }));
    } catch (e) {}
  }

  function parseMarksBandBounds(marksBand) {
    const matches = String(marksBand || '').match(/-?\d+/g);
    if (!matches || matches.length === 0) return [0, 0];
    const nums = matches.map(function (n) { return parseInt(n, 10); });
    if (nums.length === 1) return [nums[0], nums[0]];
    return [Math.min(nums[0], nums[1]), Math.max(nums[0], nums[1])];
  }

  function parseRankInt(rankStr) {
    const digits = String(rankStr || '').replace(/[^0-9]/g, '');
    const parsed = parseInt(digits, 10);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
  }

  function parseUniqueAppeared() {
    const stats = window.JEE_MAIN_2026_HEADLINE_STATS || {};
    return parseRankInt(stats.uniqueAppeared2026 || '15,38,468') || 1538468;
  }

  function estimateJeeMainFromMarks(score) {
    const verbatimBands = window.JEE_MAIN_29_BANDS_VERBATIM || [];
    const macroBands = window.JEE_MAIN_2026_MARKS_RANK_BANDS || [];
    const clamped = Math.max(0, Math.min(300, Math.round(score)));
    const totalCandidates = parseUniqueAppeared();

    let matchedRow = verbatimBands[verbatimBands.length - 1] || {
      marksBand: '0 - 10',
      percentileLow: 0.84,
      percentileHigh: 9.7
    };
    for (let i = 0; i < verbatimBands.length; i++) {
      const row = verbatimBands[i];
      const bounds = parseMarksBandBounds(row.marksBand);
      if (clamped >= bounds[0] && clamped <= bounds[1]) {
        matchedRow = row;
        break;
      }
    }

    const pLow = score < 0 ? Math.max(0.1, matchedRow.percentileLow * 0.5) : matchedRow.percentileLow;
    const pHigh = score < 0 ? matchedRow.percentileLow : matchedRow.percentileHigh;
    const pMid = (pLow + pHigh) / 2;
    const percentileDisplay = score < 0
      ? '< ' + Number(matchedRow.percentileLow).toFixed(2) + '%ile'
      : Number(pLow).toFixed(2) + '% – ' + Number(pHigh).toFixed(2) + '%ile';

    let macro = null;
    for (let j = 0; j < macroBands.length; j++) {
      const mb = parseMarksBandBounds(macroBands[j].marksBand);
      if (clamped >= mb[0] && clamped <= mb[1]) {
        macro = macroBands[j];
        break;
      }
    }

    const calcRank = function (pct) {
      return Math.max(1, Math.round(((100 - Math.min(99.999, Math.max(0, pct))) / 100) * totalCandidates));
    };

    let rankLow = calcRank(pHigh);
    let rankHigh = calcRank(pLow);
    if (rankHigh < rankLow) {
      const tmp = rankLow;
      rankLow = rankHigh;
      rankHigh = tmp;
    }

    if (macro && macro.approxAir2026) {
      const nums = (String(macro.approxAir2026).match(/[\d,]+/g) || []).map(parseRankInt).filter(function (n) { return n > 0; });
      if (nums.length >= 2) {
        rankLow = Math.max(1, Math.round((rankLow + Math.min(nums[0], nums[1])) / 2));
        rankHigh = Math.max(rankLow + 50, Math.round((rankHigh + Math.max(nums[0], nums[1])) / 2));
      }
    }

    return {
      percentileLow: pLow,
      percentileHigh: pHigh,
      percentileMid: pMid,
      percentileDisplay: percentileDisplay,
      rankLow: rankLow,
      rankHigh: rankHigh,
      rankMid: Math.round((rankLow + rankHigh) / 2),
      rankDisplay: '~' + rankLow.toLocaleString('en-IN') + ' – ' + rankHigh.toLocaleString('en-IN')
    };
  }

  function buildCanonicalCollegePool(examMode, category, quota) {
    const josaa = window.JOSAA_2026_RANK_SPANS || [];
    const csabCat = window.CSAB_NIT_CSE_CATEGORY_TABLE || [];
    const csabNitBest = window.CSAB_NIT_BRANCH_BEST || [];
    const csabIiitGfti = window.CSAB_IIIT_GFTI_ROWS || [];
    const pool = [];

    if (examMode === 'jee-advanced') {
      josaa.forEach(function (row) {
        if (row.instituteType === 'IIT') {
          pool.push({
            institute: row.institute,
            branch: row.branch,
            instituteType: 'IIT',
            quota: row.quota,
            closingRank: row.closingRank,
            closingDisplay: row.closingDisplay,
            roundSource: 'JoSAA 2026 R5',
            categoryLabel: row.category
          });
        }
      });
      return pool;
    }

    csabCat.forEach(function (row) {
      const rawRank = category === 'ews' ? row.ews : category === 'obc' ? row.obcNcl : row.open;
      const rankNum = parseRankInt(rawRank);
      if (rankNum > 0) {
        pool.push({
          institute: row.institute,
          branch: 'CSE',
          instituteType: 'NIT',
          quota: row.quota,
          closingRank: rankNum,
          closingDisplay: rawRank,
          roundSource: 'CSAB Special',
          categoryLabel: category === 'general' ? 'OPEN (CRL)' : category === 'ews' ? 'Gen-EWS (CRL)' : 'OBC-NCL (CRL)'
        });
      }
    });

    josaa.forEach(function (row) {
      if (row.instituteType === 'IIT') return;
      pool.push({
        institute: row.institute,
        branch: row.branch,
        instituteType: row.instituteType,
        quota: row.quota,
        closingRank: row.closingRank,
        closingDisplay: row.closingDisplay,
        roundSource: 'JoSAA 2026 R5',
        categoryLabel: row.category + ' (CRL Ref)'
      });
    });

    csabNitBest.forEach(function (row) {
      pool.push({
        institute: row.bestInstitute,
        branch: row.branch,
        instituteType: 'NIT',
        quota: String(row.bestInstitute || '').includes('HS') ? 'HS' : 'OS',
        closingRank: row.closingRank,
        closingDisplay: row.closingDisplay,
        roundSource: 'CSAB Special',
        categoryLabel: 'OPEN (CRL Ref)'
      });
    });

    csabIiitGfti.forEach(function (row) {
      pool.push({
        institute: row.institute,
        branch: row.branch,
        instituteType: row.type,
        quota: String(row.institute || '').includes('HS') ? 'HS' : 'OS/AI',
        closingRank: row.closingRank,
        closingDisplay: row.closingDisplay,
        roundSource: 'CSAB Special',
        categoryLabel: 'OPEN (CRL Ref)'
      });
    });

    const seen = new Map();
    pool.forEach(function (item) {
      const k = (item.institute + '__' + item.branch + '__' + item.quota).toLowerCase();
      if (!seen.has(k)) seen.set(k, item);
    });

    return Array.from(seen.values()).filter(function (item) {
      if (item.quota === 'AI' || item.quota === 'OS/AI' || item.quota === 'OS/HS') return true;
      return String(item.quota || '').includes(quota);
    });
  }

  function computeScoreCollegePrediction(params) {
    const score = Number(params && params.score !== undefined ? params.score : 0);
    const rawMax = Number(params && params.maxMarks ? params.maxMarks : 300);
    const safeMax = rawMax > 0 ? rawMax : 300;
    const examType = (params && params.examType) || '';
    const category = (params && params.category) || 'general';
    const quota = params && params.quota === 'HS' ? 'HS' : 'OS';
    const isAdvanced = examType === 'JEE Advanced' || safeMax !== 300;
    const percentage = Math.round((score / safeMax) * 1000) / 10;

    const qualifyingRows = window.JEE_MAIN_8YR_QUALIFYING || [];
    const qualifyingRow = qualifyingRows.find(function (r) { return r.key === category; }) || qualifyingRows[0] || {
      category: 'Common Rank List (UR / General)',
      cutoff2026: '93.4123549'
    };

    if (!isAdvanced) {
      const est = estimateJeeMainFromMarks(score);
      const cutoffPct = parseFloat(qualifyingRow.cutoff2026) || 93.4123549;
      const isQualified = est.percentileMid >= cutoffPct || est.percentileHigh >= cutoffPct;

      const verbatimBands = window.JEE_MAIN_29_BANDS_VERBATIM || [];
      let cutoffMarksRequired = 81;
      for (let i = verbatimBands.length - 1; i >= 0; i--) {
        if (verbatimBands[i].percentileHigh >= cutoffPct) {
          cutoffMarksRequired = parseMarksBandBounds(verbatimBands[i].marksBand)[0];
          break;
        }
      }
      const marksToCutoff = isQualified ? 0 : Math.max(1, cutoffMarksRequired - Math.round(score));

      const milestones = [
        { threshold: 90, label: '93.5%+ Qualifying Tier — unlocks NIT/IIIT/GFTI & JEE Adv' },
        { threshold: 120, label: '97%+ Band — unlocks IIIT & GFTI CSE options' },
        { threshold: 150, label: '99%ile Threshold Zone — unlocks Core branches at Top NITs' },
        { threshold: 180, label: '99.5%ile Tier — unlocks NIT Surathkal / Warangal CSE' },
        { threshold: 220, label: '99.9%ile Elite Tier — unlocks NIT Trichy CSE & Top IIITs' },
        { threshold: 250, label: '99.95%+ Topper Tier — Top-1,000 All-India Rank Zone' }
      ];
      const nextMs = milestones.find(function (m) { return score < m.threshold; });
      const nextMilestoneText = nextMs
        ? '+' + Math.max(1, Math.ceil(nextMs.threshold - score)) + ' marks to enter the ' + nextMs.label
        : 'Elite 250+ zone reached — competitive for NIT Trichy CSE & Top AIR ranks!';

      const pool = buildCanonicalCollegePool('jee-mains', category, quota);
      const withinRangeColleges = pool
        .filter(function (c) { return c.closingRank >= est.rankLow; })
        .sort(function (a, b) { return a.closingRank - b.closingRank; })
        .slice(0, 6);

      const boosted = estimateJeeMainFromMarks(Math.min(300, score + 20));
      const nextJumpColleges = pool
        .filter(function (c) { return c.closingRank >= boosted.rankLow && c.closingRank < est.rankLow; })
        .sort(function (a, b) { return b.closingRank - a.closingRank; })
        .slice(0, 4);

      const maxClosing = pool.reduce(function (mx, r) { return Math.max(mx, r.closingRank); }, 0);
      const targetRoadmapText = withinRangeColleges.length === 0
        ? 'Target +' + Math.max(1, Math.ceil((score < 50 ? 60 : 85) - score)) + ' more marks to cross into the tracked IIIT / GFTI closing rank zone (up to CRL ' + maxClosing.toLocaleString('en-IN') + ').'
        : null;

      return {
        examMode: 'jee-mains',
        rawScore: score,
        maxMarks: safeMax,
        percentage: percentage,
        category: category,
        categoryLabel: qualifyingRow.category,
        quota: quota,
        percentileRangeDisplay: est.percentileDisplay,
        percentileMid: est.percentileMid,
        airRangeDisplay: est.rankDisplay,
        estimatedRankMid: est.rankMid,
        estimatedRankLow: est.rankLow,
        estimatedRankHigh: est.rankHigh,
        cutoffStatus: isQualified ? 'qualified' : 'not_qualified',
        cutoffHeadline: isQualified ? 'Likely Qualifies for JEE Advanced' : '+' + marksToCutoff + ' marks needed to clear cutoff',
        cutoffDetail: 'Official NTA 2026 ' + qualifyingRow.category + ' cutoff: ' + qualifyingRow.cutoff2026 + '%ile',
        cutoffThresholdLabel: qualifyingRow.cutoff2026 + '%ile',
        marksToCutoff: marksToCutoff,
        nextMilestoneText: nextMilestoneText,
        withinRangeColleges: withinRangeColleges,
        nextJumpColleges: nextJumpColleges,
        targetRoadmapText: targetRoadmapText
      };
    }

    // JEE Advanced Mode
    const scaled360 = Math.max(0, Math.round((percentage / 100) * 360));
    const advCompList = window.JEE_ADV_MARKS_COMPARISON || [];
    const advCompRow = category === 'obc' ? (advCompList[1] || advCompList[0])
      : category === 'ews' ? (advCompList[2] || advCompList[0])
      : category === 'sc' ? (advCompList[3] || advCompList[0])
      : category === 'st' ? (advCompList[4] || advCompList[0])
      : advCompList[0];

    const reqMarks360 = advCompRow ? (parseInt(advCompRow.aggMinMarks2025, 10) || 74) : 74;
    const reqMarksScaled = Math.round((reqMarks360 / 360) * safeMax);
    const isQualified = score >= reqMarksScaled;
    const marksToCutoff = isQualified ? 0 : Math.max(1, reqMarksScaled - Math.round(score));

    const advExpected = window.JEE_ADV_MARKS_VS_RANK_EXPECTED || [];
    let estAdvRankLow = 12000;
    let estAdvRankHigh = 25000;
    if (scaled360 >= 250) {
      estAdvRankLow = 1;
      estAdvRankHigh = 500;
    } else if (scaled360 >= 170 && advExpected.length > 0) {
      const found = advExpected.find(function (r) { return scaled360 >= r.marksMid - 10; }) || advExpected[advExpected.length - 1];
      estAdvRankLow = Math.max(100, found.airMid - 350);
      estAdvRankHigh = found.airMid + 450;
    } else if (scaled360 >= 110) {
      estAdvRankLow = 5000;
      estAdvRankHigh = 14000;
    } else if (scaled360 >= reqMarks360) {
      estAdvRankLow = 14000;
      estAdvRankHigh = 28000;
    } else {
      estAdvRankLow = 35000;
      estAdvRankHigh = 60000;
    }

    const pool = buildCanonicalCollegePool('jee-advanced', category, quota);
    const withinRangeColleges = pool
      .filter(function (c) { return c.closingRank >= estAdvRankLow; })
      .sort(function (a, b) { return a.closingRank - b.closingRank; })
      .slice(0, 6);

    const boostedLow = Math.max(50, Math.round(estAdvRankLow * 0.45));
    const nextJumpColleges = pool
      .filter(function (c) { return c.closingRank >= boostedLow && c.closingRank < estAdvRankLow; })
      .sort(function (a, b) { return b.closingRank - a.closingRank; })
      .slice(0, 4);

    return {
      examMode: 'jee-advanced',
      rawScore: score,
      maxMarks: safeMax,
      percentage: percentage,
      category: category,
      categoryLabel: qualifyingRow.category,
      quota: quota,
      percentileRangeDisplay: percentage + '% Score',
      percentileMid: percentage,
      airRangeDisplay: '~AIR ' + estAdvRankLow.toLocaleString('en-IN') + ' – ' + estAdvRankHigh.toLocaleString('en-IN'),
      estimatedRankMid: Math.round((estAdvRankLow + estAdvRankHigh) / 2),
      estimatedRankLow: estAdvRankLow,
      estimatedRankHigh: estAdvRankHigh,
      cutoffStatus: isQualified ? 'qualified' : 'not_qualified',
      cutoffHeadline: isQualified ? 'Likely Qualifies for IIT Rank List' : '+' + marksToCutoff + ' marks needed to clear cutoff',
      cutoffDetail: advCompRow ? ('2025 Official ' + advCompRow.rankList + ': ' + advCompRow.aggMinPct2025 + ' (Exp 2026: ' + advCompRow.exp2026AggPct + ')') : 'IIT JEE Advanced Reference',
      cutoffThresholdLabel: advCompRow ? advCompRow.aggMinPct2025 : '20.56%',
      marksToCutoff: marksToCutoff,
      nextMilestoneText: isQualified
        ? '+' + Math.max(10, Math.round(safeMax * 0.12)) + ' marks to reach higher Gen-1 IIT closing ranks'
        : '+' + marksToCutoff + ' marks to clear JEE Advanced aggregate cutoff',
      withinRangeColleges: withinRangeColleges,
      nextJumpColleges: nextJumpColleges,
      targetRoadmapText: withinRangeColleges.length === 0
        ? 'Aim for ~AIR < 3,400 (~' + Math.round(safeMax * 0.52) + '+ marks) to enter CSE at top IITs tracked in JoSAA.'
        : null
    };
  }

  function buildAnswerKeyMapForBenchmarks(questions) {
    const keyMap = {};
    (questions || []).forEach(function (q) {
      if (!q || (q.id === undefined && q.qNo === undefined)) return;
      const qKey = String(q.id !== undefined ? q.id : q.qNo).trim();
      keyMap[qKey] = {
        type: q.type || 'single_correct',
        answer: q.answer !== undefined && q.answer !== null ? q.answer : '',
        accepted: Array.isArray(q.acceptedAnswers) ? q.acceptedAnswers : [],
        isBonus: Boolean(q.isBonus),
        bonusMode: q.bonusMode === 'all' ? 'all' : 'attempted'
      };
    });
    return keyMap;
  }

  async function fetchTestQuestionBenchmarks(testId, questions, forceRefresh) {
    if (!testId) return null;
    const cacheKey = String(testId).toLowerCase().trim();
    if (!forceRefresh && BENCHMARK_CACHE[cacheKey] && (Date.now() - BENCHMARK_CACHE[cacheKey].ts < 120000)) {
      return BENCHMARK_CACHE[cacheKey].data;
    }

    const sb = (window.authService && window.authService.getSupabaseClient ? window.authService.getSupabaseClient() : null)
      || (window.authStore && window.authStore.getSupabaseClient ? window.authStore.getSupabaseClient() : null);
    const cloudOk = window.authService && window.authService.isCloudConnected ? window.authService.isCloudConnected() : false;
    if (!sb || !cloudOk) return null;

    try {
      const answerKey = buildAnswerKeyMapForBenchmarks(questions || []);
      const res = await sb.rpc('get_test_question_benchmarks', {
        p_test_id: testId,
        p_answer_key: answerKey
      });
      if (res.error || !res.data || typeof res.data !== 'object') {
        return null;
      }
      const normalized = {
        total_students: Number(res.data.total_students || 0),
        questions: res.data.questions && typeof res.data.questions === 'object' ? res.data.questions : {}
      };
      BENCHMARK_CACHE[cacheKey] = { data: normalized, ts: Date.now() };
      return normalized;
    } catch (e) {
      return null;
    }
  }

  window.resultsIntelligence = {
    loadPredictorPrefs: loadPredictorPrefs,
    savePredictorPrefs: savePredictorPrefs,
    computeScoreCollegePrediction: computeScoreCollegePrediction,
    buildAnswerKeyMapForBenchmarks: buildAnswerKeyMapForBenchmarks,
    fetchTestQuestionBenchmarks: fetchTestQuestionBenchmarks
  };
})();
