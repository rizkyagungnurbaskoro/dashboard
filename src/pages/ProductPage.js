import React from 'react';
import KPICard from '../components/KPICard';
import Callout from '../components/Callout';
import DetractorBar from '../components/charts/DetractorBar';
import EffortBar from '../components/charts/EffortBar';
import { VOB_DETRACTOR, VOB_EFFORT } from '../data/constants';

export default function ProductPage() {
  const detractorData = VOB_DETRACTOR.filter(r => r.category === 'Product');
  const effortData    = VOB_EFFORT.filter(r => r.category === 'Product');

  return (
    <div className="page fade-in">
      <div className="page-header">
        <div className="page-title">Product Experience</div>
        <div className="page-subtitle">Bill download, deals, plan discovery — post-transaction journeys</div>
      </div>

      <Callout
        type="red"
        title="ROOT CAUSE IDENTIFIED — DOWNLOAD BILL"
        body="Download Bill generates a 31.9% Detractor rate for Hotlink and 20.9% for Maxis. This is the highest detractor rate of any journey across both apps. The same journey also scores the lowest Customer Effort Score at 3.75 out of 5 for Hotlink. Both apps are likely affected by the same shared backend issue."
      />

      <div className="section grid-2">
        <DetractorBar
          data={detractorData}
          title="Detractor Rate — Product Journeys"
          sub="% of survey respondents who became Detractors after completing this journey"
          threshold={10}
          max={40}
        />
        <EffortBar
          data={effortData}
          title="High Effort Rate — Product Journeys"
          sub="% who rated journey as Difficult or Very Difficult (CES)"
          threshold={15}
          max={25}
        />
      </div>

      <div className="section grid-3">
        <KPICard value="31.9%" label="Hotlink Download Bill Detractor" sub="4,309 survey responses" color="red" />
        <KPICard value="18.8%" label="High Effort — Download Bill" sub="1 in 5 respondents found it difficult" color="amber" />
        <KPICard value="3.75" label="CES Score — Download Bill" sub="Lowest CES of all journeys (max 5)" color="red" />
      </div>

      <Callout
        type="amber"
        title="SHARED BACKEND HYPOTHESIS"
        body="Maxis postpaid Download Bill NPS is 44.0 and Hotlink postpaid Download Bill NPS is 21.9. Both are significantly below every other journey in their respective apps. The same failure pattern across two separate apps suggests a shared infrastructure problem rather than two isolated issues. Investigation should start at the common backend before addressing each app separately."
      />
    </div>
  );
}
