import React from 'react';
import KPICard from '../components/KPICard';
import Callout from '../components/Callout';
import QuoteCard from '../components/QuoteCard';
import DetractorBar from '../components/charts/DetractorBar';
import EffortBar from '../components/charts/EffortBar';
import { VOB_DETRACTOR, VOB_EFFORT } from '../data/constants';
import quotesData from '../data/quotes.json';

export default function ProductPage() {
  const detractorData = VOB_DETRACTOR.filter(r => r.category === 'Product');
  const effortData    = VOB_EFFORT.filter(r => r.category === 'Product');
  const quotes        = quotesData.Product;

  return (
    <div className="page fade-in">
      <div className="page-header">
        <div className="page-title">Product Experience</div>
        <div className="page-subtitle">Pricing plans, data packages, bill download and deal discovery</div>
        <div className="data-badge">VOB: 234,807 survey responses &nbsp;·&nbsp; VOC: 161 product reviews</div>
      </div>

      {/* ── LAYER 1: THE BIG PICTURE ── */}
      {/* What is the product category, why does it matter, and what is the headline finding? */}
      <p className="narrative">
        Product journeys are <strong>post-transaction experiences</strong> — downloading a bill, browsing a deal,
        purchasing a roaming pass. They happen after the customer has already committed money.
        A bad product experience does not prevent a sale — it <strong>turns a buyer into a critic</strong> who
        tells others not to buy. Across 234,807 internal customer surveys, one journey stands far above the rest
        in terms of damage: <strong>Downloading a bill generates a 31.9% Detractor rate</strong> for Hotlink.
        A "Detractor" is a customer who scores 0–6 out of 10 when asked how likely they are to recommend Hotlink
        — meaning they are likely to actively warn others away. This is the highest rate of any journey across
        both the Hotlink and Maxis apps.
      </p>

      {/* ── LAYER 2: HEALTH SCORECARD ── */}
      {/* Three numbers that define the product category's current state */}
      <div className="section">
        <div className="section-label">Product Health — Where Things Stand</div>
        <div className="grid-3">
          <KPICard
            value="31.9%"
            label="Download Bill Detractor Rate"
            sub="Highest detractor rate of any journey across both apps — 4,309 responses"
            color="red"
          />
          <KPICard
            value="18.8%"
            label="High Effort — Download Bill"
            sub="1 in 5 customers said it was difficult or very difficult to complete"
            color="amber"
          />
          <KPICard
            value="3.75 / 5"
            label="Ease of Use Score — Download Bill"
            sub="Customers rate how easy the task was (1=very hard, 5=very easy). 3.75 is the lowest score of any journey."
            color="red"
          />
        </div>
      </div>

      {/* ── LAYER 3: WHAT'S CAUSING IT — EVIDENCE ── */}
      {/* Journey-level data after the reader has the big picture */}
      <div className="section">
        <div className="section-label">Journey Breakdown — Where the Friction Lives</div>
        <div className="grid-2">
          <DetractorBar
            data={detractorData}
            title="Detractor Rate by Product Journey"
            sub="% of survey respondents who became Detractors after this journey. Threshold: 10%."
            threshold={10}
            max={40}
          />
          <EffortBar
            data={effortData}
            title="High Effort Rate by Product Journey"
            sub="% who rated the journey as Difficult or Very Difficult (CES). Threshold: 15%."
            threshold={15}
            max={25}
          />
        </div>
      </div>

      {/* ── LAYER 4: CUSTOMER VOICE ── */}
      {/* What are real customers saying — grounding the data in human experience */}
      <div className="section quotes-section">
        <div className="section-label">What Customers Are Saying — Product</div>
        <p className="narrative" style={{ marginBottom: '16px' }}>
          The numbers above reflect human frustration. These are verbatim reviews from Hotlink customers
          describing their product experience — pricing, plans, bill management and deal redemption.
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

      {/* ── LAYER 5: SO WHAT — CONCLUSIONS ── */}
      {/* Findings only after the reader has seen both data and human evidence */}
      <Callout
        type="red"
        title="ROOT CAUSE IDENTIFIED — DOWNLOADING A BILL IS BROKEN"
        body="1 in 3 Hotlink customers who downloads their bill becomes a critic of the brand. The same journey is also the hardest task in the entire app (ease score: 3.75 out of 5). This is not a minor UX issue — it is the single highest-damage journey across both the Hotlink and Maxis apps, affecting thousands of customers every month."
      />

      <Callout
        type="amber"
        title="WHY BOTH APPS ARE AFFECTED — SHARED BACKEND HYPOTHESIS"
        body="Hotlink's bill download loyalty score is 21.9. Maxis's is 44.0. Both are dramatically lower than every other task in their respective apps. When the same failure pattern appears in two separate apps on the same network, it almost always points to a shared backend system — not two separate UX problems. The fix should start at the infrastructure level, not the app design level."
      />
    </div>
  );
}
