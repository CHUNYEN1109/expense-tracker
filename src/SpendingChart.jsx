import { Bar, BarChart, CartesianGrid, Tooltip, XAxis, YAxis } from 'recharts';
import { formatMoney } from './format.js';

const INK = "#1C2541";
const SLATE = "#5E6782";
const RULE = "#DDE2EA";
const SPENT = "#C8325A";

const capitalize = (s) => s[0].toUpperCase() + s.slice(1);

function SpendingChart({ transactions }) {
  const totalsByCategory = {};
  for (const t of transactions) {
    if (t.type !== "expense") continue;
    totalsByCategory[t.category] = (totalsByCategory[t.category] || 0) + t.amount;
  }

  const data = Object.entries(totalsByCategory)
    .map(([category, total]) => ({ category: capitalize(category), total }))
    .sort((a, b) => b.total - a.total);

  return (
    <section className="spending-chart" aria-labelledby="chart-heading">
      <div className="section-head">
        <h2 id="chart-heading">Where it went</h2>
      </div>
      {data.length === 0 ? (
        <p className="empty">No expenses yet. Spending by category will show up here.</p>
      ) : (
        <BarChart
          data={data}
          layout="vertical"
          responsive
          style={{ width: '100%', height: data.length * 44 + 36 }}
          margin={{ top: 4, right: 72, bottom: 0, left: 0 }}
        >
          <CartesianGrid horizontal={false} stroke={RULE} />
          <XAxis
            type="number"
            tickFormatter={formatMoney}
            stroke={RULE}
            tick={{ fill: SLATE, fontSize: 12 }}
            tickLine={false}
          />
          <YAxis
            type="category"
            dataKey="category"
            width="auto"
            axisLine={false}
            tickLine={false}
            tick={{ fill: INK, fontSize: 14 }}
          />
          <Tooltip
            formatter={(value) => [formatMoney(value), "Spent"]}
            cursor={{ fill: '#EBEFF4' }}
            contentStyle={{ border: `1px solid ${RULE}`, borderRadius: 8, color: INK }}
          />
          <Bar
            dataKey="total"
            fill={SPENT}
            radius={[0, 3, 3, 0]}
            barSize={20}
            isAnimationActive={false}
            label={{ position: 'right', formatter: formatMoney, fontSize: 13, fill: INK }}
          />
        </BarChart>
      )}
    </section>
  );
}

export default SpendingChart
