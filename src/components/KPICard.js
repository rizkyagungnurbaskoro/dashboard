import React from 'react';

export default function KPICard({ value, label, sub, color = 'default' }) {
  const colorMap = {
    green: 'var(--green)',
    red:   'var(--red)',
    amber: 'var(--amber)',
    white: 'var(--text)',
    default: 'var(--text)',
  };

  return (
    <div className="card">
      <div className="kpi-value" style={{ color: colorMap[color] || colorMap.default }}>
        {value}
      </div>
      <div className="kpi-label">{label}</div>
      {sub && <div className="kpi-sub">{sub}</div>}
    </div>
  );
}
