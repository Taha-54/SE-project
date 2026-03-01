/**
 * Safety Score Calculation Utility
 * Based on: CCTV, Biometric, Female-only floors, Security guard, Emergency contact
 */
const SAFETY_LEVELS = {
  SAFE: 'SAFE',
  MODERATE: 'MODERATE',
  RISKY: 'RISKY',
};

const SAFETY_LABELS = {
  SAFE: '🟢 Safe',
  MODERATE: '🟡 Moderate',
  RISKY: '🔴 Risky',
};

/**
 * Calculate raw score (0-5) from hostel safety attributes
 * @param {Object} safety - HostelSafety record
 * @returns {number} 0-5
 */
function calculateRawScore(safety) {
  if (!safety) return 0;
  let score = 0;
  if (safety.cctv) score += 1;
  if (safety.biometric) score += 1;
  if (safety.femaleOnlyFloors) score += 0.5;
  if (safety.securityGuard) score += 1.5;
  if (safety.emergencyContact) score += 1;
  return Math.min(5, score);
}

/**
 * Map raw score to safety level
 * @param {number} rawScore
 * @returns {string} SAFE | MODERATE | RISKY
 */
function getSafetyLevel(rawScore) {
  if (rawScore >= 4) return SAFETY_LEVELS.SAFE;
  if (rawScore >= 2) return SAFETY_LEVELS.MODERATE;
  return SAFETY_LEVELS.RISKY;
}

/**
 * Get display label for safety level
 * @param {string} level
 * @returns {string}
 */
function getSafetyLabel(level) {
  return SAFETY_LABELS[level] || level;
}

module.exports = {
  SAFETY_LEVELS,
  SAFETY_LABELS,
  calculateRawScore,
  getSafetyLevel,
  getSafetyLabel,
};
