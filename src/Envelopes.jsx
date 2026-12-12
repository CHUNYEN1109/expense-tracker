import { capitalize, categoryColors, spendingCategories } from './categories.js'
import { formatMoney } from './format.js'

function Envelopes({ transactions, selected, onSelect }) {
  const spent = Object.fromEntries(spendingCategories.map(c => [c, 0]));
  for (const t of transactions) {
    if (t.type === "expense" && t.category in spent) spent[t.category] += t.amount;
  }
  const totalSpent = Object.values(spent).reduce((a, b) => a + b, 0);

  return (
    <section className="envelopes" aria-labelledby="envelopes-heading">
      <h2 id="envelopes-heading" className="visually-hidden">Spending by category</h2>
      <ul>
        {spendingCategories.map(category => {
          const share = totalSpent > 0 ? spent[category] / totalSpent : 0;
          const percent = Math.round(share * 100);
          const isSelected = selected === category;
          return (
            <li key={category}>
              <button
                type="button"
                className="envelope"
                style={{ "--env": categoryColors[category], "--fill": `${share * 100}%` }}
                aria-pressed={isSelected}
                aria-label={`${capitalize(category)}: ${formatMoney(spent[category])}, ${percent}% of spending. ${isSelected ? "Showing only this category." : "Show only this category."}`}
                onClick={() => onSelect(isSelected ? "all" : category)}
              >
                <span className="envelope-art" aria-hidden="true">
                  <span className="envelope-body">
                    <span className="envelope-fill" />
                  </span>
                  <span className="envelope-flap" />
                </span>
                <span className="envelope-name">{capitalize(category)}</span>
                <span className="envelope-amount">{formatMoney(spent[category])}</span>
                <span className="envelope-share">
                  {spent[category] > 0 ? `${percent}% of spending` : "Nothing yet"}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export default Envelopes
