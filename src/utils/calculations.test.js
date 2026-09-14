import { describe, it, expect } from 'vitest';
import {
  calculateEMI, generateSchedule, calculatePrepayment, calculateEligibility, toMonths, formatCurrency,
} from './calculations';

describe('calculateEMI', () => {
  it('matches the standard formula', () => {
    // 10L at 10% for 5 years -> ₹21,247
    expect(Math.round(calculateEMI(1000000, 10, 60))).toBe(21247);
  });

  it('handles 0% interest', () => {
    expect(calculateEMI(120000, 0, 12)).toBe(10000);
  });

  it('returns 0 for missing input', () => {
    expect(calculateEMI(0, 10, 12)).toBe(0);
    expect(calculateEMI(100000, 10, 0)).toBe(0);
  });
});

describe('generateSchedule', () => {
  it('has one row per month and ends at zero', () => {
    const rows = generateSchedule(500000, 9, 36);
    expect(rows).toHaveLength(36);
    expect(rows[rows.length - 1].balance).toBe(0);
  });

  it('interest share falls over time', () => {
    const rows = generateSchedule(500000, 9, 36);
    expect(rows[0].interestPaid).toBeGreaterThan(rows[35].interestPaid);
  });
});

describe('calculatePrepayment', () => {
  it('saves months and interest', () => {
    const r = calculatePrepayment(1000000, 10, 120, 200000, 12);
    expect(r.monthsSaved).toBeGreaterThan(0);
    expect(r.interestSaved).toBeGreaterThan(0);
  });
});

describe('calculateEligibility', () => {
  it('caps EMI at 50% of salary minus existing EMIs', () => {
    expect(calculateEligibility(100000, 20000).safeEMI).toBe(30000);
  });
});

describe('helpers', () => {
  it('toMonths', () => {
    expect(toMonths(5, 'years')).toBe(60);
    expect(toMonths(18, 'months')).toBe(18);
  });

  it('formatCurrency compact', () => {
    expect(formatCurrency(2500000, true)).toBe('₹25.00L');
    expect(formatCurrency(12000000, true)).toBe('₹1.20Cr');
  });
});

describe('calculatePrepayment edge cases', () => {
  it('counts interest saved when the prepayment closes the loan', () => {
    const r = calculatePrepayment(500000, 10, 60, 1000000, 6);
    expect(r.newMonths).toBe(6);
    expect(r.monthsSaved).toBe(54);
    expect(r.interestSaved).toBeGreaterThan(0);
  });

  it('no prepayment means nothing saved', () => {
    const r = calculatePrepayment(500000, 10, 60, 0, 6);
    expect(r.monthsSaved).toBe(0);
    expect(Math.round(r.interestSaved)).toBe(0);
  });
});

describe('schedule totals', () => {
  it('principal column sums to the loan amount', () => {
    for (const [p, rate, n] of [[500000, 9, 36], [1234567, 8.65, 240], [99999, 0, 7]]) {
      const sum = generateSchedule(p, rate, n).reduce((a, row) => a + row.principalPaid, 0);
      expect(sum).toBe(p);
    }
  });
});

describe('calculateEligibility edge cases', () => {
  it('does not return NaN for zero salary', () => {
    const r = calculateEligibility(0, 5000);
    expect(r.dti).toBe(0);
    expect(r.eligibleLoan).toBe(0);
  });
});

describe('formatCurrency negatives', () => {
  it('compacts negative amounts too', () => {
    expect(formatCurrency(-250000, true)).toBe('-₹2.50L');
  });
});
