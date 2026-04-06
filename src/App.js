import React, { useState } from 'react';
import OverviewPage from './pages/OverviewPage';
import ProductPage  from './pages/ProductPage';
import AppPage      from './pages/AppPage';
import NetworkPage  from './pages/NetworkPage';
import ActionPage   from './pages/ActionPage';
import './index.css';

const TABS = [
  { id: 'overview', label: 'Overview'    },
  { id: 'product',  label: 'Product'     },
  { id: 'app',      label: 'App'         },
  { id: 'network',  label: 'Network'     },
  { id: 'action',   label: 'Next Action' },
];

const PAGES = {
  overview: OverviewPage,
  product:  ProductPage,
  app:      AppPage,
  network:  NetworkPage,
  action:   ActionPage,
};

function Navbar({ activeTab, onTabChange }) {
  return (
    <nav className="navbar">
      <div>
        <div className="brand">Maxis</div>
        <div className="brand-sub">Hotlink App Intelligence</div>
      </div>
      <div className="nav-tabs">
        {TABS.map(t => (
          <button
            key={t.id}
            className={`nav-tab ${activeTab === t.id ? 'active' : ''}`}
            onClick={() => onTabChange(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>
    </nav>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState('overview');
  const ActivePage = PAGES[activeTab];

  return (
    <div>
      <Navbar activeTab={activeTab} onTabChange={setActiveTab} />
      <main key={activeTab}>
        <ActivePage />
      </main>
      <footer className="footer">
        Hotlink App Intelligence Dashboard &nbsp;|&nbsp; Maxis &nbsp;|&nbsp; March 2026 &nbsp;|&nbsp;
        Data: Jan 2025 to Mar 2026 &nbsp;|&nbsp; VOB: 234,807 responses &nbsp;|&nbsp; VOC: 10,149 reviews
      </footer>
    </div>
  );
}
