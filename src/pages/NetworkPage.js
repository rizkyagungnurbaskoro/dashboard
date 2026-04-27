import React from 'react';
import KPICard from '../components/KPICard';
import Callout from '../components/Callout';
import QuoteCard from '../components/QuoteCard';
import MCMCBar from '../components/charts/MCMCBar';
import CategoryNSS from '../components/charts/CategoryNSS';
import { VOC_SV_SUMMARY, MCMC_DATA } from '../data/constants';
import quotesData from '../data/quotes.json';

export default function NetworkPage() {
  const hotlinkNSS = VOC_SV_SUMMARY.filter(r => r.app === 'Hotlink');
  const quotes     = quotesData.Network;

  return (
    <div className="page fade-in">
      <div className="page-header">
        <div className="page-title">Network</div>
        <div className="page-subtitle">Coverage, signal and connectivity — perception versus regulatory compliance data</div>
        <div className="data-badge">VOC: 322 network reviews &nbsp;·&nbsp; MCMC: Jan–Jul 2025 enforcement data</div>
      </div>

      {/* ── LAYER 1: THE BIG PICTURE ── */}
      {/* Frame the investigation before showing any numbers — the apparent contradiction */}
      <p className="narrative">
        Network complaints dominate Hotlink app store reviews. When something fails — the app crashes, a
        payment times out, a reload doesn't register — users instinctively blame the network.
        This page puts that perception to the test by comparing <strong>what customers say publicly</strong> (app
        store reviews) against <strong>what the government regulator measures</strong>. The regulator is
        MCMC — the Malaysian Communications and Multimedia Commission — the official body that monitors and
        enforces network quality standards across all Malaysian operators. The finding is counterintuitive.
      </p>

      {/* ── LAYER 2: THE CONTRADICTION ── */}
      {/* Surface the core tension in three numbers before showing the charts */}
      <div className="section">
        <div className="section-label">The Contradiction — At a Glance</div>
        <div className="grid-3">
          <KPICard
            value="10"
            label="Regulatory Violations — Maxis"
            sub="Jan–Jul 2025. Maxis received the fewest enforcement actions of any major operator — the best network compliance record in the industry."
            color="green"
          />
          <KPICard
            value="49.1%"
            label="Network Reviews That Are Negative"
            sub="322 app store reviews mentioning network or connectivity. Nearly 1 in 2 is negative — the worst category."
            color="red"
          />
          <KPICard
            value="–22.4"
            label="Network Sentiment Score"
            sub="Positive reviews minus Negative reviews. A score of –22.4 means far more critics than fans for network topics."
            color="red"
          />
        </div>
      </div>

      {/* ── LAYER 3: EVIDENCE ── */}
      {/* Show the two sides of the contradiction side by side */}
      <div className="section">
        <div className="section-label">The Evidence — Government Compliance Data vs What Customers Say</div>
        <div className="grid-2">
          <MCMCBar
            data={MCMC_DATA}
            title="Regulatory Violations by Operator — Jan to Jul 2025"
            sub="Number of enforcement directives issued by MCMC (the government regulator). Lower = better network compliance. Source: Parliamentary reply, Deputy Communications Minister, 25 Aug 2025."
          />
          <CategoryNSS
            data={hotlinkNSS}
            title="Review Sentiment by Topic — Hotlink App"
            sub="Each bar = Positive% minus Negative% for that topic. A negative score means more critics than fans. Network is the most-criticised topic despite Maxis having the best network compliance."
          />
        </div>
      </div>

      {/* ── LAYER 4: CUSTOMER VOICE ── */}
      {/* Let customers describe the problem in their own words */}
      <div className="section quotes-section">
        <div className="section-label">What Customers Are Saying — Network</div>
        <p className="narrative" style={{ marginBottom: '16px' }}>
          Read these reviews alongside the regulatory data above. Notice how customers use the word "network"
          — but most describe symptoms like slow loading, app crashes, and failed registrations.
          These are <strong>app problems being labelled as network problems</strong>. This is the perception
          gap in action.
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

      {/* ── LAYER 5: CONCLUSIONS ── */}
      {/* Only after the reader has seen data, charts and customer words */}
      <Callout
        type="green"
        title="THE FINDING — THE NETWORK IS NOT THE PROBLEM"
        body="Maxis received only 10 regulatory enforcement actions in Jan–Jul 2025 — the lowest count of any major Malaysian operator. This is a matter of public record, sourced from a Parliamentary reply by the Deputy Communications Minister on 25 August 2025. In plain terms: the network is objectively one of the best in Malaysia. The 49.1% negative rate in network reviews is not caused by bad signal — it is caused by something else."
      />

      <Callout
        type="amber"
        title="THE REAL CAUSE — APP FAILURES ARE BEING BLAMED ON THE NETWORK"
        body="When the app crashes, when a payment doesn't go through, when a reload fails — customers don't say 'the app is broken.' They say 'the network is terrible.' This is a well-documented pattern in consumer tech. The data shows Maxis has the best-compliant network in the industry, yet network reviews are the most negative category. The conclusion: fixing app stability will directly improve network perception scores, without touching a single tower or antenna."
      />
    </div>
  );
}
