// EMI Calculation
export function calculateEMI(principal, annualRate, tenureMonths) {
  // 0% is a valid rate (no-cost EMI) - only bail out on missing/negative input
  if (!principal || !tenureMonths || annualRate === '' || annualRate == null || annualRate < 0) return 0;
  const r = annualRate / 12 / 100;
  if (r === 0) return principal / tenureMonths;
  return (principal * r * Math.pow(1 + r, tenureMonths)) / (Math.pow(1 + r, tenureMonths) - 1);
}

// Format currency (Indian format)
export function formatCurrency(amount, compact = false) {
  if (isNaN(amount) || amount === null || amount === undefined) return '₹0';
  // compare on the absolute value so negative differences also get L / Cr
  const sign = amount < 0 ? '-' : '';
  const abs = Math.abs(amount);
  if (compact && abs >= 10000000) return `${sign}₹${(abs / 10000000).toFixed(2)}Cr`;
  if (compact && abs >= 100000) return `${sign}₹${(abs / 100000).toFixed(2)}L`;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatNumber(n) {
  return new Intl.NumberFormat('en-IN').format(Math.round(n));
}

// Generate amortization schedule
export function generateSchedule(principal, annualRate, tenureMonths) {
  const emi = calculateEMI(principal, annualRate, tenureMonths);
  const r = annualRate / 12 / 100;
  let balance = principal;
  const schedule = [];

  for (let month = 1; month <= tenureMonths; month++) {
    const interestPaid = balance * r;
    // last month clears whatever is left so the principal column adds up exactly
    const principalPaid = month === tenureMonths ? balance : emi - interestPaid;
    const prevRounded = Math.round(balance);
    balance = Math.max(0, balance - principalPaid);

    schedule.push({
      month,
      emi: Math.round(principalPaid + interestPaid),
      principalPaid: prevRounded - Math.round(balance),
      interestPaid: Math.round(interestPaid),
      balance: Math.round(balance),
    });
  }

  return schedule;
}

// Calculate prepayment impact
// Simulates month by month so the final (partial) EMI and a prepayment that
// closes the loan outright are both counted correctly.
export function calculatePrepayment(principal, annualRate, tenureMonths, extraPayment, prepayMonth) {
  const r = annualRate / 12 / 100;
  const emi = calculateEMI(principal, annualRate, tenureMonths);
  const originalInterest = emi * tenureMonths - principal;

  let balance = principal;
  let interestPaid = 0;
  let month = 0;

  while (balance > 0.5 && month < tenureMonths) {
    month++;
    const interest = balance * r;
    interestPaid += interest;
    balance -= Math.min(emi - interest, balance);
    if (month === prepayMonth) balance = Math.max(0, balance - extraPayment);
  }

  return {
    monthsSaved: Math.max(0, tenureMonths - month),
    interestSaved: Math.max(0, originalInterest - interestPaid),
    newMonths: month,
  };
}

// Loan eligibility
export function calculateEligibility(monthlySalary, existingEMI, assumedRate = 10, tenureYears = 20) {
  const foir = 0.50; // Fixed Obligation to Income Ratio
  const safeEMI = monthlySalary * foir - existingEMI;
  const maxTenure = tenureYears * 12;
  const r = assumedRate / 12 / 100;
  const eligibleLoan = r === 0
    ? safeEMI * maxTenure
    : safeEMI * (Math.pow(1 + r, maxTenure) - 1) / (r * Math.pow(1 + r, maxTenure));
  const dti = monthlySalary > 0 ? ((existingEMI / monthlySalary) * 100).toFixed(1) : 0;

  return {
    safeEMI: Math.max(0, safeEMI),
    eligibleLoan: Math.max(0, eligibleLoan),
    dti: parseFloat(dti),
  };
}

// Generate unique ID
export function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

// Parse tenure to months
export function toMonths(tenure, unit) {
  return unit === 'years' ? tenure * 12 : tenure;
}

// Date helpers
export function addMonths(date, months) {
  const d = new Date(date);
  d.setMonth(d.getMonth() + months);
  return d;
}

export function formatDate(date) {
  return new Intl.DateTimeFormat('en-IN', { year: 'numeric', month: 'short' }).format(date);
}
