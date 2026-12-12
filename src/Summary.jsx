import { formatMoney } from './format.js'

function sentence(income, expenses) {
  if (income === 0 && expenses === 0) {
    return "Your envelopes are empty. Add a transaction to start filling them.";
  }
  if (income === 0) {
    return <>You've spent <b>{formatMoney(expenses)}</b> and haven't recorded any income yet.</>;
  }
  const balance = income - expenses;
  if (balance < 0) {
    return <>You've spent <b>{formatMoney(expenses)}</b>, which is <b>{formatMoney(-balance)}</b> more than came in.</>;
  }
  return <>You've spent <b>{formatMoney(expenses)}</b> of the <b>{formatMoney(income)}</b> that came in, so <b>{formatMoney(balance)}</b> is left.</>;
}

function Summary({ transactions }) {
  const totalIncome = transactions
    .filter(t => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = transactions
    .filter(t => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  return (
    <header className="summary">
      <h1>Finance Tracker</h1>
      <p className="summary-sentence">{sentence(totalIncome, totalExpenses)}</p>
    </header>
  );
}

export default Summary
