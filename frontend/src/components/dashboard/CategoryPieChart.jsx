import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { formatCurrency, CATEGORY_COLORS } from '../../utils/formatters';

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white shadow-lg border border-gray-100 rounded-lg px-3 py-2 text-sm">
      <p className="font-medium text-gray-800">{payload[0].name}</p>
      <p className="text-gray-600">{formatCurrency(payload[0].value)}</p>
    </div>
  );
};

export default function CategoryPieChart({ data }) {
  if (!data || data.length === 0) {
    return (
      <div className="card h-72 flex items-center justify-center">
        <p className="text-gray-400 text-sm">No expense data yet</p>
      </div>
    );
  }

  // Group small categories into "Other"
  const total = data.reduce((s, d) => s + d.total, 0);
  const threshold = total * 0.03;
  const main = [];
  let other = 0;
  data.forEach((d) => {
    if (d.total >= threshold) main.push({ name: d._id, value: d.total });
    else other += d.total;
  });
  if (other > 0) main.push({ name: 'Other', value: other });

  return (
    <div className="card">
      <h3 className="text-base font-semibold text-gray-800 mb-4">Expenses by Category</h3>
      <div style={{ height: 260 }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={main}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={90}
              paddingAngle={3}
              dataKey="value"
            >
              {main.map((entry) => (
                <Cell
                  key={entry.name}
                  fill={CATEGORY_COLORS[entry.name] || '#94a3b8'}
                />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend
              iconType="circle"
              iconSize={8}
              formatter={(value) => (
                <span className="text-xs text-gray-600">{value}</span>
              )}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
