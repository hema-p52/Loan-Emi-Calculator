import React, { useMemo, useState } from 'react';
import { Calculator, IndianRupee, RotateCcw, TrendingUp } from 'lucide-react';

const money = (value) => new Intl.NumberFormat('en-IN', {
  style: 'currency', currency: 'INR', maximumFractionDigits: 0
}).format(value);

function calculateEmi(principal, annualRate, years) {
  const months = years * 12;
  const monthlyRate = annualRate / 12 / 100;

  if (monthlyRate === 0) {
    const emi = principal / months;
    return { emi, totalPayment: principal, totalInterest: 0 };
  }

  const factor = Math.pow(1 + monthlyRate, months);
  const emi = principal * monthlyRate * factor / (factor - 1);
  const totalPayment = emi * months;
  return { emi, totalPayment, totalInterest: totalPayment - principal };
}

function App() {
  const [amount, setAmount] = useState('1000000');
  const [rate, setRate] = useState('8.5');
  const [tenure, setTenure] = useState('20');
  const [submitted, setSubmitted] = useState(true);

  const errors = useMemo(() => {
    const result = {};
    const p = Number(amount), r = Number(rate), y = Number(tenure);

    if (amount.trim() === '' || !Number.isFinite(p) || p <= 0) {
      result.amount = 'Enter a loan amount greater than 0.';
    } else if (p > 1000000000) {
      result.amount = 'Loan amount must be ₹1,000 crore or less.';
    }

    if (rate.trim() === '' || !Number.isFinite(r) || r < 0) {
      result.rate = 'Enter a valid annual interest rate (0 or more).';
    } else if (r > 100) {
      result.rate = 'Interest rate cannot exceed 100%.';
    }

    if (tenure.trim() === '' || !Number.isInteger(y) || y < 1) {
      result.tenure = 'Enter a whole number of years (minimum 1).';
    } else if (y > 40) {
      result.tenure = 'Tenure cannot exceed 40 years.';
    }
    return result;
  }, [amount, rate, tenure]);

  const valid = Object.keys(errors).length === 0;
  const result = valid ? calculateEmi(Number(amount), Number(rate), Number(tenure)) : null;

  const reset = () => {
    setAmount('1000000');
    setRate('8.5');
    setTenure('20');
    setSubmitted(true);
  };

  return (
    <main className="page-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="EMI Calculator home">
          <span className="brand-mark"><Calculator size={19} /></span>
          <span>Clear<span className="brand-accent">EMI</span></span>
        </a>
        <span className="top-note">Simple loan planning</span>
      </header>

      <section className="intro">
        <div className="eyebrow"><span className="eyebrow-dot" /> LOAN PLANNER</div>
        <h1>Know your EMI.<br /><span>Plan with confidence.</span></h1>
        <p>Adjust your loan details to estimate your monthly payment and total borrowing cost.</p>
      </section>

      <section className="calculator-card" aria-label="Loan EMI calculator">
        <div className="form-panel">
          <div className="panel-heading">
            <div>
              <h2>Loan details</h2>
              <p>Enter the details of your loan</p>
            </div>
            <button className="reset-button" type="button" onClick={reset}>
              <RotateCcw size={14} /> Reset
            </button>
          </div>

          <div className="field">
            <label htmlFor="amount">Loan amount</label>
            <div className={`input-wrap ${errors.amount && submitted ? 'has-error' : ''}`}>
              <span className="prefix">₹</span>
              <input id="amount" type="number" min="1" max="1000000000" step="1000"
                value={amount} onChange={e => setAmount(e.target.value)}
                onBlur={() => setSubmitted(true)} aria-invalid={!!errors.amount}
                aria-describedby={errors.amount ? 'amount-error' : 'amount-help'} />
            </div>
            {errors.amount && submitted
              ? <small className="error" id="amount-error">{errors.amount}</small>
              : <small className="hint" id="amount-help">Between ₹1 and ₹1,00,00,00,000</small>}
          </div>

          <div className="field">
            <div className="label-line"><label htmlFor="rate">Annual interest rate</label><span className="unit">PER YEAR</span></div>
            <div className={`input-wrap ${errors.rate && submitted ? 'has-error' : ''}`}>
              <input id="rate" type="number" min="0" max="100" step="0.01"
                value={rate} onChange={e => setRate(e.target.value)}
                onBlur={() => setSubmitted(true)} aria-invalid={!!errors.rate}
                aria-describedby={errors.rate ? 'rate-error' : 'rate-help'} />
              <span className="suffix">%</span>
            </div>
            {errors.rate && submitted
              ? <small className="error" id="rate-error">{errors.rate}</small>
              : <small className="hint" id="rate-help">Enter 0% to calculate an interest-free loan</small>}
          </div>

          <div className="field">
            <div className="label-line"><label htmlFor="tenure">Loan tenure</label><span className="unit">IN YEARS</span></div>
            <div className={`input-wrap ${errors.tenure && submitted ? 'has-error' : ''}`}>
              <input id="tenure" type="number" min="1" max="40" step="1"
                value={tenure} onChange={e => setTenure(e.target.value)}
                onBlur={() => setSubmitted(true)} aria-invalid={!!errors.tenure}
                aria-describedby={errors.tenure ? 'tenure-error' : 'tenure-help'} />
              <span className="suffix">Years</span>
            </div>
            {errors.tenure && submitted
              ? <small className="error" id="tenure-error">{errors.tenure}</small>
              : <small className="hint" id="tenure-help">Choose a tenure from 1 to 40 years</small>}
          </div>
          <p className="form-footnote"><span className="info-dot">i</span> Estimates are indicative and may differ from lender calculations.</p>
        </div>

        <div className="result-panel">
          <div className="result-topline"><span className="result-icon"><TrendingUp size={18} /></span><span>YOUR ESTIMATED REPAYMENT</span></div>
          {valid ? (
            <>
              <div className="emi-label">Monthly EMI</div>
              <div className="emi-value">{money(result.emi)}</div>
              <div className="result-divider" />
              <div className="breakdown">
                <div className="breakdown-row"><span>Loan principal</span><strong>{money(Number(amount))}</strong></div>
                <div className="breakdown-row"><span>Total interest</span><strong className="interest">{money(result.totalInterest)}</strong></div>
                <div className="breakdown-row total-row"><span>Total payment</span><strong>{money(result.totalPayment)}</strong></div>
              </div>
              <div className="payment-bar" aria-label="Principal and interest proportions">
                <div className="principal-bar" style={{ width: `${Number(amount) / result.totalPayment * 100}%` }} />
                <div className="interest-bar" />
              </div>
              <div className="bar-legend">
                <span><i className="legend-principal" /> Principal</span>
                <span><i className="legend-interest" /> Interest</span>
              </div>
              <div className="result-note"><IndianRupee size={15} /> Based on monthly reducing balance</div>
            </>
          ) : (
            <div className="invalid-state">
              <div className="invalid-icon"><Calculator size={23} /></div>
              <h3>Check your loan details</h3>
              <p>Enter valid values in all three fields to see your EMI estimate.</p>
            </div>
          )}
        </div>
      </section>

      <footer className="footer">
        <span>© {new Date().getFullYear()} ClearEMI</span>
        <span>For estimation purposes only · Not financial advice</span>
      </footer>
    </main>
  );
}

export default App;