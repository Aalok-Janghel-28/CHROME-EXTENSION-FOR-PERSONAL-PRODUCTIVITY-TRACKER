/**
 * Storage utilities for managing extension data
 */

const STORAGE_KEYS = {
  DAILY_GOALS: 'dailyGoals',
  SITE_VISITS: 'siteVisits',
  DAILY_STATS: 'dailyStats',
  SETTINGS: 'settings',
  CURRENT_SESSION: 'currentSession',
};

/**
 * Get today's date in YYYY-MM-DD format
 */
export const getTodayDate = () => {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

/**
 * Retrieve daily goals
 */
export const getDailyGoals = async () => {
  const result = await chrome.storage.local.get(STORAGE_KEYS.DAILY_GOALS);
  return result[STORAGE_KEYS.DAILY_GOALS] || { dailyHours: 8, breakInterval: 60 };
};

/**
 * Save daily goals
 */
export const setDailyGoals = async (goals) => {
  await chrome.storage.local.set({ [STORAGE_KEYS.DAILY_GOALS]: goals });
};

/**
 * Get today's site visits
 */
export const getTodayVisits = async () => {
  const today = getTodayDate();
  const result = await chrome.storage.local.get(STORAGE_KEYS.SITE_VISITS);
  const allVisits = result[STORAGE_KEYS.SITE_VISITS] || {};
  return allVisits[today] || {};
};

/**
 * Add/update a site visit
 */
export const recordSiteVisit = async (domain, timeSpent) => {
  const today = getTodayDate();
  const result = await chrome.storage.local.get(STORAGE_KEYS.SITE_VISITS);
  const allVisits = result[STORAGE_KEYS.SITE_VISITS] || {};

  if (!allVisits[today]) {
    allVisits[today] = {};
  }

  allVisits[today][domain] = (allVisits[today][domain] || 0) + timeSpent;
  await chrome.storage.local.set({ [STORAGE_KEYS.SITE_VISITS]: allVisits });
};

/**
 * Get daily statistics
 */
export const getDailyStats = async () => {
  const today = getTodayDate();
  const result = await chrome.storage.local.get(STORAGE_KEYS.DAILY_STATS);
  const allStats = result[STORAGE_KEYS.DAILY_STATS] || {};
  return allStats[today] || { totalTime: 0, siteCount: 0, startTime: Date.now() };
};

/**
 * Update daily statistics
 */
export const updateDailyStats = async (stats) => {
  const today = getTodayDate();
  const result = await chrome.storage.local.get(STORAGE_KEYS.DAILY_STATS);
  const allStats = result[STORAGE_KEYS.DAILY_STATS] || {};
  allStats[today] = stats;
  await chrome.storage.local.set({ [STORAGE_KEYS.DAILY_STATS]: allStats });
};

/**
 * Get all historical data for a date range
 */
export const getHistoricalData = async (daysBack = 30) => {
  const result = await chrome.storage.local.get([
    STORAGE_KEYS.SITE_VISITS,
    STORAGE_KEYS.DAILY_STATS,
  ]);

  const visits = result[STORAGE_KEYS.SITE_VISITS] || {};
  const stats = result[STORAGE_KEYS.DAILY_STATS] || {};

  const today = new Date();
  const data = [];

  for (let i = 0; i < daysBack; i++) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const dateStr = `${year}-${month}-${day}`;

    data.push({
      date: dateStr,
      visits: visits[dateStr] || {},
      stats: stats[dateStr] || { totalTime: 0, siteCount: 0 },
    });
  }

  return data;
};

/**
 * Get current session data
 */
export const getCurrentSession = async () => {
  const result = await chrome.storage.local.get(STORAGE_KEYS.CURRENT_SESSION);
  return result[STORAGE_KEYS.CURRENT_SESSION] || { activeDomain: null, lastUpdated: null };
};

/**
 * Update current session
 */
export const updateCurrentSession = async (sessionData) => {
  await chrome.storage.local.set({ [STORAGE_KEYS.CURRENT_SESSION]: sessionData });
};

/**
 * Clear all data (for testing/reset)
 */
export const clearAllData = async () => {
  await chrome.storage.local.clear();
};

export default {
  getTodayDate,
  getDailyGoals,
  setDailyGoals,
  getTodayVisits,
  recordSiteVisit,
  getDailyStats,
  updateDailyStats,
  getHistoricalData,
  getCurrentSession,
  updateCurrentSession,
  clearAllData,
};
