export const LOAN_PRESETS = [
  {
    id: 'home',
    label: 'Home',
    amount: 5000000,
    rate: 8.5,
    tenure: 20,
    tenureUnit: 'years',
  },
  {
    id: 'car',
    label: 'Car',
    amount: 800000,
    rate: 10.5,
    tenure: 5,
    tenureUnit: 'years',
  },
  {
    id: 'education',
    label: 'Education',
    amount: 1500000,
    rate: 9.0,
    tenure: 10,
    tenureUnit: 'years',
  },
  {
    id: 'personal',
    label: 'Personal',
    amount: 300000,
    rate: 14.0,
    tenure: 3,
    tenureUnit: 'years',
  },
];

export const TOOLTIPS = {
  emi: 'Equated Monthly Installment — the fixed amount you pay every month, including both principal and interest.',
  principal: 'The original loan amount you borrow from the lender, before any interest is added.',
  interest: 'The cost of borrowing money — calculated as a percentage of the outstanding principal balance.',
  tenure: 'The total duration over which you repay the loan. Longer tenure = lower EMI but more total interest.',
  apr: 'Annual Percentage Rate — the true yearly cost of borrowing, including fees and compounded interest.',
};
