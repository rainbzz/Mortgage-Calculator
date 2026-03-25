import { useState } from 'react';
import './App.css';

function App() {
  const [loanBalance, setLoanBalance] = useState('');
  const [interestRate, setInterestRate] = useState('');
  const [loanTerm, setLoanTerm] = useState('30');

  const [monthlyPayment, setMonthlyPayment] = useState(null);
  const [totalPayment, setTotalPayment] = useState(null);
  const [totalInterest, setTotalInterest] = useState(null);

  const calculateMortgage = () => {
    const principal = parseFloat(loanBalance);
    const annualRate = parseFloat(interestRate);
    const years = parseInt(loanTerm);

    if (isNaN(principal) || isNaN(annualRate) || principal <= 0 || annualRate <= 0) {
      return;
    }

    const monthlyRate = annualRate / 12 / 100;
    const numberOfPayments = years * 12;

    const monthlyPaymentCalc =
      (principal * monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) /
      (Math.pow(1 + monthlyRate, numberOfPayments) - 1);

    const totalPaymentCalc = monthlyPaymentCalc * numberOfPayments;
    const totalInterestCalc = totalPaymentCalc - principal;

    setMonthlyPayment(monthlyPaymentCalc);
    setTotalPayment(totalPaymentCalc);
    setTotalInterest(totalInterestCalc);
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
      useGrouping: false,
    }).format(amount);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    calculateMortgage();
  };

  return (
    <div className="mortgage-calculator">
      <div className="background-container">
        <div className="gradient-overlay" />
      </div>

      <div className="content-wrapper">
        <header className="calculator-header">
          <h1 className="title">Mortgage Calculator</h1>
          <p className="subtitle">Calculate your monthly payments</p>
        </header>

        <main className="calculator-main">
          <div className="calculator-card">
            <form onSubmit={handleSubmit} className="calculator-form">
              <div className="form-group">
                <label htmlFor="loanBalance" className="form-label">
                  Loan Balance
                </label>
                <div className="input-wrapper">
                  <span className="input-prefix">$</span>
                  <input
                    type="number"
                    id="loanBalance"
                    data-testid="balance"
                    value={loanBalance}
                    onChange={(e) => setLoanBalance(e.target.value)}
                    placeholder="300,000"
                    className="form-input"
                    min="0"
                    step="any"
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="interestRate" className="form-label">
                  Interest Rate (%)
                </label>
                <div className="input-wrapper">
                  <input
                    type="number"
                    id="interestRate"
                    data-testid="rate"
                    value={interestRate}
                    onChange={(e) => setInterestRate(e.target.value)}
                    placeholder="6.5"
                    className="form-input"
                    min="0"
                    max="100"
                    step="0.01"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="loanTerm" className="form-label">Loan Term</label>
                <select
                  id="loanTerm"
                  data-testid="term"
                  className="form-input"
                  value={loanTerm}
                  onChange={(e) => setLoanTerm(e.target.value)}
                >
                  <option value="15">15 Years</option>
                  <option value="30">30 Years</option>
                </select>
              </div>

              <button type="submit" data-testid="submit" className="calculate-button">
                Calculate Payment
              </button>
            </form>
          </div>

          {monthlyPayment !== null && (
            <div className="results-section">
              <div className="results-card">
                <h2 className="results-title">Your Estimated Payment</h2>

                <div className="payment-amount">
                  <span className="payment-currency">$</span>
                  <span className="payment-value">
                    {Math.floor(monthlyPayment).toLocaleString()}
                  </span>
                  <span className="payment-cents">
                    .{((monthlyPayment % 1) * 100).toFixed(0).padStart(2, '0')}
                  </span>
                  <span className="payment-period">/month</span>
                </div>

                <div data-testid="output" className="payment-output" style={{ display: 'none' }}>
                  {formatCurrency(monthlyPayment)} is your payment
                </div>

                <div className="results-breakdown">
                  <div className="breakdown-item">
                    <span className="breakdown-label">Total Payment</span>
                    <span className="breakdown-value">{formatCurrency(totalPayment)}</span>
                  </div>
                  <div className="breakdown-item">
                    <span className="breakdown-label">Total Interest</span>
                    <span className="breakdown-value interest">{formatCurrency(totalInterest)}</span>
                  </div>
                  <div className="breakdown-item">
                    <span className="breakdown-label">Loan Term</span>
                    <span className="breakdown-value">{loanTerm} Years</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
