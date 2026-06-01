import { useState } from 'react';
import SiteTracker from './SiteTracker';
import GoalSetter from './GoalSetter';
import TrendViewer from './TrendViewer';
import '../styles/Dashboard.css';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('tracker');

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>Productivity Tracker</h1>
      </header>

      <nav className="dashboard-nav">
        <button
          className={`nav-btn ${activeTab === 'tracker' ? 'active' : ''}`}
          onClick={() => setActiveTab('tracker')}
        >
          Today
        </button>
        <button
          className={`nav-btn ${activeTab === 'goals' ? 'active' : ''}`}
          onClick={() => setActiveTab('goals')}
        >
          Goals
        </button>
        <button
          className={`nav-btn ${activeTab === 'trends' ? 'active' : ''}`}
          onClick={() => setActiveTab('trends')}
        >
          Trends
        </button>
      </nav>

      <div className="dashboard-content">
        {activeTab === 'tracker' && <SiteTracker />}
        {activeTab === 'goals' && <GoalSetter />}
        {activeTab === 'trends' && <TrendViewer />}
      </div>

      <footer className="dashboard-footer">
        <p>Personal Productivity Tracker v1.0.0</p>
      </footer>
    </div>
  );
}
