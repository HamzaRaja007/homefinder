import { useMemo, useState } from 'react';
import { Calculator } from 'lucide-react';
import { formatPrice } from '../utils/formatters';

export function MortgageCalculator({ price }) {
  const [downPercent, setDownPercent] = useState(20);
  const [interestRate, setInterestRate] = useState(6.25);
  const [termYears, setTermYears] = useState(30);

  const { monthlyPayment, loanAmount, downPayment } = useMemo(() => {
    const down = Math.round((price * downPercent) / 100);
    const principal = Math.max(0, price - down);
    const monthlyRate = interestRate / 100 / 12;
    const totalPayments = termYears * 12;

    if (principal === 0) {
      return { monthlyPayment: 0, loanAmount: 0, downPayment: down };
    }
    if (monthlyRate === 0) {
      return {
        monthlyPayment: Math.round(principal / totalPayments),
        loanAmount: principal,
        downPayment: down,
      };
    }

    const factor = Math.pow(1 + monthlyRate, totalPayments);
    const payment = (principal * (monthlyRate * factor)) / (factor - 1);

    return {
      monthlyPayment: Math.round(payment),
      loanAmount: principal,
      downPayment: down,
    };
  }, [price, downPercent, interestRate, termYears]);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center gap-2.5">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F0FDFA] text-[#0F766E]">
          <Calculator className="h-5 w-5" />
        </span>
        <div>
          <h3 className="font-display text-lg font-semibold text-slate-900">
            Mortgage Estimator
          </h3>
          <p className="text-xs text-slate-500">Principal &amp; interest estimate</p>
        </div>
      </div>

      <div className="mt-5 rounded-xl bg-[#F0FDFA] p-4 text-center border border-[#99F6E4]/60">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#0F766E]">
          Estimated Monthly Payment
        </p>
        <p className="mt-1 font-display text-3xl font-bold text-slate-900">
          {formatPrice(monthlyPayment)}
          <span className="text-sm font-normal text-slate-500"> / mo</span>
        </p>
      </div>

      <div className="mt-5 space-y-4">
        <div>
          <div className="flex justify-between text-xs font-medium text-slate-700">
            <span>Down Payment ({downPercent}%)</span>
            <span className="font-semibold text-slate-900">
              {formatPrice(downPayment)}
            </span>
          </div>
          <input
            type="range"
            min={5}
            max={50}
            step={5}
            value={downPercent}
            onChange={(e) => setDownPercent(Number(e.target.value))}
            aria-label="Down payment percentage"
            className="range-teal mt-2 w-full"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label
              htmlFor="calc-rate"
              className="block text-xs font-medium text-slate-700"
            >
              Interest Rate (%)
            </label>
            <input
              id="calc-rate"
              type="number"
              min={1}
              max={15}
              step={0.125}
              value={interestRate}
              onChange={(e) => setInterestRate(Number(e.target.value) || 0)}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20"
            />
          </div>

          <div>
            <label
              htmlFor="calc-term"
              className="block text-xs font-medium text-slate-700"
            >
              Loan Term
            </label>
            <select
              id="calc-term"
              value={termYears}
              onChange={(e) => setTermYears(Number(e.target.value))}
              className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20"
            >
              <option value={15}>15 Years</option>
              <option value={20}>20 Years</option>
              <option value={30}>30 Years</option>
            </select>
          </div>
        </div>

        <div className="flex justify-between border-t border-slate-100 pt-3 text-xs text-slate-500">
          <span>Loan Amount</span>
          <span className="font-semibold text-slate-800">
            {formatPrice(loanAmount)}
          </span>
        </div>
      </div>
    </div>
  );
}
