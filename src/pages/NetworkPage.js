import React from 'react';
import KPICard from '../components/KPICard';
import Callout from '../components/Callout';
import MCMCBar from '../components/charts/MCMCBar';
import CategoryNSS from '../components/charts/CategoryNSS';
import { VOC_SV_SUMMARY, MCMC_DATA } from '../data/constants';

export default function NetworkPage() {
  const hotlinkNSS = VOC_SV_SUMMARY.filter(r => r.app === 'Hotlink');

  return (
    <div className="page fade-in">
      <div className="page-header">
        <div className="page-title">Network</div>
        <div className="page-subtitle">Coverage, signal, and connectivity perception versus actual compliance data</div>
      </div>

      <Callout
        type="green"
        title="FINDING — NETWORK IS NOT THE ROOT CAUSE"
        body="Maxis received 10 MCMC enforcement directives in the period Jan to Jul 2025 — the lowest of all major operators. Source: Parliamentary reply by Deputy Communications Minister, 25 August 2025. Network quality is objectively strong. The 49.1% negative rate in network reviews reflects a perception problem, not an actual network failure."
      />

      <div className="section grid-3">
        <KPICard value="10" label="MCMC Directives — Maxis" sub="Jan to Jul 2025. Lowest in industry." color="green" />
        <KPICard value="49.1%" label="Network Review Negative Rate" sub="322 VOC reviews — Hotlink" color="red" />
        <KPICard value="-22.4" label="Network NSS — Hotlink" sub="Lowest NSS of all categories" color="red" />
      </div>

      <div className="section grid-2">
        <MCMCBar
          data={MCMC_DATA}
          title="MCMC Enforcement Directives by Operator"
          sub="Jan to Jul 2025. Lower is better."
        />
        <CategoryNSS
          data={hotlinkNSS}
          title="Net Sentiment Score by Category"
          sub="Hotlink app reviews only. NSS = Positive% − Negative%."
        />
      </div>

      <Callout
        type="amber"
        title="PERCEPTION GAP — IMPLICATION"
        body="Network reviews are the most negative category at NSS -22.4, yet MCMC data confirms Maxis is the best-performing operator on network compliance. The most likely cause: when the app crashes, loads slowly, or fails a transaction, users attribute the failure to 'bad network' rather than the app. Fixing app stability is therefore also a network perception fix. Monitor network review sentiment over the two quarters following any major app stability improvement."
      />
    </div>
  );
}
