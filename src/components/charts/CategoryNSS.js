import React from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, Cell, ReferenceLine, ResponsiveContainer,
} from 'recharts';
import { chartConfig } from '../../data/constants';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  const d = payload[0]?.payload;
  const v = d?.nss;
  return (
    <div style={{ background: chartConfig.tooltipBg, border: `1px solid ${chartConfig.tooltipBorder}`, borderRadius: 6, padding: '10px 14px', fontSize: 12 }}>
      <div style={{ fontWeight: 600, color: 'var(--text)', marginBottom: 6 }}>{label}</div>
      <div style={{ color: 'var(--text-secondary)' }}>NSS: <span style={{ fontFamily: 'JetBrains Mono', color: v >= 0 ? chartConfig.green : chartConfig.red }}>{v > 0 ? '+' : ''}{v?.toFixed(1)}</span></div>
      <div style={{ color: 'var(--text-secondary)' }}>Reviews: <span style={{ fontFamily: 'JetBrains Mono' }}>{d?.reviews?.toLocaleString()}</span></div>
      <div style={{ color: 'var(--text-secondary)' }}>Rating: <span style={{ fontFamily: 'JetBrains Mono' }}>{d?.rating?.toFixed(2)} / 5</span></div>
    </div>
  );
};

export default function CategoryNSS({ data, title, sub }) {
  const tickStyle = { fill: chartConfig.textColor, fontSize: chartConfig.fontSize, fontFamily: chartConfig.fontFamily };
  return (
    <div className="card">
      <div className="chart-title">{title}</div>
      {sub && <div className="chart-sub">{sub}</div>}
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={data} margin={{ top: 8, right: 16, bottom: 4, left: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke={chartConfig.gridColor} vertical={false} />
          <XAxis dataKey="category" tick={tickStyle} axisLine={{ stroke: chartConfig.axisColor }} tickLine={false} />
          <YAxis
            tick={tickStyle}
            axisLine={{ stroke: chartConfig.axisColor }}
            tickLine={false}
            domain={[-35, 60]}
            tickFormatter={v => `${v > 0 ? '+' : ''}${v}`}
            width={40}
          />
          <Tooltip content={<CustomTooltip />} />
          <ReferenceLine y={0} stroke="rgba(255,255,255,0.06)" strokeWidth={1} />
          <Bar dataKey="nss" radius={[3, 3, 0, 0]}>
            {data.map((e, i) => (
              <Cell key={i} fill={e.nss >= 0 ? chartConfig.green : chartConfig.red} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
      <div className="source-note">Source: 3,228 Hotlink app store reviews — Jan 2025 to Mar 2026</div>
    </div>
  );
}
