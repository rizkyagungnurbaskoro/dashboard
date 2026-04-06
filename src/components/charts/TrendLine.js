import React from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ReferenceLine, ReferenceArea,
  ResponsiveContainer,
} from 'recharts';
import { chartConfig } from '../../data/constants';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: chartConfig.tooltipBg, border: `1px solid ${chartConfig.tooltipBorder}`, borderRadius: 6, padding: '10px 14px', fontSize: 12, minWidth: 180 }}>
      <div style={{ fontWeight: 600, color: 'var(--text)', marginBottom: 8, fontFamily: 'JetBrains Mono' }}>{label}</div>
      {payload.map(p => (
        <div key={p.dataKey} style={{ display: 'flex', justifyContent: 'space-between', gap: 16, marginBottom: 4 }}>
          <span style={{ color: p.color }}>{p.name}</span>
          <span style={{ fontFamily: 'JetBrains Mono', color: 'var(--text)' }}>{p.value?.toFixed(1)}</span>
        </div>
      ))}
    </div>
  );
};

export default function TrendLine({ data, title, sub }) {
  const tickStyle = { fill: chartConfig.textColor, fontSize: chartConfig.fontSize, fontFamily: chartConfig.fontFamily };
  return (
    <div className="card">
      <div className="chart-title">{title}</div>
      {sub && <div className="chart-sub">{sub}</div>}
      <ResponsiveContainer width="100%" height={280}>
        <LineChart data={data} margin={{ top: 8, right: 40, bottom: 4, left: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke={chartConfig.gridColor} />
          <XAxis
            dataKey="month"
            tick={{ ...tickStyle, fontSize: 10 }}
            axisLine={{ stroke: chartConfig.axisColor }}
            tickLine={false}
            interval={1}
          />
          <YAxis
            tick={tickStyle}
            axisLine={{ stroke: chartConfig.axisColor }}
            tickLine={false}
            domain={[50, 80]}
            width={32}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend wrapperStyle={{ fontSize: 11, color: chartConfig.textColor, paddingTop: 8 }} />

          <ReferenceArea
            x1="Oct 25" x2="Jan 26"
            fill="rgba(232,64,64,0.04)"
            label={{ value: 'Dip Period', fill: chartConfig.red, fontSize: 9, fontFamily: chartConfig.fontFamily }}
          />
          <ReferenceLine
            y={65}
            stroke="rgba(255,255,255,0.06)"
            strokeDasharray="4 3"
            label={{ value: '65', fill: chartConfig.textColor, fontSize: 10, fontFamily: chartConfig.fontFamily, position: 'right' }}
          />

          <Line type="monotone" dataKey="ha" name="Hotlink App"     stroke={chartConfig.greenLight} strokeWidth={1.5} dot={{ r: 2.5, fill: chartConfig.greenLight }} activeDot={{ r: 4 }} />
          <Line type="monotone" dataKey="ma" name="Maxis App"       stroke={chartConfig.green}      strokeWidth={2}   dot={{ r: 2.5, fill: chartConfig.green }}      activeDot={{ r: 4 }} />
          <Line type="monotone" dataKey="hp" name="Hotlink Product" stroke={chartConfig.amber}      strokeWidth={1.5} strokeDasharray="5 4" dot={{ r: 2, fill: chartConfig.amber }} activeDot={{ r: 4 }} />
          <Line type="monotone" dataKey="mp" name="Maxis Product"   stroke={chartConfig.amberDark}  strokeWidth={1.5} strokeDasharray="5 4" dot={{ r: 2, fill: chartConfig.amberDark }} activeDot={{ r: 4 }} />
        </LineChart>
      </ResponsiveContainer>
      <div className="source-note">Source: VOB NPS/CES surveys — 234,807 responses</div>
    </div>
  );
}
