import { useState, useEffect } from 'react';
import { getTodayVisits, getDailyStats } from '../utils/storage';
import '../styles/SiteTracker.css';

export default function SiteTracker() {
  const [sites, setSites] = useState({});
  const [totalTime, setTotalTime] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const visits = await getTodayVisits();
        const stats = await getDailyStats();
        setSites(visits);
        setTotalTime(stats.totalTime || 0);
        setLoading(false);
      } catch (error) {
        console.error('Error loading sites:', error);
        setLoading(false);
      }
    };

    void loadData();
    const interval = setInterval(loadData, 5000); // Refresh every 5 seconds
    return () => clearInterval(interval);
  }, []);

  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    if (hours > 0) {
      return `${hours}h ${minutes}m`;
    } else if (minutes > 0) {
      return `${minutes}m ${secs}s`;
    } else {
      return `${secs}s`;
    }
  };

  const sortedSites = Object.entries(sites)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 10);

  if (loading) {
    return <div className="tracker-loading">Loading...</div>;
  }

  return (
    <div className="site-tracker">
      <h2>Today's Activity</h2>
      <div className="total-time">
        <span className="label">Total Time:</span>
        <span className="value">{formatTime(totalTime)}</span>
      </div>

      <div className="sites-list">
        <h3>Top Sites</h3>
        {sortedSites.length === 0 ? (
          <p className="no-data">No browsing activity today</p>
        ) : (
          <ul>
            {sortedSites.map(([site, time]) => (
              <li key={site} className="site-item">
                <span className="site-name">{site}</span>
                <span className="site-time">{formatTime(time)}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
