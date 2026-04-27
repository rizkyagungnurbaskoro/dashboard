import React from 'react';

export default function QuoteCard({ rating, text, sentiment }) {
  const borderColor =
    sentiment === 'positive' ? 'var(--green)' :
    sentiment === 'negative' ? 'var(--red)' :
    'var(--border)';

  const starColor =
    rating >= 4 ? 'var(--green)' :
    rating <= 2 ? 'var(--red)' :
    'var(--amber)';

  return (
    <div className="quote-card" style={{ borderLeftColor: borderColor }}>
      <p className="quote-text">"{text}"</p>
      <div className="quote-meta">
        <span className="quote-stars" style={{ color: starColor }}>
          {'★'.repeat(rating)}{'☆'.repeat(5 - rating)}
        </span>
        <span className="quote-rating">{rating} / 5</span>
      </div>
    </div>
  );
}
