import { useState } from 'react'
import { capitalize, spendingCategories, incomeCategories } from './categories.js'

const categoriesFor = (type) => (type === "income" ? incomeCategories : spendingCategories);

// Today as "YYYY-MM-DD" in the user's own time zone. toISOString() would
// give the UTC date, which is already tomorrow on a US evening.
const localToday = () => {
  const d = new Date();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${month}-${day}`;
};

function TransactionForm({ onAdd }) {
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("expense");
  const [category, setCategory] = useState("food");

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = description.trim();
    const value = Number(amount);
    if (!trimmed || !(value > 0)) return;

    onAdd({
      id: Date.now(),
      description: trimmed,
      amount: value,
      type,
      category,
      date: localToday(),
    });

    setDescription("");
    setAmount("");
    setType("expense");
    setCategory("food");
  };

  const handleType = (next) => {
    setType(next);
    // Keep the category valid for the new type: income defaults to salary,
    // expenses to food; "other" is valid for both, so it stays.
    if (!categoriesFor(next).includes(category)) {
      setCategory(next === "income" ? "salary" : "food");
    }
  };

  return (
    <section className="add-transaction" aria-labelledby="add-heading">
      <h2 id="add-heading">Add a transaction</h2>
      <form onSubmit={handleSubmit}>
        <fieldset className="type-toggle">
          <legend className="visually-hidden">Type</legend>
          {["expense", "income"].map(option => (
            <label key={option}>
              <input
                type="radio"
                name="type"
                value={option}
                checked={type === option}
                onChange={() => handleType(option)}
              />
              <span>{capitalize(option)}</span>
            </label>
          ))}
        </fieldset>

        <label className="field">
          <span>Description</span>
          <input
            type="text"
            placeholder="Groceries, rent, paycheck"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
        </label>

        <div className="field-row">
          <label className="field">
            <span>Amount</span>
            <input
              type="number"
              inputMode="decimal"
              min="0.01"
              step="0.01"
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
            />
          </label>

          <label className="field">
            <span>Category</span>
            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              {categoriesFor(type).map(cat => (
                <option key={cat} value={cat}>{capitalize(cat)}</option>
              ))}
            </select>
          </label>
        </div>

        <button type="submit" className="add-btn">Add {type}</button>
      </form>
    </section>
  );
}

export default TransactionForm
