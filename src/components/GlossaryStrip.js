import React, { useState } from 'react';

const TERMS = [
  {
    term: 'NPS',
    full: 'Net Promoter Score',
    explain: 'Measures customer loyalty. Customers rate 0–10 how likely they are to recommend. Score = % Promoters (9–10) minus % Detractors (0–6). Scale: –100 to +100. Above 50 is excellent.',
  },
  {
    term: 'NSS',
    full: 'Net Sentiment Score',
    explain: 'Measures app review sentiment. Calculated as % Positive reviews minus % Negative reviews. Above 0 means more happy customers than unhappy ones.',
  },
  {
    term: 'CES',
    full: 'Customer Effort Score',
    explain: 'Measures how easy a task was. Customers rate 1–5 (1 = very difficult, 5 = very easy). A low CES means customers are struggling. Target is above 4.0.',
  },
  {
    term: 'Detractor',
    full: 'NPS Detractor',
    explain: 'A customer who scores 0–6 on the NPS survey. They are likely to tell others not to use the service. Detractor Rate = % of all respondents who became Detractors after completing a specific task.',
  },
  {
    term: 'VOC',
    full: 'Voice of Customer',
    explain: 'Unprompted feedback — in this dashboard, these are public app store reviews on Google Play and Apple App Store. 10,149 reviews from Jan 2025 to Mar 2026.',
  },
  {
    term: 'VOB',
    full: 'Voice of Business',
    explain: 'Structured internal survey data — customers are asked NPS and CES questions after completing a specific journey (e.g. reload, download bill). 234,807 responses from Jan 2025 to Mar 2026.',
  },
  {
    term: 'MCMC',
    full: 'Malaysian Communications and Multimedia Commission',
    explain: 'The Malaysian government regulator for the telecoms industry. They issue enforcement directives when operators fail to meet network quality standards. Fewer directives = better network compliance.',
  },
];

export default function GlossaryStrip() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(null);

  return (
    <div className="glossary-strip">
      <div className="glossary-header" onClick={() => setOpen(o => !o)}>
        <span className="glossary-label">
          <span className="glossary-icon">?</span>
          How to read this dashboard
        </span>
        <span className="glossary-toggle">{open ? 'Hide' : 'Show key terms'}</span>
      </div>

      {open && (
        <div className="glossary-body">
          <p className="glossary-intro">
            This dashboard uses two data sources: <strong>app store reviews</strong> (what customers say publicly)
            and <strong>internal NPS/CES surveys</strong> (what customers say when asked directly).
            Click any term below for a plain-English explanation.
          </p>
          <div className="glossary-pills">
            {TERMS.map(t => (
              <button
                key={t.term}
                className={`glossary-pill ${active === t.term ? 'active' : ''}`}
                onClick={() => setActive(active === t.term ? null : t.term)}
              >
                {t.term}
              </button>
            ))}
          </div>
          {active && (() => {
            const t = TERMS.find(x => x.term === active);
            return (
              <div className="glossary-definition">
                <span className="glossary-term-full">{t.term} — {t.full}</span>
                <p>{t.explain}</p>
              </div>
            );
          })()}
        </div>
      )}
    </div>
  );
}
