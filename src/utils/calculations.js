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
  if (compact && amount >= 10000000) return `₹${(amount / 10000000).toFixed(2)}Cr`;
  if (compact && amount >= 100000) return `₹${(amount / 100000).toFixed(2)}L`;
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
    const principalPaid = emi - interestPaid;
    balance = Math.max(0, balance - principalPaid);

    schedule.push({
      month,
      emi: Math.round(emi),
      principalPaid: Math.round(principalPaid),
      interestPaid: Math.round(interestPaid),
      balance: Math.round(balance),
    });
  }

  return schedule;
}

// Calculate prepayment impact
export function calculatePrepayment(principal, annualRate, tenureMonths, extraPayment, prepayMonth) {
  const r = annualRate / 12 / 100;
  const emi = calculateEMI(principal, annualRate, tenureMonths);
  let balance = principal;

  // Simulate to prepayMonth
  for (let i = 1; i < prepayMonth; i++) {
    const interest = balance * r;
    balance -= (emi - interest);
  }
  balance = Math.max(0, balance - extraPayment);

  // Recalculate remaining months
  if (balance <= 0) return { monthsSaved: tenureMonths - prepayMonth + 1, interestSaved: 0, newMonths: prepayMonth - 1 };

  let newMonths = prepayMonth - 1;
  let bal = balance;
  while (bal > 1) {
    const interest = bal * r;
    bal -= (emi - interest);
    newMonths++;
    if (newMonths > tenureMonths * 2) break;
  }

  const originalInterest = emi * tenureMonths - principal;
  const newInterest = emi * newMonths - principal + extraPayment;
  const interestSaved = originalInterest - Math.max(0, newInterest);
  const monthsSaved = tenureMonths - newMonths;

  return { monthsSaved: Math.max(0, monthsSaved), interestSaved: Math.max(0, interestSaved), newMonths };
}

// Loan eligibility
export function calculateEligibility(monthlySalary, existingEMI) {
  const foir = 0.50; // Fixed Obligation to Income Ratio
  const safeEMI = monthlySalary * foir - existingEMI;
  const maxTenure = 240; // 20 years
  const assumedRate = 10; // 10% p.a.
  const r = assumedRate / 12 / 100;
  const eligibleLoan = safeEMI * (Math.pow(1 + r, maxTenure) - 1) / (r * Math.pow(1 + r, maxTenure));
  const dti = ((existingEMI / monthlySalary) * 100).toFixed(1);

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
