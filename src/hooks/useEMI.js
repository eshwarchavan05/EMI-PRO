import { useState, useMemo } from 'react';
import { calculateEMI, generateSchedule, toMonths } from '../utils/calculations';

const DEFAULT = { amount: 1000000, rate: 10, tenure: 5, tenureUnit: 'years' };

export function useEMI(initial = DEFAULT) {
  const [amount, setAmount]         = useState(initial.amount);
  const [rate, setRate]             = useState(initial.rate);
  const [tenure, setTenure]         = useState(initial.tenure);
  const [tenureUnit, setTenureUnit] = useState(initial.tenureUnit);
  const [errors, setErrors]         = useState({});

  const tenureMonths = toMonths(tenure, tenureUnit);

  const validate = (field, value) => {
    const errs = { ...errors };
    if (!value || isNaN(value) || parseFloat(value) <= 0) {
      errs[field] = 'Enter a valid positive number';
    } else {
      delete errs[field];
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const isValid = !errors.amount && !errors.rate && !errors.tenure &&
                  amount > 0 && rate > 0 && tenure > 0;

  const emi         = useMemo(() => isValid ? calculateEMI(amount, rate, tenureMonths) : 0, [amount, rate, tenureMonths, isValid]);
  const totalPay    = useMemo(() => emi * tenureMonths, [emi, tenureMonths]);
  const totalInt    = useMemo(() => totalPay - amount, [totalPay, amount]);
  const schedule    = useMemo(() => isValid ? generateSchedule(amount, rate, tenureMonths) : [], [amount, rate, tenureMonths, isValid]);

  return {
    amount, setAmount, rate, setRate, tenure, setTenure, tenureUnit, setTenureUnit,
    errors, validate, isValid,
    emi, totalPay, totalInt, schedule, tenureMonths,
  };
}
