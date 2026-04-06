import React from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer,
} from 'recharts';
import { chartConfig } from '../../data/constants';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  const d = payload[0]?.payload;
  return (
    <div style={{ background: chartConfig.tooltipBg, border: `1px solid ${chartConfig.tooltipBorder}`, borderRadius: 6, padding: '10px 14px', fontSize: 12 }}>
      <div style={{ fontWeight: 600, color: 'var(--text)', marginBottom: 6 }}>{label}</div>
      <div style={{ color: chartConfig.green     }}>Positive:  <span style={{ fontFamily: 'JetBrains Mono' }}>{d?.pos?.toFixed(1)}%</span></div>
      <div style={{ color: chartConfig.textColor }}>Neutral:   <span style={{ fontFamily: 'JetBrains Mono' }}>{d?.neutral?.toFixed(1)}%</span></div>
      <div style={{ color: chartConfig.red       }}>Negative:  <span style={{ fontFamily: 'JetBrains Mono' }}>{d?.neg?.toFixed(1)}%</span></div>
      <div style={{ color: chartConfig.textColor, marginTop: 4 }}>Reviews: <span style={{ fontFamily: 'JetBrains Mono' }}>{d?.reviews?.toLocaleString()}</span></div>
    </div>
  );
};

export default function SentimentBar({ data, title, sub }) {
  const tickStyle = { fill: chartConfig.textColor, fontSize: chartConfig.fontSize, fontFamily: chartConfig.fontFamily };
  return (
    <div className="card">
      <div className="chart-title">{title}</div>
      {sub && <div className="chart-sub">{sub}</div>}
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={data} margin={{ top: 8, right: 16, bottom: 4, left: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke={chartConfig.gridColor} vertical={false} />
          <XAxis dataKey="app" tick={tickStyle} axisLine={{ stroke: chartConfig.axisColor }} tickLine={false} />
          <YAxis tick={tickStyle} axisLine={{ stroke: chartConfig.axisColor }} tickLine={false}
            domain={[0, 100]} tickFormatter={v => `${v}%`} width={36} />
          <Tooltip content={<CustomTooltip />} />
          <Legend wrapperStyle={{ fontSize: 11, color: chartConfig.textColor }} />
          <Bar dataKey="pos"     name="Positive" stackId="a" fill={chartConfig.green}                     />
          <Bar dataKey="neutral" name="Neutral"  stackId="a" fill="rgba(255,255,255,0.12)"                />
          <Bar dataKey="neg"     name="Negative" stackId="a" fill={chartConfig.red}   radius={[3,3,0,0]} />
        </BarChart>
      </ResponsiveContainer>
      <div className="source-note">Source: 10,149 app store reviews — Jan 2025 to Mar 2026</div>
    </div>
  );
}
