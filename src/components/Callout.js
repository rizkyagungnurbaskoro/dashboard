import React from 'react';

export default function Callout({ type = 'green', title, body }) {
  return (
    <div className={`callout ${type}`}>
      <div className="callout-title">{title}</div>
      <div className="callout-body">{body}</div>
    </div>
  );
}
