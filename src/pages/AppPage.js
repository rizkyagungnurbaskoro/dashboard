import React from 'react';
import KPICard from '../components/KPICard';
import Callout from '../components/Callout';
import DetractorBar from '../components/charts/DetractorBar';
import EffortBar from '../components/charts/EffortBar';
import TrendLine from '../components/charts/TrendLine';
import { VOB_DETRACTOR, VOB_EFFORT, VOB_TREND, APP_ACCESS_FINDING } from '../data/constants';

export default function AppPage() {
  const detractorData = VOB_DETRACTOR.filter(r => r.category === 'App');
  const effortData    = VOB_EFFORT.filter(r => r.category === 'App');

  const accessBody = `${APP_ACCESS_FINDING.verified_fact} ${APP_ACCESS_FINDING.real_barrier_1} ${APP_ACCESS_FINDING.implication}`;

  return (
    <div className="page fade-in">
      <div className="page-header">
        <div className="page-title">App Experience</div>
        <div className="page-subtitle">Reload, rate plan changes, account management — self-serve journeys</div>
      </div>

      <Callout
        type="amber"
        title="APP PERFORMANCE GAP"
        body="Hotlink App NPS is 64.0 versus Maxis App NPS 70.5 — a 6.5-point gap on the same network infrastructure. The gap is explained by app experience, not connectivity. Change Rate Plan is the weakest App journey at 12.6% Detractor rate. Reload performs well at NPS 72.5 but has a structural awareness problem detailed below."
      />

      <div className="section">
        <TrendLine
          data={VOB_TREND}
          title="NPS Trend — Jan 2025 to Mar 2026"
          sub="VOB survey NPS by source and category. 234,807 responses."
        />
      </div>

      <div className="section grid-2">
        <DetractorBar
          data={detractorData}
          title="Detractor Rate — App Journeys"
          sub="% of survey respondents who became Detractors after completing this journey"
          threshold={10}
          max={20}
        />
        <EffortBar
          data={effortData}
          title="High Effort Rate — App Journeys"
          sub="% who rated journey as Difficult or Very Difficult (CES)"
          threshold={8}
          max={16}
        />
      </div>

      <div className="section grid-3">
        <KPICard value="72.5" label="Reload Top Up NPS" sub="Best performing App journey" color="green" />
        <KPICard value="12.6%" label="Change Rate Plan Detractor" sub="Worst App journey — 6,698 responses" color="amber" />
        <KPICard value="64.0 vs 70.5" label="Hotlink vs Maxis App NPS" sub="6.5 point gap — same network" color="amber" />
      </div>

      <Callout
        type="green"
        title="VERIFIED FINDING — APP ACCESS"
        body={accessBody}
      />
    </div>
  );
}
