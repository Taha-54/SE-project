const {
  calculateRawScore,
  getSafetyLevel,
  getSafetyLabel,
  SAFETY_LEVELS,
} = require('../src/utils/safetyScore');

describe('Safety Score Utility', () => {
  describe('calculateRawScore', () => {
    it('returns 0 when safety is null', () => {
      expect(calculateRawScore(null)).toBe(0);
    });
    it('returns correct score for all features', () => {
      const safety = {
        cctv: true,
        biometric: true,
        femaleOnlyFloors: true,
        securityGuard: true,
        emergencyContact: true,
      };
      expect(calculateRawScore(safety)).toBe(5);
    });
    it('returns partial score', () => {
      const safety = { cctv: true, biometric: true };
      expect(calculateRawScore(safety)).toBe(2);
    });
  });

  describe('getSafetyLevel', () => {
    it('returns SAFE for score >= 4', () => {
      expect(getSafetyLevel(4)).toBe(SAFETY_LEVELS.SAFE);
      expect(getSafetyLevel(5)).toBe(SAFETY_LEVELS.SAFE);
    });
    it('returns MODERATE for score 2-3', () => {
      expect(getSafetyLevel(2)).toBe(SAFETY_LEVELS.MODERATE);
      expect(getSafetyLevel(3)).toBe(SAFETY_LEVELS.MODERATE);
    });
    it('returns RISKY for score < 2', () => {
      expect(getSafetyLevel(0)).toBe(SAFETY_LEVELS.RISKY);
      expect(getSafetyLevel(1)).toBe(SAFETY_LEVELS.RISKY);
    });
  });

  describe('getSafetyLabel', () => {
    it('returns display label for each level', () => {
      expect(getSafetyLabel('SAFE')).toContain('Safe');
      expect(getSafetyLabel('MODERATE')).toContain('Moderate');
      expect(getSafetyLabel('RISKY')).toContain('Risky');
    });
  });
});
