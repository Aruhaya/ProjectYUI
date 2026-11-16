export const GRADING_SCALE = [
  { grade: 'O',  points: 10, minPercent: 80, color: 'text-sao-peach' },
  { grade: 'A+', points: 9,  minPercent: 75, color: 'text-sao-mint' },
  { grade: 'A',  points: 8,  minPercent: 70, color: 'text-sao-blue' },
  { grade: 'B+', points: 7,  minPercent: 60, color: 'text-sao-purple' },
  { grade: 'B',  points: 6,  minPercent: 50, color: 'text-sao-pink' },
  { grade: 'C',  points: 5,  minPercent: 45, color: 'text-white' },
  { grade: 'P',  points: 4,  minPercent: 40, color: 'text-gray-400' }
];

export function calculateSafeLine(targetGradePoints, currentISA, currentMSE, maxSubjectMarks, maxESE) {
  const targetBracket = GRADING_SCALE.find(g => g.points === targetGradePoints);
  if (!targetBracket) return "ERR";
  const requiredTotalMarks = (targetBracket.minPercent / 100) * maxSubjectMarks;
  let requiredESE = requiredTotalMarks - (currentISA + currentMSE);
  const minPassingESE = 0.40 * maxESE;
  if (requiredESE < minPassingESE) requiredESE = minPassingESE; 
  if (requiredESE > maxESE) return `FAIL: REQUIRES ${Math.ceil(requiredESE)}`;
  return Math.ceil(requiredESE); 
}