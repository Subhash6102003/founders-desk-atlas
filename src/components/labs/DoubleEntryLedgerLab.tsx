import { useState } from 'react';
import { RotateCcw } from 'lucide-react';

export function DoubleEntryLedgerLab() {
  const [cash, setCash] = useState(5000000); // ₹50L starting capital
  const [equipment, setEquipment] = useState(0);
  const [debt, setDebt] = useState(0);
  const [revenue, setRevenue] = useState(0);
  const [expenses, setExpenses] = useState(0);
  const [lastEntry, setLastEntry] = useState('Opening balance: DR Cash ₹50,00,000 | CR Owner Equity ₹50,00,000.');

  const assets = cash + equipment;
  const equity = 5000000 + (revenue - expenses);
  const liabPlusEq = debt + equity;
  const balanced = assets === liabPlusEq;
  const fmt = (n: number) => `₹${(n / 100000).toFixed(2)}L`;

  const apply = (kind: 'sale' | 'salary' | 'laptop' | 'loan') => {
    if (kind === 'sale') {
      setCash((v) => v + 200000);
      setRevenue((v) => v + 200000);
      setLastEntry('SaaS Subscription: DR Cash +₹2L | CR Revenue +₹2L (P&L profit & Cash both rise).');
    } else if (kind === 'salary') {
      setCash((v) => v - 500000);
      setExpenses((v) => v + 500000);
      setLastEntry('Payroll Run: DR Salary Expense +₹5L | CR Cash −₹5L (Profit & Cash drop).');
    } else if (kind === 'laptop') {
      setCash((v) => v - 100000);
      setEquipment((v) => v + 100000);
      setLastEntry('Bought Laptop: DR Equipment Asset +₹1L | CR Cash −₹1L (NOT an instant expense; total Assets unchanged!).');
    } else {
      setCash((v) => v + 1000000);
      setDebt((v) => v + 1000000);
      setLastEntry('Bank Loan: DR Cash +₹10L | CR Loan Liability +₹10L (Cash rises, Revenue = ₹0!).');
    }
  };

  const reset = () => {
    setCash(5000000);
    setEquipment(0);
    setDebt(0);
    setRevenue(0);
    setExpenses(0);
    setLastEntry('Ledger reset to ₹50L opening capital.');
  };

  return (
    <section className="viz-root" aria-label="Double-Entry Accounting and 3-Statement Simulator">
      <div className="viz-header">
        <div>
          <h3 className="viz-title">Double-Entry Ledger &amp; 3-Statement Explorer</h3>
          <p className="viz-sub">See why Loans ≠ Revenue, Assets ≠ Expenses, and why Assets ALWAYS equal Liabilities + Equity.</p>
        </div>
        <button type="button" className="btn btn-ghost btn-sm" onClick={reset}>
          <RotateCcw size={14} /> Reset
        </button>
      </div>

      <div className="viz-body" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div className="viz-controls" style={{ marginBottom: 0 }}>
          <button type="button" className="btn btn-accent btn-sm" onClick={() => apply('sale')}>+ SaaS Sale (₹2L)</button>
          <button type="button" className="btn btn-secondary btn-sm" onClick={() => apply('salary')}>− Pay Salaries (₹5L)</button>
          <button type="button" className="btn btn-secondary btn-sm" onClick={() => apply('laptop')}>Buy Laptop (₹1L)</button>
          <button type="button" className="btn btn-secondary btn-sm" onClick={() => apply('loan')}>Take Loan (₹10L)</button>
        </div>

        <div className="stat-strip" style={{ marginBottom: 0 }}>
          <div className="stat-cell"><div className="stat-cell-label">Bank Cash</div><div className="stat-cell-val">{fmt(cash)}</div></div>
          <div className="stat-cell"><div className="stat-cell-label">P&amp;L Net Profit</div><div className="stat-cell-val" style={{ color: revenue - expenses >= 0 ? 'var(--ok)' : 'var(--bad)' }}>{fmt(revenue - expenses)}</div></div>
          <div className="stat-cell"><div className="stat-cell-label">Total Assets</div><div className="stat-cell-val">{fmt(assets)}</div></div>
          <div className="stat-cell"><div className="stat-cell-label">Liab + Equity</div><div className="stat-cell-val" style={{ color: balanced ? 'var(--ok)' : 'var(--bad)' }}>{fmt(liabPlusEq)} {balanced ? '✓' : '✗'}</div></div>
        </div>

        <div className="panel-subtle mono" style={{ fontSize: '0.79rem', color: 'var(--ink-secondary)' }}>
          {lastEntry}
        </div>
        <p style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
          Educational simulation only (excludes GST/depreciation/tax schedules). Consult a qualified CA/lawyer for real statutory filings.
        </p>
      </div>
    </section>
  );
}
