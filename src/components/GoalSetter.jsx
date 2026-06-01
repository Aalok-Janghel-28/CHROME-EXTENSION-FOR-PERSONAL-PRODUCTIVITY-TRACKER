import { useState, useEffect } from 'react';
import { getDailyGoals, setDailyGoals } from '../utils/storage';
import '../styles/GoalSetter.css';

export default function GoalSetter() {
  const [dailyHours, setDailyHours] = useState(8);
  const [breakInterval, setBreakInterval] = useState(60);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const loadGoals = async () => {
      try {
        const goals = await getDailyGoals();
        setDailyHours(goals.dailyHours || 8);
        setBreakInterval(goals.breakInterval || 60);
      } catch (error) {
        console.error('Error loading goals:', error);
      }
    };

    void loadGoals();
  }, []);

  const handleSaveGoals = async () => {
    try {
      await setDailyGoals({
        dailyHours,
        breakInterval,
      });
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch (error) {
      console.error('Error saving goals:', error);
    }
  };

  return (
    <div className="goal-setter">
      <h2>Daily Goals</h2>

      <div className="goal-input">
        <label htmlFor="daily-hours">Productive Hours per Day:</label>
        <div className="input-group">
          <input
            id="daily-hours"
            type="number"
            min="1"
            max="24"
            value={dailyHours}
            onChange={(e) => setDailyHours(Number(e.target.value))}
          />
          <span className="unit">hours</span>
        </div>
      </div>

      <div className="goal-input">
        <label htmlFor="break-interval">Break Interval:</label>
        <div className="input-group">
          <input
            id="break-interval"
            type="number"
            min="15"
            max="120"
            step="15"
            value={breakInterval}
            onChange={(e) => setBreakInterval(Number(e.target.value))}
          />
          <span className="unit">minutes</span>
        </div>
      </div>

      <button className="save-btn" onClick={handleSaveGoals}>
        Save Goals
      </button>

      {saved && <div className="success-message">Goals saved!</div>}
    </div>
  );
}
