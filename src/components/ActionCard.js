import React from 'react';

export default function ActionCard({ flag, app, category, metric, action, owner, source }) {
  const cls = flag.toLowerCase();
  return (
    <div className={`action-card ${cls}`}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10, marginBottom: 4 }}>
        <div>
          <div style={{ fontWeight: 700, fontSize: 13, color: 'var(--text)' }}>{app}</div>
          <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 2 }}>{category}</div>
        </div>
        <span className={`badge ${cls}`}>{flag}</span>
      </div>
      <div className="metric-mono">{metric}</div>
      <div className="action-text">{action}</div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginTop: 12 }}>
        <span className="owner-tag">{owner}</span>
        {source && <div className="action-source">{source}</div>}
      </div>
    </div>
  );
}
