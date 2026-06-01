import { useState, useEffect } from 'react';
import { getHistoricalData } from '../utils/storage';
import '../styles/TrendViewer.css';

export default function TrendViewer() {
  const [data, setData] = useState([]);
  const [timeRange, setTimeRange] = useState(7);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadTrends = async () => {
      try {
        setLoading(true);
        const historical = await getHistoricalData(timeRange);
        setData(historical.reverse()); // Oldest first
      } catch (error) {
        console.error('Error loading trends:', error);
      } finally {
        setLoading(false);
      }
    };

    void loadTrends();
  }, [timeRange]);

  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);

    if (hours > 0) {
      return `${hours}h ${minutes}m`;
    } else {
      return `${minutes}m`;
    }
  };

  const getMaxTime = () => {
    return Math.max(...data.map((d) => d.stats.totalTime || 0), 1);
  };

  const maxTime = getMaxTime();

  if (loading) {
    return <div className="trend-loading">Loading trends...</div>;
  }

  return (
    <div className="trend-viewer">
      <h2>Productivity Trends</h2>

      <div className="time-range-selector">
        <button
          className={timeRange === 7 ? 'active' : ''}
          onClick={() => setTimeRange(7)}
        >
          7 Days
        </button>
        <button
          className={timeRange === 30 ? 'active' : ''}
          onClick={() => setTimeRange(30)}
        >
          30 Days
        </button>
        <button
          className={timeRange === 90 ? 'active' : ''}
          onClick={() => setTimeRange(90)}
        >
          90 Days
        </button>
      </div>

      <div className="chart">
        {data.map((day) => (
          <div key={day.date} className="chart-bar-container">
            <div className="chart-bar-wrapper">
              <div
                className="chart-bar"
                style={{
                  height: `${(day.stats.totalTime / maxTime) * 100}%`,
                }}
                title={`${day.date}: ${formatTime(day.stats.totalTime)}`}
              ></div>
            </div>
            <span className="chart-label">
              {new Date(day.date).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
              })}
            </span>
          </div>
        ))}
      </div>

      <div className="chart-stats">
        <div className="stat">
          <span className="stat-label">Avg Daily Time:</span>
          <span className="stat-value">
            {formatTime(
              data.reduce((sum, d) => sum + d.stats.totalTime, 0) / Math.max(data.length, 1)
            )}
          </span>
        </div>
        <div className="stat">
          <span className="stat-label">Peak Day:</span>
          <span className="stat-value">
            {data.length > 0
              ? formatTime(Math.max(...data.map((d) => d.stats.totalTime || 0)))
              : 'N/A'}
          </span>
        </div>
      </div>
    </div>
  );
}
