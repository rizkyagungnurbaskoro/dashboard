import React from 'react';
import ActionCard from '../components/ActionCard';
import { NBA_ACTIONS, HALODOC_PARALLEL, MYTELKOMSEL_REFERENCE } from '../data/constants';

export default function ActionPage() {
  const critical = NBA_ACTIONS.filter(a => a.flag === 'CRITICAL');
  const high     = NBA_ACTIONS.filter(a => a.flag === 'HIGH');
  const monitor  = NBA_ACTIONS.filter(a => a.flag === 'MONITOR');

  return (
    <div className="page fade-in">
      <div className="page-header">
        <div className="page-title">Next Best Action</div>
        <div className="page-subtitle">Priority findings and recommended actions for the product team</div>
        <div className="data-badge">Based on 234,807 VOB surveys + 10,149 VOC reviews — Jan 2025 to Mar 2026</div>
      </div>

      {/* Layer 1: Context — what this page is and how to read it */}
      <p className="narrative">
        The following actions are derived from the VOC and VOB analysis across all four categories — Product, App, Network, and Competitive. They are prioritised by <strong>severity of the data signal</strong> and <strong>impact on NPS</strong>. Critical items require immediate investigation. High priority items should be addressed this quarter. Monitor items are performing above threshold but have structural risks that could escalate.
      </p>

      {/* Layer 2: Landscape — summary strip showing the shape of the action list */}
      <div className="summary-strip">
        <div className="summary-strip-item">
          <div className="summary-strip-count" style={{ color: 'var(--red)' }}>{critical.length}</div>
          <div className="summary-strip-label">Critical</div>
        </div>
        <div className="summary-strip-item">
          <div className="summary-strip-count" style={{ color: 'var(--amber)' }}>{high.length}</div>
          <div className="summary-strip-label">High</div>
        </div>
        <div className="summary-strip-item">
          <div className="summary-strip-count" style={{ color: 'var(--green)' }}>{monitor.length}</div>
          <div className="summary-strip-label">Monitor</div>
        </div>
        <div style={{ borderLeft: '1px solid var(--border)', paddingLeft: 24, display: 'flex', alignItems: 'center', gap: 10 }}>
          <div className="summary-strip-count" style={{ color: 'var(--text)' }}>{NBA_ACTIONS.length}</div>
          <div className="summary-strip-label">Total Actions</div>
        </div>
      </div>

      {/* Layer 3: Evidence — the action cards */}
      {/* CRITICAL */}
      <div className="section">
        <div className="section-label">CRITICAL — ADDRESS IMMEDIATELY</div>
        <div className="grid-2">
          {critical.map((a, i) => <ActionCard key={i} {...a} />)}
        </div>
      </div>

      {/* HIGH */}
      <div className="section">
        <div className="section-label">HIGH PRIORITY — THIS QUARTER</div>
        <div className="grid-2">
          {high.map((a, i) => <ActionCard key={i} {...a} />)}
        </div>
      </div>

      {/* MONITOR */}
      <div className="section">
        <div className="section-label">MONITOR — ONGOING</div>
        {monitor.map((a, i) => <ActionCard key={i} {...a} />)}
      </div>

      <div className="divider" />

      {/* Layer 4: Strategic context — the bigger picture */}
      {/* Halodoc Reference */}
      <div className="halodoc-box">
        <div className="halodoc-box-title">Strategic Reference — The Halodoc Model</div>
        <div className="halodoc-box-sub">
          Halodoc is the closest verified precedent for making an app the core product rather than a companion tool.
          The parallel is the business model logic: both Mensa Group and Maxis already own the supply chain.
          The app in both cases is the mechanism for removing the intermediary and owning the customer relationship directly.
          Source: Interview with Jonathan Sudharta, Pharmaboardroom 2017 + Australia Awards Indonesia profile 2023.
        </div>
        <table className="comparison-table">
          <thead>
            <tr>
              <th style={{ width: 180 }}>Dimension</th>
              <th>Halodoc</th>
              <th className="hotlink-col">Hotlink (Target State)</th>
            </tr>
          </thead>
          <tbody>
            {HALODOC_PARALLEL.map((row, i) => (
              <tr key={i}>
                <td className="dim-col">{row.dimension}</td>
                <td className="halodoc-col">{row.halodoc}</td>
                <td className="hotlink-col">{row.hotlink}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="divider" />

      {/* MyTelkomsel Reference */}
      <div className="strategy-box">
        <div className="strategy-box-title">Benchmark — MyTelkomsel</div>
        <div className="strategy-box-sub">
          MyTelkomsel is the most directly comparable telco app transformation in Southeast Asia.
          All figures verified from Google Cloud case study and official Telkomsel sources.
        </div>
        <div className="strategy-cols">
          <div>
            <div className="strategy-col-title">THE APP</div>
            <div className="strategy-col-body">
              {MYTELKOMSEL_REFERENCE.mau} MyTelkomsel evolved from a basic account management tool to a platform
              covering health, travel, payment, entertainment, and commerce.
            </div>
          </div>
          <div>
            <div className="strategy-col-title">MYTELKOMSEL BASIC</div>
            <div className="strategy-col-body">
              {MYTELKOMSEL_REFERENCE.basic_app} This shows that Telkomsel addressed the lightweight access problem
              with a dedicated app, not by changing network infrastructure.
            </div>
          </div>
          <div>
            <div className="strategy-col-title">THE LESSON FOR HOTLINK</div>
            <div className="strategy-col-body">
              {MYTELKOMSEL_REFERENCE.lesson} Hotlink already has the foundation — the app is data-free.
              The next step is fixing the inactive account state barrier and building the habit of in-app transactions.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
