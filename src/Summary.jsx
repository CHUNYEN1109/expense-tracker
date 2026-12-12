import { formatMoney } from './format.js'

function headline(income, expenses, balance) {
  if (income === 0 && expenses === 0) {
    return <>Add your first transaction to see where your money goes.</>;
  }
  if (income === 0) {
    return <>You've spent <span className="figure">{formatMoney(expenses)}</span> with no income recorded yet.</>;
  }
  if (balance < 0) {
    return <>You've spent <span className="figure">{formatMoney(-balance)}</span> more than the <span className="figure">{formatMoney(income)}</span> that came in.</>;
  }
  return <>You've kept <span className="figure">{formatMoney(balance)}</span> of the <span className="figure">{formatMoney(income)}</span> that came in.</>;
}

function Summary({ transactions }) {
  const totalIncome = transactions
    .filter(t => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = transactions
    .filter(t => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpenses;
  const spentShare = totalIncome > 0 ? Math.min(totalExpenses / totalIncome, 1) : (totalExpenses > 0 ? 1 : 0);

  return (
    <header className="hero">
      <div className="hero-inner">
        <h1 className="brand">Finance Tracker</h1>
        <p className="headline">{headline(totalIncome, totalExpenses, balance)}</p>

        <div
          className="split-bar"
          role="img"
          aria-label={`${Math.round(spentShare * 100)}% of income spent`}
        >
          <span className="split-spent" style={{ width: `${spentShare * 100}%` }} />
        </div>

        <dl className="split-legend">
          <div>
            <dt>Came in</dt>
            <dd>{formatMoney(totalIncome)}</dd>
          </div>
          <div>
            <dt><span className="swatch swatch-spent" />Spent</dt>
            <dd>{formatMoney(totalExpenses)}</dd>
          </div>
          <div>
            <dt><span className="swatch swatch-kept" />{balance < 0 ? "Overspent" : "Kept"}</dt>
            <dd>{formatMoney(Math.abs(balance))}</dd>
          </div>
        </dl>
      </div>
    </header>
  );
}

export default Summary
