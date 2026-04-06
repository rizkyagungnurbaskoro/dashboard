import React from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, Cell, ReferenceLine, ResponsiveContainer,
} from 'recharts';
import { chartConfig } from '../../data/constants';

const getColor = (v) => v > 20 ? chartConfig.red : v > 10 ? chartConfig.amber : chartConfig.green;

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  const d = payload[0]?.payload;
  return (
    <div style={{ background: chartConfig.tooltipBg, border: `1px solid ${chartConfig.tooltipBorder}`, borderRadius: 6, padding: '10px 14px', fontSize: 12 }}>
      <div style={{ fontWeight: 600, color: 'var(--text)', marginBottom: 6 }}>{label}</div>
      <div style={{ color: 'var(--text-secondary)' }}>Detractor: <span style={{ color: getColor(d?.detractor), fontFamily: 'JetBrains Mono' }}>{d?.detractor?.toFixed(1)}%</span></div>
      <div style={{ color: 'var(--text-secondary)' }}>NPS: <span style={{ fontFamily: 'JetBrains Mono', color: 'var(--text)' }}>{d?.nps?.toFixed(1)}</span></div>
      <div style={{ color: 'var(--text-secondary)' }}>Priority: <span style={{ color: 'var(--text)' }}>{d?.action}</span></div>
    </div>
  );
};

export default function DetractorBar({ data, title, sub, threshold = 10, max = 40 }) {
  const formatted = data.map(d => ({
    ...d,
    name: `${d.activity} (${d.source})`,
  }));

  return (
    <div className="card">
      <div className="chart-title">{title}</div>
      {sub && <div className="chart-sub">{sub}</div>}
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={formatted} layout="vertical" margin={{ top: 4, right: 48, bottom: 4, left: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke={chartConfig.gridColor} horizontal={false} />
          <XAxis
            type="number"
            tick={{ fill: chartConfig.textColor, fontSize: chartConfig.fontSize, fontFamily: chartConfig.fontFamily }}
            axisLine={{ stroke: chartConfig.axisColor }}
            tickLine={false}
            domain={[0, max]}
            tickFormatter={v => `${v}%`}
          />
          <YAxis
            type="category"
            dataKey="name"
            tick={{ fill: chartConfig.textColor, fontSize: 10, fontFamily: chartConfig.fontFamily }}
            axisLine={false}
            tickLine={false}
            width={180}
          />
          <Tooltip content={<CustomTooltip />} />
          <ReferenceLine
            x={threshold}
            stroke={chartConfig.amber}
            strokeDasharray="3 3"
            label={{ value: `${threshold}%`, fill: chartConfig.amber, fontSize: 10, fontFamily: chartConfig.fontFamily }}
          />
          <Bar dataKey="detractor" radius={[0, 3, 3, 0]}>
            {formatted.map((e, i) => <Cell key={i} fill={getColor(e.detractor)} />)}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
      <div className="source-note">Source: VOB NPS/CES surveys</div>
    </div>
  );
}
