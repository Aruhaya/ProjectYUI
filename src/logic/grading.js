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
 * @param {string} mode - 'AVERAGE' | 'MSE1_ONLY' | 'MSE2_ONLY'
 * @param {number} maxMSE - Maximum possible MSE marks for the subject (0 for labs)
 */
export function calculateMSE(mse1, mse2, mode = 'AVERAGE', maxMSE = 20) {
  if (maxMSE === 0) return 0;

  const has1 = mse1 !== '' && mse1 !== null && mse1 !== undefined;
  const has2 = mse2 !== '' && mse2 !== null && mse2 !== undefined;
  const val1 = Math.min(Math.max(0, Number(mse1) || 0), maxMSE);
  const val2 = Math.min(Math.max(0, Number(mse2) || 0), maxMSE);

  if (mode === 'MSE1_ONLY') return val1;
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

  const targetMinMarks = (targetBracket.minPercent / 100) * maxSubjectMarks;
  const minPassingESE = Math.ceil(0.40 * maxESE);
  const minPassingTotal = 0.40 * maxSubjectMarks;

  const currentPreExam = Math.max(0, Number(currentISA) || 0) + Math.max(0, Number(currentMSE) || 0);
  const maxPossibleTotal = currentPreExam + maxESE;

  // Check overall passing failure
  if (maxPossibleTotal < minPassingTotal) {
    return {
      requiredESE: 'FAIL',
      exactESE: null,
      status: 'UNATTAINABLE_PASS',
      message: `CRITICAL: Maximum attainable total is ${maxPossibleTotal.toFixed(1)}/${maxSubjectMarks} (below 40% pass floor).`
    };
  }

  const rawNeeded = targetMinMarks - currentPreExam;
  const finalNeeded = Math.max(rawNeeded, minPassingESE);
  const ceilNeeded = Math.ceil(finalNeeded);

  if (ceilNeeded > maxESE) {
    return {
      requiredESE: ceilNeeded,
      exactESE: Number(finalNeeded.toFixed(2)),
      status: 'EXCEEDS_MAX',
      message: `FATAL ERROR: Target requires ${ceilNeeded}/${maxESE} (Exceeds Exam Max)`
    };
  }

  return {
    requiredESE: ceilNeeded,
    exactESE: Number(finalNeeded.toFixed(2)),
    isFloorApplied: rawNeeded < minPassingESE,
    status: 'SAFE',
    message: rawNeeded < minPassingESE
      ? `Mandatory 40% ESE Passing floor enforced (Min ${minPassingESE}/${maxESE})`
      : `Attainable with standard preparation`
  };
}
