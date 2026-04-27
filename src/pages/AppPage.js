import React from 'react';
import KPICard from '../components/KPICard';
import Callout from '../components/Callout';
import QuoteCard from '../components/QuoteCard';
import DetractorBar from '../components/charts/DetractorBar';
import EffortBar from '../components/charts/EffortBar';
import TrendLine from '../components/charts/TrendLine';
import { VOB_DETRACTOR, VOB_EFFORT, VOB_TREND, APP_ACCESS_FINDING } from '../data/constants';
import quotesData from '../data/quotes.json';

export default function AppPage() {
  const detractorData = VOB_DETRACTOR.filter(r => r.category === 'App');
  const effortData    = VOB_EFFORT.filter(r => r.category === 'App');
  const quotes        = quotesData.App;

  const accessBody = `${APP_ACCESS_FINDING.verified_fact} ${APP_ACCESS_FINDING.real_barrier_1} ${APP_ACCESS_FINDING.implication}`;

  return (
    <div className="page fade-in">
      <div className="page-header">
        <div className="page-title">App Experience</div>
        <div className="page-subtitle">Reload, rate plan changes, bill payment and account self-service</div>
        <div className="data-badge">VOB: 234,807 survey responses &nbsp;·&nbsp; VOC: 833 app reviews</div>
      </div>

      {/* ── LAYER 1: THE BIG PICTURE ── */}
      {/* Why does the app matter at a business level before any data */}
      <p className="narrative">
        App journeys are the <strong>self-serve core</strong> — reload, rate plan changes, bill payment, account
        management. These are the transactions that determine whether a customer uses the app or walks to a dealer.
        <strong> Every failed self-serve attempt is either a call centre cost or a lost customer.</strong> The
        data below covers 234,807 internal survey responses across 15 months. The NPS (Net Promoter Score) trend
        comes first — it shows the <em>direction of travel</em> before we look at individual task performance.
        NPS ranges from –100 to +100; above 50 is considered strong for a consumer app.
      </p>

      {/* ── LAYER 2: 15-MONTH TREND — THE TRAJECTORY ── */}
      {/* Establish direction of travel before quoting point-in-time numbers */}
      <div className="section">
        <div className="section-label">15-Month Loyalty Score Trend — Jan 2025 to Mar 2026</div>
        <TrendLine
          data={VOB_TREND}
          title="Customer Loyalty Score (NPS) — Hotlink App vs Maxis App, 15 months"
          sub="Higher = more loyal customers. Based on 234,807 internal survey responses. Hotlink App and Maxis App run on the same network — any gap between them reflects app experience, not connectivity."
        />
      </div>

      {/* ── LAYER 3: HEALTH SCORECARD ── */}
      {/* Summary numbers after the reader understands the trend */}
      <div className="section">
        <div className="section-label">App Health — Current State</div>
        <div className="grid-3">
          <KPICard
            value="64.0"
            label="Hotlink App Loyalty Score (NPS)"
            sub="vs Maxis App score of 70.5 — a 6.5-point gap despite running on the same network infrastructure."
            color="amber"
          />
          <KPICard
            value="72.5"
            label="Top-Up / Reload — Loyalty Score"
            sub="The best-performing task in the app. 29,668 survey responses."
            color="green"
          />
          <KPICard
            value="12.6%"
            label="Rate Plan Change — Critic Rate"
            sub="1 in 8 customers who changes their plan becomes a critic. Worst-performing task in the app."
            color="amber"
          />
        </div>
      </div>

      {/* ── LAYER 4: THE GAP ── */}
      {/* Surface the Hotlink vs Maxis gap before journey-level detail */}
      <Callout
        type="amber"
        title="THE KEY FINDING — SAME NETWORK, DIFFERENT CUSTOMER EXPERIENCE"
        body="Hotlink and Maxis run on the same physical network — but Hotlink's app loyalty score is 64.0 while Maxis's is 70.5. That 6.5-point gap cannot be explained by signal or coverage. It is entirely explained by the app experience. In plain terms: Hotlink customers are less satisfied not because the network is worse, but because the app is harder to use."
      />

      {/* ── LAYER 5: JOURNEY-LEVEL EVIDENCE ── */}
      {/* Now drill into which journeys are causing the gap */}
      <div className="section">
        <div className="section-label">Journey Breakdown — Where the Friction Lives</div>
        <div className="grid-2">
          <DetractorBar
            data={detractorData}
            title="Detractor Rate by App Journey"
            sub="% of survey respondents who became Detractors after this journey. Threshold: 10%."
            threshold={10}
            max={20}
          />
          <EffortBar
            data={effortData}
            title="High Effort Rate by App Journey"
            sub="% who rated journey as Difficult or Very Difficult (CES). Threshold: 8%."
            threshold={8}
            max={16}
          />
        </div>
      </div>

      {/* ── LAYER 6: CUSTOMER VOICE ── */}
      {/* Verbatim reviews grounding the survey data in real user language */}
      <div className="section quotes-section">
        <div className="section-label">What Customers Are Saying — App</div>
        <p className="narrative" style={{ marginBottom: '16px' }}>
          These are verbatim app store reviews from Hotlink users describing their self-serve experience —
          crashes, login issues, data plan management and day-to-day usability.
        </p>
        <div className="quotes-grid">
          <div>
            <div className="quotes-col-label negative">Negative Reviews ({quotes.negative.length})</div>
            {quotes.negative.map((q, i) => (
              <QuoteCard key={i} rating={q.rating} text={q.text} sentiment="negative" />
            ))}
          </div>
          <div>
            <div className="quotes-col-label positive">Positive Reviews ({quotes.positive.length})</div>
            {quotes.positive.map((q, i) => (
              <QuoteCard key={i} rating={q.rating} text={q.text} sentiment="positive" />
            ))}
          </div>
        </div>
      </div>

      {/* ── LAYER 7: VERIFIED FINDING ── */}
      {/* Specific, sourced finding after all evidence has been presented */}
      <Callout
        type="green"
        title="VERIFIED FINDING — APP ACCESS IS NOT A DATA COST PROBLEM"
        body={accessBody}
      />
    </div>
  );
}
