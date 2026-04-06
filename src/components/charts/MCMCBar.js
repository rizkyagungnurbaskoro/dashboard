import React from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, Cell, ReferenceLine, ResponsiveContainer,
} from 'recharts';
import { chartConfig } from '../../data/constants';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  const d = payload[0]?.payload;
  return (
    <div style={{ background: chartConfig.tooltipBg, border: `1px solid ${chartConfig.tooltipBorder}`, borderRadius: 6, padding: '10px 14px', fontSize: 12 }}>
      <div style={{ fontWeight: 600, color: 'var(--text)', marginBottom: 6 }}>{label}</div>
      <div style={{ color: 'var(--text-secondary)' }}>Directives: <span style={{ fontFamily: 'JetBrains Mono', color: d?.operator === 'Maxis' ? chartConfig.green : chartConfig.red }}>{d?.directives}</span></div>
      {d?.operator === 'Maxis' && <div style={{ color: chartConfig.green, marginTop: 4, fontSize: 11 }}>Lowest in industry</div>}
    </div>
  );
};

export default function MCMCBar({ data, title, sub }) {
  const tickStyle = { fill: chartConfig.textColor, fontSize: chartConfig.fontSize, fontFamily: chartConfig.fontFamily };
  return (
    <div className="card">
      <div className="chart-title">{title}</div>
      {sub && <div className="chart-sub">{sub}</div>}
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={data} layout="vertical" margin={{ top: 4, right: 48, bottom: 4, left: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke={chartConfig.gridColor} horizontal={false} />
          <XAxis
            type="number"
            tick={tickStyle}
            axisLine={{ stroke: chartConfig.axisColor }}
            tickLine={false}
          />
          <YAxis
            type="category"
            dataKey="operator"
            tick={tickStyle}
            axisLine={false}
            tickLine={false}
            width={90}
          />
          <Tooltip content={<CustomTooltip />} />
          <ReferenceLine
            x={10}
            stroke={chartConfig.green}
            strokeDasharray="3 3"
            label={{ value: '10', fill: chartConfig.green, fontSize: 10, fontFamily: chartConfig.fontFamily }}
          />
          <Bar dataKey="directives" radius={[0, 3, 3, 0]}
            label={{ position: 'right', fill: chartConfig.textColor, fontSize: 10, fontFamily: chartConfig.fontFamily }}>
            {data.map((e, i) => (
              <Cell key={i} fill={e.operator === 'Maxis' ? chartConfig.green : chartConfig.red} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
      <div className="source-note">Source: Parliamentary reply, Deputy Communications Minister, 25 August 2025</div>
    </div>
  );
}
