import { Bar, BarChart, CartesianGrid, Tooltip, XAxis, YAxis } from 'recharts';

const formatMoney = (value) => `$${value.toLocaleString()}`;

function SpendingChart({ transactions }) {
  const totalsByCategory = {};
  for (const t of transactions) {
    if (t.type !== "expense") continue;
    totalsByCategory[t.category] = (totalsByCategory[t.category] || 0) + t.amount;
  }

  const data = Object.entries(totalsByCategory)
    .map(([category, total]) => ({ category, total }))
    .sort((a, b) => b.total - a.total);

  return (
    <div className="spending-chart">
      <h2>Spending by Category</h2>
      {data.length === 0 ? (
        <p className="empty-chart">No expenses yet.</p>
      ) : (
        <BarChart
          data={data}
          layout="vertical"
          responsive
          style={{ width: '100%', height: data.length * 40 + 40 }}
          margin={{ top: 0, right: 56, bottom: 0, left: 0 }}
        >
          <CartesianGrid horizontal={false} stroke="#eee" />
          <XAxis type="number" tickFormatter={formatMoney} stroke="#888" fontSize={12} />
          <YAxis type="category" dataKey="category" width="auto" stroke="#888" fontSize={13} />
          <Tooltip formatter={(value) => [formatMoney(value), "Spent"]} cursor={{ fill: '#f5f5f5' }} />
          <Bar
            dataKey="total"
            fill="#e05555"
            radius={[0, 4, 4, 0]}
            barSize={22}
            label={{ position: 'right', formatter: formatMoney, fontSize: 12, fill: '#555' }}
          />
        </BarChart>
      )}
    </div>
  );
}

export default SpendingChart
