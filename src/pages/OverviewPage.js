import React from 'react';
import KPICard from '../components/KPICard';
import Callout from '../components/Callout';
import SentimentBar from '../components/charts/SentimentBar';
import { VOC_OVERVIEW, VOB_CARDS, COMP_GAP } from '../data/constants';

// Signal alignment: where VOC (app store reviews) and VOB (NPS/CES surveys) agree
const SIGNAL_ALIGNMENT = [
  {
    problem: "App Stability — Hotlink",
    severity: "CRITICAL",
    voc_signal: "Rating: 1.77/5 | NSS: -6.4 | Negative: 31.7%",
    voc_note: "833 app store reviews. Most cited keywords: slow, crash, load.",
    vob_signal: "App NPS: 64.0 | Detractor: 10.0% | Worst journey: Change Rate Plan",
    vob_note: "6.5-point NPS gap vs Maxis App (70.5) on same network.",
    conclusion: "Both signals independently flag the Hotlink app experience as broken. VOC users leave 1-star reviews citing crashes; VOB survey respondents become Detractors after using the same journeys. The root cause is app-side, not network-side.",
  },
  {
    problem: "Download Bill — Hotlink & Maxis",
    severity: "CRITICAL",
    voc_signal: "Product Rating: 2.50/5 | Negative: 26.1%",
    voc_note: "161 Hotlink product reviews. Billing and statement feedback is the dominant theme.",
    vob_signal: "Detractor: 31.9% (Hotlink) / 20.9% (Maxis) | CES: 3.75/5 | Effort: 18.8%",
    vob_note: "Highest detractor rate of any journey across both apps. 4,309 Hotlink + 5,484 Maxis responses.",
    conclusion: "VOC reviews confirm billing is a pain point. VOB surveys quantify the damage: 1 in 3 Hotlink customers becomes a Detractor specifically after downloading their bill. Both apps are affected — pointing to a shared backend issue rather than two isolated UX problems.",
  },
  {
    problem: "Network Perception Gap",
    severity: "HIGH",
    voc_signal: "Network NSS: -22.4 | Negative: 49.1%",
    voc_note: "322 reviews explicitly mentioning network/connectivity. Most negative VOC category.",
    vob_signal: "MCMC directives: 10 (lowest in industry). App NPS 64.0 vs Product NPS 59.2.",
    vob_note: "If the network were failing, App and Product NPS would decline together. They don't.",
    conclusion: "VOC blames the network. VOB and MCMC data show the network is objectively strong. The divergence is the finding: app crashes and slow load times create a perception of 'bad signal' that does not correspond to actual network degradation. Fixing app stability will improve network review sentiment.",
  },
  {
    problem: "MyYes Competitive Risk",
    severity: "HIGH",
    voc_signal: "MyYes rating 2.88 vs Hotlink 2.94 (gap: 0.06). MyYes positive: 48.7% vs Hotlink 46.6%.",
    voc_note: "827 MyYes reviews. NSS +25.8 vs Hotlink +26.3 — statistically identical.",
    vob_signal: "Hotlink Product NPS: 59.2 | Hotlink App NPS: 64.0 — both below Maxis benchmarks.",
    vob_note: "Hotlink's weakest scores are in the exact journeys where app improvements would show up fastest.",
    conclusion: "VOC shows MyYes is effectively tied with Hotlink in external perception. VOB shows Hotlink's internal scores have declining headroom — the journeys most accessible to a competitor (billing, plan changes) are the same ones dragging Hotlink's NPS down.",
  },
];

const severityColor = (s) => s === 'CRITICAL' ? 'var(--red)' : 'var(--amber)';
const severityBg    = (s) => s === 'CRITICAL' ? 'var(--red-dim)' : 'var(--amber-dim)';
const severityBorder= (s) => s === 'CRITICAL' ? 'var(--red-border)' : 'var(--amber-border)';

const riskPill = (risk) => {
  const map = { Low: 'risk-low', Medium: 'risk-medium', High: 'risk-high' };
  return <span className={`risk-pill ${map[risk]}`}>{risk}</span>;
};

const npsCardBorder = (nps) => {
  if (nps > 65) return { border: '1px solid rgba(0,168,80,0.35)' };
  if (nps >= 55) return { border: '1px solid rgba(212,146,10,0.35)' };
  return { border: '1px solid rgba(232,64,64,0.35)' };
};

const npsColor = (nps) => nps > 65 ? 'var(--green)' : nps >= 55 ? 'var(--amber)' : 'var(--red)';

export default function OverviewPage() {
  return (
    <div className="page fade-in">
      <div className="page-header">
        <div className="page-title">Hotlink App Intelligence</div>
        <div className="page-subtitle">Voice of Customer + Voice of Business — Jan 2025 to Mar 2026</div>
        <div className="data-badge">234,807 VOB responses &nbsp;|&nbsp; 10,149 VOC reviews</div>
      </div>

      {/* KPI Cards */}
      <div className="section">
        <div className="section-label">Summary — Hotlink</div>
        <div className="grid-4">
          <KPICard value="2.94" label="App Store Rating" sub="out of 5.0 — 3,228 reviews" color="amber" />
          <KPICard value="+26.3" label="Net Sentiment Score" sub="Positive minus Negative %" color="green" />
          <KPICard value="46.6%" label="Positive Reviews" sub="1 in 2 reviews is positive" color="green" />
          <KPICard value="62.8" label="VOB Overall NPS" sub="Hotlink — all journeys combined" color="amber" />
        </div>
      </div>

      {/* Competitive Gap */}
      <div className="section">
        <div className="section-label">Competitive Landscape</div>
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Competitor</th>
                <th>Their Rating</th>
                <th>Maxis Rating</th>
                <th>Gap</th>
                <th>NSS (Them)</th>
                <th>NSS (Maxis)</th>
                <th>Risk</th>
                <th>Note</th>
              </tr>
            </thead>
            <tbody>
              {COMP_GAP.map(r => (
                <tr key={r.competitor} style={r.risk === 'High' ? { background: 'rgba(232,64,64,0.03)' } : {}}>
                  <td style={{ fontWeight: 600 }}>{r.competitor}</td>
                  <td className="mono" style={{ color: r.comp < 2 ? 'var(--red)' : r.comp < 2.5 ? 'var(--amber)' : 'var(--green)' }}>{r.comp.toFixed(2)}</td>
                  <td className="mono" style={{ color: 'var(--green)' }}>{r.maxis.toFixed(2)}</td>
                  <td className="mono" style={{ color: r.gap < 0.2 ? 'var(--amber)' : 'var(--green)' }}>+{r.gap.toFixed(2)}</td>
                  <td className="mono" style={{ color: r.comp_nss < 0 ? 'var(--red)' : 'var(--green)' }}>{r.comp_nss > 0 ? '+' : ''}{r.comp_nss.toFixed(1)}</td>
                  <td className="mono" style={{ color: 'var(--green)' }}>+{r.maxis_nss.toFixed(1)}</td>
                  <td>{riskPill(r.risk)}</td>
                  <td style={{ color: 'var(--text-muted)', fontSize: 12 }}>{r.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <Callout
          type="red"
          title="STRATEGIC THREAT — MYYES"
          body="The rating gap between Maxis and MyYes is 0.06 — statistically negligible. MyYes has a higher positive review rate (48.7% vs 46.6%) and near-identical NSS. One meaningful app update from MyYes closes this gap."
        />
      </div>

      {/* VOC × VOB Signal Alignment */}
      <div className="section">
        <div className="section-label">VOC × VOB Signal Alignment — Where Both Sources Agree</div>
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          {/* Column headers */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '200px 1fr 1fr 1fr',
            gap: 0,
            borderBottom: '1px solid var(--border)',
            padding: '10px 16px',
          }}>
            {['Problem', 'VOC Signal (App Store Reviews)', 'VOB Signal (NPS / CES Surveys)', 'Aligned Conclusion'].map((h, i) => (
              <div key={i} style={{
                fontSize: 11,
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '0.07em',
                color: i === 2 ? 'var(--green)' : i === 1 ? 'var(--amber)' : 'var(--text-muted)',
                paddingRight: 16,
              }}>{h}</div>
            ))}
          </div>

          {SIGNAL_ALIGNMENT.map((row, i) => (
            <div key={i} style={{
              display: 'grid',
              gridTemplateColumns: '200px 1fr 1fr 1fr',
              gap: 0,
              padding: '16px',
              borderBottom: i < SIGNAL_ALIGNMENT.length - 1 ? '1px solid rgba(255,255,255,0.03)' : 'none',
              transition: 'background 0.15s',
            }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(0,168,80,0.02)'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              {/* Problem + severity */}
              <div style={{ paddingRight: 16 }}>
                <div style={{
                  display: 'inline-block',
                  fontSize: 10,
                  fontWeight: 700,
                  letterSpacing: '0.07em',
                  textTransform: 'uppercase',
                  padding: '2px 8px',
                  borderRadius: 3,
                  background: severityBg(row.severity),
                  border: `1px solid ${severityBorder(row.severity)}`,
                  color: severityColor(row.severity),
                  fontFamily: 'JetBrains Mono',
                  marginBottom: 8,
                }}>{row.severity}</div>
                <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)', lineHeight: 1.4 }}>{row.problem}</div>
              </div>

              {/* VOC */}
              <div style={{ paddingRight: 16 }}>
                <div style={{
                  fontFamily: 'JetBrains Mono',
                  fontSize: 11,
                  color: 'var(--amber)',
                  marginBottom: 6,
                  lineHeight: 1.5,
                }}>{row.voc_signal}</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', lineHeight: 1.5 }}>{row.voc_note}</div>
              </div>

              {/* VOB */}
              <div style={{ paddingRight: 16 }}>
                <div style={{
                  fontFamily: 'JetBrains Mono',
                  fontSize: 11,
                  color: 'var(--green)',
                  marginBottom: 6,
                  lineHeight: 1.5,
                }}>{row.vob_signal}</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', lineHeight: 1.5 }}>{row.vob_note}</div>
              </div>

              {/* Conclusion */}
              <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.65 }}>
                {row.conclusion}
              </div>
            </div>
          ))}
        </div>
        <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 8, fontStyle: 'italic' }}>
          VOC source: 10,149 app store reviews — Jan 2025 to Mar 2026. VOB source: 234,807 NPS/CES survey responses — Jan 2025 to Mar 2026.
        </div>
      </div>

      {/* Charts row */}
      <div className="section grid-2">
        <SentimentBar
          data={VOC_OVERVIEW}
          title="Review Sentiment by App"
          sub="Positive / Neutral / Negative breakdown — app store reviews"
        />

        {/* VOB NPS Cards */}
        <div>
          <div className="section-label">VOB NPS by Source and Category</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            {VOB_CARDS.map((c, i) => (
              <div key={i} className="card" style={{ ...npsCardBorder(c.nps), padding: 16 }}>
                <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 8 }}>{c.source} — {c.category}</div>
                <div style={{ fontFamily: 'JetBrains Mono', fontSize: 36, fontWeight: 600, color: npsColor(c.nps), lineHeight: 1, marginBottom: 6 }}>{c.nps.toFixed(1)}</div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>Detractor: <span style={{ color: 'var(--red)', fontFamily: 'JetBrains Mono' }}>{c.detractor}%</span></div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 6, background: 'var(--red-dim)', border: '1px solid var(--red-border)', borderRadius: 4, padding: '3px 8px', display: 'inline-block' }}>{c.worst}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
