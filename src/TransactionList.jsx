import { useState } from 'react'
import { capitalize, categoryColors } from './categories.js'
import { formatDate, formatMoney } from './format.js'

function TransactionList({ transactions, categories, filterCategory, onFilterCategory, onDelete }) {
  const [filterType, setFilterType] = useState("all");

  let filteredTransactions = transactions;
  if (filterType !== "all") {
    filteredTransactions = filteredTransactions.filter(t => t.type === filterType);
  }
  if (filterCategory !== "all") {
    filteredTransactions = filteredTransactions.filter(t => t.category === filterCategory);
  }
  const sorted = [...filteredTransactions].sort(
    (a, b) => b.date.localeCompare(a.date) || b.id - a.id
  );
  const isFiltered = filterType !== "all" || filterCategory !== "all";

  const clearFilters = () => {
    setFilterType("all");
    onFilterCategory("all");
  };

  return (
    <section className="transactions" aria-labelledby="transactions-heading">
      <div className="transactions-head">
        <h2 id="transactions-heading">Transactions</h2>
        <div className="filters">
          <select
            aria-label="Filter by type"
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
          >
            <option value="all">Income and expenses</option>
            <option value="income">Income only</option>
            <option value="expense">Expenses only</option>
          </select>
          <select
            aria-label="Filter by category"
            value={filterCategory}
            onChange={(e) => onFilterCategory(e.target.value)}
          >
            <option value="all">All categories</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{capitalize(cat)}</option>
            ))}
          </select>
        </div>
      </div>

      {sorted.length === 0 ? (
        <div className="empty">
          {transactions.length === 0 ? (
            <p>No transactions yet. Add your first one to start filling your envelopes.</p>
          ) : (
            <>
              <p>Nothing matches these filters.</p>
              <button type="button" className="link-btn" onClick={clearFilters}>Show all transactions</button>
            </>
          )}
        </div>
      ) : (
        <ul className="rows">
          {sorted.map(t => (
            <li key={t.id} className="row">
              <span className="row-dot" style={{ background: categoryColors[t.category] }} aria-hidden="true" />
              <span className="row-main">
                <span className="row-description">{t.description}</span>
                <span className="row-meta">
                  <span>{capitalize(t.category)}</span>
                  <span>{formatDate(t.date)}</span>
                </span>
              </span>
              <span className={`row-amount ${t.type === "income" ? "is-income" : "is-expense"}`}>
                {t.type === "income" ? "+" : "−"}{formatMoney(t.amount)}
              </span>
              <button
                type="button"
                className="delete-btn"
                onClick={() => onDelete(t.id)}
                aria-label={`Delete ${t.description}`}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
      {isFiltered && sorted.length > 0 && (
        <button type="button" className="link-btn" onClick={clearFilters}>Show all transactions</button>
      )}
    </section>
  );
}

export default TransactionList
