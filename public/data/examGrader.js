// ==============================================================================
// NelovMallickIITD CBT Platform - Shared Canonical Grader & Override Merger
// Single source of truth for browser CBT UI & Node/Vercel auto-submit API.
// ==============================================================================
(function (root) {
  'use strict';

  function isQuestionAttempted(val) {
    if (val === undefined || val === null) return false;
    if (Array.isArray(val)) return val.length > 0;
    if (typeof val === 'number') return !isNaN(val);
    if (typeof val === 'string') return val.trim().length > 0;
    return Boolean(val);
  }

  function canonicalizeTestKey(testId, testCode) {
    var combined = (String(testId || '') + ' ' + String(testCode || '')).toLowerCase().trim();
    var isChapter =
      combined.indexOf('chapter') !== -1 ||
      combined.indexOf('exercise') !== -1 ||
      /^(physics|chemistry|mathematics|maths)[-_ ]/i.test(String(testId || '').trim());

    var mPtm = !isChapter ? combined.match(/ptm[-\s_]?0*([0-9]+)/i) : null;
    if (mPtm) {
      var numM = String(parseInt(mPtm[1], 10)).padStart(2, '0');
      return {
        testId: 'jee-mains-ptm-' + numM,
        aliasId: 'ptm-' + numM,
        code: 'PTM ' + numM,
        examType: 'JEE Mains',
        testType: 'mock',
        num: numM,
        kind: 'ptm'
      };
    }

    var mAstra = !isChapter ? combined.match(/(?:astra|ftm)[-\s_]?0*([0-9]+)/i) : null;
    if (mAstra) {
      var numAstra = String(parseInt(mAstra[1], 10)).padStart(2, '0');
      return {
        testId: 'astra-' + numAstra,
        aliasId: 'jee-mains-astra-' + numAstra,
        code: 'FTM ' + numAstra,
        examType: 'JEE Mains',
        testType: 'mock',
        num: numAstra,
        kind: 'astra'
      };
    }

    var mKarna = !isChapter ? combined.match(/(?:karna|fta)[-\s_]?0*([0-9]+)/i) : null;
    if (mKarna) {
      var numKarna = String(parseInt(mKarna[1], 10)).padStart(2, '0');
      return {
        testId: 'karna-' + numKarna,
        aliasId: 'jee-advanced-karna-' + numKarna,
        code: 'FTA ' + numKarna,
        examType: 'JEE Advanced',
        testType: 'mock',
        num: numKarna,
        kind: 'karna'
      };
    }

    var rawId = String(testId || 'jee-mains-ptm-01').trim().toLowerCase();
    return {
      testId: rawId,
      aliasId: rawId,
      code: String(testCode || testId || 'CBT').trim(),
      examType: rawId.indexOf('mains') !== -1 ? 'JEE Mains' : 'JEE Advanced',
      testType: isChapter ? 'chapter_exercise' : 'mock',
      num: null,
      kind: isChapter ? 'chapter' : 'custom'
    };
  }

  function mergeQuestionOverrides(basePaper, overridesList) {
    if (!basePaper || !Array.isArray(basePaper.questions)) return basePaper;
    var ovArr = Array.isArray(overridesList) ? overridesList : [];
    if (ovArr.length === 0) return basePaper;

    var ovMap = {};
    ovArr.forEach(function (ov) {
      if (ov && ov.question_id !== undefined && ov.question_id !== null) {
        ovMap[String(ov.question_id).trim()] = ov;
      }
    });

    var mergedQuestions = basePaper.questions.map(function (origQ) {
      var ov = ovMap[String(origQ.id).trim()];
      if (!ov) return origQ;

      var nextQ = Object.assign({}, origQ, {
        overrideMeta: ov,
        _originalQuestion: origQ
      });

      if (ov.question_text !== null && ov.question_text !== undefined && String(ov.question_text).trim() !== '') {
        nextQ.question = ov.question_text;
      }

      if (ov.question_image_url !== null && ov.question_image_url !== undefined) {
        var cleanQImg = String(ov.question_image_url).trim();
        nextQ.images = cleanQImg === '' ? [] : [cleanQImg];
      }

      var nextOpts = Array.isArray(origQ.options) ? origQ.options.map(function (o) { return Object.assign({}, o); }) : [];
      if (Array.isArray(ov.options) && ov.options.length > 0) {
        if (nextOpts.length > 0) {
          nextOpts = nextOpts.map(function (baseOpt, idx) {
            var optId = String(baseOpt.id || String.fromCharCode(65 + idx)).toUpperCase();
            var matchOv = null;
            for (var j = 0; j < ov.options.length; j++) {
              if (String(ov.options[j] && ov.options[j].id || '').toUpperCase() === optId) {
                matchOv = ov.options[j];
                break;
              }
            }
            if (!matchOv) matchOv = ov.options[idx];
            if (!matchOv) return baseOpt;
            if (typeof matchOv === 'string') return Object.assign({}, baseOpt, { text: matchOv });
            return Object.assign({}, baseOpt, {
              text: matchOv.text !== undefined ? matchOv.text : baseOpt.text,
              image: matchOv.image !== undefined ? matchOv.image : baseOpt.image
            });
          });
        } else {
          nextOpts = ov.options.map(function (oo, idx) {
            return typeof oo === 'object' ? oo : { id: String.fromCharCode(65 + idx), text: String(oo || '') };
          });
        }
      }

      if (ov.option_image_urls && typeof ov.option_image_urls === 'object') {
        nextOpts = nextOpts.map(function (opt) {
          var oId = String(opt.id || '').toUpperCase();
          if (Object.prototype.hasOwnProperty.call(ov.option_image_urls, oId)) {
            var rawUrl = ov.option_image_urls[oId];
            var trimmed = rawUrl !== null && rawUrl !== undefined ? String(rawUrl).trim() : '';
            return Object.assign({}, opt, { image: trimmed === '' ? null : trimmed });
          }
          return opt;
        });
      }
      if (nextOpts.length > 0) nextQ.options = nextOpts;

      if (ov.explanation !== null && ov.explanation !== undefined) {
        nextQ.explanation = ov.explanation;
        nextQ.solution = ov.explanation;
      }
      if (ov.solution_image_url !== null && ov.solution_image_url !== undefined) {
        var cleanSolUrl = String(ov.solution_image_url).trim();
        if (cleanSolUrl === '') {
          nextQ.solutionImages = [];
          nextQ.solutionImage = null;
        } else {
          nextQ.solutionImages = [cleanSolUrl];
          nextQ.solutionImage = cleanSolUrl;
        }
      }

      if (ov.correct_answer !== null && ov.correct_answer !== undefined && String(ov.correct_answer).trim() !== '') {
        if (origQ.type === 'multiple_correct') {
          nextQ.answer = String(ov.correct_answer).split(',').map(function (s) { return s.trim().toUpperCase(); }).filter(Boolean);
        } else {
          nextQ.answer = String(ov.correct_answer).trim();
        }
      }
      if (Array.isArray(ov.accepted_answers) && ov.accepted_answers.length > 0) {
        nextQ.acceptedAnswers = ov.accepted_answers.map(function (x) { return String(x).trim(); }).filter(Boolean);
      } else if (ov.accepted_answers !== null && Array.isArray(ov.accepted_answers) && ov.accepted_answers.length === 0) {
        nextQ.acceptedAnswers = [];
      }
      nextQ.isBonus = Boolean(ov.is_bonus);
      nextQ.bonusMode = ov.bonus_mode === 'all' ? 'all' : 'attempted';
      return nextQ;
    });

    var hasKeyOverrides = ovArr.some(function (o) {
      return Boolean(o.is_bonus || o.correct_answer || (Array.isArray(o.accepted_answers) && o.accepted_answers.length > 0));
    });
    var latestOverrideAt = ovArr.reduce(function (acc, o) {
      return (!acc || (o.updated_at && o.updated_at > acc)) ? o.updated_at : acc;
    }, null);

    return Object.assign({}, basePaper, {
      questions: mergedQuestions,
      _overridesAppliedCount: ovArr.length,
      _hasAnswerKeyOverrides: hasKeyOverrides,
      _latestOverrideAt: latestOverrideAt
    });
  }

  function matchesNumericalTarget(studentFloat, targetRaw) {
    if (isNaN(studentFloat) || targetRaw === undefined || targetRaw === null) return false;
    var str = String(targetRaw).trim();
    if (!str) return false;
    var rangeMatch = str.match(/^(-?\d+(?:\.\d+)?)\s*(?:-|to|\.\.)\s*(-?\d+(?:\.\d+)?)$/i);
    if (rangeMatch) {
      var lo = parseFloat(rangeMatch[1]);
      var hi = parseFloat(rangeMatch[2]);
      if (!isNaN(lo) && !isNaN(hi)) {
        var minV = Math.min(lo, hi);
        var maxV = Math.max(lo, hi);
        return studentFloat >= minV - 1e-6 && studentFloat <= maxV + 1e-6;
      }
    }
    var exactVal = parseFloat(str);
    return !isNaN(exactVal) && Math.abs(studentFloat - exactVal) < 0.05;
  }

  function gradeExam(testPaper, responses, questionTimes, questionStatuses) {
    var qTimes = questionTimes || {};
    var isJeeMains = testPaper && (testPaper.examType === 'JEE Mains' || testPaper.examCategory === 'jee-mains');
    var totalMarksScored = 0;
    var totalMaxMarks = (testPaper && testPaper.maxMarks) || (isJeeMains ? 300 : 180);
    var attemptedCount = 0;
    var correctCount = 0;
    var partialCount = 0;
    var incorrectCount = 0;
    var unattemptedCount = 0;

    var subjectStats = {
      Mathematics: { scored: 0, max: 0, attempted: 0, correct: 0, partial: 0, incorrect: 0, timeSpent: 0 },
      Physics: { scored: 0, max: 0, attempted: 0, correct: 0, partial: 0, incorrect: 0, timeSpent: 0 },
      Chemistry: { scored: 0, max: 0, attempted: 0, correct: 0, partial: 0, incorrect: 0, timeSpent: 0 }
    };

    var questionTypeStats = {
      single_correct: { label: 'Single Correct MCQ', total: 0, attempted: 0, correct: 0, partial: 0, incorrect: 0, scored: 0, max: 0 },
      multiple_correct: { label: 'Multiple Correct MCQ', total: 0, attempted: 0, correct: 0, partial: 0, incorrect: 0, scored: 0, max: 0 },
      numerical: { label: 'Numerical Value', total: 0, attempted: 0, correct: 0, partial: 0, incorrect: 0, scored: 0, max: 0 },
      integer: { label: 'Integer Value', total: 0, attempted: 0, correct: 0, partial: 0, incorrect: 0, scored: 0, max: 0 },
      matching_list: { label: 'Match-the-List', total: 0, attempted: 0, correct: 0, partial: 0, incorrect: 0, scored: 0, max: 0 },
      comprehension: { label: 'Comprehension / Paragraph', total: 0, attempted: 0, correct: 0, partial: 0, incorrect: 0, scored: 0, max: 0 }
    };

    var totalTimeSpent = 0;
    var correctTime = 0, correctTimeCount = 0;
    var incorrectTime = 0, incorrectTimeCount = 0;
    var unattemptedTime = 0, unattemptedTimeCount = 0;

    var questions = (testPaper && Array.isArray(testPaper.questions)) ? testPaper.questions : [];
    var questionBreakdown = questions.map(function (q) {
      var studentResp = undefined;
      if (responses) {
        if (responses[q.id] !== undefined) studentResp = responses[q.id];
        else if (responses[String(q.id)] !== undefined) studentResp = responses[String(q.id)];
        else if (!isNaN(Number(q.id)) && responses[Number(q.id)] !== undefined) studentResp = responses[Number(q.id)];
        else if (responses['q' + q.id] !== undefined) studentResp = responses['q' + q.id];
        else if (responses['Q' + q.id] !== undefined) studentResp = responses['Q' + q.id];
      }

      var marking = q.marking || {};
      var pos = marking.positive !== undefined ? marking.positive : (isJeeMains ? 4 : (q.type === 'multiple_correct' ? 4 : 3));
      var neg = marking.negative !== undefined ? marking.negative : (isJeeMains ? 1 : (q.type === 'multiple_correct' ? 2 : 1));
      var correctAns = q.answer;
      var extraAccepted = Array.isArray(q.acceptedAnswers) ? q.acceptedAnswers : [];
      var qTime = Number(qTimes[q.id] || qTimes[String(q.id)] || 0) || 0;
      totalTimeSpent += qTime;

      var subj = q.subject || 'Mathematics';
      if (!subjectStats[subj]) {
        subjectStats[subj] = { scored: 0, max: 0, attempted: 0, correct: 0, partial: 0, incorrect: 0, timeSpent: 0 };
      }
      subjectStats[subj].max += pos;
      subjectStats[subj].timeSpent = (subjectStats[subj].timeSpent || 0) + qTime;

      var typeKey = q.type || 'single_correct';
      if (!questionTypeStats[typeKey]) {
        questionTypeStats[typeKey] = { label: typeKey, total: 0, attempted: 0, correct: 0, partial: 0, incorrect: 0, scored: 0, max: 0 };
      }
      questionTypeStats[typeKey].total++;
      questionTypeStats[typeKey].max += pos;

      var isAttempted = isQuestionAttempted(studentResp);

      if (q.isBonus) {
        var bMode = q.bonusMode === 'all' ? 'all' : 'attempted';
        if (bMode === 'all' || isAttempted) {
          totalMarksScored += pos;
          subjectStats[subj].scored += pos;
          questionTypeStats[typeKey].scored += pos;
          correctCount++;
          subjectStats[subj].correct++;
          questionTypeStats[typeKey].correct++;
          if (isAttempted) {
            attemptedCount++;
            subjectStats[subj].attempted++;
            questionTypeStats[typeKey].attempted++;
            correctTime += qTime;
            correctTimeCount++;
          } else {
            unattemptedCount++;
            unattemptedTime += qTime;
            unattemptedTimeCount++;
          }
          return {
            question: q,
            studentResp: isAttempted ? studentResp : null,
            correctAns: bMode === 'all' ? 'BONUS (All Students)' : 'BONUS (Attempted)',
            marksAwarded: pos,
            status: 'correct',
            statusLabel: bMode === 'all' ? ('Bonus (+' + pos + ' All)') : ('Bonus (+' + pos + ')'),
            isBonusAwarded: true,
            timeSpent: qTime
          };
        }
      }

      if (!isAttempted) {
        unattemptedCount++;
        unattemptedTime += qTime;
        unattemptedTimeCount++;
        var unattCorrect = correctAns;
        if (extraAccepted.length > 0 && (q.type === 'single_correct' || q.type === 'matching_list')) {
          var seenUn = {};
          unattCorrect = [String(correctAns || '').trim().toUpperCase()]
            .concat(extraAccepted.map(function (s) { return String(s).trim().toUpperCase(); }))
            .filter(function (item) {
              if (!item || seenUn[item]) return false;
              seenUn[item] = true;
              return true;
            });
        }
        return {
          question: q,
          studentResp: null,
          correctAns: unattCorrect,
          marksAwarded: 0,
          status: 'unattempted',
          statusLabel: 'Unattempted',
          timeSpent: qTime
        };
      }

      attemptedCount++;
      subjectStats[subj].attempted++;
      questionTypeStats[typeKey].attempted++;

      if (q.type === 'single_correct' || q.type === 'matching_list') {
        var seenKeys = {};
        var validKeys = String(correctAns || '').split(',').map(function (s) { return s.trim().toUpperCase(); })
          .concat(extraAccepted.map(function (s) { return String(s).trim().toUpperCase(); }))
          .filter(function (k) {
            if (!k || seenKeys[k]) return false;
            seenKeys[k] = true;
            return true;
          });
        var studentKey = String(studentResp).trim().toUpperCase();
        var isCorrect = validKeys.indexOf(studentKey) !== -1;
        var marks = isCorrect ? pos : -neg;
        totalMarksScored += marks;
        subjectStats[subj].scored += marks;
        questionTypeStats[typeKey].scored += marks;

        if (isCorrect) {
          correctCount++;
          correctTime += qTime;
          correctTimeCount++;
          subjectStats[subj].correct++;
          questionTypeStats[typeKey].correct++;
        } else {
          incorrectCount++;
          incorrectTime += qTime;
          incorrectTimeCount++;
          subjectStats[subj].incorrect++;
          questionTypeStats[typeKey].incorrect++;
        }

        return {
          question: q,
          studentResp: studentResp,
          correctAns: validKeys.length > 1 ? validKeys : correctAns,
          marksAwarded: marks,
          status: isCorrect ? 'correct' : 'incorrect',
          statusLabel: isCorrect ? ('Full Marks (+' + pos + ')') : ('Incorrect (-' + neg + ')'),
          timeSpent: qTime
        };
      }

      if (q.type === 'numerical' || q.type === 'integer') {
        var sVal = parseFloat(String(studentResp).trim());
        var targets = [correctAns].concat(extraAccepted).filter(function (v) {
          return v !== undefined && v !== null && String(v).trim() !== '';
        });
        var isNumCorrect = !isNaN(sVal) && targets.some(function (t) { return matchesNumericalTarget(sVal, t); });
        var numMarks = isNumCorrect ? pos : -neg;
        totalMarksScored += numMarks;
        subjectStats[subj].scored += numMarks;
        questionTypeStats[typeKey].scored += numMarks;

        if (isNumCorrect) {
          correctCount++;
          correctTime += qTime;
          correctTimeCount++;
          subjectStats[subj].correct++;
          questionTypeStats[typeKey].correct++;
        } else {
          incorrectCount++;
          incorrectTime += qTime;
          incorrectTimeCount++;
          subjectStats[subj].incorrect++;
          questionTypeStats[typeKey].incorrect++;
        }

        return {
          question: q,
          studentResp: studentResp,
          correctAns: extraAccepted.length > 0 ? targets.join(' or ') : correctAns,
          marksAwarded: numMarks,
          status: isNumCorrect ? 'correct' : 'incorrect',
          statusLabel: isNumCorrect ? ('Correct (+' + pos + ')') : ('Incorrect (-' + neg + ')'),
          timeSpent: qTime
        };
      }

      if (q.type === 'multiple_correct') {
        var correctArr = Array.isArray(correctAns)
          ? correctAns
          : String(correctAns || '').split(',').map(function (s) { return s.trim(); }).filter(Boolean);
        var studentArr = Array.isArray(studentResp) ? studentResp : [studentResp];

        var correctSet = new Set(correctArr.concat(extraAccepted).map(function (s) { return String(s).trim().toUpperCase(); }).filter(Boolean));
        var studentSet = new Set(studentArr.map(function (s) { return String(s).trim().toUpperCase(); }).filter(Boolean));

        var hasWrong = false;
        studentSet.forEach(function (opt) {
          if (!correctSet.has(opt)) hasWrong = true;
        });

        if (hasWrong) {
          var negMarks = -neg;
          totalMarksScored += negMarks;
          subjectStats[subj].scored += negMarks;
          questionTypeStats[typeKey].scored += negMarks;
          incorrectCount++;
          incorrectTime += qTime;
          incorrectTimeCount++;
          subjectStats[subj].incorrect++;
          questionTypeStats[typeKey].incorrect++;
          return {
            question: q,
            studentResp: Array.from(studentSet).sort(),
            correctAns: Array.from(correctSet).sort(),
            marksAwarded: negMarks,
            status: 'incorrect',
            statusLabel: 'Incorrect (-' + neg + ')',
            timeSpent: qTime
          };
        }

        if (studentSet.size === correctSet.size) {
          totalMarksScored += pos;
          subjectStats[subj].scored += pos;
          questionTypeStats[typeKey].scored += pos;
          correctCount++;
          correctTime += qTime;
          correctTimeCount++;
          subjectStats[subj].correct++;
          questionTypeStats[typeKey].correct++;
          return {
            question: q,
            studentResp: Array.from(studentSet).sort(),
            correctAns: Array.from(correctSet).sort(),
            marksAwarded: pos,
            status: 'correct',
            statusLabel: 'Full Marks (+' + pos + ')',
            timeSpent: qTime
          };
        }

        var partialMarks = 1;
        if (correctSet.size === 4 && studentSet.size === 3) partialMarks = 3;
        else if (correctSet.size >= 3 && studentSet.size === 2) partialMarks = 2;
        else if (correctSet.size >= 2 && studentSet.size === 1) partialMarks = 1;
        else partialMarks = Math.min(studentSet.size, pos);

        totalMarksScored += partialMarks;
        subjectStats[subj].scored += partialMarks;
        questionTypeStats[typeKey].scored += partialMarks;
        partialCount++;
        correctTime += qTime;
        correctTimeCount++;
        subjectStats[subj].partial++;
        questionTypeStats[typeKey].partial++;

        return {
          question: q,
          studentResp: Array.from(studentSet).sort(),
          correctAns: Array.from(correctSet).sort(),
          marksAwarded: partialMarks,
          status: 'partial',
          statusLabel: 'Partial Marks (+' + partialMarks + ')',
          timeSpent: qTime
        };
      }

      return {
        question: q,
        studentResp: studentResp,
        correctAns: correctAns,
        marksAwarded: 0,
        status: 'unattempted',
        statusLabel: 'Unattempted',
        timeSpent: qTime
      };
    });

    var accuracy = attemptedCount > 0 ? Math.round(((correctCount + partialCount) / attemptedCount) * 100) : 0;
    var percentage = totalMaxMarks > 0 ? Math.round((totalMarksScored / totalMaxMarks) * 100) : 0;

    Object.keys(questionTypeStats).forEach(function (k) {
      var item = questionTypeStats[k];
      item.accuracy = item.attempted > 0 ? Math.round(((item.correct + item.partial) / item.attempted) * 100) : 0;
    });

    var avgCorrectTime = correctTimeCount > 0 ? Math.round(correctTime / correctTimeCount) : 0;
    var avgIncorrectTime = incorrectTimeCount > 0 ? Math.round(incorrectTime / incorrectTimeCount) : 0;
    var avgUnattemptedTime = unattemptedTimeCount > 0 ? Math.round(unattemptedTime / unattemptedTimeCount) : 0;
    var isTimeTrap = avgIncorrectTime > avgCorrectTime && avgIncorrectTime > 40;

    return {
      totalMarksScored: totalMarksScored,
      totalMaxMarks: totalMaxMarks,
      percentage: percentage,
      accuracy: accuracy,
      attemptedCount: attemptedCount,
      correctCount: correctCount,
      partialCount: partialCount,
      incorrectCount: incorrectCount,
      unattemptedCount: unattemptedCount,
      subjectStats: subjectStats,
      questionTypeStats: questionTypeStats,
      questionBreakdown: questionBreakdown,
      timeAnalysis: {
        totalTimeSpent: totalTimeSpent,
        avgCorrectTime: avgCorrectTime,
        avgIncorrectTime: avgIncorrectTime,
        avgUnattemptedTime: avgUnattemptedTime,
        isTimeTrap: isTimeTrap
      },
      questionStatuses: questionStatuses || {}
    };
  }

  root.examGrader = {
    isQuestionAttempted: isQuestionAttempted,
    canonicalizeTestKey: canonicalizeTestKey,
    mergeQuestionOverrides: mergeQuestionOverrides,
    matchesNumericalTarget: matchesNumericalTarget,
    gradeExam: gradeExam
  };
})(typeof globalThis !== 'undefined' ? globalThis : window);
