import { useState } from 'react'
import { formatDate, formatMoney } from './format.js'

const TYPE_FILTERS = [
  { value: "all", label: "All" },
  { value: "income", label: "Income" },
  { value: "expense", label: "Expenses" },
];

function TransactionList({ transactions, categories, onDelete }) {
  const [filterType, setFilterType] = useState("all");
  const [filterCategory, setFilterCategory] = useState("all");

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

  return (
    <section className="transactions" aria-labelledby="transactions-heading">
      <div className="section-head">
        <h2 id="transactions-heading">Transactions</h2>
        <div className="filters">
          <div className="segmented" role="group" aria-label="Filter by type">
            {TYPE_FILTERS.map(f => (
              <button
                key={f.value}
                type="button"
                aria-pressed={filterType === f.value}
                onClick={() => setFilterType(f.value)}
              >
                {f.label}
              </button>
            ))}
          </div>
          <select
            aria-label="Filter by category"
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
          >
            <option value="all">All categories</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat[0].toUpperCase() + cat.slice(1)}</option>
            ))}
          </select>
        </div>
      </div>

      {sorted.length === 0 ? (
        <p className="empty">
          {transactions.length === 0
            ? "No transactions yet. Add one above to get started."
            : "No transactions match these filters."}
        </p>
      ) : (
        <table>
          <thead>
            <tr>
              <th scope="col" className="col-date">Date</th>
              <th scope="col">Description</th>
              <th scope="col" className="col-category">Category</th>
              <th scope="col" className="col-amount">Amount</th>
              <th scope="col"><span className="visually-hidden">Actions</span></th>
            </tr>
          </thead>
          <tbody>
            {sorted.map(t => (
              <tr key={t.id}>
                <td className="col-date">{formatDate(t.date)}</td>
                <td className="col-description">{t.description}</td>
                <td className="col-category">{t.category}</td>
                <td className={`col-amount ${t.type === "income" ? "is-income" : "is-expense"}`}>
                  {t.type === "income" ? "+" : "−"}{formatMoney(t.amount)}
                </td>
                <td className="col-actions">
                  <button
                    className="delete-btn"
                    onClick={() => onDelete(t.id)}
                    aria-label={`Delete ${t.description}`}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}

export default TransactionList
