export const GRADING_SCALE = [
  { grade: 'O',  points: 10, minPercent: 80, label: 'Outstanding (80%+)', color: 'text-sao-peach' },
  { grade: 'A+', points: 9,  minPercent: 75, label: 'Excellent (75%+)',   color: 'text-sao-mint' },
  { grade: 'A',  points: 8,  minPercent: 70, label: 'Very Good (70%+)',   color: 'text-sao-blue' },
  { grade: 'B+', points: 7,  minPercent: 60, label: 'Good (60%+)',        color: 'text-sao-purple' },
  { grade: 'B',  points: 6,  minPercent: 50, label: 'Above Avg (50%+)',   color: 'text-sao-pink' },
  { grade: 'C',  points: 5,  minPercent: 45, label: 'Average (45%+)',     color: 'text-white' },
  { grade: 'P',  points: 4,  minPercent: 40, label: 'Pass Floor (40%+)',  color: 'text-sao-text/60' }
];

/**
 * Calculates effective MSE component with averaging support and smart fallback.
 * @param {number|string} mse1 - Marks in MSE-1
 * @param {number|string} mse2 - Marks in MSE-2
 * @param {string} mode - 'AVERAGE' | 'SINGLE' | 'MSE1_ONLY' | 'MSE2_ONLY' | 'NONE'
 * @param {number} maxMSE - Maximum possible MSE marks for the subject (0 for labs)
 */
export function calculateMSE(mse1, mse2, mode = 'AVERAGE', maxMSE = 20) {
  if (maxMSE <= 0 || mode === 'NONE') return 0;

  const has1 = mse1 !== '' && mse1 !== null && mse1 !== undefined;
  const has2 = mse2 !== '' && mse2 !== null && mse2 !== undefined;
  const val1 = Math.min(Math.max(0, Number(mse1) || 0), maxMSE);
  const val2 = Math.min(Math.max(0, Number(mse2) || 0), maxMSE);

  if (mode === 'SINGLE' || mode === 'MSE1_ONLY') return val1;
  if (mode === 'MSE2_ONLY') return val2;

  // AVERAGE Mode:
  if (has1 && has2) {
    return Math.min(maxMSE, Number(((val1 + val2) / 2).toFixed(2)));
  }
  if (has1) return val1;
  if (has2) return val2;
  return 0;
}

/**
 * Calculates effective ISA marks from assignment records supporting rules (ALL or BEST_10_OF_11).
 * @param {Array<{obtained: number, total: number}>} assignments
 * @param {number} maxISA
 * @param {'ALL' | 'BEST_10_OF_11'} isaRule
 */
export function calculateISA(assignments = [], maxISA = 20, isaRule = 'ALL') {
  if (!assignments || assignments.length === 0 || maxISA <= 0) return 0;

  const valid = assignments.filter(a => Number(a.total) > 0);
  if (valid.length === 0) return 0;

  let activeList = valid;
  if (isaRule === 'BEST_10_OF_11' && valid.length > 10) {
    activeList = [...valid].sort((a, b) => {
      const scoreA = (Number(a.obtained) || 0) / (Number(a.total) || 1);
      const scoreB = (Number(b.obtained) || 0) / (Number(b.total) || 1);
      return scoreB - scoreA;
    }).slice(0, 10);
  }

  const sumMax = activeList.reduce((acc, curr) => acc + (Number(curr.total) || 0), 0);
  const sumObt = activeList.reduce((acc, curr) => acc + (Number(curr.obtained) || 0), 0);
  if (sumMax === 0) return 0;

  return Math.min(maxISA, Number(((sumObt / sumMax) * maxISA).toFixed(2)));
}

/**
 * Calculates required ESE marks considering 40% ESE floor and 40% overall passing floor.
 */
export function calculateSafeLine(targetGradePoints, currentISA, currentMSE, maxSubjectMarks, maxESE) {
  const targetBracket = GRADING_SCALE.find(g => g.points === targetGradePoints);
  if (!targetBracket) {
    return {
      requiredESE: 'ERR',
      exactESE: null,
      status: 'ERROR',
      message: 'Invalid target grade points.'
    };
  }

  const maxTotal = Number(maxSubjectMarks) || 100;
  const maxExam = Number(maxESE) || 40;
  const targetMinMarks = (targetBracket.minPercent / 100) * maxTotal;
  const minPassingESE = Math.ceil(0.40 * maxExam);
  const minPassingTotal = 0.40 * maxTotal;

  const currentPreExam = Math.max(0, Number(currentISA) || 0) + Math.max(0, Number(currentMSE) || 0);
  const maxPossibleTotal = currentPreExam + maxExam;

  // Check overall passing failure
  if (maxPossibleTotal < minPassingTotal) {
    return {
      requiredESE: 'FAIL',
      exactESE: null,
      status: 'UNATTAINABLE_PASS',
      message: `CRITICAL: Maximum attainable total is ${maxPossibleTotal.toFixed(1)}/${maxTotal} (below 40% pass floor).`
    };
  }

  const rawNeeded = targetMinMarks - currentPreExam;
  const finalNeeded = Math.max(rawNeeded, minPassingESE);
  const ceilNeeded = Math.ceil(finalNeeded);

  if (ceilNeeded > maxExam) {
    return {
      requiredESE: ceilNeeded,
      exactESE: Number(finalNeeded.toFixed(2)),
      status: 'EXCEEDS_MAX',
      message: `FATAL ERROR: Target requires ${ceilNeeded}/${maxExam} (Exceeds Exam Max)`
    };
  }

  return {
    requiredESE: ceilNeeded,
    exactESE: Number(finalNeeded.toFixed(2)),
    isFloorApplied: rawNeeded < minPassingESE,
    status: 'SAFE',
    message: rawNeeded < minPassingESE
      ? `Mandatory 40% ESE Passing floor enforced (Min ${minPassingESE}/${maxExam})`
      : `Attainable with standard preparation`
  };
}

/**
 * Calculates projected SGPA based on all subjects' targetPoints and credits.
 * SGPA = sum(targetPoints * credits) / sum(credits)
 */
export function calculateProjectedSGPA(subjects = []) {
  if (!subjects || subjects.length === 0) return 0;
  let totalCredits = 0;
  let totalWeightedPoints = 0;

  for (const s of subjects) {
    const cred = Number(s.credits) || 0;
    const pts = Number(s.targetPoints) || 9;
    totalCredits += cred;
    totalWeightedPoints += pts * cred;
  }

  if (totalCredits === 0) return 0;
  return Number((totalWeightedPoints / totalCredits).toFixed(2));
}

/**
 * Helper to round a score to the nearest 0.5.
 */
function roundToHalf(num) {
  return Math.round(num * 2) / 2;
}

/**
 * Categorizes the required ESE stress tier based on percentage of maxESE needed.
 */
function evaluateStressTier(requiredESE, maxESE, isUnreachable = false) {
  if (isUnreachable) {
    return {
      tier: 'CRITICAL',
      color: 'text-red-400 bg-red-500/15 border-red-500/40',
      label: 'UNATTAINABLE',
      description: 'Mathematically exceeds exam ceiling.'
    };
  }
  const ratio = requiredESE / maxESE;
  if (ratio <= 0.70) {
    return {
      tier: 'OPTIMAL',
      color: 'text-sao-mint bg-sao-mint/15 border-sao-mint/40',
      label: 'HIGH COMFORT',
      description: `Requires ≤ ${(ratio * 100).toFixed(0)}% on ESE Finals.`
    };
  }
  if (ratio <= 0.82) {
    return {
      tier: 'BALANCED',
      color: 'text-sao-blue bg-sao-blue/15 border-sao-blue/40',
      label: 'BALANCED PACE',
      description: `Requires ${(ratio * 100).toFixed(0)}% on ESE Finals with standard prep.`
    };
  }
  if (ratio <= 0.92) {
    return {
      tier: 'HIGH_STRESS',
      color: 'text-sao-peach bg-sao-peach/15 border-sao-peach/40',
      label: 'HIGH STAKES',
      description: `Requires ${(ratio * 100).toFixed(0)}% on ESE Finals (narrow margin).`
    };
  }
  return {
    tier: 'CLUTCH',
    color: 'text-sao-pink bg-sao-pink/15 border-sao-pink/40',
    label: 'NEAR-FLAWLESS',
    description: `Requires ${(ratio * 100).toFixed(0)}% on ESE Finals (maximum clutch).`
  };
}

/**
 * Deterministic Academic Trajectory & Dual-Stage MSE-2 / ESE Target Forecasting Engine.
 * Analyzes attendance consistency, assignment/coursework mastery, and MSE-1 baseline
 * to calculate mathematically optimal and realistically attainable targets for MSE-2 and ESE.
 */
export function calculateRealisticTargets(subject, targetPoints = 9) {
  if (!subject) return null;

  const isLab = subject.type === 'LAB';
  const config = subject.config || {
    maxMarks: subject.maxMarks || (isLab ? 50 : 75),
    maxISA: subject.maxISA || (isLab ? 25 : 15),
    maxMSE: subject.maxMSE || (isLab ? 0 : 20),
    maxESE: subject.maxESE || (isLab ? 25 : 40),
    mseMode: isLab ? 'NONE' : 'AVERAGE',
    isaRule: subject.id === 'bsc12' ? 'BEST_10_OF_11' : 'ALL'
  };

  const marks = subject.marks || { assignments: [], mse1: '', mse2: '' };
  const maxMSE = Number(config.maxMSE) || 0;
  const maxESE = Number(config.maxESE) || 40;
  const maxMarks = Number(config.maxMarks) || 75;
  const maxISA = Number(config.maxISA) || 15;

  // 1. Observed Coursework Data
  const attTotal = Number(subject.total) || 0;
  const attAttended = Number(subject.attended) || 0;
  const attendanceRatio = attTotal > 0 ? (attAttended / attTotal) : 0.85;

  const currentISA = calculateISA(marks.assignments, maxISA, config.isaRule);
  const isaRatio = maxISA > 0 ? (currentISA / maxISA) : 0.80;

  const hasMse1 = marks.mse1 !== '' && marks.mse1 !== null && marks.mse1 !== undefined;
  const mse1Score = hasMse1 ? Math.min(Math.max(0, Number(marks.mse1) || 0), maxMSE) : null;
  const mse1Ratio = hasMse1 && maxMSE > 0 ? (mse1Score / maxMSE) : null;

  // 2. Composite Demonstrated Aptitude Index (Phi: 0.0 to 1.0)
  let compositePhi;
  if (hasMse1) {
    compositePhi = (0.55 * mse1Ratio) + (0.30 * isaRatio) + (0.15 * attendanceRatio);
  } else {
    compositePhi = (0.70 * isaRatio) + (0.30 * attendanceRatio);
  }
  compositePhi = Math.min(1.0, Math.max(0.25, compositePhi));

  // If Lab or No MSE subject, return direct single-stage analysis
  if (maxMSE === 0 || config.mseMode === 'NONE') {
    const safeLine = calculateSafeLine(targetPoints, currentISA, 0, maxMarks, maxESE);
    const stress = evaluateStressTier(safeLine.requiredESE, maxESE, safeLine.status === 'EXCEEDS_MAX');
    return {
      hasMSE2: false,
      demonstratedAptitude: {
        attendanceRate: Math.round(attendanceRatio * 100),
        isaRate: Math.round(isaRatio * 100),
        mse1Rate: null,
        compositePhi: Number(compositePhi.toFixed(2))
      },
      directESE: {
        safeLine,
        stress
      },
      insights: [
        `Lab component with no MSE. 100% of your remaining exam requirement rests on the ESE Practical (${maxESE} M).`,
        `Current internal ISA standing is ${currentISA}/${maxISA} M (${Math.round(isaRatio * 100)}% mastery).`
      ]
    };
  }

  // 3. Target Marks & Boundary Analysis for Theory Courses with MSE 2
  const targetBracket = GRADING_SCALE.find(g => g.points === targetPoints) || GRADING_SCALE[1];
  const targetTotal = (targetBracket.minPercent / 100) * maxMarks;
  const remainingNeeded = targetTotal - currentISA;

  const baseMse1 = hasMse1 ? mse1Score : (compositePhi * maxMSE);

  // Absolute Floor for MSE-2: Minimum score such that required ESE <= maxESE
  // (M1 + M2)/2 + maxESE >= remainingNeeded  =>  (M1 + M2)/2 >= remainingNeeded - maxESE
  const rawFloorMse2 = config.mseMode === 'AVERAGE'
    ? 2 * (remainingNeeded - maxESE) - baseMse1
    : (remainingNeeded - maxESE);
  const floorMse2 = Math.min(maxMSE, Math.max(0, roundToHalf(rawFloorMse2)));

  // Realistic Pace Target:
  // Based on demonstrated composite aptitude + realistic revision boost (5%)
  const rawPaceMse2 = compositePhi * maxMSE * 1.05;
  const paceMse2 = Math.min(maxMSE, Math.max(floorMse2, roundToHalf(rawPaceMse2)));

  // Optimized Push Target:
  // Balances ESE difficulty so required ESE is around 75% of maxESE
  const comfortableESE = 0.75 * maxESE;
  const rawPushMse2 = config.mseMode === 'AVERAGE'
    ? 2 * (remainingNeeded - comfortableESE) - baseMse1
    : (remainingNeeded - comfortableESE);
  const pushMse2 = Math.min(maxMSE, Math.max(paceMse2, roundToHalf(rawPushMse2)));

  // Build Scenario Evaluator
  const buildScenario = (targetMse2, label, scenarioType) => {
    const effectiveMse = calculateMSE(baseMse1, targetMse2, config.mseMode, maxMSE);
    const safeLine = calculateSafeLine(targetPoints, currentISA, effectiveMse, maxMarks, maxESE);
    const isUnreachable = safeLine.status === 'EXCEEDS_MAX' || safeLine.status === 'UNATTAINABLE_PASS';
    const stress = evaluateStressTier(safeLine.requiredESE, maxESE, isUnreachable);

    return {
      type: scenarioType,
      label,
      targetMse2,
      effectiveMse,
      requiredESE: safeLine.requiredESE,
      safeLine,
      stress
    };
  };

  const paceScenario = buildScenario(paceMse2, 'Realistic Pace', 'PACE');
  const pushScenario = buildScenario(pushMse2, 'Optimal Push', 'PUSH');
  const floorScenario = buildScenario(floorMse2, 'Clutch Floor', 'FLOOR');

  // Pedagogical & Strategic Insights
  const insights = [];
  if (hasMse1) {
    insights.push(
      `Baseline established: MSE-1 was ${mse1Score}/${maxMSE} M (${Math.round(mse1Ratio * 100)}%). In averaging mode, every +2.0 marks gained in MSE-2 directly knocks off 1.0 full mark needed on the final ESE exam.`
    );
  } else {
    insights.push(
      `MSE-1 not yet logged. Forecasting is weighted on ${Math.round(isaRatio * 100)}% assignment completion and ${Math.round(attendanceRatio * 100)}% lecture attendance.`
    );
  }

  if (floorMse2 > 0) {
    insights.push(
      `Threshold constraint: You need at least ${floorMse2}/${maxMSE} in MSE-2 to keep Grade ${targetBracket.grade} mathematically attainable on ESE.`
    );
  } else {
    insights.push(
      `Strong internal buffer: Even a baseline MSE-2 keeps Grade ${targetBracket.grade} comfortably reachable with standard ESE preparation.`
    );
  }

  return {
    hasMSE2: true,
    targetGrade: targetBracket.grade,
    demonstratedAptitude: {
      attendanceRate: Math.round(attendanceRatio * 100),
      isaRate: Math.round(isaRatio * 100),
      mse1Score: hasMse1 ? mse1Score : null,
      compositePhi: Number(compositePhi.toFixed(2))
    },
    scenarios: {
      pace: paceScenario,
      push: pushScenario,
      floor: floorScenario
    },
    insights
  };
}
